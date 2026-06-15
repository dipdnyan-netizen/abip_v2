# ER डायग्राम आणि १००+ टेबल्सचे वर्गीकरण (ER Diagram & Table Structure)
## प्रकल्प: ABIP V2 (Grievance Modules Removed)

या दस्तऐवजात डेटाबेस मॉड्यूल्समधील परस्पर संबंध (Entity Relationships) आणि टेबल्सचे वर्गीकरण स्पष्ट केले आहे.

---

## १. ईआर डायग्राम (ER Diagram - Mermaid representation)

```mermaid
erDiagram
    districts ||--o{ talukas : "contains"
    talukas ||--o{ villages : "contains"
    villages ||--o{ wards : "divided into"
    villages ||--o{ booths : "divided into"
    villages ||--o{ families : "has families"
    
    families ||--o{ citizens : "contains citizens"
    booths ||--o{ citizens : "has voters"
    wards ||--o{ citizens : "has residents"
    
    citizens ||--o{ family_relations : "has relations"
    citizens ||--o{ scheme_benefits : "receives"
    citizens ||--o{ survey_responses : "answers"

    government_schemes ||--o{ scheme_benefits : "grants"
    surveys ||--o{ survey_responses : "includes"
    
    user_accounts ||--o{ audit_logs : "creates"
    user_accounts ||--o{ import_logs : "processes"
```

---

## २. टेबल्सची संरचना आणि गटवारी

प्रकल्प आता केवळ **डेटा विश्लेषण आणि कुटुंब वर्गीकरण (Data Analysis & Family Intelligence)** यावर केंद्रित असल्याने, डेटाबेसमध्ये खालील सुधारणा करण्यात आल्या आहेत:

### २.१ कोअर मॉड्यूल (१ ते ३० टेबल्स)
- `districts`, `talukas`, `villages`, `wards`, `booths` (भौगोलिक डेटा).
- `citizens` (नागरिक/मतदार मास्टर टेबल).
- `families` (कुटुंब मास्टर).
- `family_relations`, `family_trees` (कौटुंबिक नातेसंबंध).

### २.२ सरकारी योजना आणि लाभ मॉड्यूल (३१ ते ५० टेबल्स)
- `government_schemes` (सरकारी योजना यादी).
- `scheme_eligibility_rules` (पात्रतेचे नियम).
- `scheme_benefits` (मिळालेले लाभ).
- `benefit_disbursements` (निधी वितरण तपशील).

### २.३ सर्वेक्षण आणि विश्लेषण मॉड्यूल (५१ ते ७० टेबल्स)
- `surveys`, `survey_questions` (सर्वेक्षण रचना).
- `survey_responses` (सर्वेक्षणाची उत्तरे).
- `booth_analytics`, `village_analytics` (डॅशबोर्ड डेटा).

### २.४ सुरक्षा आणि सिस्टम लॉग्स मॉड्यूल (७१ ते १००+ टेबल्स)
- `roles`, `permissions` (RBAC).
- `user_accounts` (वापरकर्ते).
- `audit_logs`, `api_logs`, `ai_logs` (लॉग्स).
- `import_logs` (आयात त्रुटी लॉग्स).
