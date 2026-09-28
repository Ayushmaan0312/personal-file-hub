import React, { useState, useEffect, useRef } from 'react';
import { X, Edit3 } from 'lucide-react';

export function RenameModal({ isOpen, item, type = 'file', onClose, onRename }) {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen && item) {
      const initial = type === 'folder' ? item.name : item.filename;
      setName(initial || '');
      setError('');
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
          // If file with extension, select filename before extension
          if (type === 'file' && initial && initial.includes('.')) {
            const dotIdx = initial.lastIndexOf('.');
            inputRef.current.setSelectionRange(0, dotIdx);
          } else {
            inputRef.current.select();
          }
        }
      }, 50);
    }
  }, [isOpen, item, type]);

  if (!isOpen || !item) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Name cannot be empty');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await onRename(item.id, trimmed, type);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to rename');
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
              RENAME {type.toUpperCase()}
            </div>
            <h3 className="text-sm font-semibold text-white mt-0.5">
              Rename {type === 'folder' ? 'folder' : 'file'}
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
              New name
            </label>
            <input
              ref={inputRef}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-[#080d15] border border-hub-line text-xs text-white placeholder:text-hub-subtle outline-none focus:border-hub-cyan focus:ring-1 focus:ring-hub-cyan/20 transition-all font-mono"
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
              disabled={loading || !name.trim()}
              className="h-8 px-4 rounded text-xs font-semibold flex items-center gap-1.5 bg-hub-cyan hover:bg-hub-cyan-bright text-[#021417] shadow-glow-cyan transition-all disabled:opacity-50"
            >
              <Edit3 size={13} />
              <span>{loading ? 'Renaming...' : 'Rename'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
