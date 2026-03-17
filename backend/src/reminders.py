"""
Reminders module with WhatsApp (Twilio) integration + scheduler.
"""

from twilio.rest import Client
import os
import schedule
import time
import threading
import datetime

# In-memory store for reminders
reminders = []

# ---------------- WhatsApp Sender ----------------
def send_reminder(user="guest", message="⏰ Test reminder from GramAarogya!"):
    print("🚀 send_reminder() called")

    try:
        account_sid = os.getenv("TWILIO_ACCOUNT_SID")
        auth_token = os.getenv("TWILIO_AUTH_TOKEN")
        whatsapp_from = os.getenv("TWILIO_WHATSAPP_FROM")  # e.g. "whatsapp:+14155238886"
        to_number = os.getenv("TWILIO_PHONE_NUMBER")       # e.g. "+91XXXXXXXXXX"

        if not all([account_sid, auth_token, whatsapp_from, to_number]):
            raise ValueError("❌ Missing Twilio environment variables!")

        client = Client(account_sid, auth_token)
        msg = client.messages.create(
            from_=whatsapp_from,
            body=f"⏰ Reminder for {user}: {message}",
            to=f"whatsapp:{to_number}"
        )

        print(f"✅ WhatsApp reminder sent, SID={msg.sid}")
        return {"status": "success", "sid": msg.sid}

    except Exception as e:
        print(f"❌ ERROR in send_reminder: {e}")
        return {"status": "failed", "error": str(e)}

# ---------------- Reminder Management ----------------
def add_reminder(user: str, message: str, minutes_from_now: int):
    """Schedule a reminder after X minutes."""
    time_obj = datetime.datetime.now() + datetime.timedelta(minutes=minutes_from_now)
    reminders.append({"user": user, "message": message, "time": time_obj})

    # Schedule job
    schedule.every().day.at(time_obj.strftime("%H:%M")).do(send_reminder, user, message)

    return f"Reminder set for {user}: '{message}' at {time_obj.strftime('%H:%M:%S')}"

def get_reminders():
    """Return all reminders."""
    return reminders

# ---------------- Scheduler Loop ----------------
def run_scheduler():
    print("📅 Scheduler started... waiting for jobs")
    while True:
        schedule.run_pending()
        time.sleep(1)

def start_background_scheduler():
    thread = threading.Thread(target=run_scheduler, daemon=True)
    thread.start()
    print("✅ Background scheduler thread started")
