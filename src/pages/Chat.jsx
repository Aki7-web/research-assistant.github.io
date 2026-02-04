import { useState } from "react";

function Chat() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = () => {
    if (!message) return;

    setChat([
      ...chat,
      { type: "user", text: message },
      { type: "ai", text: "This is a dummy AI response explaining your question." }
    ]);

    setMessage("");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">Ask AI</h1>

      <div className="bg-white p-4 rounded-xl shadow h-96 overflow-y-auto">
        {chat.map((c, index) => (
          <div
            key={index}
            className={`mb-2 p-2 rounded ${
              c.type === "user"
                ? "bg-indigo-100 text-right"
                : "bg-gray-200"
            }`}
          >
            {c.text}
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 p-2 rounded border"
          placeholder="Ask something..."
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-indigo-600 text-white rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;
