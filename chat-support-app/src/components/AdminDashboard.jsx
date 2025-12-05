import { MessageCircle, Send, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import chatDatabase from "./chatDatabase";

export default function AdminDashboard() {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setChats([...chatDatabase.getChats()]); // actualiza la lista de chats

      if (selectedChat) {
        const updatedChat = chatDatabase.getChat(selectedChat);
        if (updatedChat) {
          // Fuerza render del chat seleccionado
          setChats((prev) => [...prev]);
        }
      }
    }, 500);

    return () => clearInterval(interval);
  }, [selectedChat]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedChat, chats]);

  /*useEffect(() => {
    const interval = setInterval(() => {
      setChats(chatDatabase.getChats());
    }, 500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedChat]);*/

  const handleSelectChat = (email) => {
    setSelectedChat(email);
    chatDatabase.markAsRead(email);
  };

  const handleSendMessage = () => {
    if (!message.trim() || !selectedChat) return;

    chatDatabase.addMessage(selectedChat, {
      text: message,
      isAdmin: true,
    });

    setMessage("");
  };

  const currentChat = selectedChat ? chatDatabase.getChat(selectedChat) : null;

  return (
    <div className="h-screen flex bg-gray-100">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r flex flex-col">
        <div className="p-4 bg-blue-600 text-white flex items-center gap-2">
          <Users size={24} />
          <h2 className="text-xl font-bold">Panel de Administración</h2>
        </div>

        <div className="flex-1 overflow-y-auto">
          {chats.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              No hay chats activos
            </div>
          ) : (
            chats.map((chat) => (
              <div
                key={chat.email}
                onClick={() => handleSelectChat(chat.email)}
                className={`p-4 border-b cursor-pointer 
                             ${
                               selectedChat === chat.email
                                 ? "bg-blue-50"
                                 : "hover:bg-gray-50"
                             }`}
              >
                <p className="font-semibold">{chat.email}</p>

                {chat.messages.length > 0 && (
                  <p className="text-sm text-gray-600 truncate mt-1">
                    {chat.messages.at(-1).text}
                  </p>
                )}

                {chat.unread > 0 && (
                  <span className="bg-blue-600 text-white text-xs rounded-full px-2 py-1">
                    {chat.unread}
                  </span>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Chat Window */}
      <div className="flex-1 flex flex-col">
        {currentChat ? (
          <>
            <div className="p-4 bg-white border-b">
              <h3 className="font-semibold text-lg">{selectedChat}</h3>
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
              {currentChat.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`mb-4 flex ${
                    msg.isAdmin ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[60%] px-4 py-3 rounded-lg ${
                      msg.isAdmin
                        ? "bg-blue-600 text-white"
                        : "bg-white border text-gray-800"
                    }`}
                  >
                    <p>{msg.text}</p>
                  </div>
                </div>
              ))}

              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-white border-t">
              <div className="flex gap-2">
                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Escribe tu respuesta..."
                  className="flex-1 px-4 py-2 border rounded-lg"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <MessageCircle size={64} className="opacity-50 mb-4" />
            <p>Selecciona un chat para comenzar</p>
          </div>
        )}
      </div>
    </div>
  );
}
