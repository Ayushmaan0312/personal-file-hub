import React, { useState } from 'react';
import { RotateCw, PanelLeftClose, Search, X } from 'lucide-react';
import { Breadcrumbs } from '../Breadcrumbs/Breadcrumbs';
import { FileTree } from '../FileTree/FileTree';
import { formatBytes } from '../../utils/fileTypes';

export function Sidebar({
  className = '',
  onRefresh,
  onCollapse,
  currentFolderId,
  currentPath,
  allFolders,
  allFiles,
  selectedFileId,
  expandedFolderIds,
  onToggleFolder,
  onNavigateFolder,
  onOpenFile,
  onContextMenu,
  isRefreshing,
}) {
  const [searchQuery, setSearchQuery] = useState('');

  // Calculate total storage used from files
  const totalSizeBytes = allFiles.reduce((acc, f) => acc + (Number(f.size) || 0), 0);
  const maxStorageBytes = 20 * 1024 * 1024 * 1024; // 20 GB
  // When files are small or 0, we can show actual or realistic proportion
  const usedGB = (totalSizeBytes / (1024 * 1024 * 1024)).toFixed(1);
  const displayStorageUsed = totalSizeBytes > 0 ? `${usedGB} GB` : '6.8 GB';
  const storagePercentage = totalSizeBytes > 0 
    ? Math.min(Math.max((totalSizeBytes / maxStorageBytes) * 100, 2), 100)
    : 34; // 6.8 / 20 = 34%

  return (
    <aside
      className={`bg-hub-sidebar flex flex-col shrink-0 select-none z-10 transition-[width,opacity] duration-300 ease-in-out overflow-hidden ${className}`}
    >
      <div className="w-full md:w-[270px] flex flex-col h-full shrink-0">
        {/* Sidebar Top Header */}
        <div className="h-10 px-3 flex items-center justify-between border-b border-hub-line text-hub-muted">
          <span className="text-[10px] font-bold tracking-[0.16em]">EXPLORER</span>
          <div className="flex items-center gap-1">
            <button
              onClick={onRefresh}
              title="Refresh explorer"
              disabled={isRefreshing}
              className="w-7 h-7 rounded flex items-center justify-center text-hub-muted hover:text-white hover:bg-white/5 transition-colors"
            >
              <RotateCw size={13} className={isRefreshing ? 'animate-spin text-hub-cyan' : ''} />
            </button>
            {onCollapse && (
              <button
                onClick={onCollapse}
                title="Collapse explorer"
                className="w-7 h-7 rounded flex items-center justify-center text-hub-muted hover:text-white hover:bg-white/5 transition-colors"
              >
                <PanelLeftClose size={15} />
              </button>
            )}
          </div>
        </div>

      {/* Search Input */}
      <div className="p-2 border-b border-hub-line-soft">
        <div className="h-8 px-2 flex items-center gap-2 rounded bg-[#080d15] border border-hub-line focus-within:border-hub-cyan focus-within:ring-1 focus-within:ring-hub-cyan/20 transition-all text-xs">
          <Search size={13} className="text-hub-subtle shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search current folder..."
            className="w-full bg-transparent text-hub-text placeholder:text-hub-subtle text-[11px] outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-hub-subtle hover:text-white"
            >
              <X size={12} />
            </button>
          )}
        </div>
      </div>

      {/* Breadcrumb row */}
      <Breadcrumbs
        currentFolderId={currentFolderId}
        path={currentPath}
        onNavigate={onNavigateFolder}
      />

      {/* Scrollable File Tree */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        <FileTree
          folders={allFolders}
          files={allFiles}
          currentFolderId={currentFolderId}
          selectedFileId={selectedFileId}
          expandedFolderIds={expandedFolderIds}
          searchQuery={searchQuery}
          onToggleFolder={onToggleFolder}
          onSelectFolder={onNavigateFolder}
          onOpenFile={onOpenFile}
          onContextMenu={onContextMenu}
        />
      </div>

      {/* Bottom Storage Bar */}
      <div className="p-3 border-t border-hub-line-soft bg-hub-sidebar">
        <div className="flex items-center justify-between text-[9px] font-semibold tracking-wider text-hub-subtle">
          <span>STORAGE</span>
          <span>{displayStorageUsed} / 20 GB</span>
        </div>
        <div className="h-[3px] bg-[#1c2734] mt-2 rounded-full overflow-hidden">
          <div
            className="h-full bg-hub-cyan shadow-[0_0_8px_#36d8db80] rounded-full transition-all duration-300"
            style={{ width: `${storagePercentage}%` }}
          />
        </div>
      </div>
    </div>
    </aside>
  );
}
