"""
Background scheduler for vaccination reminders & outbreak alerts.
Runs periodic jobs using APScheduler.
"""

from apscheduler.schedulers.background import BackgroundScheduler
from datetime import datetime
from sqlalchemy import select
from src.db import engine, users
from src.twilio_integration import send_whatsapp

# Create global scheduler
scheduler = BackgroundScheduler()

def send_due_vaccine_reminders():
    """Check DB and send reminders for due vaccines."""
    print("⏰ Running vaccine reminder job...")

    try:
        with engine.connect() as conn:
            q = select([users]).where(users.c.next_vaccine_date != None)
            rows = conn.execute(q).fetchall()

            for r in rows:
                if r.next_vaccine_date and r.next_vaccine_date.date() <= datetime.utcnow().date():
                    try:
                        send_whatsapp(
                            r.phone,
                            f"Hello {r.name or ''}, your vaccine is due. Please visit your nearest health center."
                        )
                        print(f"✅ Reminder sent to {r.phone}")
                    except Exception as e:
                        print(f"❌ Failed to send to {r.phone}: {e}")

    except Exception as db_error:
        print(f"❌ DB error in vaccine reminder job: {db_error}")

def start_scheduler():
    """Start the background scheduler with all jobs."""
    scheduler.add_job(send_due_vaccine_reminders, "interval", minutes=15, id="vaccine_reminders")
    scheduler.start()
    print("✅ APScheduler started with vaccine reminder job (every 15 minutes)")
