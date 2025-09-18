import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

interface LoginFormProps {
  switchToSignup: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ switchToSignup }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const validateEmail = (mail: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail);

  const handleLogin = () => {
    setMessage("");

    if (!email || !password) {
      setMessage("❌ Please enter email and password.");
      return;
    }

    if (!validateEmail(email)) {
      setMessage("❌ Invalid email address.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find((u: any) => u.email === email && u.password === password);

    if (user) {
      // ✅ Save current user session
      localStorage.setItem("currentUser", JSON.stringify(user));
      setMessage(`✅ Welcome back, ${user.username || "User"}!`);

      // ⬇ Role-based redirect
      setTimeout(() => {
        if (user.role === "admin") {
          navigate("/admin"); // Admin page
        } else {
          navigate("/dashboard"); // Normal user dashboard
        }
      }, 800);
    } else {
      setMessage("❌ Invalid email or password.");
    }
  };

  return (
    <div className="rounded-2xl bg-white shadow-xl p-8 space-y-6 min-h-[360px] flex flex-col justify-between">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 text-center">Welcome Back</h2>
        <p className="mt-2 text-sm text-gray-600 text-center">
          Don’t have an account?{" "}
          <span onClick={switchToSignup} className="font-medium text-[#a91259] cursor-pointer hover:opacity-80">
            Sign up
          </span>
        </p>
      </div>

      <div className="space-y-4">
        <input
          type="email"
          placeholder="you@example.com"
          className="w-full rounded-md border border-[#a91259] px-3 py-2 focus:border-[#a91259] focus:ring-[#a91259] outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="••••••••"
          className="w-full rounded-md border border-[#a91259] px-3 py-2 focus:border-[#a91259] focus:ring-[#a91259] outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {message && (
          <p className={`text-sm ${message.startsWith("✅") ? "text-green-600" : "text-red-600"}`}>
            {message}
          </p>
        )}

        <button
          onClick={handleLogin}
          className="w-full rounded-md bg-[#a91259] px-4 py-2 text-white font-medium hover:bg-opacity-90 transition"
        >
          Login
        </button>
      </div>

      <p className="text-center text-sm text-gray-600 mt-2">
        Forgot your password?{" "}
        <span
          onClick={() => {
            setEmail("");
            setPassword("");
            setMessage("✅ Form reset successfully.");
          }}
          className="font-medium text-[#a91259] cursor-pointer hover:opacity-80"
        >
          Reset
        </span>
      </p>
    </div>
  );
};

export default LoginForm;
