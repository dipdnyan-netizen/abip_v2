# सिस्टीम आर्किटेक्चर आणि सुरक्षा आराखडा (System Architecture & Security Design)
## प्रकल्प: ABIP V2

हा दस्तऐवज ABIP V2 मधील डेटाचा प्रवाह, तांत्रिक घटक, सुरक्षा व्यवस्था आणि विविध सेवांच्या एकत्रीकरणाचे विश्लेषण करतो.

---

## १. हाय-लेव्हल सिस्टीम आर्किटेक्चर (High-Level Architecture)

ABIP V2 हे प्रामुख्याने थ्री-टियर आर्किटेक्चरवर (Three-Tier Architecture) आधारलेले आहे:

```mermaid
graph TD
    Client[Next.js PWA Client - मराठी UI] -->|HTTPS/REST API| WebAPI[FastAPI Backend - Python]
    Client -->|Direct Sync/Realtime| Supabase[Supabase Client SDK]
    WebAPI -->|SQL/ORM| DB[(PostgreSQL / Supabase Database)]
    WebAPI -->|LlamaIndex/LangChain| Ollama[(Ollama Local AI - Qwen 2.5)]
    n8n[n8n Automation Engine] -->|Sync Data| DB
    n8n -->|Import Files| WebAPI
    DB -->|Read/Write| Metabase[Metabase / Superset Dashboard]
```

### मुख्य घटक (Core Components):
1. **Next.js PWA Client:** वापरकर्त्यांना मोबाईल आणि डेस्कटॉपवर १००% मराठी भाषेत जलद युझर इंटरफेस प्रदान करतो.
2. **FastAPI Backend:** पायथन (Python) वरील अतिशय वेगवान फ्रेमवर्क जे AI एजंट्सचे लॉजिक, फाईल अपलोड आणि डेटा क्लस्टरिंग इंजिन नियंत्रित करते.
3. **Supabase / PostgreSQL:** यामध्ये सर्व मुख्य डेटा साठवला जातो (१००+ टेबल्स). यात Row-Level Security (RLS) लागू केली जाईल.
4. **Ollama (Qwen 2.5 7B):** स्थानिक पातळीवर चालणारे AI मॉडेल जे सर्व डेटा सुरक्षित ठेवून मराठी प्रश्नांची उत्तरे शोधण्यास मदत करते.
5. **n8n Automation Engine:** व्हॉट्सॲप मेसेज पाठवणे आणि गुगल शीटवरील डेटा Supabase डेटाबेसमध्ये स्वयंचलितपणे सिंक करण्याचे काम करते.

---

## २. सुरक्षा आराखडा (Security Architecture)

ABIP V2 मध्ये एंटरप्राइझ-ग्रेड सुरक्षा सुनिश्चित करण्यासाठी खालील मानके वापरली जातात:

### २.१ भूमिका-आधारित प्रवेश नियंत्रण (Role-Based Access Control - RBAC)
डेटाबेस आणि API पातळीवर ५ प्रकारच्या भूमिका (Roles) परिभाषित केल्या आहेत:

| भूमिका (Role) | वर्णन (Description) | परवानग्या (Permissions) |
| :--- | :--- | :--- |
| **Admin** | मुख्य प्रशासक | संपूर्ण प्रणालीवर नियंत्रण, युझर मॅनेजमेंट आणि सर्व डेटा निर्यात. |
| **District Admin**| जिल्हा प्रशासक | संबंधित जिल्ह्यातील वॉर्ड, बूथ आणि युझर्सचे व्यवस्थापन. |
| **Taluka Admin**  | तालुका प्रशासक | तालुक्यांतर्गत येणाऱ्या गावांचा आणि नागरिकांचा डेटा पाहणे/बदलणे. |
| **Operator**      | डेटा ऑपरेटर | नागरिक डेटा आयात करणे, नवीन नोंदी करणे, दुरुस्त्या करणे. |
| **Viewer**        | वाचक / विश्लेषक | केवळ डेटा पाहणे आणि अहवाल वाचणे (डेटा बदलण्याचा अधिकार नाही). |

### २.२ डेटा एनक्रिप्शन (Data Encryption)
- **ट्रान्झिटमध्ये एनक्रिप्शन (In-Transit):** सर्व संप्रेषण HTTPS आणि WSS (Secure WebSockets) द्वारे सुरक्षित केले जाते.
- **रेस्टमध्ये एनक्रिप्शन (At-Rest):** Supabase अंतर्गत साठवलेला नागरिकांचा संवेदनशील डेटा (उदा. मोबाईल नंबर, वोटर आयडी) TDE (Transparent Data Encryption) द्वारे एनक्रिप्ट केला जातो.

### २.३ ऑडिट लॉग्स (Audit Logging)
प्रत्येक वेळी सिस्टीममध्ये कोणताही बदल (Create/Update/Delete) केल्यास, त्याची नोंद **audit_logs** या टेबलमध्ये खालील माहितीसह स्वयंचलितपणे ठेवली जाते:
- युझर आयडी (User ID)
- कृती (Action - उदा. Update Citizen)
- जुनी आकडेवारी (Old State)
- नवीन आकडेवारी (New State)
- आयपी ॲड्रेस (IP Address) आणि वेळ (Timestamp)

---

## ३. नेटवर्क आणि स्केलिंग धोरण (Network & Scaling Strategy)
- **लोड बॅलन्सिंग (Load Balancing):** Nginx किंवा Traefik चा वापर करून येणारा ट्रॅफिक FastAPI आणि Supabase कंटेनर्समध्ये विभागला जातो.
- **डेटाबेस प्रतिकृती (Read Replicas):** विश्लेषणाचे काम जलद होण्यासाठी (डॅशबोर्ड्स लोड होण्यासाठी) डेटाबेस रिड-रेप्लिका मॉडेलचा वापर केला जातो.
- **कॅशिंग (Caching):** वारंवार लागणारा भौगोलिक डेटा (उदा. गावांची यादी, बूथची यादी) Redis कॅशमध्ये साठवला जातो.
