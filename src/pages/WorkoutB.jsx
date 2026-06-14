import React from "react";
import { Link } from "react-router-dom";
import { EXERCISES } from "../data/exercises";
import { dayToWeek, weekSettings } from "../utils/progression";

export default function WorkoutB() {
  const exercises = ["step-ups", "band-rows", "assisted-squats", "side-plank"];
  const day = Number(localStorage.getItem("currentDay")) || 1;
  const week = dayToWeek(day);
  const settings = weekSettings(week);

  return (
    <div className="space-y-4">
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">Workout B</div>
            <div className="text-xl font-bold">
              {settings.sets} sets • {settings.reps}
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {exercises.map((id) => {
            const ex = EXERCISES.find((e) => e.id === id);
            return (
              <Link
                to={`/exercise/${id}`}
                key={id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div>
                  <div className="font-semibold">{ex.title}</div>
                  <div className="text-sm text-gray-500">{ex.short}</div>
                </div>
                <div className="text-sm text-gray-400">›</div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
