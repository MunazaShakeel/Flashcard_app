import React, { useState, useEffect } from "react";
import CategoryCard from "../components/CategoryCard";
import DashboardHeader from "../components/dashboardHeader";

import NounImg from "../assets/noun.webp";
import adjectiveImg from "../assets/adjective.webp";
import VerbImg from "../assets/verb.webp";
import historyImg from "../assets/history.webp";
import programming from "../assets/programming.jpeg";
import Geography from "../assets/geography.webp";
import web from "../assets/web.webp";
import science from "../assets/science.webp";

interface Category {
  title: string;
  cards: number;
  icon: string;
  locked: boolean;
}

const categories: Category[] = [
  { title: "Adjectives", cards: 5, icon: adjectiveImg, locked: true },
  { title: "Noun", cards: 5, icon: NounImg, locked: true },
  { title: "Verbs", cards: 5, icon: VerbImg, locked: true },
  { title: "History", cards: 5, icon: historyImg, locked: true },
  { title: "Programming", cards: 5, icon: programming, locked: true },
  { title: "Geography", cards: 5, icon: Geography, locked: true },
  { title: "Web", cards: 5, icon: web, locked: true },
  { title: "Science", cards: 5, icon: science, locked: true },
];

const Dashboard: React.FC = () => {
  const [userCategories, setUserCategories] = useState<Category[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
    setCurrentUser(storedUser);

    // Map categories to show locked/unlocked based on admin activation
    const updatedCategories = categories.map(cat => ({
      ...cat,
      locked: !storedUser?.purchasedCategories?.includes(cat.title)
    }));

    setUserCategories(updatedCategories);
  }, []);

  return (
    <div className="min-h-screen bg-[#dcbabc] font-sans">
      <DashboardHeader />

      <main className="p-8">
        <h1 className="text-3xl font-bold mb-4 text-center">Flashcard Categories</h1>
        {currentUser && (
          <p className="text-center mb-6">
            Welcome, {currentUser.name}! You can access only the categories unlocked by admin.
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {userCategories.map((cat, i) => (
            <CategoryCard
              key={i}
              title={cat.title}
              cards={cat.cards}
              icon={cat.icon}
              locked={cat.locked}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
