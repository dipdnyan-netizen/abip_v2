@echo off
echo ===================================================
echo   ABIP V2 (मराठी नागरिक विश्लेषण) - सुरू होत आहे...
echo ===================================================
cd backend
if not exist venv (
    echo [१/३] Python Virtual Environment तयार करत आहे...
    python -m venv venv
)
echo [२/३] आवश्यक पॅकेजेस तपासत / इन्स्टॉल करत आहे...
.\venv\Scripts\pip install fastapi uvicorn pydantic
echo [३/३] स्थानिक सर्व्हर सुरू करत आहे...
start http://localhost:8000
.\venv\Scripts\uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
pause
