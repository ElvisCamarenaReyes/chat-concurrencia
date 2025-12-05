import { X } from "lucide-react";
import { useState } from "react";

export default function EmailForm({ onSubmit, onClose }) {
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    if (email.trim()) onSubmit(email.trim());
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="fixed bottom-6 right-6 w-80 bg-white rounded-lg shadow-2xl z-50 overflow-hidden">
      <div className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <h3 className="font-semibold">Iniciar Chat</h3>
        <button onClick={onClose} className="hover:bg-blue-700 rounded p-1">
          <X size={20} />
        </button>
      </div>

      <div className="p-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Ingresa tu correo electrónico
        </label>
        <input
          type="email"
          value={email}
          onKeyPress={handleKeyPress}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@email.com"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg 
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          autoFocus
        />

        <button
          onClick={handleSubmit}
          className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors"
        >
          Continuar
        </button>
      </div>
    </div>
  );
}
