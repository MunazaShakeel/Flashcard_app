import React from "react";
import Logo from "../assets/flashcardlogo-removebg-preview.png";
import { useNavigate } from "react-router-dom";

const HeaderSignup: React.FC = () => {
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between whitespace-nowrap px-10 py-3 bg-[#f3bcc0]">
      <div
        className="flex items-center gap-4 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <div className="w-10 h-10">
          <img
            src={Logo}
            alt="Logo"
            className="w-full h-full object-contain"
          />
        </div>
        <h2 className="text-black text-xl font-bold leading-tight tracking-[-0.019em]">
          Flashcards
        </h2>
      </div>
    </header>
  );
};

export default HeaderSignup;
