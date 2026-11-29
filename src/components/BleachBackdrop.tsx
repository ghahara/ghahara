import { useState } from 'react';

const REIATSU_MOTES = [
  { left: '8%', top: '18%', delay: '0s', size: 'h-1.5 w-1.5' },
  { left: '22%', top: '62%', delay: '1.2s', size: 'h-1 w-1' },
  { left: '41%', top: '28%', delay: '2.4s', size: 'h-1.5 w-1.5' },
  { left: '66%', top: '14%', delay: '0.8s', size: 'h-1 w-1' },
  { left: '79%', top: '54%', delay: '1.9s', size: 'h-1.5 w-1.5' },
  { left: '91%', top: '34%', delay: '3.1s', size: 'h-1 w-1' },
];

export function BleachBackdrop() {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {!imgError ? (
        <img
          src="/src/assets/images/bleach_hero_backdrop_1795930864256.jpg"
          alt="Latar belakang Seireitei bergaya anime Bleach"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-center opacity-30 dark:opacity-45 transition-opacity duration-300"
        />
      ) : (
        <div className="h-full w-full bg-gradient-to-br from-slate-100 via-slate-200 to-sky-100 dark:from-[#070B14] dark:via-[#0D1628] dark:to-[#180C14]" />
      )}

      {/* Measured contrast scrim to preserve WCAG AA readability in both Light & Dark modes */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/85 via-slate-50/90 to-slate-100/95 dark:from-[#070B14]/80 dark:via-[#070B14]/88 dark:to-[#070B14]/96" />

      {/* Subtle spiritual energy motes */}
      {REIATSU_MOTES.map((mote, index) => (
        <span
          key={index}
          style={{ left: mote.left, top: mote.top, animationDelay: mote.delay }}
          className={`absolute ${mote.size} rounded-full bg-sky-500/40 dark:bg-cyan-400/50 blur-[0.5px] animate-reiatsu`}
        />
      ))}
    </div>
  );
}
