import React, { useState } from "react";
import { sendWhatsApp } from "../apis/api";

function WhatsApp() {
  const [to, setTo] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSend = async () => {
    if (!to || !message) return;
    try {
      const res = await sendWhatsApp({ to, message });
      setStatus(`Message sent to ${to}`);
      setTo("");
      setMessage("");
    } catch (err) {
      console.error("WhatsApp Error:", err);
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg mb-6">
      <h2 className="text-xl font-bold mb-3 text-green-700">📲 WhatsApp Bot</h2>
      <input
        value={to}
        onChange={(e) => setTo(e.target.value)}
        className="border p-2 rounded-lg w-full mb-2"
        placeholder="Recipient number"
      />
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="border p-2 rounded-lg w-full mb-2"
        placeholder="Type your message..."
      />
      <button
        onClick={handleSend}
        className="bg-green-600 text-white px-4 py-2 rounded-lg w-full"
      >
        Send Message
      </button>
      {status && <p className="mt-3 text-blue-700">{status}</p>}
    </div>
  );
}

export default WhatsApp;
