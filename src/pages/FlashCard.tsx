import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { flashcardsData } from "../data/flashcards";

const FlashcardPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const flashcards = flashcardsData[category || ""] || [];
  const navigate = useNavigate();

  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  if (!flashcards.length) {
    return (
      <p className="text-center mt-10 text-pink-700">
        No flashcards available for {category}.
      </p>
    );
  }

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-[#f3bcc0]">
      {/* Back Button */}
      <button
        onClick={() => navigate("/dashboard")}
        className="absolute top-4 right-4 px-4 py-2 bg-[#a91259] text-white rounded-lg shadow-md hover:bg-[#8a0e49] transition"
      >
        Back to Categories
      </button>

      <h1 className="text-3xl font-bold mb-6 text-pink-800">
        {category} Flashcards
      </h1>

      {/* Flip Card */}
      <div
        className="relative w-80 h-52 cursor-pointer perspective"
        onClick={() => setShowAnswer(!showAnswer)}
      >
        <div
          className={`relative w-full h-full transition-transform duration-500 transform preserve-3d ${
            showAnswer ? "rotate-y-180" : ""
          }`}
        >
          {/* Front (Question) */}
          <div className="absolute w-full h-full bg-white rounded-lg shadow-lg flex items-center justify-center text-lg font-semibold text-pink-700 backface-hidden p-6 text-center">
            {flashcards[index].question}
          </div>

          {/* Back (Answer) */}
          <div className="absolute w-full h-full bg-white rounded-lg shadow-lg flex items-center justify-center text-lg font-medium text-green-700 backface-hidden p-6 text-center rotate-y-180">
            {flashcards[index].answer}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-4 mt-6">
        <button
          onClick={() => {
            setIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
            setShowAnswer(false);
          }}
          className="px-6 py-2 bg-[#a91259] text-white rounded-lg hover:bg-[#8a0e49]"
        >
          Previous
        </button>

        <button
          onClick={() => {
            setIndex((prev) => (prev + 1) % flashcards.length);
            setShowAnswer(false);
          }}
          className="px-6 py-2 bg-[#a91259] text-white rounded-lg hover:bg-[#8a0e49]"
        >
          Next
        </button>
      </div>

      {/* Card Counter */}
      <p className="mt-4 text-pink-800 font-medium">
        Card {index + 1} of {flashcards.length}
      </p>

      {/* Inline CSS for flip effect */}
      <style>{`
        .perspective {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
};

export default FlashcardPage;
