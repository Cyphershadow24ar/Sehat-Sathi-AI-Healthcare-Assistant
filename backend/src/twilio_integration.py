"""
Twilio helper functions for WhatsApp messages and voice responses.
"""

import os
from twilio.rest import Client
from twilio.twiml.voice_response import VoiceResponse

# 🔹 Load environment variables
TWILIO_SID = os.getenv("TWILIO_ACCOUNT_SID")
TWILIO_TOKEN = os.getenv("TWILIO_AUTH_TOKEN")
WHATSAPP_FROM = os.getenv("TWILIO_WHATSAPP_FROM")  # e.g. "whatsapp:+14155238886"
TWILIO_PHONE_NUMBER = os.getenv("TWILIO_PHONE_NUMBER")  # e.g. "+1234567890"

# 🔹 Initialize client only if SID + TOKEN exist
client = None
if TWILIO_SID and TWILIO_TOKEN:
    try:
        client = Client(TWILIO_SID, TWILIO_TOKEN)
        print("✅ Twilio client initialized")
    except Exception as e:
        print(f"❌ Failed to initialize Twilio client: {e}")
else:
    print("⚠️ Twilio SID/TOKEN not set. WhatsApp/Voice features will not work.")


def send_whatsapp(to_number: str, body: str) -> str:
    """
    Send a WhatsApp message using Twilio API.
    :param to_number: Recipient phone number (without whatsapp: prefix)
    :param body: Text message
    :return: Twilio Message SID
    """
    if not client:
        raise RuntimeError("Twilio client not configured")

    try:
        msg = client.messages.create(
            from_=WHATSAPP_FROM,
            body=body,
            to=f"whatsapp:{to_number}"
        )
        print(f"✅ WhatsApp message sent to {to_number}, SID={msg.sid}")
        return msg.sid
    except Exception as e:
        print(f"❌ Failed to send WhatsApp message: {e}")
        raise


def make_voice_twiml_prompt(text: str, lang: str = "en-IN") -> str:
    """
    Create TwiML response for voice calls.
    :param text: Text to say
    :param lang: Language code (default en-IN)
    :return: TwiML XML as string
    """
    resp = VoiceResponse()
    resp.say(text, voice="alice", language=lang)
    return str(resp)
