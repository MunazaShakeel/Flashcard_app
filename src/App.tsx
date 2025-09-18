import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard";

import FlashcardPage from "./pages/FlashCard";
import Admin from "./pages/Admin";

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
 
      <Route path="/flashcards/:category" element={<FlashcardPage />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>

    
  );
};

export default App;
