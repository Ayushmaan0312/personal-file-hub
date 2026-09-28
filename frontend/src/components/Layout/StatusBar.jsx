import React from 'react';
import { Cloud, Check, AlertCircle } from 'lucide-react';
import { getMonacoLanguage, isCodeFile } from '../../utils/fileTypes';

export function StatusBar({
  file,
  isDirty = false,
  isSaving = false,
  itemCount = 0,
}) {
  const language = file ? (isCodeFile(file.filename) ? getMonacoLanguage(file.filename) : 'File') : 'Ready';

  return (
    <footer className="h-6 bg-[#091019] border-t border-hub-line px-3 flex items-center justify-between text-[10px] text-hub-subtle select-none shrink-0 font-mono relative">
      {/* Left sync state */}
      <div className="flex items-center gap-1.5 z-10">
        {isSaving ? (
          <span className="flex items-center gap-1.5 text-hub-cyan">
            <span className="w-1.5 h-1.5 rounded-full bg-hub-cyan animate-pulse" />
            <span>Saving...</span>
          </span>
        ) : isDirty ? (
          <span className="flex items-center gap-1.5 text-hub-violet">
            <span className="w-1.5 h-1.5 rounded-full bg-hub-violet" />
            <span>Unsaved changes</span>
          </span>
        ) : (
          <span className="flex items-center gap-1.5 text-[#69aaa9]">
            <Cloud size={12} />
            <span>Synced</span>
          </span>
        )}
      </div>

      {/* Center creator attribution - absolutely centered with the main canvas */}
      <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1 text-[10px] text-hub-subtle font-sans tracking-wide pointer-events-none">
        <span>Created by</span>
        <span className="text-hub-cyan font-medium">Ayushmaan</span>
      </div>

      {/* Right editor / file details */}
      <div className="flex items-center gap-4 z-10">
        {file ? (
          <>
            <span className="capitalize">{language}</span>
            <span>UTF-8</span>
            <span>Spaces: 4</span>
          </>
        ) : (
          <>
            <span>{itemCount} item(s)</span>
            <span>UTF-8</span>
            <span>Ready</span>
          </>
        )}
      </div>
    </footer>
  );
}
