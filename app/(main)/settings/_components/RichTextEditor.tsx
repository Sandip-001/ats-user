'use client';

import React, { useRef, useMemo } from 'react';
import dynamic from 'next/dynamic';

// Import dynamically to avoid SSR issues
const JoditEditor = dynamic(() => import('jodit-react'), { ssr: false });


interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange }) => {
  const editor = useRef<any>(null);

  
  const config = useMemo(
    () => ({
      readonly: false,
      height: 300,
      toolbarAdaptive: false,
      toolbarSticky: false,
      uploader: { insertImageAsBase64URI: true },
      buttons: [
        'bold', 'italic', 'underline', 'strikethrough', '|',
        'ul', 'ol', '|',
        'font', 'fontsize', 'paragraph', '|',
        'link', 'image', 'table', '|',
        'left', 'center', 'right', 'justify', '|',
        'undo', 'redo', '|',
        'hr', 'eraser', 'fullsize', 'source',
      ],
    }),
    []
  );

  return (
    <JoditEditor
      ref={editor}
      value={value}
      config={{ ...config }}
      tabIndex={1}
      onBlur={(newContent) => onChange(newContent)}
    />
  );
};

export default RichTextEditor;
