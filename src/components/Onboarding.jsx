import React, { useState, useEffect } from "react";
import { load, update } from "../utils/storage";
import { useNavigate } from "react-router-dom";

export default function Onboarding() {
  const nav = useNavigate();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const s = load();
    if (!s.onboardDone) setShow(true);
  }, []);

  function start(normal = true) {
    update({ onboardDone: true, minMode: !normal });
    setShow(false);
    if (!normal) nav("/min");
  }

  if (!show) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="text-lg font-bold">ברוכים הבאים בתוכנית הביתית</div>
        <div className="text-sm text-gray-600 mt-2">
          12 שבועות של התחזקות הדרגתית — התחילו בקצב שלכם. מה תרצו עכשיו?
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <button onClick={() => start(true)} className="btn">
            התחל את התוכנית
          </button>
          <button
            onClick={() => start(false)}
            className="btn bg-white text-primary border"
          >
            מצב מינימום — 5 דקות
          </button>
          <button
            onClick={() => {
              update({ onboardDone: true });
              setShow(false);
            }}
            className="text-sm text-gray-500"
          >
            אעבור אחר כך
          </button>
        </div>
      </div>
    </div>
  );
}
