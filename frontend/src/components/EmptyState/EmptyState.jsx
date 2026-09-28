import React from 'react';
import mikuLogo from '../../assets/miku-logo.png';

export function EmptyState() {
  const hints = [
    { num: '1', text: 'Select a file to open it.' },
    { num: '2', text: 'Double-click a folder to open it.' },
    { num: '3', text: 'Code files use the Monaco editor.' },
    { num: '4', text: 'Images, PDFs and documents use dedicated viewers.' },
  ];

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 text-center select-none bg-[radial-gradient(circle_at_50%_40%,#101b25_0,#090e16_48%,#070b12_100%)]">
      {/* Central Miku Logo */}
      <div className="relative mb-2">
        <div className="absolute inset-0 bg-hub-cyan/10 blur-2xl rounded-full transform scale-90" />
        <img
          src={mikuLogo}
          alt="Personal File Hub logo"
          className="relative w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-[0_0_28px_rgba(54,216,219,0.22)]"
        />
      </div>

      {/* Title & subtitle */}
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
        Personal File Hub
      </h1>
      <p className="text-xs md:text-sm text-hub-muted mt-1.5">
        Your private cloud, thoughtfully organized.
      </p>
      <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-hub-surface/40 border border-hub-line/60 text-[11px] text-hub-subtle shadow-sm">
        <span>Created by</span>
        <span className="text-hub-cyan font-medium">Ayushmaan</span>
      </div>

      {/* 4 Quick Hints Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-7 max-w-md w-full text-left">
        {hints.map((hint) => (
          <div
            key={hint.num}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-hub-surface/40 border border-hub-line/60"
          >
            <span className="w-5 h-5 rounded flex items-center justify-center shrink-0 border border-hub-line bg-hub-surface text-hub-cyan text-[10px] font-bold">
              {hint.num}
            </span>
            <span className="text-[11px] text-hub-muted leading-tight">
              {hint.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
