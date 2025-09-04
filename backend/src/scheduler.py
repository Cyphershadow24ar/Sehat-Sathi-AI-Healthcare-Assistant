"""Background scheduler that sends vaccination reminders and outbreak alerts.
Uses APScheduler to run periodic jobs."""
from apscheduler.schedulers.background import BackgroundScheduler
from datetime import datetime
from src.db import engine, users
from sqlalchemy import select
from src.twilio_integration import send_whatsapp

scheduler = BackgroundScheduler()


def send_due_vaccine_reminders():
    # very small example; for production use more robust queries
    with engine.connect() as conn:
        q = select([users]).where(users.c.next_vaccine_date != None)
        rows = conn.execute(q).fetchall()
        for r in rows:
            if r.next_vaccine_date and r.next_vaccine_date.date() <= datetime.utcnow().date():
                try:
                    send_whatsapp(r.phone, f"Hello {r.name or ''}, your vaccine is due. Please visit your nearest center.")
                except Exception as e:
                    print('failed to send', e)


def start_scheduler():
    scheduler.add_job(send_due_vaccine_reminders, 'interval', minutes=15, id='vaccine_reminders')
    scheduler.start()