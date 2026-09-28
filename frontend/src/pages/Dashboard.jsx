import React, { useState, useEffect, useCallback } from 'react';
import { Header } from '../components/Header/Header';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { EmptyState } from '../components/EmptyState/EmptyState';
import { EditorPage } from './EditorPage';
import { StatusBar } from '../components/Layout/StatusBar';
import { ContextMenu } from '../components/Layout/ContextMenu';
import { CreateFolderModal } from '../components/Modals/CreateFolderModal';
import { RenameModal } from '../components/Modals/RenameModal';
import { MoveCopyModal } from '../components/Modals/MoveCopyModal';
import { DeleteConfirmModal } from '../components/Modals/DeleteConfirmModal';
import { useFolders } from '../hooks/useFolders';
import { useFiles } from '../hooks/useFiles';
import { useToast } from '../components/Toasts/ToastContext';
import { isCodeFile } from '../utils/fileTypes';
import { PanelLeftOpen } from 'lucide-react';

export function Dashboard({ onLogout }) {
  const { showToast } = useToast();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isExplorerOpen, setIsExplorerOpen] = useState(true);

  // Folders hook
  const {
    currentFolderId,
    currentPath,
    allFolders,
    expandedFolderIds,
    loadAllFolders,
    navigateToFolder,
    toggleFolder,
    createFolder,
    renameFolder,
    deleteFolder,
  } = useFolders();

  // Files hook
  const {
    allFiles,
    currentFiles,
    selectedFile,
    fileContent,
    rawBlob,
    blobUrl,
    isDirty,
    isSaving,
    isUploading,
    uploadProgress,
    setIsDirty,
    setFileContent,
    loadAllFiles,
    loadFolderFiles,
    openFile,
    closeFile,
    saveFile,
    renameFile,
    deleteFile,
    moveFile,
    copyFile,
    uploadFile,
    downloadFile,
  } = useFiles();

  // Modal states
  const [isCreateFolderOpen, setIsCreateFolderOpen] = useState(false);
  const [renameModal, setRenameModal] = useState({ isOpen: false, item: null, type: 'file' });
  const [moveCopyModal, setMoveCopyModal] = useState({ isOpen: false, mode: 'move', file: null });
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, item: null, type: 'file' });
  const [contextMenu, setContextMenu] = useState({ isOpen: false, position: { x: 0, y: 0 }, item: null, type: 'file' });

  // Initial load
  const reloadData = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([
        loadAllFolders(),
        loadAllFiles(),
        loadFolderFiles(currentFolderId),
      ]);
    } catch (err) {
      showToast(err.message || 'Error updating filesystem', 'error');
    } finally {
      setIsRefreshing(false);
    }
  }, [currentFolderId, loadAllFolders, loadAllFiles, loadFolderFiles, showToast]);

  useEffect(() => {
    reloadData();
  }, [reloadData]);

  // Load folder contents when currentFolderId changes
  useEffect(() => {
    loadFolderFiles(currentFolderId);
  }, [currentFolderId, loadFolderFiles]);

  // Unsaved changes safety confirmation before navigating/closing
  const confirmNavigation = () => {
    if (isDirty) {
      return window.confirm('You have unsaved changes. Are you sure you want to discard them?');
    }
    return true;
  };

  const handleNavigateFolder = async (folderId) => {
    if (!confirmNavigation()) return;
    await navigateToFolder(folderId);
  };

  const handleGoHome = async () => {
    if (!confirmNavigation()) return;
    closeFile();
    await navigateToFolder(null);
  };

  const handleOpenFile = async (file) => {
    if (!confirmNavigation()) return;
    try {
      await openFile(file);
    } catch (err) {
      showToast(err.message || 'Could not open file', 'error');
    }
  };

  // Upload handler
  const handleUploadFile = async (file) => {
    try {
      const res = await uploadFile(file, currentFolderId);
      showToast(`Uploaded "${file.name}" successfully`, 'success');
      await reloadData();
      if (res && res.file) {
        await openFile(res.file);
      }
    } catch (err) {
      showToast(err.message || 'Upload failed', 'error');
    }
  };

  // Save active file
  const handleSaveFile = async () => {
    if (!selectedFile) return;
    try {
      await saveFile(fileContent);
      showToast('File saved successfully', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to save file', 'error');
    }
  };

  // Context menu launcher
  const handleContextMenu = (e, item, type) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({
      isOpen: true,
      position: { x: e.clientX, y: e.clientY },
      item,
      type,
    });
  };

  // Context menu actions
  const handleContextOpen = (item, type) => {
    if (type === 'folder') {
      handleNavigateFolder(item.id);
    } else {
      handleOpenFile(item);
    }
  };

  const handleContextRename = (item, type) => {
    setRenameModal({ isOpen: true, item, type });
  };

  const handleContextMove = (item) => {
    setMoveCopyModal({ isOpen: true, mode: 'move', file: item });
  };

  const handleContextCopy = (item) => {
    setMoveCopyModal({ isOpen: true, mode: 'copy', file: item });
  };

  const handleContextDelete = (item, type) => {
    setDeleteModal({ isOpen: true, item, type });
  };

  // Modal actions
  const handleCreateFolder = async (name) => {
    await createFolder(name, currentFolderId);
    showToast(`Folder "${name}" created`, 'success');
    await reloadData();
  };

  const handleRename = async (id, newName, type) => {
    if (type === 'folder') {
      await renameFolder(id, newName);
      showToast(`Folder renamed to "${newName}"`, 'success');
    } else {
      await renameFile(id, newName);
      showToast(`File renamed to "${newName}"`, 'success');
    }
    await reloadData();
  };

  const handleMoveCopy = async (fileId, destFolderId, mode) => {
    if (mode === 'move') {
      await moveFile(fileId, destFolderId);
      showToast('File moved successfully', 'success');
    } else {
      await copyFile(fileId, destFolderId);
      showToast('File copied successfully', 'success');
    }
    await reloadData();
  };

  const handleDelete = async (id, type) => {
    if (type === 'folder') {
      await deleteFolder(id);
      showToast('Folder deleted', 'success');
    } else {
      await deleteFile(id);
      showToast('File deleted', 'success');
    }
    await reloadData();
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-hub-bg text-hub-text overflow-hidden select-none">
      {/* Top Application Header */}
      <Header
        onNewFolder={() => setIsCreateFolderOpen(true)}
        onUploadFile={handleUploadFile}
        isUploading={isUploading}
        uploadProgress={uploadProgress}
        onLogout={onLogout}
        onGoHome={handleGoHome}
      />

      {/* Main Workspace (Sidebar + Center Content) */}
      <div className="flex-1 flex min-h-0 relative overflow-hidden">
        {/* Sidebar: fullscreen on mobile when no file selected, fluid 270px on desktop */}
        <Sidebar
          className={`${selectedFile ? 'hidden md:flex' : 'flex'} ${
            !isExplorerOpen ? 'md:w-0 md:opacity-0 md:border-none' : 'w-full md:w-[270px] md:opacity-100 md:border-r md:border-hub-line'
          }`}
          onRefresh={reloadData}
          onCollapse={() => setIsExplorerOpen(false)}
          isRefreshing={isRefreshing}
          currentFolderId={currentFolderId}
          currentPath={currentPath}
          allFolders={allFolders}
          allFiles={allFiles}
          selectedFileId={selectedFile?.id}
          expandedFolderIds={expandedFolderIds}
          onToggleFolder={toggleFolder}
          onNavigateFolder={handleNavigateFolder}
          onOpenFile={handleOpenFile}
          onContextMenu={handleContextMenu}
        />

        {/* Central Workspace Area: fullscreen on mobile when file is open, flex-1 on desktop */}
        <main className={`flex-1 flex-col min-w-0 bg-[#090e16] relative overflow-hidden ${selectedFile ? 'flex w-full' : 'hidden md:flex'}`}>
          {/* Reopen explorer button when collapsed on desktop (shown when on EmptyState) */}
          {!isExplorerOpen && !selectedFile && (
            <div className="absolute left-3 top-2.5 z-20 hidden md:block">
              <button
                onClick={() => setIsExplorerOpen(true)}
                className="w-7 h-7 rounded flex items-center justify-center text-hub-muted hover:text-white hover:bg-white/5 transition-colors"
                title="Expand explorer"
                aria-label="Expand explorer"
              >
                <PanelLeftOpen size={15} />
              </button>
            </div>
          )}

          {/* If a file is selected: show toolbar and editor/viewer */}
          {selectedFile ? (
            <EditorPage
              file={selectedFile}
              currentPath={currentPath}
              content={fileContent}
              isDirty={isDirty}
              isSaving={isSaving}
              blobUrl={blobUrl}
              rawBlob={rawBlob}
              onChangeContent={(val) => {
                setFileContent(val);
                setIsDirty(true);
              }}
              onSave={handleSaveFile}
              onRename={() => setRenameModal({ isOpen: true, item: selectedFile, type: 'file' })}
              onCopy={() => setMoveCopyModal({ isOpen: true, mode: 'copy', file: selectedFile })}
              onMove={() => setMoveCopyModal({ isOpen: true, mode: 'move', file: selectedFile })}
              onDownload={() => downloadFile(selectedFile.id, selectedFile.filename)}
              onDelete={() => setDeleteModal({ isOpen: true, item: selectedFile, type: 'file' })}
              onBack={closeFile}
              isExplorerOpen={isExplorerOpen}
              onExpandExplorer={() => setIsExplorerOpen(true)}
            />
          ) : (
            /* Welcome / Empty State */
            <EmptyState />
          )}

          {/* Bottom Status Bar */}
          <StatusBar
            file={selectedFile}
            isDirty={isDirty}
            isSaving={isSaving}
            itemCount={currentFiles.length}
          />
        </main>
      </div>

      {/* Context Menu */}
      <ContextMenu
        isOpen={contextMenu.isOpen}
        position={contextMenu.position}
        item={contextMenu.item}
        type={contextMenu.type}
        onClose={() => setContextMenu((prev) => ({ ...prev, isOpen: false }))}
        onOpen={handleContextOpen}
        onRename={handleContextRename}
        onDownload={(file) => downloadFile(file.id, file.filename)}
        onMove={handleContextMove}
        onCopy={handleContextCopy}
        onDelete={handleContextDelete}
      />

      {/* Modals */}
      <CreateFolderModal
        isOpen={isCreateFolderOpen}
        onClose={() => setIsCreateFolderOpen(false)}
        onCreate={handleCreateFolder}
      />

      <RenameModal
        isOpen={renameModal.isOpen}
        item={renameModal.item}
        type={renameModal.type}
        onClose={() => setRenameModal({ isOpen: false, item: null, type: 'file' })}
        onRename={handleRename}
      />

      <MoveCopyModal
        isOpen={moveCopyModal.isOpen}
        mode={moveCopyModal.mode}
        file={moveCopyModal.file}
        allFolders={allFolders}
        onClose={() => setMoveCopyModal({ isOpen: false, mode: 'move', file: null })}
        onConfirm={handleMoveCopy}
      />

      <DeleteConfirmModal
        isOpen={deleteModal.isOpen}
        item={deleteModal.item}
        type={deleteModal.type}
        onClose={() => setDeleteModal({ isOpen: false, item: null, type: 'file' })}
        onConfirm={handleDelete}
      />
    </div>
  );
}
