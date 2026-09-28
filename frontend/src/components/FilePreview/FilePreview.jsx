import React, { useState, useEffect } from 'react';
import mammoth from 'mammoth';
import { Download, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { isImageFile, isPdfFile, isDocxFile, formatBytes } from '../../utils/fileTypes';
import { getFileIcon } from '../../utils/fileIcons';

export function FilePreview({ file, blobUrl, rawBlob, onDownload }) {
  const [docxHtml, setDocxHtml] = useState('');
  const [loadingDocx, setLoadingDocx] = useState(false);
  const [zoom, setZoom] = useState(1);

  // Convert DOCX to HTML via mammoth
  useEffect(() => {
    if (file && isDocxFile(file.filename) && rawBlob) {
      setLoadingDocx(true);
      rawBlob
        .arrayBuffer()
        .then((arrayBuffer) => mammoth.convertToHtml({ arrayBuffer }))
        .then((result) => {
          setDocxHtml(result.value || '<p>No content</p>');
        })
        .catch((err) => {
          console.error("DOCX conversion error:", err);
          setDocxHtml('<p class="text-red-500">Failed to render Word document.</p>');
        })
        .finally(() => setLoadingDocx(false));
    }
  }, [file, rawBlob]);

  if (!file) return null;

  // 1. Image Viewer
  if (isImageFile(file.filename) && blobUrl) {
    return (
      <div className="flex-1 flex flex-col min-h-0 bg-[#070b12] relative overflow-hidden select-none">
        {/* Floating Zoom Controls */}
        <div className="absolute top-[43px] right-4 z-10 flex items-center gap-1.5 p-1 rounded-lg bg-hub-surface/80 border border-hub-line backdrop-blur-md">
          <button
            onClick={() => setZoom((z) => Math.max(0.25, z - 0.25))}
            className="p-1.5 rounded hover:bg-white/10 text-hub-muted hover:text-white transition-colors"
            title="Zoom out"
          >
            <ZoomOut size={14} />
          </button>
          <span className="text-[11px] font-mono px-1.5 text-hub-text min-w-[45px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom((z) => Math.min(3, z + 0.25))}
            className="p-1.5 rounded hover:bg-white/10 text-hub-muted hover:text-white transition-colors"
            title="Zoom in"
          >
            <ZoomIn size={14} />
          </button>
          <button
            onClick={() => setZoom(1)}
            className="p-1.5 rounded hover:bg-white/10 text-hub-muted hover:text-white transition-colors"
            title="Reset zoom"
          >
            <RotateCcw size={14} />
          </button>
        </div>

        {/* Image Display */}
        <div className="flex-1 overflow-auto flex items-center justify-center p-8">
          <img
            src={blobUrl}
            alt={file.filename}
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
            className="max-w-full max-h-full object-contain rounded shadow-2xl transition-transform duration-100"
          />
        </div>
      </div>
    );
  }

  // 2. PDF Viewer
  if (isPdfFile(file.filename) && blobUrl) {
    return (
      <div className="flex-1 flex flex-col min-h-0 bg-[#1e232a]">
        <iframe
          src={blobUrl}
          title={file.filename}
          className="w-full h-full border-none"
        />
      </div>
    );
  }

  // 3. DOCX Viewer
  if (isDocxFile(file.filename)) {
    return (
      <div className="flex-1 overflow-auto bg-[#1a202c] p-6 flex justify-center">
        <div className="w-full max-w-4xl bg-white text-gray-900 rounded-lg shadow-2xl p-10 min-h-[900px] leading-relaxed">
          {loadingDocx ? (
            <div className="flex items-center justify-center h-48 text-gray-400 font-mono text-xs">
              Converting Word document...
            </div>
          ) : (
            <div
              className="prose max-w-none text-sm"
              dangerouslySetInnerHTML={{ __html: docxHtml }}
            />
          )}
        </div>
      </div>
    );
  }

  // 4. Default / Binary / Presentation Viewer
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_50%_40%,#101b25_0,#090e16_48%,#070b12_100%)] select-none">
      <div className="w-24 h-28 rounded-xl bg-hub-surface border border-hub-line shadow-dialog flex items-center justify-center mb-5">
        {getFileIcon(file.filename, 48)}
      </div>

      <h2 className="text-lg font-bold text-white mb-1.5 font-mono">
        {file.filename}
      </h2>

      <p className="text-xs text-hub-muted mb-6">
        {formatBytes(file.size)}
      </p>

      <button
        onClick={onDownload}
        className="px-5 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 bg-hub-cyan hover:bg-hub-cyan-bright text-[#021417] shadow-glow-cyan transition-all"
      >
        <Download size={14} />
        <span>Download File</span>
      </button>
    </div>
  );
}
