import React from 'react';
import { Home, ChevronRight } from 'lucide-react';

export function Breadcrumbs({ currentFolderId, path = [], onNavigate }) {
  return (
    <div className="h-8 px-3 flex items-center gap-1.5 text-[11px] text-hub-muted border-b border-hub-line-soft overflow-x-auto whitespace-nowrap scrollbar-none">
      <button
        onClick={() => onNavigate(null)}
        className={`flex items-center gap-1 px-1.5 py-0.5 rounded hover:text-white hover:bg-white/5 transition-colors ${
          currentFolderId === null ? 'text-hub-cyan font-medium' : ''
        }`}
        title="Home"
      >
        <Home size={12} />
        <span>Home</span>
      </button>

      {path.map((folder, index) => {
        const isLast = index === path.length - 1;
        return (
          <React.Fragment key={folder.id}>
            <ChevronRight size={10} className="text-hub-subtle shrink-0" />
            <button
              onClick={() => onNavigate(folder.id)}
              className={`px-1.5 py-0.5 rounded hover:text-white hover:bg-white/5 transition-colors truncate max-w-[120px] ${
                isLast && currentFolderId === folder.id ? 'text-white font-medium' : ''
              }`}
              title={folder.name}
            >
              {folder.name}
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );
}
