import { Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import chatDatabase from "./chatDatabase";

export default function UserChat({ email, onClose }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const chat = chatDatabase.getChat(email);
    if (chat) setMessages(chat.messages);

    const interval = setInterval(() => {
      const c = chatDatabase.getChat(email);
      if (c) setMessages([...c.messages]);
    }, 500);

    return () => clearInterval(interval);
  }, [email]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = () => {
    if (!message.trim()) return;

    chatDatabase.addMessage(email, {
      text: message,
      isAdmin: false,
    });

    setMessage("");
    setMessages([...chatDatabase.getChat(email).messages]);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-lg shadow-2xl z-50 flex flex-col">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4 flex justify-between items-center rounded-t-lg">
        <div>
          <h3 className="font-semibold">Chat de Soporte</h3>
          <p className="text-xs opacity-90">{email}</p>
        </div>
        <button onClick={onClose} className="hover:bg-blue-700 rounded p-1">
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-8">
            <p>¡Hola! ¿En qué podemos ayudarte?</p>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`mb-3 flex ${
              msg.isAdmin ? "justify-start" : "justify-end"
            }`}
          >
            <div
              className={`max-w-[70%] px-4 py-2 rounded-lg ${
                msg.isAdmin
                  ? "bg-gray-200 text-gray-800"
                  : "bg-blue-600 text-white"
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              <p
                className={`text-xs mt-1 ${
                  msg.isAdmin ? "text-gray-500" : "text-blue-100"
                }`}
              >
                {new Date(msg.timestamp).toLocaleTimeString("es-ES", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t bg-white rounded-b-lg">
        <div className="flex gap-2">
          <input
            type="text"
            value={message}
            onKeyPress={handleKeyPress}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Escribe tu mensaje..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg 
                       focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
          <button
            onClick={handleSubmit}
            className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
