import sqlite3

conn = sqlite3.connect("data/healthbot.db")
cursor = conn.cursor()

# Show tables
cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
tables = cursor.fetchall()
print("📂 Tables:", tables)

# Show schema of messages table
print("\n📌 Schema for messages table:")
cursor.execute("PRAGMA table_info(messages);")
for col in cursor.fetchall():
    print(col)

# Preview some rows
print("\n🔎 Sample rows:")
rows = cursor.execute("SELECT * FROM messages LIMIT 5;").fetchall()
for row in rows:
    print(row)

conn.close()

