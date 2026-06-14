import React from "react";

export default function CompleteModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal text-center">
        <div className="text-2xl font-bold">כל הכבוד! 🎉</div>
        <div className="text-sm text-gray-600 mt-2">
          סימנת את היום כהושלם — צעד קטן גדול לשיפור הבריאות.
        </div>
        <div className="mt-4 flex gap-2">
          <button className="btn flex-1" onClick={onClose}>
            מעולה
          </button>
        </div>
      </div>
    </div>
  );
}
