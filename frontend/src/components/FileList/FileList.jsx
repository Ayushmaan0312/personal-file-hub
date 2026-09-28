import React from 'react';
import { getFileIcon } from '../../utils/fileIcons';
import { formatBytes } from '../../utils/fileTypes';

export function FileList({
  files = [],
  selectedFileId,
  onOpenFile,
  onContextMenu,
}) {
  if (files.length === 0) {
    return (
      <div className="p-6 text-center text-xs text-hub-subtle font-mono">
        This folder is empty.
      </div>
    );
  }

  return (
    <div className="flex flex-col py-1">
      {files.map((file) => {
        const isSelected = selectedFileId === file.id;
        return (
          <div
            key={file.id}
            role="button"
            tabIndex={0}
            onClick={() => onOpenFile(file)}
            onContextMenu={(e) => onContextMenu(e, file, 'file')}
            className={`h-9 px-3 flex items-center justify-between text-xs font-mono cursor-pointer select-none transition-colors ${
              isSelected
                ? 'bg-hub-cyan-dark text-white font-medium border-l-2 border-hub-cyan'
                : 'text-[#cbd0d8] hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="shrink-0">{getFileIcon(file.filename, 15)}</span>
              <span className="truncate">{file.filename}</span>
            </div>
            <span className="text-[10px] text-hub-subtle ml-2 shrink-0">
              {formatBytes(file.size)}
            </span>
          </div>
        );
      })}
    </div>
  );
}
