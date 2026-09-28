import React, { useEffect, useRef } from 'react';
import {
  FolderOpen,
  FileText,
  Edit3,
  Download,
  FolderInput,
  Copy,
  Trash2,
} from 'lucide-react';

export function ContextMenu({
  isOpen,
  position = { x: 0, y: 0 },
  item,
  type = 'file',
  onClose,
  onOpen,
  onRename,
  onDownload,
  onMove,
  onCopy,
  onDelete,
}) {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleGlobalClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('click', handleGlobalClick);
      window.addEventListener('contextmenu', handleGlobalClick);
    }
    return () => {
      window.removeEventListener('click', handleGlobalClick);
      window.removeEventListener('contextmenu', handleGlobalClick);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !item) return null;

  // Clamp coordinates inside viewport
  const menuWidth = 165;
  const menuHeight = type === 'folder' ? 120 : 210;
  const clampedX = Math.min(position.x, window.innerWidth - menuWidth - 10);
  const clampedY = Math.min(position.y, window.innerHeight - menuHeight - 10);

  return (
    <div
      ref={menuRef}
      style={{ left: `${clampedX}px`, top: `${clampedY}px` }}
      className="fixed z-50 w-44 py-1 rounded-lg bg-[#111925] border border-[#2c3b4f] shadow-dialog text-xs select-none animate-modal-enter"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={() => {
          onClose();
          onOpen(item, type);
        }}
        className="w-full h-8 px-3 flex items-center gap-2 text-[#bdc9d5] hover:text-white hover:bg-hub-surface-hover text-left transition-colors"
      >
        {type === 'folder' ? <FolderOpen size={13} className="text-hub-folder" /> : <FileText size={13} />}
        <span>Open</span>
      </button>

      <button
        onClick={() => {
          onClose();
          onRename(item, type);
        }}
        className="w-full h-8 px-3 flex items-center gap-2 text-[#bdc9d5] hover:text-white hover:bg-hub-surface-hover text-left transition-colors"
      >
        <Edit3 size={13} />
        <span>Rename</span>
      </button>

      {type === 'file' && (
        <>
          <button
            onClick={() => {
              onClose();
              onDownload(item);
            }}
            className="w-full h-8 px-3 flex items-center gap-2 text-[#bdc9d5] hover:text-white hover:bg-hub-surface-hover text-left transition-colors"
          >
            <Download size={13} />
            <span>Download</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onMove(item);
            }}
            className="w-full h-8 px-3 flex items-center gap-2 text-[#bdc9d5] hover:text-white hover:bg-hub-surface-hover text-left transition-colors"
          >
            <FolderInput size={13} />
            <span>Move to...</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onCopy(item);
            }}
            className="w-full h-8 px-3 flex items-center gap-2 text-[#bdc9d5] hover:text-white hover:bg-hub-surface-hover text-left transition-colors"
          >
            <Copy size={13} />
            <span>Make a copy</span>
          </button>
        </>
      )}

      <div className="h-[1px] bg-hub-line my-1" />

      <button
        onClick={() => {
          onClose();
          onDelete(item, type);
        }}
        className="w-full h-8 px-3 flex items-center gap-2 text-hub-danger hover:bg-hub-danger/10 text-left transition-colors"
      >
        <Trash2 size={13} />
        <span>Delete</span>
      </button>
    </div>
  );
}
