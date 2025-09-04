from twilio.rest import Client
import os
import schedule
import time
import threading
import datetime

def send_reminder():
    print("🚀 send_reminder() called")  # Debug log

    try:
        account_sid = os.getenv("TWILIO_ACCOUNT_SID")
        auth_token = os.getenv("TWILIO_AUTH_TOKEN")
        whatsapp_from = os.getenv("TWILIO_WHATSAPP_FROM")
        to_number = os.getenv("TWILIO_PHONE_NUMBER")  # 👈 Make sure this is set in .env

        print(f"Using SID={account_sid}, From={whatsapp_from}, To={to_number}")

        client = Client(account_sid, auth_token)
        message = client.messages.create(
            from_=whatsapp_from,
            body="⏰ This is your GramAarogya test reminder!",
            to=f"whatsapp:{to_number}"
        )

        print(f"✅ Reminder sent, Message SID={message.sid}")
        return {"status": "success", "sid": message.sid}

    except Exception as e:
        print(f"❌ ERROR in send_reminder: {e}")
        return {"status": "failed", "error": str(e)}


# ---------------- Scheduler Functions ----------------

def run_scheduler():
    # Schedule reminder every day at 10:00 (change to test with +1 minute if needed)
    # schedule.every().day.at("10:00").do(send_reminder)


    # schedule job at current time + 1 min
    now = datetime.datetime.now() + datetime.timedelta(minutes=1)
    schedule.every().day.at(now.strftime("%H:%M")).do(send_reminder)
    print(f"⏰ Reminder scheduled at {now.strftime('%H:%M')}")



    print("📅 Scheduler started... waiting for jobs")
    while True:
        schedule.run_pending()
        time.sleep(1)


def start_background_scheduler():
    thread = threading.Thread(target=run_scheduler, daemon=True)
    thread.start()
    print("✅ Background scheduler thread started")

