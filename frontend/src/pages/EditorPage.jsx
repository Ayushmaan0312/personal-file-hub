import React from 'react';
import { FileToolbar } from '../components/Toolbar/FileToolbar';
import { CodeEditor } from '../components/Editor/CodeEditor';
import { FilePreview } from '../components/FilePreview/FilePreview';
import { isCodeFile } from '../utils/fileTypes';

export function EditorPage({
  file,
  currentPath = [],
  content = '',
  isDirty = false,
  isSaving = false,
  blobUrl,
  rawBlob,
  onChangeContent,
  onSave,
  onRename,
  onCopy,
  onMove,
  onDownload,
  onDelete,
  onBack,
  isExplorerOpen = true,
  onExpandExplorer,
}) {
  if (!file) return null;

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#090e16]">
      {/* File Action Toolbar */}
      <FileToolbar
        file={file}
        currentPath={currentPath}
        isDirty={isDirty}
        isSaving={isSaving}
        onRename={onRename}
        onCopy={onCopy}
        onMove={onMove}
        onDownload={onDownload}
        onSave={onSave}
        onDelete={onDelete}
        onBack={onBack}
        isExplorerOpen={isExplorerOpen}
        onExpandExplorer={onExpandExplorer}
      />

      {/* Editor or Preview Workspace */}
      <div className="flex-1 flex min-h-0 relative">
        {isCodeFile(file.filename) ? (
          <CodeEditor
            file={file}
            content={content}
            isDirty={isDirty}
            onChange={onChangeContent}
            onSave={onSave}
          />
        ) : (
          <FilePreview
            file={file}
            blobUrl={blobUrl}
            rawBlob={rawBlob}
            onDownload={onDownload}
          />
        )}
      </div>
    </div>
  );
}
