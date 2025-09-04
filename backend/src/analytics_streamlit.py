#"""Simple Streamlit dashboard for local analytics demonstration."""
import streamlit as st
import requests

st.title('SIH HealthBot - Analytics')
resp = requests.get('http://localhost:8000/analytics')
if resp.ok:
    data = resp.json()
    st.metric('Symptom checks', data.get('symptom_checks', 0))
    st.metric('Vaccines sent', data.get('vaccine_reminders_sent', 0))
    st.metric('Outbreak alerts', data.get('outbreak_alerts', 0))
else:
    st.error('Could not fetch analytics. Is the API running?')
