import React from "react";
import { load, save } from "../utils/storage";
import { EXERCISES } from "../data/exercises";

export default function Progress() {
  const s = load();
  const completed = s.completed || [];
  const walks = s.walks || {};

  return (
    <div className="space-y-4">
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">Overview</div>
            <div className="text-xl font-bold">
              {completed.length} days completed
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">Streak</div>
            <div className="text-xl font-semibold">{s.streak || 0}🔥</div>
          </div>
        </div>

        <div className="mt-4">
          <div className="text-sm text-gray-600">
            Walks logged: {Object.keys(walks).length}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="text-sm text-gray-500">Exercises</div>
        <div className="mt-2 grid gap-2">
          {EXERCISES.map((e) => (
            <div
              key={e.id}
              className="p-3 bg-gray-50 rounded-lg flex items-center justify-between"
            >
              <div>
                <div className="font-semibold">{e.title}</div>
                <div className="text-sm text-gray-500">{e.short}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
