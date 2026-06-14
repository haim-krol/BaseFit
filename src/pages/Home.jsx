import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { load, update } from "../utils/storage";
import { dayToWeek, todayTypeForDay, weekSettings } from "../utils/progression";
import CompleteModal from "../components/CompleteModal";

function ProgressBar({ value }) {
  return (
    <div className="w-full bg-gray-200 rounded-full h-3">
      <div
        style={{ width: `${value}%` }}
        className="h-3 rounded-full bg-accent transition-all"
      />
    </div>
  );
}

export default function Home() {
  const [state, setState] = useState(() => load());
  const [today, setToday] = useState(state.currentDay || 1);

  useEffect(() => {
    setState(load());
  }, []);

  const week = dayToWeek(today);
  const settings = weekSettings(week);
  const type = todayTypeForDay(today);

  function changeDay(delta) {
    const next = Math.min(84, Math.max(1, today + delta));
    setToday(next);
    update({ currentDay: next });
    setState(load());
  }

  function markCompleted() {
    const s = load();
    const completed = new Set(s.completed || []);
    completed.add(today);
    const streak = (s.streak || 0) + 1;
    update({ completed: Array.from(completed), streak });
    setState(load());
    setShowComplete(true)
  }

  function logWalk() {
    const s = load();
    const walks = s.walks || {};
    walks[today] = true;
    update({ walks });
    setState(load());
  }

  const doneToday = (state.completed || []).includes(today);
  const walkDone = (state.walks || {})[today];
  const weeklyDone =
    ((state.completed || []).filter((d) => Math.ceil(d / 7) === week).length /
      7) *
    100;
  const overallDone = ((state.completed || []).length / 84) * 100;
  const [showComplete, setShowComplete] = useState(false)

  return (
    <div className="space-y-4">
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">יום</div>
            <div className="text-2xl font-bold">
              {today} • שבוע {week}
            </div>
            <div className="text-sm text-gray-600 mt-1">
              {type} • {settings.sets} סטים • {settings.reps} חזרות
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">רצף</div>
            <div className="text-xl font-semibold">{state.streak || 0}🔥</div>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between">
            <div className="text-sm">השבוע</div>
            <div className="text-sm font-medium">{Math.round(weeklyDone)}%</div>
          </div>
          <ProgressBar value={Math.min(100, Math.round(weeklyDone || 0))} />

          <div className="flex items-center justify-between mt-2">
            <div className="text-sm">סך הכל</div>
            <div className="text-sm font-medium">
              {Math.round(overallDone)}%
            </div>
          </div>
          <ProgressBar value={Math.min(100, Math.round(overallDone || 0))} />
        </div>

        <div className="mt-4 flex gap-2">
          {type === "Workout" && (
            <Link
              to={today % 2 ? "/workout/a" : "/workout/b"}
              className="btn flex-1"
            >
              התחל אימון
            </Link>
          )}
          {type === "Walk" && (
            <button
              onClick={logWalk}
              className={`btn flex-1 ${walkDone ? "opacity-60" : "bg-accent"}`}
            >
              {walkDone ? "ההליכה רשומה" : "סמן הליכה"}
            </button>
          )}
          <button
            onClick={() => {
              markCompleted();
            }}
            className={`btn flex-1 ${doneToday ? "opacity-60 bg-green-300" : "bg-primary"}`}
          >
            {doneToday ? "הושלם" : "סמן כהושלם"}
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <button
            onClick={() => changeDay(-1)}
            className="text-sm text-gray-600"
          >
            Prev
          </button>
          <button
            onClick={() => changeDay(1)}
            className="text-sm text-gray-600"
          >
            Next
          </button>
        </div>
      </div>

      <div className="card">
        <div className="text-sm text-gray-500">פעולות מהירות</div>
        <div className="mt-2 flex gap-2">
          <Link
            to="/progress"
            className="btn flex-1 bg-white text-primary border"
          >
            תצוגת התקדמות
          </Link>
          <Link
            to="/workout/a"
            className="btn flex-1 bg-white text-primary border"
          >
            אימונים
          </Link>
        </div>
      </div>
    </div>
    <CompleteModal open={showComplete} onClose={() => setShowComplete(false)} />
  );
}
