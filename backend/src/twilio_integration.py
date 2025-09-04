#"""Twilio helper functions for WhatsApp messages and voice responses."""
import os
from twilio.rest import Client
from twilio.twiml.messaging_response import MessagingResponse
from twilio.twiml.voice_response import VoiceResponse

TWILIO_SID = os.getenv('TWILIO_ACCOUNT_SID')
TWILIO_TOKEN = os.getenv('TWILIO_AUTH_TOKEN')
WHATSAPP_FROM = os.getenv('TWILIO_WHATSAPP_FROM')
TWILIO_PHONE_NUMBER = os.getenv('TWILIO_PHONE_NUMBER')

client = Client(TWILIO_SID, TWILIO_TOKEN) if TWILIO_SID and TWILIO_TOKEN else None


def send_whatsapp(to_number, body):
    if not client:
        raise RuntimeError('Twilio client not configured')
    msg = client.messages.create(
        from_=WHATSAPP_FROM,
        body=body,
        to=f'whatsapp:{to_number}'
    )
    return msg.sid


def make_voice_twiml_prompt(text):
    resp = VoiceResponse()
    resp.say(text, voice='alice', language='en-IN')
    return str(resp)