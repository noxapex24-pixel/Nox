import React from 'react';
import {
  Code2,
  Cpu,
  Layout,
  Smartphone,
  GitBranch,
  Gauge,
  Sparkles,
  Layers,
  Database,
  Terminal,
  Globe,
  Palette,
  FileCode,
} from 'lucide-react';

interface SkillIconProps {
  name: string;
  className?: string;
}

export const SkillIcon: React.FC<SkillIconProps> = ({ name, className = 'w-5 h-5' }) => {
  const normalized = name.toLowerCase().trim();

  // HTML5
  if (normalized.includes('html')) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#E34F26"
          d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.234-2.625h11.438l.234-2.625H4.875l.703 7.875h9.328l-.328 3.656-3.609 1.031-3.609-1.031-.234-2.625H4.5l.422 4.734 6.055 1.734 6.055-1.734.844-9.414H8.531z"
        />
      </svg>
    );
  }

  // CSS3
  if (normalized.includes('css')) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#1572B6"
          d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm15.703 6.75H6.75l.234 2.625h10.031l-.281 3.14-5.757 1.641-5.757-1.641-.188-2.109H2.406l.375 4.219 8.242 2.344 8.242-2.344 1.125-12.609z"
        />
      </svg>
    );
  }

  // JavaScript
  if (normalized.includes('javascript') || normalized.includes('js')) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="24" height="24" rx="3" fill="#F7DF1E" />
        <path
          fill="#000000"
          d="M12.5 17.5c0 1.9-1.3 3-3.2 3-1.6 0-2.6-.8-3.1-1.8l1.7-1c.3.6.7 1 1.4 1 .8 0 1.3-.4 1.3-1.2v-7h2v7zm8.5-.2c-.4 1.3-1.5 2.2-3.3 2.2-2.2 0-3.6-1.5-3.6-3.7 0-2.4 1.5-3.8 3.7-3.8 2.1 0 3.2 1.2 3.2 1.2l-1.5 1.2s-.6-.6-1.7-.6c-1.1 0-1.7.8-1.7 1.9 0 1.2.6 2 1.7 2 .8 0 1.3-.4 1.5-.8l1.6 1.4z"
        />
      </svg>
    );
  }

  // TypeScript
  if (normalized.includes('typescript') || normalized.includes('ts')) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="24" height="24" rx="3" fill="#3178C6" />
        <path
          fill="#FFFFFF"
          d="M6 10h5v2H9v7H7v-7H6v-2zm7.5 2.5c0-.8.6-1.5 1.5-1.5h3c.8 0 1.5.7 1.5 1.5v1c0 .8-.7 1.5-1.5 1.5H15v1.5h4.5V19H15c-.8 0-1.5-.7-1.5-1.5v-5zm2 1h2.5v-.5H15.5v.5z"
        />
      </svg>
    );
  }

  // React
  if (normalized.includes('react')) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#61DAFB"
        strokeWidth="1.5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(0 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
        <circle cx="12" cy="12" r="2" fill="#61DAFB" />
      </svg>
    );
  }

  // Git & GitHub
  if (normalized.includes('git') || normalized.includes('github')) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#F05032"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="6" y1="3" x2="6" y2="15" />
        <circle cx="18" cy="6" r="3" fill="#F05032" />
        <circle cx="6" cy="18" r="3" fill="#F05032" />
        <path d="M18 9a9 9 0 0 1-9 9" />
      </svg>
    );
  }

  // Responsive Web Design
  if (normalized.includes('responsive')) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#2563EB"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
        <rect x="15" y="9" width="6" height="10" rx="1" fill="#2563EB" fillOpacity="0.15" stroke="#2563EB" />
      </svg>
    );
  }

  // UI / UX
  if (normalized.includes('ui') || normalized.includes('ux') || normalized.includes('design')) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#8B5CF6"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    );
  }

  // Web Performance
  if (normalized.includes('performance') || normalized.includes('speed') || normalized.includes('optimization')) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#10B981"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2v4" />
        <path d="m4.93 4.93 2.83 2.83" />
        <path d="M2 12h4" />
        <path d="m4.93 19.07 2.83-2.83" />
        <path d="M12 22v-4" />
        <path d="m19.07 19.07-2.83-2.83" />
        <path d="M22 12h-4" />
        <path d="m19.07 4.93-2.83 2.83" />
        <circle cx="12" cy="12" r="3" fill="#10B981" />
      </svg>
    );
  }

  // Creative Development
  if (normalized.includes('creative')) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#EC4899"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        <path d="M5 3v4" />
        <path d="M19 17v4" />
        <path d="M3 5h4" />
        <path d="M17 19h4" />
      </svg>
    );
  }

  // Node.js
  if (normalized.includes('node')) {
    return <Cpu className={`${className} text-emerald-600`} />;
  }

  // Python
  if (normalized.includes('python')) {
    return <FileCode className={`${className} text-blue-500`} />;
  }

  // Tailwind
  if (normalized.includes('tailwind')) {
    return <Palette className={`${className} text-cyan-500`} />;
  }

  // Database
  if (normalized.includes('database') || normalized.includes('sql') || normalized.includes('mongo')) {
    return <Database className={`${className} text-amber-500`} />;
  }

  // Default fallback
  return <Code2 className={`${className} text-blue-600`} />;
};
