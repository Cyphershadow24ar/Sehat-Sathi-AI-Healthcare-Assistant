import React, { useState } from "react";
import { sendNLP } from "../apis/api";

function ChatBox() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");

  const handleSend = async () => {
    if (!input.trim()) return;
    try {
      const res = await sendNLP(input);
      setResponse(res.data.response);
    } catch (err) {
      console.error("NLP Error:", err);
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg mb-6">
      <h2 className="text-xl font-bold mb-3 text-green-700">💬 AI Chat</h2>
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border p-2 rounded-lg"
          placeholder="Ask me anything..."
        />
        <button
          onClick={handleSend}
          className="bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          Send
        </button>
      </div>
      {response && <p className="mt-4 text-gray-700">🤖 {response}</p>}
    </div>
  );
}

export default ChatBox;
