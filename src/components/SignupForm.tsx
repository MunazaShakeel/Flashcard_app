import React, { useState } from "react";

interface SignupFormProps {
  switchToLogin: () => void;
}

const SignupForm: React.FC<SignupFormProps> = ({ switchToLogin }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false); // 👈 Admin checkbox
  const [message, setMessage] = useState("");

  const validateEmail = (mail: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail);

  const validatePassword = (pwd: string) =>
    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(pwd);

  const handleSignup = () => {
    setMessage("");

    if (!username || !email || !password) {
      setMessage("❌ Please fill in all fields.");
      return;
    }

    if (!validateEmail(email)) {
      setMessage("❌ Invalid email address.");
      return;
    }

    if (!validatePassword(password)) {
      setMessage(
        "❌ Password must be 8+ chars, include 1 uppercase, 1 number, 1 special char."
      );
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.some((u: any) => u.email === email)) {
      setMessage("❌ User already exists.");
      return;
    }

    // ✅ Save user with role and purchasedCategories (for normal users)
    const newUser = {
      username,
      email,
      password,
      role: isAdmin ? "admin" : "user",
      purchasedCategories: isAdmin ? [] : [], // normal user logic can use this later
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    setMessage("✅ Signup successful! Please login.");
  };

  return (
    <div className="rounded-2xl bg-white shadow-xl p-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">Create your account</h1>
        <p className="mt-2 text-gray-600">
          Join our community and start your learning journey.
        </p>
      </div>

      <div className="space-y-4">
        {/* Username */}
        <input
          type="text"
          placeholder="Enter username"
          className="w-full rounded-md border border-[#a91259] px-3 py-2 focus:border-[#a91259] focus:ring-[#a91259]"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Email */}
        <input
          type="email"
          placeholder="you@example.com"
          className="w-full rounded-md border border-[#a91259] px-3 py-2 focus:border-[#a91259] focus:ring-[#a91259]"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="••••••••"
          className="w-full rounded-md border border-[#a91259] px-3 py-2 focus:border-[#a91259] focus:ring-[#a91259]"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Admin Checkbox */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isAdmin}
            onChange={(e) => setIsAdmin(e.target.checked)}
            id="adminCheckbox"
          />
          <label htmlFor="adminCheckbox" className="text-gray-700 text-sm">
            Register as Admin
          </label>
        </div>

        {message && (
          <p
            className={`text-sm ${
              message.startsWith("✅") ? "text-green-600" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}

        {/* Signup Button */}
        <button
          onClick={handleSignup}
          className="w-full rounded-md bg-[#a91259] px-4 py-2 text-white font-medium hover:bg-opacity-90"
        >
          Sign Up
        </button>
      </div>

      {/* Switch to Login */}
      <p className="text-center text-sm text-gray-600">
        Already have an account?{" "}
        <span
          onClick={switchToLogin}
          className="text-[#a91259] cursor-pointer hover:opacity-80"
        >
          Login
        </span>
      </p>
    </div>
  );
};

export default SignupForm;
