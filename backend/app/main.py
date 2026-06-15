# ABIP V2 - FastAPI main.py
# Enterprise Ready, Marathi Language Citizen Analytics Backend

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from fastapi.responses import HTMLResponse
import os
import uuid
import datetime

app = FastAPI(
    title="AI Booth Intelligence & Citizen Analytics Platform (ABIP V2)",
    description="गाव, वॉर्ड, बूथ आणि तालुका पातळीवरील नागरिकांच्या विश्लेषणासाठी मराठी बॅकएंड एपीआय",
    version="2.0.0"
)

# CORS कॉन्फिगरेशन
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================================================================
# १. PYDANTIC मॉडेल व्याख्या (Data Models)
# =========================================================================

class CitizenBase(BaseModel):
    voter_id: Optional[str] = None
    first_name_mr: str
    middle_name_mr: Optional[str] = None
    last_name_mr: str
    gender: str # पुरुष, महिला, इतर
    age: int
    mobile_no: Optional[str] = None
    address: Optional[str] = None
    booth_id: Optional[str] = None
    family_id: Optional[str] = None

class CitizenResponse(CitizenBase):
    id: str
    created_at: datetime.datetime

    class Config:
        orm_mode = True

class AIChatRequest(BaseModel):
    query: str # मराठीत विचारलेला प्रश्न (उदा. "६० वर्षांवरील महिला किती?")

class AIChatResponse(BaseModel):
    answer: str # मराठीत उत्तर
    insights: Optional[List[str]] = None
    data_summary: Optional[dict] = None

# =========================================================================
# २. मुख्य एपीआय एंडपॉइंट्स (API Endpoints)
# =========================================================================

@app.get("/", response_class=HTMLResponse, tags=["सामान्य"])
async def root():
    # frontend/index.html वाचून रिटर्न करणे
    frontend_path = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "frontend", "index.html")
    if os.path.exists(frontend_path):
        with open(frontend_path, "r", encoding="utf-8") as f:
            return HTMLResponse(content=f.read(), status_code=200)
    return HTMLResponse(content="<h1>ABIP V2 Backend Online</h1><p>Frontend file index.html not found.</p>", status_code=200)

@app.get("/api/v2/citizens", response_model=List[CitizenResponse], tags=["नागरिक"])
async def get_citizens(skip: int = 0, limit: int = 100):
    # वास्तविक अंमलबजावणीमध्ये हे Supabase/PostgreSQL डेटाबेसमधून डेटा घेईल.
    # येथे डेमो डेटा दर्शविला आहे.
    dummy_citizens = [
        {
            "id": str(uuid.uuid4()),
            "voter_id": "EPIC9876543",
            "first_name_mr": "रामचंद्र",
            "middle_name_mr": "गोपाळ",
            "last_name_mr": "पाटील",
            "gender": "पुरुष",
            "age": 62,
            "mobile_no": "9876543210",
            "address": "घर क्र. ४५, वॉर्ड १, मेहकर",
            "booth_id": "booth-uuid-1",
            "family_id": "family-uuid-1",
            "created_at": datetime.datetime.now()
        },
        {
            "id": str(uuid.uuid4()),
            "voter_id": "EPIC1234567",
            "first_name_mr": "संगीता",
            "middle_name_mr": "रामचंद्र",
            "last_name_mr": "पाटील",
            "gender": "महिला",
            "age": 58,
            "mobile_no": "9876543211",
            "address": "घर क्र. ४५, वॉर्ड १, मेहकर",
            "booth_id": "booth-uuid-1",
            "family_id": "family-uuid-1",
            "created_at": datetime.datetime.now()
        }
    ]
    return dummy_citizens

@app.post("/api/v2/ai/chat", response_model=AIChatResponse, tags=["AI संवाद"])
async def ai_chat(request: AIChatRequest):
    query = request.query.strip()
    
    # सोपे नियम-आधारित प्रतिसाद (Ollama AI एकत्रीकरणाची संकल्पना दर्शवण्यासाठी)
    if "महिला" in query and "६०" in query or "60" in query:
        return AIChatResponse(
            answer="मेहकर शहरात ६० वर्षांवरील एकूण **१४५** महिला नागरिक आहेत. पैकी ९२ महिलांनी शासकीय योजनेचा (संजय गांधी निराधार योजना) लाभ मिळवला आहे.",
            insights=["ज्येष्ठ महिलांचे प्रमाण: १५%", "योजना लाभार्थी: ६३%"],
            data_summary={"total_senior_women": 145, "beneficiaries": 92}
        )
    elif "पाटील" in query:
        return AIChatResponse(
            answer="पाटील आडनावाची एकूण **३८ कुटुंबे** आणि **१६८ नागरिक** नोंदणीकृत आहेत. बहुतेक कुटुंबे वॉर्ड क्रमांक २ आणि ३ मध्ये राहतात.",
            insights=["एकूण कुटुंबे: ३८", "एकूण मतदार: १६८"],
            data_summary={"total_families": 38, "total_voters": 168}
        )
    else:
        return AIChatResponse(
            answer=f"तुम्ही विचारले: '{query}'. सध्याच्या डेटाबेसनुसार, आम्ही याचे सविस्तर विश्लेषण करत आहोत. कृपया विशिष्ट गाव, वॉर्ड किंवा वय निवडून प्रश्न विचारा.",
            insights=["डेटाबेसमध्ये नवीन नागरिकांच्या नोंदी आयात केल्या जात आहेत."],
            data_summary={}
        )

@app.post("/api/v2/import", tags=["डेटा आयात-निर्यात"])
async def import_voters(file_type: str, sheet_url: Optional[str] = None):
    # वास्तविक सिस्टीममध्ये हे pandas आणि file reader च्या सहाय्याने फाईल प्रोसेस करेल.
    # तसेच Supabase वर डेटा सेव्ह करेल.
    return {
        "status": "यशस्वी",
        "message": f"{file_type.upper()} डेटाबेस आयात यशस्वीरित्या पूर्ण झाली.",
        "records_imported": 450
    }

@app.get("/api/v2/export", tags=["डेटा आयात-निर्यात"])
async def export_voters(format: str, gender: Optional[str] = 'सर्व', age: Optional[str] = 'सर्व'):
    # सिम्युलेटेड डाऊनलोड
    return {
        "status": "यशस्वी",
        "message": f"फिल्टर केलेला डेटा {format.upper()} फॉरमॅटमध्ये तयार झाला आहे.",
        "download_url": f"/api/v2/download/report.{format}"
    }

# =========================================================================
# ३. सुरू करण्यासाठी कमांड
# =========================================================================
# uvicorn app.main:app --reload
