import React, { useState, useRef, useEffect } from 'react';
import {
  Edit3,
  Copy,
  FolderInput,
  Download,
  MoreHorizontal,
  Save,
  Trash2,
  ChevronLeft,
  PanelLeftOpen,
} from 'lucide-react';
import { getFileIcon } from '../../utils/fileIcons';
import { isCodeFile } from '../../utils/fileTypes';

export function FileToolbar({
  file,
  currentPath = [],
  isDirty = false,
  isSaving = false,
  onRename,
  onCopy,
  onMove,
  onDownload,
  onSave,
  onDelete,
  onBack,
  isExplorerOpen = true,
  onExpandExplorer,
}) {
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMoreMenu(false);
      }
    };
    if (showMoreMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showMoreMenu]);

  if (!file) return null;

  // Path string
  const pathParts = ['Home', ...currentPath.map((p) => p.name)];
  const displayPath = pathParts.join(' / ');
  const isCode = isCodeFile(file.filename);

  return (
    <div className="h-14 px-4 bg-hub-header border-b border-hub-line flex items-center justify-between shrink-0 select-none relative z-10">
      {/* File info */}
      <div className="flex items-center gap-2 md:gap-2.5 min-w-0 pr-2">
        {onBack && (
          <button
            onClick={onBack}
            className="md:hidden flex items-center justify-center w-7 h-7 rounded text-hub-muted hover:text-white hover:bg-white/5 shrink-0 transition-colors"
            title="Back to explorer"
            aria-label="Back to explorer"
          >
            <ChevronLeft size={16} />
          </button>
        )}

        {/* On desktop: expand explorer button when collapsed */}
        {!isExplorerOpen && onExpandExplorer && (
          <button
            onClick={onExpandExplorer}
            className="hidden md:flex items-center justify-center w-7 h-7 rounded text-hub-muted hover:text-white hover:bg-white/5 shrink-0 transition-colors"
            title="Expand explorer"
            aria-label="Expand explorer"
          >
            <PanelLeftOpen size={15} />
          </button>
        )}
        <div className="shrink-0 p-1.5 rounded bg-hub-surface border border-hub-line">
          {getFileIcon(file.filename, 18)}
        </div>
        <div className="flex flex-col min-w-0 leading-tight">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-xs text-white truncate font-mono">
              {file.filename}
            </span>
            {isDirty && (
              <span className="w-1.5 h-1.5 rounded-full bg-hub-violet animate-pulse" title="Unsaved changes" />
            )}
          </div>
          <span className="text-[10px] text-hub-subtle truncate mt-0.5 font-mono">
            {displayPath}
          </span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-1.5 shrink-0 relative" ref={menuRef}>
        <button
          onClick={onRename}
          className="h-7 px-2 md:px-2.5 rounded text-[11px] font-medium flex items-center gap-1.5 bg-hub-surface border border-hub-line text-[#bbc8d5] hover:text-white hover:border-[#314359] hover:bg-hub-surface-hover transition-all"
          title="Rename file"
        >
          <Edit3 size={13} />
          <span className="hidden md:inline">Rename</span>
        </button>

        <button
          onClick={onCopy}
          className="h-7 px-2 md:px-2.5 rounded text-[11px] font-medium flex items-center gap-1.5 bg-hub-surface border border-hub-line text-[#bbc8d5] hover:text-white hover:border-[#314359] hover:bg-hub-surface-hover transition-all"
          title="Copy file to folder"
        >
          <Copy size={13} />
          <span className="hidden md:inline">Copy</span>
        </button>

        <button
          onClick={onMove}
          className="h-7 px-2 md:px-2.5 rounded text-[11px] font-medium flex items-center gap-1.5 bg-hub-surface border border-hub-line text-[#bbc8d5] hover:text-white hover:border-[#314359] hover:bg-hub-surface-hover transition-all"
          title="Move file to folder"
        >
          <FolderInput size={13} />
          <span className="hidden md:inline">Move</span>
        </button>

        <button
          onClick={onDownload}
          className="h-7 px-2 md:px-2.5 rounded text-[11px] font-medium flex items-center gap-1.5 bg-hub-surface border border-hub-line text-[#bbc8d5] hover:text-white hover:border-[#314359] hover:bg-hub-surface-hover transition-all"
          title="Download file"
        >
          <Download size={13} />
          <span className="hidden md:inline">Download</span>
        </button>

        {/* More Actions Dropdown Button */}
        <button
          onClick={() => setShowMoreMenu((prev) => !prev)}
          className={`h-7 w-7 rounded flex items-center justify-center border transition-all ${
            showMoreMenu
              ? 'bg-hub-surface-hover border-hub-cyan text-white'
              : 'bg-hub-surface border-hub-line text-[#bbc8d5] hover:text-white hover:border-[#314359]'
          }`}
          title="More actions"
        >
          <MoreHorizontal size={14} />
        </button>

        {/* Dropdown Menu - only Move to trash / Delete */}
        {showMoreMenu && (
          <div className="absolute right-0 top-9 w-44 py-1 rounded-lg bg-[#111925] border border-[#2c3b4f] shadow-dialog z-50 text-xs animate-modal-enter">
            <button
              onClick={() => {
                setShowMoreMenu(false);
                onDelete();
              }}
              className="w-full h-8 px-3 flex items-center gap-2 text-hub-danger hover:bg-hub-danger/10 text-left transition-colors"
            >
              <Trash2 size={13} />
              <span>Move to trash / Delete</span>
            </button>
          </div>
        )}

        {/* Save button (for code / text files) */}
        {isCode && (
          <button
            onClick={onSave}
            disabled={!isDirty || isSaving}
            className={`h-7 px-3.5 rounded text-[11px] font-semibold flex items-center gap-1.5 transition-all ${
              isDirty
                ? 'bg-hub-cyan hover:bg-hub-cyan-bright text-[#021417] shadow-glow-cyan cursor-pointer'
                : 'bg-hub-surface border border-hub-line text-hub-subtle cursor-not-allowed opacity-50'
            }`}
            title={isDirty ? "Save changes (Ctrl+S)" : "No unsaved changes"}
          >
            <Save size={13} />
            <span>{isSaving ? "Saving..." : "Save"}</span>
          </button>
        )}
      </div>
    </div>
  );
}
