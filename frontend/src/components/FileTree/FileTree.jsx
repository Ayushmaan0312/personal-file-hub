import React, { useMemo } from 'react';
import { Home, ChevronRight } from 'lucide-react';
import { FileTreeFolderItem, FileTreeFileItem } from '../FileTreeItem/FileTreeItem';

export function FileTree({
  folders = [],
  files = [],
  currentFolderId = null,
  selectedFileId = null,
  expandedFolderIds = new Set(),
  searchQuery = '',
  onToggleFolder,
  onSelectFolder,
  onOpenFile,
  onContextMenu,
}) {
  const cleanSearch = searchQuery.trim().toLowerCase();

  // Group folders and files by parent folder ID
  const { foldersByParent, filesByFolder } = useMemo(() => {
    const fByP = {};
    const fiByF = {};

    folders.forEach((f) => {
      const key = f.parent_id === null ? 'root' : String(f.parent_id);
      if (!fByP[key]) fByP[key] = [];
      fByP[key].push(f);
    });

    files.forEach((fi) => {
      const key = fi.folder_id === null ? 'root' : String(fi.folder_id);
      if (!fiByF[key]) fiByF[key] = [];
      fiByF[key].push(fi);
    });

    // Sort alphabetically
    Object.values(fByP).forEach((list) => list.sort((a, b) => a.name.localeCompare(b.name)));
    Object.values(fiByF).forEach((list) => list.sort((a, b) => a.filename.localeCompare(b.filename)));

    return { foldersByParent: fByP, filesByFolder: fiByF };
  }, [folders, files]);

  // Check if a folder or any of its descendants matches search
  const folderHasMatch = useMemo(() => {
    if (!cleanSearch) return () => true;

    const cache = new Map();
    const check = (folder) => {
      if (cache.has(folder.id)) return cache.get(folder.id);

      if (folder.name.toLowerCase().includes(cleanSearch)) {
        cache.set(folder.id, true);
        return true;
      }

      const childFiles = filesByFolder[String(folder.id)] || [];
      if (childFiles.some((f) => f.filename.toLowerCase().includes(cleanSearch))) {
        cache.set(folder.id, true);
        return true;
      }

      const childFolders = foldersByParent[String(folder.id)] || [];
      const hasMatch = childFolders.some(check);
      cache.set(folder.id, hasMatch);
      return hasMatch;
    };

    return check;
  }, [cleanSearch, filesByFolder, foldersByParent]);

  // Render a folder and its contents recursively
  const renderFolderBranch = (folder, depth) => {
    if (cleanSearch && !folderHasMatch(folder)) {
      return null;
    }

    const isExpanded = cleanSearch ? true : expandedFolderIds.has(folder.id);
    const isSelected = currentFolderId === folder.id;
    const childFolders = foldersByParent[String(folder.id)] || [];
    const childFiles = filesByFolder[String(folder.id)] || [];
    const hasChildren = childFolders.length > 0 || childFiles.length > 0;

    const filteredFiles = cleanSearch
      ? childFiles.filter((f) => f.filename.toLowerCase().includes(cleanSearch) || folder.name.toLowerCase().includes(cleanSearch))
      : childFiles;

    return (
      <div key={`folder-${folder.id}`} className="flex flex-col">
        <FileTreeFolderItem
          folder={folder}
          depth={depth}
          isOpen={isExpanded}
          isSelected={isSelected}
          hasChildren={hasChildren}
          onToggle={() => onToggleFolder(folder.id)}
          onSelect={() => onSelectFolder(folder.id)}
          onContextMenu={onContextMenu}
        />

        {isExpanded && (
          <div className="flex flex-col">
            {childFolders.map((subFolder) => renderFolderBranch(subFolder, depth + 1))}
            {filteredFiles.map((file) => (
              <FileTreeFileItem
                key={`file-${file.id}`}
                file={file}
                depth={depth + 1}
                isSelected={selectedFileId === file.id}
                onSelect={() => onOpenFile(file)}
                onContextMenu={onContextMenu}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  const rootFolders = foldersByParent.root || [];
  const rootFiles = filesByFolder.root || [];
  const isRootExpanded = cleanSearch ? true : expandedFolderIds.has('__root__');
  const rootHasChildren = rootFolders.length > 0 || rootFiles.length > 0;

  const filteredRootFiles = cleanSearch
    ? rootFiles.filter((f) => f.filename.toLowerCase().includes(cleanSearch))
    : rootFiles;

  return (
    <div className="flex flex-col py-1 text-xs select-none">
      {/* Root "Home" item */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelectFolder(null)}
        className={`group relative h-7 px-2 flex items-center gap-1.5 cursor-pointer transition-colors ${
          currentFolderId === null
            ? 'bg-gradient-to-r from-hub-cyan-dark/80 to-[#122b36]/60 text-white font-medium before:absolute before:left-0 before:top-1 before:bottom-1 before:w-[2px] before:bg-hub-cyan before:rounded-r before:shadow-[0_0_6px_#36d8db]'
            : 'text-[#a9b7c6] hover:text-white hover:bg-white/5'
        }`}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFolder('__root__');
          }}
          className="w-4 h-4 flex items-center justify-center text-hub-subtle hover:text-white transition-colors"
        >
          {rootHasChildren ? (
            <ChevronRight
              size={12}
              className={`transition-transform duration-150 ${isRootExpanded ? 'rotate-90 text-hub-muted' : ''}`}
            />
          ) : (
            <span className="w-3" />
          )}
        </button>

        <Home size={13} className="text-hub-cyan shrink-0" />
        <span className="font-mono text-[11px] font-medium text-white truncate">Home</span>
      </div>

      {/* Children under Home */}
      {isRootExpanded && (
        <div className="flex flex-col">
          {rootFolders.map((folder) => renderFolderBranch(folder, 1))}
          {filteredRootFiles.map((file) => (
            <FileTreeFileItem
              key={`file-${file.id}`}
              file={file}
              depth={1}
              isSelected={selectedFileId === file.id}
              onSelect={() => onOpenFile(file)}
              onContextMenu={onContextMenu}
            />
          ))}
        </div>
      )}

      {cleanSearch && rootFolders.length === 0 && filteredRootFiles.length === 0 && (
        <div className="p-4 text-center text-xs text-hub-subtle">
          No matching items found
        </div>
      )}
    </div>
  );
}
