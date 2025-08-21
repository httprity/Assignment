// src/App.jsx
import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Profile from "./pages/Profile";
import Articles from "./pages/Articles";

export default function App() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="app">
      <Sidebar isOpen={isOpen} onToggle={() => setIsOpen(o => !o)} />
      <main className={`content ${isOpen ? "content--shift" : ""}`}>
        <Routes>
          <Route path="/" element={<Navigate to="/profile" />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/articles" element={<Articles />} />
        </Routes>
      </main>
    </div>
  );
}
