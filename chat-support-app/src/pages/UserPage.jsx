import { useState } from "react";
import EmailForm from "../components/EmailForm";
import FloatingButton from "../components/FloatingButton";
import UserChat from "../components/UserChat";
import chatDatabase from "../components/chatDatabase";

export default function UserPage() {
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  const handleEmailSubmit = (email) => {
    chatDatabase.addChat(email);
    setUserEmail(email);
    setShowEmailForm(false);
    setShowChat(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* contenido normal de tu web aquí */}

      {!showEmailForm && !showChat && (
        <FloatingButton onClick={() => setShowEmailForm(true)} />
      )}

      {showEmailForm && (
        <EmailForm
          onSubmit={handleEmailSubmit}
          onClose={() => setShowEmailForm(false)}
        />
      )}

      {showChat && (
        <UserChat
          email={userEmail}
          onClose={() => {
            setShowChat(false);
            setUserEmail("");
          }}
        />
      )}
    </div>
  );
}
