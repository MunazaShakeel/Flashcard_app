import React from "react";
import { useNavigate } from "react-router-dom";

const CategoryShowcase: React.FC = () => {
  const navigate = useNavigate();

  const categories = [
    { name: "Adjectives", color: "bg-blue-100" },
    { name: "Noun", color: "bg-purple-100" },
    { name: "History", color: "bg-yellow-100" },
  ];

  return (
    <div className="py-16 px-4 bg-[#f3bcc0]">
      <h2 className="text-3xl font-bold text-center text-black mb-4">Explore Our Categories</h2>
      <p className="text-gray-800 text-center mb-12 max-w-2xl mx-auto">
        Discover flashcards across various subjects to enhance your learning experience
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {categories.map((category, index) => (
          <div
            key={index}
            className={`p-6 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition ${category.color}`}
          >
            <h3 className="text-xl font-semibold text-gray-800">{category.name}</h3>
            <p className="text-gray-600 mb-4 text-sm">Learn and master {category.name}</p>
            <button
              onClick={() => navigate("/signup")}
              className="text-[#a91259] font-medium text-sm hover:underline"
            >
              Start Learning 
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryShowcase;
