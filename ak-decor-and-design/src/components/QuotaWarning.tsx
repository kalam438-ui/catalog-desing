import React, { useState, useEffect } from 'react';
import { onQuotaExceeded, isQuotaExceeded } from '../firebase';
import { AlertTriangle, X } from 'lucide-react';

export default function QuotaWarning() {
  const [show, setShow] = useState(isQuotaExceeded);

  useEffect(() => {
    return onQuotaExceeded((exceeded) => {
      if (exceeded) setShow(true);
    });
  }, []);

  if (!show) return null;

  return (
    <div className="bg-amber-50 border-b border-amber-200 py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-amber-800 text-sm font-medium">
          <AlertTriangle size={16} className="text-amber-600" />
          <span>
            Daily data limit reached. Some content may be using placeholder data until the limit resets tomorrow.
          </span>
        </div>
        <button 
          onClick={() => setShow(false)}
          className="text-amber-500 hover:text-amber-700 transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
