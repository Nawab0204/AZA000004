import React, { useEffect, useState } from 'react';
import type { PageRoute } from '../types';

interface CookieBannerProps {
  onNavigate: (route: PageRoute) => void;
}

const CONSENT_STORAGE_KEY = 'aza_cookie_consent_v1';

export const CookieBanner: React.FC<CookieBannerProps> = ({ onNavigate }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice: 'essential' | 'all') => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie preference notice"
      className="fixed bottom-20 left-3 right-3 sm:left-6 sm:right-auto sm:bottom-6 sm:max-w-md z-50 bg-white border border-[#E5DFD7] rounded-xl p-4 shadow-lg"
    >
      <div className="flex flex-col gap-3">
        <p className="text-xs text-[#57534E] leading-relaxed">
          We use essential browser storage to support page navigation and remember your preferences. Read our{' '}
          <a
            href="/cookie-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/cookie-policy');
            }}
            className="underline font-medium text-[#1C1917] hover:text-[#9A5B13]"
          >
            Cookie Policy
          </a>
          .
        </p>
        <div className="flex items-center gap-2 justify-end">
          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="px-3.5 py-2 text-xs font-medium text-[#1C1917] bg-[#F3EFEA] hover:bg-[#E5DFD7] rounded-lg transition-colors min-h-[36px] whitespace-nowrap"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => handleChoice('all')}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-[#1C1917] hover:bg-[#332E2A] rounded-lg transition-colors min-h-[36px] whitespace-nowrap"
          >
            Accept Preferences
          </button>
        </div>
      </div>
    </aside>
  );
};
