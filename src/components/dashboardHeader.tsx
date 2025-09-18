import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/flashcardlogo-removebg-preview.png";

const DashboardHeader: React.FC = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
    setCurrentUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/"); // logout k baad wapis login/signup page
  };

  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-800 px-10 py-4">
      {/* Left side logo + title */}
      <div
        className="flex items-center gap-4 text-white cursor-pointer"
        onClick={() => navigate("/")}
      >
        <div className="w-10 h-10">
          <img src={Logo} alt="Logo" className="w-full h-full object-contain" />
        </div>
        <h2 className="text-black text-xl font-bold leading-tight tracking-[-0.019em]">
          Flashcards
        </h2>
      </div>

      {/* Navbar center */}
      <nav className="hidden md:flex flex-1 justify-center">
        <ul className="flex items-center gap-8">
          <li>
            <a
              className="text-black hover:text-white text-sm font-medium transition-colors cursor-pointer"
              onClick={() => navigate("/")}
            >
              Home
            </a>
          </li>
          <li>
            <span className="text-black text-sm font-semibold cursor-pointer">
              Categories
            </span>
          </li>
         
        </ul>
      </nav>

      {/* Right side profile */}
      <div className="relative">
        <div
          className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-white cursor-pointer font-bold"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          {currentUser?.email
            ? currentUser.email.charAt(0).toUpperCase()
            : "U"}
        </div>

        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-50">
            <div className="px-4 py-2 text-gray-800 text-sm border-b">
              {currentUser?.email || "Unknown User"}
            </div>
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default DashboardHeader;
