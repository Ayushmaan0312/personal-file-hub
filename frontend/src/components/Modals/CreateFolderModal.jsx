import React, { useState, useEffect, useRef } from 'react';
import { X, FolderPlus } from 'lucide-react';

export function CreateFolderModal({ isOpen, onClose, onCreate }) {
  const [folderName, setFolderName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setFolderName('');
      setError('');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = folderName.trim();
    if (!trimmed) {
      setError('Folder name cannot be empty');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await onCreate(trimmed);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to create folder');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in p-4"
      onMouseDown={onClose}
    >
      <div
        className="w-full max-w-sm rounded-xl bg-hub-surface border border-hub-line shadow-dialog animate-modal-enter overflow-hidden"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 flex items-center justify-between border-b border-hub-line">
          <div>
            <div className="text-[9px] font-bold tracking-[0.18em] text-hub-cyan">
              NEW FOLDER
            </div>
            <h3 className="text-sm font-semibold text-white mt-0.5">
              Create new folder
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-hub-muted hover:text-white hover:bg-white/5 transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4">
          <div>
            <label className="block text-[10px] font-bold tracking-wider text-hub-muted uppercase mb-1.5">
              Folder name
            </label>
            <input
              ref={inputRef}
              type="text"
              value={folderName}
              onChange={(e) => setFolderName(e.target.value)}
              placeholder="e.g. Projects, Assets, Docs"
              className="w-full h-9 px-3 rounded-lg bg-[#080d15] border border-hub-line text-xs text-white placeholder:text-hub-subtle outline-none focus:border-hub-cyan focus:ring-1 focus:ring-hub-cyan/20 transition-all"
            />
            {error && <p className="text-[11px] text-hub-danger mt-1.5">{error}</p>}
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-hub-line-soft">
            <button
              type="button"
              onClick={onClose}
              className="h-8 px-3 rounded text-xs font-medium bg-hub-surface-2 border border-hub-line text-[#bbc8d5] hover:text-white transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !folderName.trim()}
              className="h-8 px-4 rounded text-xs font-semibold flex items-center gap-1.5 bg-hub-cyan hover:bg-hub-cyan-bright text-[#021417] shadow-glow-cyan transition-all disabled:opacity-50"
            >
              <FolderPlus size={13} />
              <span>{loading ? 'Creating...' : 'Create folder'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
