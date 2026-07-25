import { useState } from "react";
import axiosInstance from "@/services/axiosInstance";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await axiosInstance.post("/admin/login", {
        email,
        password,
      });

      navigate("/admin/dashboard");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 shadow-lg rounded w-96">
        <h2 className="text-xl font-bold mb-6 text-center">Admin Login</h2>

        <input
          placeholder="Email"
          className="w-full mb-4 border px-3 py-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Password"
          type="password"
          className="w-full mb-4 border px-3 py-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-teal-700 text-white py-2 rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
}
