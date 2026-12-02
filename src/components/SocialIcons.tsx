import React from 'react';
import { SOCIAL_LINKS } from '../data/siteData';

interface SocialLinksRowProps {
  variant?: 'light' | 'card';
}

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
  </svg>
);

const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.3Z" />
  </svg>
);

export const SocialLinksRow: React.FC<SocialLinksRowProps> = ({ variant = 'light' }) => {
  const renderIcon = (id: string) => {
    switch (id) {
      case 'instagram':
        return <InstagramIcon className="w-4 h-4" />;
      case 'facebook':
        return <FacebookIcon className="w-4 h-4" />;
      case 'tiktok':
        return <TikTokIcon className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5" aria-label="Social media channels">
      {SOCIAL_LINKS.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow AZA Kitchens & Bedrooms on ${item.name}`}
          title={item.name}
          className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-colors min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B13] ${
            variant === 'card'
              ? 'bg-white border-[#E5DFD7] text-[#1C1917] hover:border-[#9A5B13] hover:text-[#9A5B13]'
              : 'bg-white border-[#E5DFD7] text-[#57534E] hover:text-[#1C1917] hover:border-[#9A5B13]'
          }`}
        >
          {renderIcon(item.id)}
          <span>{item.name}</span>
        </a>
      ))}
    </div>
  );
};
