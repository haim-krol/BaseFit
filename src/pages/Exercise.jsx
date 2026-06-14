import React from "react";
import { useParams } from "react-router-dom";
import { EXERCISES } from "../data/exercises";
import Timer from "../components/Timer";

export default function Exercise() {
  const { id } = useParams();
  const ex = EXERCISES.find((e) => e.id === id);
  if (!ex) return <div className="card">Exercise not found</div>;

  return (
    <div className="space-y-4">
      <div className="card">
        <div className="text-xl font-bold">{ex.title}</div>
        <div className="text-sm text-gray-600 mt-1">{ex.short}</div>

        <hr className="my-3" />
        <div>
          <div className="font-semibold">How to do it</div>
          <ol className="list-decimal pl-5 mt-2 text-sm text-gray-700">
            {ex.how.map((s, i) => (
              <li key={i} className="py-1">
                {s}
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-3">
          <div className="font-semibold">Common mistakes</div>
          <ul className="list-disc pl-5 mt-2 text-sm text-gray-700">
            {ex.mistakes.map((m, i) => (
              <li key={i} className="py-1">
                {m}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div>
            <div className="font-semibold">Make it easier</div>
            <div className="text-sm text-gray-700">{ex.easier}</div>
          </div>
          <div>
            <div className="font-semibold">Make it harder</div>
            <div className="text-sm text-gray-700">{ex.harder}</div>
          </div>
        </div>

        <div className="mt-3">
          <div className="font-semibold">Safety</div>
          <div className="text-sm text-gray-700">{ex.safety}</div>
        </div>

        {id.includes("plank") && (
          <div className="mt-4">
            <div className="font-semibold">Timer</div>
            <div className="mt-2">
              <Timer seconds={30} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
