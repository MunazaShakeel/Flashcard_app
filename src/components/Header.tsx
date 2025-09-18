import React from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/flashcardlogo-removebg-preview.png";

const Header: React.FC = () => {
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between whitespace-nowrap px-10 py-3 bg-[#f3bcc0] shadow-md">
      <div
        className="flex items-center gap-4 text-white cursor-pointer"
        onClick={() => navigate("/")}
      >
        <div className="w-10 h-10">
          <img src={Logo} alt="Logo" className="w-full h-full object-contain" />
        </div>
        <h2 className="text-[#a91259] text-xl font-bold">Flashcard</h2>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => navigate("/signup")}
          className="min-w-[84px] h-10 px-4 bg-[#a91259] text-white text-sm font-bold rounded-lg hover:bg-[#8a0e49] hover:scale-105 transition-all"
        >
          Signup
        </button>
        <button
          onClick={() => navigate("/login")}
          className="min-w-[84px] h-10 px-4 bg-black text-white text-sm font-bold rounded-lg hover:bg-[#333333] hover:scale-105 transition-all"
        >
          Login
        </button>
      </div>
    </header>
  );
};

export default Header;
