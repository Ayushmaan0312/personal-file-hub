import { request, API_BASE_URL, getToken } from './api';

// ==========================================
// FOLDERS
// ==========================================

export async function getFolders(parentId = null) {
  const query = parentId === null ? '' : `?parent_id=${encodeURIComponent(parentId)}`;
  return request(`/folders${query}`);
}

export async function getAllFolders() {
  return request('/folders/all');
}

export async function createFolder(name, parentId = null) {
  return request('/folders', {
    method: 'POST',
    body: JSON.stringify({ name, parent_id: parentId }),
  });
}

export async function renameFolder(folderId, name) {
  return request(`/folders/${folderId}/rename`, {
    method: 'PUT',
    body: JSON.stringify({ name }),
  });
}

export async function deleteFolder(folderId) {
  return request(`/folders/${folderId}`, {
    method: 'DELETE',
  });
}

export async function getFolderPath(folderId) {
  if (folderId === null) return { success: true, path: [] };
  return request(`/folders/${folderId}/path`);
}

// ==========================================
// FILES
// ==========================================

export async function getFiles(folderId = null) {
  const query = folderId === null ? '' : `?folder_id=${encodeURIComponent(folderId)}`;
  return request(`/files${query}`);
}

export async function getAllFiles() {
  return request('/files/all');
}

export async function getFile(fileId) {
  return request(`/files/${fileId}`);
}

export async function getRawFileBlob(fileId) {
  return request(`/files/${fileId}/raw`, {
    responseType: 'blob',
  });
}

export async function updateFile(fileId, content) {
  return request(`/files/${fileId}`, {
    method: 'PUT',
    body: JSON.stringify({ content }),
  });
}

export async function renameFile(fileId, filename) {
  return request(`/files/${fileId}/rename`, {
    method: 'PUT',
    body: JSON.stringify({ filename }),
  });
}

export async function deleteFile(fileId) {
  return request(`/files/${fileId}`, {
    method: 'DELETE',
  });
}

export async function moveFile(fileId, folderId = null) {
  return request(`/files/${fileId}/move`, {
    method: 'PUT',
    body: JSON.stringify({ folder_id: folderId }),
  });
}

export async function copyFile(fileId, folderId = null) {
  return request(`/files/${fileId}/copy`, {
    method: 'POST',
    body: JSON.stringify({ folder_id: folderId }),
  });
}

export async function uploadFile(file, folderId = null, onProgress = null) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const token = getToken();

    xhr.open('POST', `${API_BASE_URL}/upload`);

    if (token) {
      xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    }

    if (xhr.upload && onProgress) {
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percent = Math.round((event.loaded / event.total) * 100);
          onProgress(percent);
        }
      };
    }

    xhr.onload = () => {
      let data = {};
      try {
        data = JSON.parse(xhr.responseText);
      } catch {
        // Ignored
      }

      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(data);
      } else {
        const errorMsg = data.detail || data.message || `Upload failed (${xhr.status})`;
        reject(new Error(errorMsg));
      }
    };

    xhr.onerror = () => {
      reject(new Error("Network error during file upload"));
    };

    const formData = new FormData();
    formData.append('file', file);
    if (folderId !== null && folderId !== undefined) {
      formData.append('folder_id', folderId);
    }

    xhr.send(formData);
  });
}

export async function downloadFile(fileId, filename) {
  const blob = await request(`/download/${fileId}`, {
    responseType: 'blob',
  });

  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename || 'download';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
}
