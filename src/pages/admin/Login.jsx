import { useState } from "react";
import { Mail, Lock } from "lucide-react";
import { adminData } from "../../data/user.data";

export default function Login({ onSuccess, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === adminData.email && password === adminData.password) {
      localStorage.setItem("isAdmin", "true");
      onSuccess();
    } else {
      alert("Invalid Admin Credentials ❌");
    }
  };


  

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-start pt-24 z-50">
      <div className="bg-white w-[90%] max-w-md rounded-2xl shadow-2xl p-6 relative">
        <button onClick={onClose} className="absolute top-3 right-4 text-gray-500 text-lg">
          ✕
        </button>

        <h2 className="text-xl font-bold text-center text-slate-800 mb-4">
          Admin Login
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="flex items-center border rounded-xl px-3 py-2">
            <Mail size={16} className="mr-2 text-gray-400" />
            <input
              type="email"
              placeholder="Admin Email"
              className="w-full outline-none text-slate-800"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="flex items-center border rounded-xl px-3 py-2">
            <Lock size={16} className="mr-2 text-gray-400" />
            <input
              type="password"
              placeholder="Password"
              className="w-full outline-none text-slate-800"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-2 rounded-xl font-semibold"
          >
            Login as Admin
          </button>
        </form>
      </div>
    </div>
  );
}
