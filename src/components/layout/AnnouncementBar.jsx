import React, { useState } from 'react';
import { GraduationCap, X } from 'lucide-react';

const ANNOUNCEMENT_MESSAGE =
  'Welcome to Stracey Memorial – Building Bright Futures Through Quality Education!';

export default function AnnouncementBar({ message = ANNOUNCEMENT_MESSAGE }) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Welcome announcement"
      className="relative bg-[#234E78] text-white border-b border-white/15 min-h-[38px] flex items-center justify-center px-9 sm:px-12 py-1.5"
    >
      <div className="flex items-center justify-center gap-2 text-center max-w-6xl mx-auto">
        <GraduationCap className="w-4 h-4 text-[#C9A66B] shrink-0" aria-hidden="true" />
        <p className="text-[11px] sm:text-xs font-medium tracking-wide leading-snug">
          {message}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 p-1 rounded text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
