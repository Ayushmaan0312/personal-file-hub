import React, { useRef } from 'react';
import { FolderPlus, Upload, LogOut } from 'lucide-react';
import mikuSmallLogo from '../../assets/miku-small-logo.png';

export function Header({
  onNewFolder,
  onUploadFile,
  isUploading,
  uploadProgress,
  onLogout,
  onGoHome,
}) {
  const fileInputRef = useRef(null);

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      onUploadFile(e.target.files[0]);
    }
  };

  return (
    <header className="h-14 bg-hub-header border-b border-hub-line flex items-center justify-between px-3 relative z-20 select-none">
      {/* Brand logo & title */}
      <div
        role="button"
        tabIndex={0}
        onClick={onGoHome}
        className="flex items-center gap-2.5 cursor-pointer hover:opacity-95 transition-opacity outline-none"
        title="Go to Home"
      >
        <img
          src={mikuSmallLogo}
          alt="Personal File Hub logo"
          className="w-9 h-9 object-contain drop-shadow-[0_0_8px_rgba(54,216,219,0.35)]"
        />
        <div className="flex flex-col leading-none">
          <span className="font-semibold text-[13px] tracking-tight text-white">
            Personal File Hub
          </span>
          <span className="text-[8px] font-bold tracking-[0.18em] text-hub-cyan mt-0.5">
            PRIVATE CLOUD
          </span>
        </div>
      </div>

      {/* Top right actions */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          onClick={onNewFolder}
          className="h-8 px-2 sm:px-3 rounded text-xs font-medium flex items-center gap-1 sm:gap-1.5 bg-hub-surface border border-hub-line text-[#bbc8d5] hover:text-white hover:border-[#314359] hover:bg-hub-surface-hover transition-all"
        >
          <FolderPlus size={14} className="text-hub-cyan shrink-0" />
          <span className="hidden xs:inline sm:inline">Folder</span>
        </button>

        <button
          onClick={handleUploadClick}
          disabled={isUploading}
          className="h-8 px-2.5 sm:px-3.5 rounded text-xs font-semibold flex items-center gap-1 sm:gap-1.5 bg-hub-cyan hover:bg-hub-cyan-bright text-[#021417] shadow-glow-cyan transition-all disabled:opacity-50"
        >
          <Upload size={14} className="shrink-0" />
          <span>{isUploading ? `${uploadProgress}%` : 'Upload'}</span>
        </button>

        <button
          onClick={onLogout}
          title="Sign out"
          className="h-8 px-2 sm:px-2.5 rounded text-xs font-medium flex items-center gap-1.5 bg-hub-surface border border-hub-line text-[#bbc8d5] hover:text-hub-danger hover:border-hub-danger/40 hover:bg-hub-danger/10 transition-all"
        >
          <LogOut size={14} className="shrink-0" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>

      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Upload animated progress bar */}
      {isUploading && (
        <div className="absolute left-0 right-0 bottom-0 h-[2px] bg-hub-surface overflow-hidden">
          <div
            className="h-full bg-hub-cyan shadow-[0_0_8px_#36d8db] transition-all duration-200"
            style={{ width: `${Math.max(uploadProgress, 5)}%` }}
          />
        </div>
      )}
    </header>
  );
}
