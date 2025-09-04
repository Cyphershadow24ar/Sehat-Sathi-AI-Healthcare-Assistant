"""FastAPI application glue: endpoints for WhatsApp webhook, voice webhook, analytics, health checks, and test endpoints."""
from dotenv import load_dotenv
load_dotenv()

import os
from fastapi import FastAPI, Request, Body, Query
from fastapi.responses import PlainTextResponse, JSONResponse, Response
from starlette.middleware.cors import CORSMiddleware

from src.nlp import intent_clf
from src.twilio_integration import make_voice_twiml_prompt, send_whatsapp
from src.scheduler import start_scheduler
from src.voice_input import capture_voice
from src.whatsapp_bot import send_whatsapp_message
from src.reminders import start_background_scheduler, send_reminder

# --------------------- Initialize App ---------------------
app = FastAPI(title="GramAarogya API")

# Enable CORS for all origins (for testing / development)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

# --------------------- Startup Event ---------------------
@app.on_event("startup")
async def startup_event():
    """Start schedulers when the app launches."""
    start_scheduler()
    start_background_scheduler()

# --------------------- Root Endpoint ---------------------
@app.get("/")
def root():
    return {"message": "FastAPI server is running!"}

# --------------------- WhatsApp Webhook ---------------------
@app.post("/whatsapp/webhook")
async def whatsapp_webhook(request: Request):
    form = await request.form()
    text = form.get("Body", "")
    from_number = form.get("From", "")
    if from_number.startswith("whatsapp:"):
        from_number = from_number.split(":", 1)[1]

    intent, conf = intent_clf.predict(text)

    # Basic routing
    if intent == "symptom_check":
        reply = "I hear you have symptoms. Do you have fever or cough? Reply yes/no."
    elif intent == "vaccine_reminder":
        reply = "Please share your name and date of birth so I can check your schedule."
    elif intent == "outbreak_query":
        reply = "Which district or pincode would you like to check?" 
    else:
        reply = "Namaste! How can I help you today?"

    # Send reply via Twilio
    try:
        send_whatsapp(from_number, reply)
    except Exception as e:
        print("send failed", e)

    return PlainTextResponse("")  # Respond 200 to Twilio

# --------------------- Voice Webhook ---------------------
@app.post("/voice/webhook")
async def voice_webhook():
    text = "Namaste. Welcome to GramAarogya. For symptom check press 1. For vaccination reminders press 2."
    twiml = make_voice_twiml_prompt(text)
    return Response(content=twiml, media_type="application/xml")

# --------------------- Analytics Endpoint ---------------------
@app.get("/analytics")
async def analytics():
    data = {
        "symptom_checks": 45,
        "vaccine_reminders_sent": 12,
        "outbreak_alerts": 3
    }
    return JSONResponse(content=data)

# --------------------- Health Check ---------------------
@app.get("/health")
async def health():
    return {"status": "ok"}

# --------------------- Test Endpoints ---------------------
@app.get("/test-endpoint")
async def test_endpoint(name: str = "Guest"):
    """
    Test GET endpoint with query parameter 'name'.
    Example: /test-endpoint?name=Sweta
    """
    return {"message": f"Hello, {name}! Your GET endpoint is working."}

@app.post("/test-endpoint-json")
async def test_endpoint_json(payload: dict = Body(...)):
    """
    Test POST endpoint with JSON payload.
    Example JSON: {"text": "Hello FastAPI"}
    """
    text = payload.get("text", "No text provided")
    return {"message": f"Received your POST data: {text}"}

# --------------------- Voice Query Endpoint ---------------------
@app.get("/voice-query")
def voice_query():
    """
    Capture voice input in Hindi (or any other language) and translate to English.
    """
    result = capture_voice("hi-IN")  # or dynamically choose language later
    return {"recognized": result}

# --------------------- Send WhatsApp Message Endpoint ---------------------
@app.get("/send-whatsapp")
@app.post("/send-whatsapp")
def send_message(
    to: str = Query(None),
    body: str = Query(None)
):
    if not to or not body:
        return {"error": "Please provide 'to' and 'body' parameters"}
    msg_id = send_whatsapp_message(to, body)
    return {"status": "sent", "id": msg_id}

# --------------------- Reminder Test Endpoint ---------------------
@app.get("/test-reminder")
def test_reminder():
    """
    Trigger reminder immediately (for testing).
    """
    result = send_reminder()
    return {"status": "Reminder triggered", "result": result}


# --------------------- End of File ---------------------
