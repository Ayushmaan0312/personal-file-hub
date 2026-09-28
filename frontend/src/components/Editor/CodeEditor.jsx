import React, { useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { getFileIcon } from '../../utils/fileIcons';
import { getMonacoLanguage } from '../../utils/fileTypes';

export function CodeEditor({
  file,
  content = '',
  isDirty = false,
  onChange,
  onSave,
}) {
  const editorRef = useRef(null);
  const language = getMonacoLanguage(file.filename);

  // Define custom dark theme for Monaco
  const handleEditorWillMount = (monaco) => {
    monaco.editor.defineTheme('hub-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '56687D', fontStyle: 'italic' },
        { token: 'keyword', foreground: '36D8DB', fontStyle: 'bold' },
        { token: 'string', foreground: '9D83F7' },
        { token: 'number', foreground: '68F1ED' },
        { token: 'type', foreground: '4DE8F5' },
        { token: 'function', foreground: '60A5FA' },
        { token: 'variable', foreground: 'E8F0F7' },
      ],
      colors: {
        'editor.background': '#0a0f17',
        'editor.foreground': '#d8e4ee',
        'editorCursor.foreground': '#36d8db',
        'editor.lineHighlightBackground': '#0f172480',
        'editorLineNumber.foreground': '#314457',
        'editorLineNumber.activeForeground': '#7890a5',
        'editor.selectionBackground': '#175461',
        'editor.inactiveSelectionBackground': '#113b44',
      },
    });
  };

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;

    // Register Ctrl+S / Cmd+S to save
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
      onSave();
    });

    editor.focus();
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#0a0f17]">
      {/* Editor Tab Bar */}
      <div className="h-9 bg-[#0b111a] border-b border-hub-line-soft flex items-center select-none">
        <div className="h-9 px-3 flex items-center gap-2 bg-[#0d141e] border-r border-hub-line-soft border-t-2 border-t-hub-cyan text-xs text-white font-mono">
          {getFileIcon(file.filename, 14)}
          <span className="truncate max-w-[200px]">{file.filename}</span>
          {isDirty && (
            <span
              className="w-1.5 h-1.5 rounded-full bg-hub-violet shrink-0"
              title="Unsaved changes"
            />
          )}
        </div>
      </div>

      {/* Monaco Editor Container */}
      <div className="flex-1 min-h-0 relative">
        <Editor
          height="100%"
          language={language}
          value={content}
          theme="hub-dark"
          beforeMount={handleEditorWillMount}
          onMount={handleEditorDidMount}
          onChange={(value) => onChange(value || '')}
          options={{
            fontSize: 13,
            fontFamily: '"JetBrains Mono", Consolas, monospace',
            lineNumbers: 'on',
            lineNumbersMinChars: 3,
            lineDecorationsWidth: 6,
            minimap: { enabled: true, maxColumn: 80 },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 4,
            insertSpaces: true,
            wordWrap: 'off',
            cursorBlinking: 'smooth',
            smoothScrolling: true,
            padding: { top: 12, bottom: 12 },
          }}
          loading={
            <div className="h-full flex items-center justify-center text-xs text-hub-muted font-mono">
              Loading editor...
            </div>
          }
        />
      </div>
    </div>
  );
}
