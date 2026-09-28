import React from 'react';
import { ChevronRight, MoreVertical } from 'lucide-react';
import { getFileIcon, getFolderIcon } from '../../utils/fileIcons';

export function FileTreeFolderItem({
  folder,
  depth = 0,
  isOpen = false,
  isSelected = false,
  hasChildren = false,
  onToggle,
  onSelect,
  onContextMenu,
}) {
  const paddingLeft = 6 + depth * 14;

  return (
    <div
      role="button"
      tabIndex={0}
      style={{ paddingLeft: `${paddingLeft}px` }}
      onClick={onSelect}
      onDoubleClick={onSelect}
      onContextMenu={(e) => onContextMenu(e, folder, 'folder')}
      className={`group relative h-7 pr-2 flex items-center gap-1.5 text-[11px] cursor-pointer select-none transition-colors ${
        isSelected
          ? 'bg-gradient-to-r from-hub-cyan-dark/80 to-[#122b36]/60 text-white font-medium before:absolute before:left-0 before:top-1 before:bottom-1 before:w-[2px] before:bg-hub-cyan before:rounded-r before:shadow-[0_0_6px_#36d8db]'
          : 'text-[#a9b7c6] hover:text-white hover:bg-white/5'
      }`}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        className="w-4 h-4 flex items-center justify-center text-hub-subtle hover:text-white transition-colors"
        title={hasChildren ? (isOpen ? 'Collapse' : 'Expand') : undefined}
      >
        {hasChildren ? (
          <ChevronRight
            size={12}
            className={`transition-transform duration-150 ${isOpen ? 'rotate-90 text-hub-muted' : ''}`}
          />
        ) : (
          <span className="w-3" />
        )}
      </button>

      <span className="shrink-0">{getFolderIcon(isOpen, 14)}</span>

      <span className="truncate flex-1 font-mono text-[11px]">{folder.name}</span>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onContextMenu(e, folder, 'folder');
        }}
        className="opacity-0 group-hover:opacity-100 p-0.5 text-hub-muted hover:text-white rounded transition-opacity"
        title="More folder actions"
      >
        <MoreVertical size={13} />
      </button>
    </div>
  );
}

export function FileTreeFileItem({
  file,
  depth = 0,
  isSelected = false,
  onSelect,
  onContextMenu,
}) {
  const paddingLeft = 6 + depth * 14 + 16; // match chevron indent

  return (
    <div
      role="button"
      tabIndex={0}
      style={{ paddingLeft: `${paddingLeft}px` }}
      onClick={onSelect}
      onDoubleClick={onSelect}
      onContextMenu={(e) => onContextMenu(e, file, 'file')}
      className={`group relative h-7 pr-2 flex items-center gap-1.5 text-[11px] cursor-pointer select-none transition-colors ${
        isSelected
          ? 'bg-gradient-to-r from-hub-cyan-dark/80 to-[#122b36]/60 text-white font-medium before:absolute before:left-0 before:top-1 before:bottom-1 before:w-[2px] before:bg-hub-cyan before:rounded-r before:shadow-[0_0_6px_#36d8db]'
          : 'text-[#a9b7c6] hover:text-white hover:bg-white/5'
      }`}
    >
      <span className="shrink-0">{getFileIcon(file.filename, 14)}</span>

      <span className="truncate flex-1 font-mono text-[11px]">{file.filename}</span>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onContextMenu(e, file, 'file');
        }}
        className="opacity-0 group-hover:opacity-100 p-0.5 text-hub-muted hover:text-white rounded transition-opacity"
        title="More file actions"
      >
        <MoreVertical size={13} />
      </button>
    </div>
  );
}
