import React, { useState } from "react";
import { setReminder } from "../apis/api";

function Reminders() {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  const [status, setStatus] = useState("");

  const handleReminder = async () => {
    if (!title || !time) return;
    try {
      const res = await setReminder({ title, time });
      setStatus(res.data.message);
      setTitle("");
      setTime("");
    } catch (err) {
      console.error("Reminder Error:", err);
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg mb-6">
      <h2 className="text-xl font-bold mb-3 text-blue-700">⏰ Reminders</h2>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 rounded-lg w-full mb-2"
        placeholder="Reminder title"
      />
      <input
        type="datetime-local"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        className="border p-2 rounded-lg w-full mb-2"
      />
      <button
        onClick={handleReminder}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full"
      >
        Add Reminder
      </button>
      {status && <p className="mt-3 text-green-700">{status}</p>}
    </div>
  );
}

export default Reminders;
