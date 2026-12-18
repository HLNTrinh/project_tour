import React from 'react';
import { useApp } from '../../context/AppContext';

const TONES = {
  success: 'bg-[#15803D] text-white',
  warning: 'bg-[#B45309] text-white',
  error: 'bg-[#B91C1C] text-white',
  info: 'bg-[#0F172A] text-white',
};

export default function ToastContainer() {
  const { toasts } = useApp();
  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm pointer-events-none no-print">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto px-4 py-3 rounded-xl shadow-lg text-xs font-semibold ${TONES[t.tone] || TONES.info}`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
