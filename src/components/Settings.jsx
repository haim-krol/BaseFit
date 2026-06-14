import React, { useState, useEffect } from "react";
import { load, update } from "../utils/storage";

export default function Settings() {
  const s = load();
  const [steps, setSteps] = useState(s.stepTarget || 30);
  const [autoAdvance, setAutoAdvance] = useState(!!s.autoAdvance);

  useEffect(() => {
    // sync local values
  }, []);

  function save() {
    update({ stepTarget: Number(steps), autoAdvance });
    alert("הגדרות נשמרו");
  }

  return (
    <div className="space-y-4">
      <div className="card">
        <div className="text-lg font-bold">הגדרות</div>
        <div className="mt-3">
          <label className="text-sm text-gray-700">מטרת הליכה (דקות)</label>
          <input
            type="number"
            value={steps}
            onChange={(e) => setSteps(e.target.value)}
            className="w-full mt-2 p-2 border rounded"
          />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <div className="font-semibold">התקדמות אוטומטית</div>
            <div className="text-sm text-gray-500">
              העבר בין תרגילים אוטומטית לאחר טיימר
            </div>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={autoAdvance}
              onChange={(e) => setAutoAdvance(e.target.checked)}
            />
            <span className="slider" />
          </label>
        </div>
        <div className="mt-4 flex gap-2">
          <button onClick={save} className="btn flex-1">
            שמור
          </button>
        </div>
      </div>
    </div>
  );
}
