import React, { useState, useRef } from 'react';
import { Button } from './button';
import { 
  Bold, 
  Italic, 
  Underline, 
  List, 
  ListOrdered, 
  Quote, 
  Link,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Undo,
  Redo
} from 'lucide-react';

const RichTextEditor = ({ 
  value = '', 
  onChange, 
  placeholder = 'Start typing...',
  className = '',
  disabled = false 
}) => {
  const editorRef = useRef(null);
  const [history, setHistory] = useState([value]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const executeCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    editorRef.current.focus();
    updateContent();
  };

  const updateContent = () => {
    const content = editorRef.current.innerHTML;
    onChange(content);
    
    // Update history
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(content);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const undo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      editorRef.current.innerHTML = history[newIndex];
      onChange(history[newIndex]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      editorRef.current.innerHTML = history[newIndex];
      onChange(history[newIndex]);
    }
  };

  const insertLink = () => {
    const url = prompt('Enter URL:');
    if (url) {
      executeCommand('createLink', url);
    }
  };

  const toolbarButtons = [
    { icon: <Undo className="h-4 w-4" />, command: undo, disabled: historyIndex === 0 },
    { icon: <Redo className="h-4 w-4" />, command: redo, disabled: historyIndex === history.length - 1 },
    { separator: true },
    { icon: <Bold className="h-4 w-4" />, command: () => executeCommand('bold') },
    { icon: <Italic className="h-4 w-4" />, command: () => executeCommand('italic') },
    { icon: <Underline className="h-4 w-4" />, command: () => executeCommand('underline') },
    { separator: true },
    { icon: <AlignLeft className="h-4 w-4" />, command: () => executeCommand('justifyLeft') },
    { icon: <AlignCenter className="h-4 w-4" />, command: () => executeCommand('justifyCenter') },
    { icon: <AlignRight className="h-4 w-4" />, command: () => executeCommand('justifyRight') },
    { separator: true },
    { icon: <List className="h-4 w-4" />, command: () => executeCommand('insertUnorderedList') },
    { icon: <ListOrdered className="h-4 w-4" />, command: () => executeCommand('insertOrderedList') },
    { icon: <Quote className="h-4 w-4" />, command: () => executeCommand('formatBlock', 'blockquote') },
    { icon: <Link className="h-4 w-4" />, command: insertLink }
  ];

  return (
    <div className={`border border-gray-300 rounded-lg overflow-hidden ${className}`}>
      {/* Toolbar */}
      <div className="flex items-center gap-1 p-2 bg-gray-50 border-b border-gray-300 flex-wrap">
        {toolbarButtons.map((button, index) => {
          if (button.separator) {
            return <div key={index} className="w-px h-6 bg-gray-300 mx-1" />;
          }
          return (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              onClick={button.command}
              disabled={button.disabled || disabled}
              className="h-8 w-8 p-0 hover:bg-gray-200"
            >
              {button.icon}
            </Button>
          );
        })}
      </div>

      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable={!disabled}
        dangerouslySetInnerHTML={{ __html: value }}
        onInput={updateContent}
        className="min-h-[200px] p-4 focus:outline-none"
        style={{ minHeight: '200px' }}
        data-placeholder={placeholder}
        suppressContentEditableWarning={true}
      />
    </div>
  );
};

export default RichTextEditor;
