import { useState, useCallback, useEffect } from 'react';
import * as fileService from '../services/files';

export function useFolders() {
  const [currentFolderId, setCurrentFolderId] = useState(null);
  const [currentPath, setCurrentPath] = useState([]);
  const [allFolders, setAllFolders] = useState([]);
  const [expandedFolderIds, setExpandedFolderIds] = useState(() => new Set(['__root__']));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load all folders
  const loadAllFolders = useCallback(async () => {
    try {
      const res = await fileService.getAllFolders();
      if (res.success && Array.isArray(res.folders)) {
        setAllFolders(res.folders);
        return res.folders;
      }
      return [];
    } catch (err) {
      console.error("Error loading folders:", err);
      setError(err.message);
      return [];
    }
  }, []);

  // Update breadcrumb path when currentFolderId changes
  const updatePath = useCallback(async (folderId) => {
    if (folderId === null) {
      setCurrentPath([]);
      return;
    }
    try {
      const res = await fileService.getFolderPath(folderId);
      if (res.success && Array.isArray(res.path)) {
        setCurrentPath(res.path);
        // Automatically expand folders along the current path
        setExpandedFolderIds((prev) => {
          const next = new Set(prev);
          res.path.forEach((f) => next.add(f.id));
          return next;
        });
      }
    } catch (err) {
      console.error("Error loading folder path:", err);
    }
  }, []);

  const navigateToFolder = useCallback(async (folderId) => {
    setCurrentFolderId(folderId);
    await updatePath(folderId);
  }, [updatePath]);

  const toggleFolder = useCallback((folderId) => {
    setExpandedFolderIds((prev) => {
      const next = new Set(prev);
      if (next.has(folderId)) {
        next.delete(folderId);
      } else {
        next.add(folderId);
      }
      return next;
    });
  }, []);

  const expandFolder = useCallback((folderId) => {
    setExpandedFolderIds((prev) => {
      const next = new Set(prev);
      next.add(folderId);
      return next;
    });
  }, []);

  const createFolder = useCallback(async (name, parentId = currentFolderId) => {
    setLoading(true);
    try {
      const res = await fileService.createFolder(name, parentId);
      await loadAllFolders();
      if (parentId) {
        expandFolder(parentId);
      }
      return res;
    } finally {
      setLoading(false);
    }
  }, [currentFolderId, expandFolder, loadAllFolders]);

  const renameFolder = useCallback(async (folderId, newName) => {
    setLoading(true);
    try {
      const res = await fileService.renameFolder(folderId, newName);
      await loadAllFolders();
      if (currentFolderId === folderId) {
        await updatePath(folderId);
      }
      return res;
    } finally {
      setLoading(false);
    }
  }, [currentFolderId, loadAllFolders, updatePath]);

  const deleteFolder = useCallback(async (folderId) => {
    setLoading(true);
    try {
      const res = await fileService.deleteFolder(folderId);
      if (currentFolderId === folderId) {
        await navigateToFolder(null);
      }
      await loadAllFolders();
      return res;
    } finally {
      setLoading(false);
    }
  }, [currentFolderId, loadAllFolders, navigateToFolder]);

  return {
    currentFolderId,
    currentPath,
    allFolders,
    expandedFolderIds,
    loading,
    error,
    loadAllFolders,
    navigateToFolder,
    toggleFolder,
    expandFolder,
    setExpandedFolderIds,
    createFolder,
    renameFolder,
    deleteFolder,
  };
}
