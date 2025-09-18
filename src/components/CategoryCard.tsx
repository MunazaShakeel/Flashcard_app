import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Props {
  title: string;
  cards: number;
  locked: boolean;
  icon: string;
}

const CategoryCard: React.FC<Props> = ({ title, cards, locked, icon }) => {
  const [showInstructions, setShowInstructions] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [transactionId, setTransactionId] = useState("");
  const navigate = useNavigate();

  const handlePurchaseClick = () => {
    setShowInstructions(true);
  };

  // ✅ Only save request (not unlock)
  const savePurchaseRequest = (data: { category: string; transactionId: string }) => {
    let currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
    let users = JSON.parse(localStorage.getItem("users") || "[]");

    if (!currentUser.email) {
      alert("You must be logged in!");
      return;
    }

    // Add request for approval
    if (!currentUser.requests) {
      currentUser.requests = [];
    }
    if (!currentUser.requests.includes(data.category)) {
      currentUser.requests.push(data.category);
    }

    // Update users list
    users = users.map((u: any) =>
      u.email === currentUser.email ? currentUser : u
    );

    // Save back
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    console.log("✅ Request saved (waiting for admin):", data);
  };

  return (
    <>
      <div
        className="
          rounded-xl border border-[#a91259]
          bg-white shadow-lg p-4 h-60 w-52
          transition-all duration-300 ease-in-out
          hover:shadow-xl hover:scale-105
          flex flex-col justify-between
        "
      >
        {/* Image */}
        <div
          className="
            bg-gray-100 rounded-lg h-28 w-full
            flex items-center justify-center
            overflow-hidden
          "
        >
          <img src={icon} alt={title} className="w-full h-full object-cover" />
        </div>

        {/* Text */}
        <div className="text-center mt-3">
          <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
          <p className="text-gray-500 text-sm">{cards} cards</p>
          <p
            className={`mt-2 text-sm font-medium ${
              locked ? "text-red-500" : "text-green-600"
            }`}
          >
            {locked ? "Locked" : "Unlocked"}
          </p>

          {locked ? (
            <button
              onClick={handlePurchaseClick}
              className="mt-3 bg-[#a91259] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#8a0e49] transition-colors"
            >
              Purchase
            </button>
          ) : (
           <button
  onClick={() => navigate(`/flashcards/${title}`)}
  className="mt-3 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
>
  Open
</button>

          )}
        </div>
      </div>

      {/* Purchase Modal */}
      {showInstructions && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Purchase {title}
              </h3>
              <p className="text-gray-600 mb-4">
                To unlock this category, please send payment via PayPal:
              </p>
              <div className="bg-gray-100 rounded-lg p-4 mb-4 text-center font-mono text-gray-900">
                paypal.me/yourusername
              </div>

              <input
                type="text"
                placeholder="Enter Transaction ID"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-6"
              />

              <div className="flex space-x-4">
                <button
                  onClick={() => {
                    setShowInstructions(false);
                    setTransactionId("");
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (transactionId) {
                      savePurchaseRequest({
                        category: title,
                        transactionId,
                      });
                      setShowInstructions(false);
                      setShowConfirmation(true);
                      setTransactionId("");
                    } else {
                      alert("Please enter Transaction ID.");
                    }
                  }}
                  className="flex-1 px-4 py-2 bg-[#a91259] text-white rounded-lg hover:bg-[#8a0e49]"
                >
                  I’ve Made Payment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full text-center p-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              ✅
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Request Received
            </h3>
            <p className="text-gray-600 mb-6">
              We’ve received your payment request. Please wait for admin
              approval.
            </p>
            <button
              onClick={() => setShowConfirmation(false)}
              className="w-full px-4 py-3 bg-[#a91259] text-white font-medium rounded-lg hover:bg-[#8a0e49]"
            >
              Continue Browsing
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CategoryCard;
