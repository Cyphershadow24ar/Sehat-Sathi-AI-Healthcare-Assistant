import React, { useState } from "react";
import { sendVoice } from "../apis/api";

function VoiceInput() {
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");

  const handleUpload = async () => {
    if (!file) return;
    try {
      const res = await sendVoice(file);
      setText(res.data.text);
    } catch (err) {
      console.error("Voice Error:", err);
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg mb-6">
      <h2 className="text-xl font-bold mb-3 text-purple-700">🎙 Voice Input</h2>
      <input
        type="file"
        accept="audio/*"
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-3"
      />
      <button
        onClick={handleUpload}
        className="bg-purple-600 text-white px-4 py-2 rounded-lg"
      >
        Upload & Convert
      </button>
      {text && <p className="mt-4 text-gray-700">📝 {text}</p>}
    </div>
  );
}

export default VoiceInput;
