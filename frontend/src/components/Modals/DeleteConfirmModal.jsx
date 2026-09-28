import React, { useState } from 'react';
import { X, Trash2, AlertTriangle } from 'lucide-react';

export function DeleteConfirmModal({
  isOpen,
  item,
  type = 'file',
  onClose,
  onConfirm,
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen || !item) return null;

  const itemName = type === 'folder' ? item.name : item.filename;

  const handleConfirm = async () => {
    setLoading(true);
    setError('');
    try {
      await onConfirm(item.id, type);
      onClose();
    } catch (err) {
      setError(err.message || `Failed to delete ${type}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm animate-fade-in p-4"
      onMouseDown={onClose}
    >
      <div
        className="w-full max-w-sm rounded-xl bg-hub-surface border border-hub-line shadow-dialog animate-modal-enter overflow-hidden"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 flex items-center justify-between border-b border-hub-line">
          <div className="flex items-center gap-2 text-hub-danger">
            <AlertTriangle size={17} />
            <h3 className="text-sm font-semibold text-white">
              Delete {type}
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
          <p className="text-xs text-hub-muted leading-relaxed">
            Are you sure you want to permanently delete <strong className="text-white font-mono">{itemName}</strong>?
            {type === 'folder' && (
              <span className="block mt-1 text-[11px] text-hub-subtle">
                Folders must be empty before they can be deleted.
              </span>
            )}
          </p>

          {error && <p className="text-[11px] text-hub-danger mt-1">{error}</p>}

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-hub-line-soft mt-1">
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
              className="h-8 px-4 rounded text-xs font-semibold flex items-center gap-1.5 bg-hub-danger/90 hover:bg-hub-danger text-white transition-all disabled:opacity-50"
            >
              <Trash2 size={13} />
              <span>{loading ? 'Deleting...' : 'Delete'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
