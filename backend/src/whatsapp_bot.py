from fastapi import FastAPI
from whatsapp_bot import send_whatsapp_message

app = FastAPI()

@app.post("/send-whatsapp/")
def send_whatsapp(to: str, body: str):
    """
    API endpoint to send WhatsApp message.
    Frontend can call this with recipient + message.
    """
    return send_whatsapp_message(to, body)
