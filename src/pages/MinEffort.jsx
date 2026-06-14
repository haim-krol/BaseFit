import React from "react";
import Timer from "../components/Timer";
import { EXERCISES } from "../data/exercises";

export default function MinEffort() {
  const quick = ["chair-squats", "wall-pushups", "glute-bridge"];
  return (
    <div className="space-y-4">
      <div className="card">
        <div className="text-lg font-bold">מצב מינימום — 5 דקות</div>
        <div className="text-sm text-gray-600 mt-1">
          אימון קצר כשאין זמן — 5 דקות רצופות
        </div>

        <div className="mt-4 space-y-2">
          {quick.map((id) => {
            const ex = EXERCISES.find((e) => e.id === id);
            return (
              <div key={id} className="p-3 bg-gray-50 rounded-lg">
                <div className="font-semibold">{ex.title}</div>
                <div className="text-sm text-gray-500">{ex.short}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-4">
          <div className="font-semibold">טיימר אימון</div>
          <div className="mt-2">
            <Timer seconds={300} />
          </div>
        </div>
      </div>
    </div>
  );
}
