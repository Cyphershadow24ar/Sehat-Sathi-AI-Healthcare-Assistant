from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google.genai.types import GenerateContentConfig, HttpOptions

# Import your modules
from src import nlp
from src import reminders
# from src import whatsapp_bot

from google import genai


app = FastAPI(title="SehatSathi Backend")

# -----------------------------
# Allow frontend (CORS)
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite dev server
    allow_methods=["*"],
    allow_headers=["*"]
)

# -----------------------------
# Models
# -----------------------------
class Message(BaseModel):
    text: str

class Reminder(BaseModel):
    user_id: int
    title: str
    time: str  # ISO format datetime
    description: str = ""

class WhatsAppMessage(BaseModel):
    to: str
    text: str

# -----------------------------
# Health Check
# -----------------------------
@app.get("/test-endpoint")
async def test():
    return {"message": "Backend is running!"}

# -----------------------------
# NLP / Chat
# -----------------------------
@app.post("/chat")
async def chat(message: Message):
    try:
        client = genai.Client(api_key="AIzaSyCxWPjRszVkZmtvl1DtJhOjOyvo6o33NQg")

        response = client.models.generate_content(
            model="gemini-2.5-flash", contents=message.text, 
             config = GenerateContentConfig(
                system_instruction = [
                    "You are a very proffesional and experienced HEalth Instructor and Doctor.",
                    "Make sure your answers and precise and too the point.",
                    "if you feel you want to know more about the user, then questions",
                    "if you infer that the contents are actually answers of what you asked then move forward appropriatlly",
                    "make sure you follow the instructions properly"
                ]
            ),  
        )  # wrapper in nlp.py
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# -----------------------------
# Reminders (⚠ implement add/get in reminders.py if not present)
# -----------------------------
@app.post("/reminders")
async def add_reminder(reminder: Reminder):
    try:
        reminders.add_reminder(reminder.dict())
        return {"status": "Reminder added"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/reminders/{user_id}")
async def get_user_reminders(user_id: int):
    try:
        data = reminders.get_reminders_for_user(user_id)
        return {"reminders": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# -----------------------------
# Voice Input

# -----------------------------
# WhatsApp Integration
# -----------------------------

# -----------------------------
# Analytics
# -----------------------------

# -----------------------------
# Scheduler
# -----------------------------

# -----------------------------
# Run app
# -----------------------------
# uvicorn main:app --reload
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="localhost", port=8000, reload=True)

