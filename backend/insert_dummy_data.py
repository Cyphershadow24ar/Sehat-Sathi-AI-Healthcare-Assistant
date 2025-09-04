import sqlite3
from datetime import datetime

conn = sqlite3.connect("data/healthbot.db")
cursor = conn.cursor()

# Insert some sample messages
sample_data = [
    ("+917667378743", "outbreak_query", "What are dengue symptoms?", datetime.now().isoformat()),
    ("+917667378743", "vaccine_reminder", "Send me a vaccine reminder", datetime.now().isoformat()),
    ("+917667378743", "symptom_check", "I have fever and headache", datetime.now().isoformat()),
    ("+917667378743", "outbreak_query", "Any malaria cases near me?", datetime.now().isoformat()),
]

cursor.executemany(
    "INSERT INTO messages (user_phone, intent, raw_text, created_at) VALUES (?, ?, ?, ?)",
    sample_data
)

conn.commit()
conn.close()

print("✅ Dummy data inserted into messages table")
