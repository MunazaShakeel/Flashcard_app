import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-6 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between">
        <h3 className="text-lg font-bold">Flashcard Master</h3>
        <p className="text-gray-400 mt-2 md:mt-0 text-sm">
          © 2025 Flashcard Master. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
