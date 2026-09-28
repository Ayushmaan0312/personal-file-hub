import { useState, useCallback } from 'react';
import * as fileService from '../services/files';
import { isCodeFile, isImageFile, isPdfFile, isDocxFile } from '../utils/fileTypes';

export function useFiles() {
  const [allFiles, setAllFiles] = useState([]);
  const [currentFiles, setCurrentFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileContent, setFileContent] = useState('');
  const [rawBlob, setRawBlob] = useState(null);
  const [blobUrl, setBlobUrl] = useState(null);
  const [loadingFile, setLoadingFile] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState(null);

  // Load all user files (for tree and total storage calculation)
  const loadAllFiles = useCallback(async () => {
    try {
      const res = await fileService.getAllFiles();
      if (res.success && Array.isArray(res.files)) {
        setAllFiles(res.files);
        return res.files;
      }
      return [];
    } catch (err) {
      console.error("Error loading all files:", err);
      return [];
    }
  }, []);

  // Load files in the specific folder
  const loadFolderFiles = useCallback(async (folderId) => {
    try {
      const res = await fileService.getFiles(folderId);
      if (res.success && Array.isArray(res.files)) {
        setCurrentFiles(res.files);
        return res.files;
      }
      return [];
    } catch (err) {
      console.error("Error loading folder files:", err);
      return [];
    }
  }, []);

  // Open a file
  const openFile = useCallback(async (file) => {
    setLoadingFile(true);
    setError(null);
    setSelectedFile(file);
    setIsDirty(false);

    // Clean up previous blob URL
    if (blobUrl) {
      window.URL.revokeObjectURL(blobUrl);
      setBlobUrl(null);
    }
    setRawBlob(null);
    setFileContent('');

    try {
      if (isCodeFile(file.filename)) {
        const res = await fileService.getFile(file.id);
        if (res.success) {
          setFileContent(res.content || '');
        }
      } else if (isImageFile(file.filename) || isPdfFile(file.filename) || isDocxFile(file.filename)) {
        const blob = await fileService.getRawFileBlob(file.id);
        setRawBlob(blob);
        const url = window.URL.createObjectURL(blob);
        setBlobUrl(url);
      }
    } catch (err) {
      console.error("Error opening file:", err);
      setError(err.message || "Failed to open file");
    } finally {
      setLoadingFile(false);
    }
  }, [blobUrl]);

  // Close the currently opened file
  const closeFile = useCallback(() => {
    if (blobUrl) {
      window.URL.revokeObjectURL(blobUrl);
      setBlobUrl(null);
    }
    setSelectedFile(null);
    setFileContent('');
    setRawBlob(null);
    setIsDirty(false);
    setError(null);
  }, [blobUrl]);

  // Save changes to the active code file
  const saveFile = useCallback(async (newContent) => {
    if (!selectedFile) return;
    setIsSaving(true);
    try {
      const contentToSave = newContent !== undefined ? newContent : fileContent;
      const res = await fileService.updateFile(selectedFile.id, contentToSave);
      setFileContent(contentToSave);
      setIsDirty(false);
      return res;
    } catch (err) {
      throw err;
    } finally {
      setIsSaving(false);
    }
  }, [selectedFile, fileContent]);

  // Rename a file
  const renameFile = useCallback(async (fileId, newFilename) => {
    const res = await fileService.renameFile(fileId, newFilename);
    if (selectedFile && selectedFile.id === fileId) {
      setSelectedFile((prev) => ({ ...prev, filename: newFilename }));
    }
    return res;
  }, [selectedFile]);

  // Delete a file
  const deleteFile = useCallback(async (fileId) => {
    const res = await fileService.deleteFile(fileId);
    if (selectedFile && selectedFile.id === fileId) {
      closeFile();
    }
    return res;
  }, [selectedFile, closeFile]);

  // Move a file
  const moveFile = useCallback(async (fileId, destinationFolderId) => {
    const res = await fileService.moveFile(fileId, destinationFolderId);
    return res;
  }, []);

  // Copy a file
  const copyFile = useCallback(async (fileId, destinationFolderId) => {
    const res = await fileService.copyFile(fileId, destinationFolderId);
    return res;
  }, []);

  // Upload a file
  const uploadFile = useCallback(async (file, folderId) => {
    setIsUploading(true);
    setUploadProgress(0);
    try {
      const res = await fileService.uploadFile(file, folderId, (percent) => {
        setUploadProgress(percent);
      });
      return res;
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  }, []);

  // Download a file
  const downloadFile = useCallback(async (fileId, filename) => {
    await fileService.downloadFile(fileId, filename);
  }, []);

  return {
    allFiles,
    currentFiles,
    selectedFile,
    fileContent,
    rawBlob,
    blobUrl,
    loadingFile,
    isDirty,
    isSaving,
    isUploading,
    uploadProgress,
    error,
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
  };
}
