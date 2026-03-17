import axios from "axios";

const BASE_URL = "http://localhost:8000";

export const chatAPI = async (text) => {
  const res = await axios.post(`${BASE_URL}/chat`, { text });
  return res.data.response;
};

export const getRemindersAPI = async (userId) => {
  const res = await axios.get(`${BASE_URL}/reminders/${userId}`);
  return res.data.reminders;
};

export const addReminderAPI = async (reminder) => {
  const res = await axios.post(`${BASE_URL}/reminders`, reminder);
  return res.data.status;
};

export const sendVoiceAPI = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  const res = await axios.post(`${BASE_URL}/voice-input`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const sendWhatsAppAPI = async (to, text) => {
  const res = await axios.post(`${BASE_URL}/send-whatsapp`, { to, text });
  return res.data.status;
};

export const getAnalyticsAPI = async () => {
  const res = await axios.get(`${BASE_URL}/analytics`);
  return res.data.analytics;
};
