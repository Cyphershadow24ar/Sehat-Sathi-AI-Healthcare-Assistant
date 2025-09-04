import streamlit as st
import pandas as pd
import sqlite3
import altair as alt

DB_PATH = "data/healthbot.db"

def load_data():
    conn = sqlite3.connect(DB_PATH)
    df = pd.read_sql_query("SELECT * FROM messages", conn)
    conn.close()
    return df

def show_dashboard():
    st.title("📊 HealthBot Analytics Dashboard")

    df = load_data()

    if df.empty:
        st.warning("No data found in messages table yet!")
        return

    # Show preview
    st.subheader("📌 Recent Messages")
    st.dataframe(df.tail(10))

    # --- Queries by Intent ---
    if "intent" in df.columns:
        st.subheader("📊 Queries by Intent")
        intent_counts = df["intent"].value_counts().reset_index()
        intent_counts.columns = ["intent", "count"]

        chart = (
            alt.Chart(intent_counts)
            .mark_bar()
            .encode(
                x=alt.X("intent:N", title="Intent"),
                y=alt.Y("count:Q", title="Count"),
                tooltip=["intent", "count"]
            )
        )
        st.altair_chart(chart, use_container_width=True)

    # --- Top Users ---
    if "user_phone" in df.columns:
        st.subheader("📱 Top Users by Message Count")
        user_counts = df["user_phone"].value_counts().reset_index()
        user_counts.columns = ["user_phone", "count"]

        chart = (
            alt.Chart(user_counts)
            .mark_bar()
            .encode(
                x=alt.X("user_phone:N", title="User Phone"),
                y=alt.Y("count:Q", title="Messages Sent"),
                tooltip=["user_phone", "count"]
            )
        )
        st.altair_chart(chart, use_container_width=True)

if __name__ == "__main__":
    show_dashboard()

