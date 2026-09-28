import React from 'react';
import {
  FileCode,
  FileText,
  Image as ImageIcon,
  FileArchive,
  Terminal,
  Braces,
  FileSpreadsheet,
  Presentation,
  File,
  Folder,
  FolderOpen
} from 'lucide-react';
import { getExtension, isImageFile, isPdfFile, isDocxFile, isPptxFile, isCodeFile } from './fileTypes';

export function getFileIcon(filename = '', size = 15, className = '') {
  const ext = getExtension(filename);

  if (isImageFile(filename)) {
    return <ImageIcon size={size} className={`text-hub-violet ${className}`} />;
  }

  if (isPdfFile(filename)) {
    return <FileText size={size} className={`text-hub-danger ${className}`} />;
  }

  if (isDocxFile(filename)) {
    return <FileText size={size} className={`text-blue-400 ${className}`} />;
  }

  if (isPptxFile(filename)) {
    return <Presentation size={size} className={`text-amber-400 ${className}`} />;
  }

  if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) {
    return <FileArchive size={size} className={`text-orange-400 ${className}`} />;
  }

  if (['json', 'yaml', 'yml'].includes(ext)) {
    return <Braces size={size} className={`text-hub-cyan ${className}`} />;
  }

  if (['sh', 'bash', 'zsh'].includes(ext)) {
    return <Terminal size={size} className={`text-emerald-400 ${className}`} />;
  }

  if (isCodeFile(filename)) {
    return <FileCode size={size} className={`text-hub-cyan ${className}`} />;
  }

  return <File size={size} className={`text-hub-muted ${className}`} />;
}

export function getFolderIcon(isOpen = false, size = 15, className = '') {
  if (isOpen) {
    return <FolderOpen size={size} className={`text-hub-folder ${className}`} />;
  }
  return <Folder size={size} className={`text-hub-folder ${className}`} />;
}
