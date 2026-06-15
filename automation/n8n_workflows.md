# n8n ऑटोमेशन वर्कफ्लो आणि बॅकअप धोरण (n8n Workflows & Backup Strategy)
## प्रकल्प: ABIP V2

या दस्तऐवजात ऑटोमेशन प्रक्रियेचे नियोजन आणि डेटा सुरक्षिततेसाठीच्या बॅकअप धोरणाची सविस्तर माहिती दिली आहे.

---

## १. n8n ऑटोमेशन वर्कफ्लो (n8n Workflows)

ABIP V2 मध्ये प्रामुख्याने दोन महत्त्वाचे स्वयंचलित वर्कफ्लो n8n चा वापर करून अंमलात आणले जातात.

### १.१ गुगल शीट डेटा सिंक (Google Sheet Sync Workflow)
हा वर्कफ्लो नवीन मतदार किंवा सदस्यत्व नोंदणी झाल्यास गुगल शीटवरील डेटा स्वयंचलितपणे Supabase/PostgreSQL डेटाबेसमध्ये अपडेट करतो.

**वर्कफ्लो नोड्सची रचना (Workflow Nodes Outline):**
1. **Google Sheets Trigger:** दर ५ मिनिटांनी शीटमध्ये नवीन रो (Row) जोडली गेली आहे का ते तपासते.
2. **Set/Edit Field Node:** गुगल शीटमधील फील्ड्स (उदा. 'नाव', 'संपर्क') डेटाबेस फील्ड्सशी मॅप करते.
3. **PostgreSQL / Supabase Node:** नवीन डेटा थेट `citizens` टेबलमध्ये इन्सर्ट (Insert/Upsert) करतो.
4. **Discord/Slack Notification:** सिंक यशस्वी झाल्याचा मेसेज ऑपरेटरला पाठवतो.

```json
{
  "meta": {
    "instanceId": "abip-n8n-instance-id"
  },
  "nodes": [
    {
      "parameters": {
        "pollTimes": {
          "item": [
            {
              "mode": "everyMinute"
            }
          ]
        },
        "documentId": {
          "__rl": true,
          "value": "YOUR-GOOGLE-SHEET-ID",
          "mode": "id"
        },
        "sheetName": {
          "__rl": true,
          "value": "Sheet1",
          "mode": "name"
        }
      },
      "id": "1d9e2648-5c4a-4e89-bcfd-f06df67db39e",
      "name": "Google Sheets Trigger",
      "type": "n8n-nodes-base.googleSheetsTrigger",
      "typeVersion": 1,
      "position": [250, 300]
    },
    {
      "parameters": {
        "operation": "upsert",
        "schema": {
          "__rl": true,
          "value": "public",
          "mode": "name"
        },
        "table": {
          "__rl": true,
          "value": "citizens",
          "mode": "name"
        },
        "columns": {
          "mappingMode": "defineBelow",
          "value": {
            "first_name_mr": "={{$json[\"नाव\"]}}",
            "mobile_no": "={{$json[\"मोबाईल\"]}}",
            "address": "={{$json[\"पत्ता\"]}}"
          }
        }
      },
      "id": "50e4177b-6029-4fb5-ba38-b7ebcfd832e8",
      "name": "Upsert Citizen in PostgreSQL",
      "type": "n8n-nodes-base.postgres",
      "typeVersion": 2.2,
      "position": [480, 300]
    }
  ],
  "connections": {
    "Google Sheets Trigger": {
      "main": [
        [
          {
            "node": "Upsert Citizen in PostgreSQL",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  }
}
```

### १.२ व्हॉट्सॲप आणि एसएमएस अलर्ट (WhatsApp Alert Workflow)
तक्रार निवारण प्रणालीत (Grievance System) बदल झाल्यास किंवा नवीन योजना लागू झाल्यास नागरिकांना व्हॉट्सॲपवर स्वयंचलित संदेश पाठवले जातात.
- **Trigger:** `grievances` टेबलमध्ये अपडेट झाल्यास डेटाबेस वेबहुक (Webhook) पाठवतो.
- **Action:** n8n मधील **HTTP Request Node** द्वारे WhatsApp Business API कॉल केले जाते आणि नागरिकाला मराठीत संदेश पाठवला जातो (उदा. *"तुमची तक्रार क्र. १२४ यशस्वीरित्या सुटली आहे."*).

---

## २. सुरक्षित बॅकअप धोरण (Backup Strategy)

डेटा गहाळ होणार नाही याची खात्री करण्यासाठी खालील द्वि-स्तरीय बॅकअप धोरण लागू केले गेले आहे:

### २.१ दैनिक स्वयंचलित बॅकअप (Daily Automated Backup)
* **पद्धत:** `pg_dump` कमांडचा वापर करून पूर्ण डेटाबेसचा सुरक्षित बॅकअप घेतला जातो.
* **ठिकाण:** बॅकअप फाईल्स स्थानिक स्टोरेजसह Supabase / AWS S3 बादलीमध्ये (Secure S3 Bucket) साठवल्या जातात.
* **राखून ठेवणे (Retention):** मागील ३० दिवसांचे बॅकअप दररोज अपडेट केले जातात.

### २.२ स्वयंचलित बॅकअप स्क्रिप्ट (Backup Script Example)
```bash
#!/bin/bash
# pg_backup.sh - ABIP V2 स्वयंचलित बॅकअप स्क्रिप्ट

BACKUP_DIR="/var/backups/abip_db"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
DB_NAME="abip_citizen_db"
BACKUP_FILE="$BACKUP_DIR/${DB_NAME}_backup_$TIMESTAMP.sql"

# डिरेक्टरी तयार करणे (नसल्यास)
mkdir -p $BACKUP_DIR

# pg_dump द्वारे बॅकअप घेणे
docker exec -t abip_db pg_dump -U postgres -d $DB_NAME > $BACKUP_FILE

# जुने बॅकअप काढून टाकणे (१५ दिवसांपेक्षा जुने)
find $BACKUP_DIR -type f -mtime +15 -name "*.sql" -exec rm {} \;

echo "डेटाबेस बॅकअप यशस्वीरित्या $BACKUP_FILE येथे जतन केला आहे."
```
