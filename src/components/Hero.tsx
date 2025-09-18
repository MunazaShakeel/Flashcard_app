import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Hero: React.FC = () => {
  const navigate = useNavigate();
  const [currentCategory, setCurrentCategory] = useState(0);

  const categories = [
    "Verb", "Adjectives", "Noun", "Science", "Mathematics", 
    "History", "Geography", "Programming"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCategory((prev) => (prev + 1) % categories.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="px-4 md:px-40 flex flex-1 justify-center py-5">
      <div className="flex flex-col max-w-[960px] flex-1">
        <div
          className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center rounded-lg items-center justify-center p-4 relative overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(rgba(186,110,110,0.612), rgba(124,11,11,0.564)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCJW5ug_InF946uniGQCu5ai99R--RHxidyi30Oqddju-Ny8QaaLUFKQvSNGxod4uPFRWWt6NzHJlM6PZJhtPclIUpFhLxZ_LVcFmBokSvZ8wtxb_V2uPTAnCAVm3S2R3-y3lFvmg8g61tYEgxBtsT-z-6TvG-rZwhVbv8FYOBWqGHCNIXLyJt7rgOWoCohbtDj6wJzun-FQLHKRHDpcoNUJjNmzAUsRRQ-80yi5ISlhywC0WhFnWtCPJsuhZczh113-6tkmqnw0GY")`
          }}
        >
          <div className="flex flex-col gap-6 text-center z-10">
            <h1 className="text-black text-4xl sm:text-5xl font-black">
              Master Any Subject with Flashcards
            </h1>
            <h2 className="text-black text-xl">
              Practice and master {categories[currentCategory]} with our interactive flashcards!
            </h2>
            <div className="flex justify-center mt-4">
              <button
                onClick={() => navigate("/signup")}
                className="bg-[#a91259] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#8a0e49] transition-transform hover:scale-105"
              >
                Get Started - It's Free
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
