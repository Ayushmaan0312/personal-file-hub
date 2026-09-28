/**
 * Utility functions for file type detection and formatting
 */

export function getExtension(filename = '') {
  if (!filename || !filename.includes('.')) return '';
  return filename.toLowerCase().split('.').pop() || '';
}

const IMAGE_EXTENSIONS = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp', 'ico']);

export function isImageFile(filename = '') {
  return IMAGE_EXTENSIONS.has(getExtension(filename));
}

export function isPdfFile(filename = '') {
  return getExtension(filename) === 'pdf';
}

export function isDocxFile(filename = '') {
  return getExtension(filename) === 'docx';
}

export function isPptxFile(filename = '') {
  return getExtension(filename) === 'pptx';
}

const CODE_EXTENSIONS = new Set([
  'py', 'c', 'h', 'cpp', 'cc', 'cxx', 'java', 'js', 'jsx', 'ts', 'tsx',
  'html', 'htm', 'css', 'scss', 'less', 'json', 'xml', 'md', 'markdown',
  'sql', 'sh', 'bash', 'zsh', 'txt', 'yaml', 'yml', 'toml', 'ini', 'rs',
  'go', 'php', 'rb', 'lua', 'env'
]);

export function isCodeFile(filename = '') {
  return CODE_EXTENSIONS.has(getExtension(filename));
}

export function isTextFile(filename = '') {
  return isCodeFile(filename);
}

export function getMonacoLanguage(filename = '') {
  const ext = getExtension(filename);
  const map = {
    py: 'python',
    c: 'c',
    h: 'cpp',
    cpp: 'cpp',
    cc: 'cpp',
    cxx: 'cpp',
    java: 'java',
    js: 'javascript',
    jsx: 'javascript',
    ts: 'typescript',
    tsx: 'typescript',
    html: 'html',
    htm: 'html',
    css: 'css',
    scss: 'scss',
    less: 'less',
    json: 'json',
    xml: 'xml',
    md: 'markdown',
    markdown: 'markdown',
    sql: 'sql',
    sh: 'shell',
    bash: 'shell',
    zsh: 'shell',
    txt: 'plaintext',
    yaml: 'yaml',
    yml: 'yaml',
    toml: 'ini',
    ini: 'ini',
    rs: 'rust',
    go: 'go',
    php: 'php',
    rb: 'ruby',
    lua: 'lua',
    env: 'shell',
  };
  return map[ext] || 'plaintext';
}

export function getFileCategory(filename = '') {
  const ext = getExtension(filename);
  if (isImageFile(filename)) return 'image';
  if (isPdfFile(filename)) return 'pdf';
  if (isDocxFile(filename)) return 'docx';
  if (isPptxFile(filename)) return 'pptx';
  if (isCodeFile(filename)) return 'code';
  return 'file';
}

export function formatBytes(bytes, decimals = 1) {
  if (bytes === undefined || bytes === null) return '0 B';
  const num = Number(bytes);
  if (isNaN(num) || num <= 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(num) / Math.log(k));
  return `${parseFloat((num / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}
