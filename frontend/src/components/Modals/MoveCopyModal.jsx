import React, { useState, useMemo } from 'react';
import { X, FolderInput, Copy, Home, ChevronRight, Folder, FolderOpen } from 'lucide-react';

export function MoveCopyModal({
  isOpen,
  mode = 'move', // 'move' | 'copy'
  file,
  allFolders = [],
  onClose,
  onConfirm,
}) {
  const [selectedFolderId, setSelectedFolderId] = useState(null);
  const [expandedFolders, setExpandedFolders] = useState(() => new Set(['__root__']));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Group folders by parent_id
  const foldersByParent = useMemo(() => {
    const map = {};
    allFolders.forEach((f) => {
      const key = f.parent_id === null ? 'root' : String(f.parent_id);
      if (!map[key]) map[key] = [];
      map[key].push(f);
    });
    Object.values(map).forEach((list) => list.sort((a, b) => a.name.localeCompare(b.name)));
    return map;
  }, [allFolders]);

  // Compute path of the currently selected destination folder
  const destinationPathString = useMemo(() => {
    if (selectedFolderId === null) return 'Home';
    const path = [];
    let curr = allFolders.find((f) => f.id === selectedFolderId);
    let guard = 0;
    while (curr && guard < 50) {
      path.unshift(curr.name);
      if (curr.parent_id === null) break;
      curr = allFolders.find((f) => f.id === curr.parent_id);
      guard++;
    }
    return ['Home', ...path].join(' / ');
  }, [selectedFolderId, allFolders]);

  if (!isOpen || !file) return null;

  const toggleExpand = (id) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleConfirm = async () => {
    setLoading(true);
    setError('');
    try {
      await onConfirm(file.id, selectedFolderId, mode);
      onClose();
    } catch (err) {
      setError(err.message || `Failed to ${mode} file`);
    } finally {
      setLoading(false);
    }
  };

  const renderFolderItem = (folder, depth = 0) => {
    const isExpanded = expandedFolders.has(folder.id);
    const isSelected = selectedFolderId === folder.id;
    const children = foldersByParent[String(folder.id)] || [];
    const hasChildren = children.length > 0;
    const paddingLeft = 12 + depth * 16;

    return (
      <div key={`dest-${folder.id}`} className="flex flex-col">
        <div
          role="button"
          tabIndex={0}
          style={{ paddingLeft: `${paddingLeft}px` }}
          onClick={() => setSelectedFolderId(folder.id)}
          className={`h-7 pr-3 flex items-center gap-1.5 cursor-pointer select-none text-[11px] font-mono transition-colors ${
            isSelected
              ? 'bg-hub-cyan-dark text-white font-medium border-l-2 border-hub-cyan'
              : 'text-[#a9b7c6] hover:text-white hover:bg-white/5'
          }`}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleExpand(folder.id);
            }}
            className="w-4 h-4 flex items-center justify-center text-hub-subtle hover:text-white"
          >
            {hasChildren ? (
              <ChevronRight
                size={11}
                className={`transition-transform duration-150 ${isExpanded ? 'rotate-90 text-hub-muted' : ''}`}
              />
            ) : (
              <span className="w-2.5" />
            )}
          </button>

          {isExpanded ? (
            <FolderOpen size={14} className="text-hub-folder shrink-0" />
          ) : (
            <Folder size={14} className="text-hub-folder shrink-0" />
          )}

          <span className="truncate flex-1">{folder.name}</span>
        </div>

        {isExpanded && children.map((c) => renderFolderItem(c, depth + 1))}
      </div>
    );
  };

  const rootFolders = foldersByParent.root || [];
  const isRootExpanded = expandedFolders.has('__root__');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm animate-fade-in p-4"
      onMouseDown={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl bg-hub-surface border border-hub-line shadow-dialog animate-modal-enter overflow-hidden"
        onMouseDown={(e) => e.stopPropagation()}
      >
        {/* Head */}
        <div className="px-5 py-4 flex items-center justify-between border-b border-hub-line">
          <div>
            <div className="text-[9px] font-bold tracking-[0.18em] text-hub-cyan">
              {mode.toUpperCase()} FILE
            </div>
            <h3 className="text-sm font-semibold text-white mt-0.5 font-mono truncate max-w-xs">
              {mode === 'move' ? 'Move' : 'Copy'} &ldquo;{file.filename}&rdquo;
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-hub-muted hover:text-white hover:bg-white/5 transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-3">
          <p className="text-xs text-hub-muted">
            Choose a destination folder:
          </p>

          {/* Tree destination container */}
          <div className="border border-hub-line rounded-lg bg-[#080d15] overflow-y-auto max-h-56 py-1">
            {/* Root "Home" node */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => setSelectedFolderId(null)}
              className={`h-7 px-3 flex items-center gap-1.5 cursor-pointer select-none text-[11px] font-mono transition-colors ${
                selectedFolderId === null
                  ? 'bg-hub-cyan-dark text-white font-medium border-l-2 border-hub-cyan'
                  : 'text-[#a9b7c6] hover:text-white hover:bg-white/5'
              }`}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpand('__root__');
                }}
                className="w-4 h-4 flex items-center justify-center text-hub-subtle hover:text-white"
              >
                {rootFolders.length > 0 ? (
                  <ChevronRight
                    size={11}
                    className={`transition-transform duration-150 ${isRootExpanded ? 'rotate-90 text-hub-muted' : ''}`}
                  />
                ) : (
                  <span className="w-2.5" />
                )}
              </button>

              <Home size={13} className="text-hub-cyan shrink-0" />
              <span className="truncate font-semibold text-white">Home</span>
            </div>

            {/* Folder children */}
            {isRootExpanded && rootFolders.map((f) => renderFolderItem(f, 1))}
          </div>

          {/* Destination indicator box */}
          <div className="h-9 px-3 flex items-center gap-2 rounded-md bg-hub-cyan-soft border border-[#28515a] text-hub-cyan text-[11px] font-mono">
            <Folder size={14} className="shrink-0" />
            <span className="truncate">{destinationPathString}</span>
          </div>

          {error && <p className="text-[11px] text-hub-danger">{error}</p>}

          {/* Modal action buttons */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-hub-line-soft mt-1">
            <button
              type="button"
              onClick={onClose}
              className="h-8 px-3 rounded text-xs font-medium bg-hub-surface-2 border border-hub-line text-[#bbc8d5] hover:text-white transition-all"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={loading}
              className="h-8 px-4 rounded text-xs font-semibold flex items-center gap-1.5 bg-hub-cyan hover:bg-hub-cyan-bright text-[#021417] shadow-glow-cyan transition-all disabled:opacity-50"
            >
              {mode === 'move' ? <FolderInput size={13} /> : <Copy size={13} />}
              <span>{loading ? (mode === 'move' ? 'Moving...' : 'Copying...') : (mode === 'move' ? 'Move here' : 'Copy here')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
