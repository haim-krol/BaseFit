import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import WorkoutA from "./pages/WorkoutA";
import WorkoutB from "./pages/WorkoutB";
import Exercise from "./pages/Exercise";
import Progress from "./pages/Progress";
import MinEffort from "./pages/MinEffort";
import Settings from "./components/Settings";
import Onboarding from "./components/Onboarding";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-soft to-white text-gray-900">
      <header className="p-4 shadow-sm bg-white sticky top-0 z-10">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-bold text-lg">
            תוכנית ביתית — מתחילים
          </Link>
          <nav className="flex gap-2">
            <Link to="/progress" className="text-sm text-gray-600">
              התקדמות
            </Link>
            <Link to="/settings" className="text-sm text-gray-600">
              הגדרות
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-xl mx-auto p-4">
        <Onboarding />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/workout/a" element={<WorkoutA />} />
          <Route path="/workout/b" element={<WorkoutB />} />
          <Route path="/exercise/:id" element={<Exercise />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/min" element={<MinEffort />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
}
