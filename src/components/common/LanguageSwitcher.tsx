import React from 'react';
import { Locale, useLanguage } from '../../i18n';

const LOCALE_OPTIONS: Array<{ code: Locale; label: string; fullName: string }> = [
  { code: 'en', label: 'EN', fullName: 'English' },
  { code: 'uz', label: 'UZ', fullName: 'O‘zbekcha' },
  { code: 'ru', label: 'RU', fullName: 'Русский' },
];

interface LanguageSwitcherProps {
  className?: string;
  compact?: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  className = '',
  compact = false,
}) => {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageSwitcherAria}
      className={`inline-flex items-center p-0.5 rounded-full bg-[#0A111F] border border-brandCyan/22 shrink-0 ${className}`}
    >
      {LOCALE_OPTIONS.map((opt) => {
        const active = locale === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLocale(opt.code)}
            aria-pressed={active}
            aria-label={`${opt.fullName} (${opt.label})`}
            title={opt.fullName}
            className={`font-mono font-medium rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brandCyan/60 ${
              compact ? 'text-[10.5px] px-2 py-1' : 'text-[11px] px-2.5 py-1'
            } ${
              active
                ? 'brand-cta text-white'
                : 'text-content-secondary hover:text-content-primary'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};
