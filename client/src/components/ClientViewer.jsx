import React, { useEffect, useRef } from 'react';
import { renderAsync } from 'docx-preview';

const ClientViewer = ({ fileBuffer }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (fileBuffer && containerRef.current) {
      // Clear previous content
      containerRef.current.innerHTML = '';
      
      // Render the DOCX file
      renderAsync(fileBuffer, containerRef.current, null, {
        className: 'docx-wrapper',
        inWrapper: true,
        ignoreWidth: false,
        ignoreHeight: false,
        ignoreFonts: false,
        breakPages: true,
        ignoreLastRenderedPageBreak: true,
        experimental: true,
        trimXmlDeclaration: true,
        useBase64URL: false,
        useMathMLPolyfill: false,
        renderChanges: false,
        renderHeaders: true,
        renderFooters: true,
        renderFootnotes: true,
        renderEndnotes: true,
      }).catch(error => {
        console.error('Error rendering document:', error);
        containerRef.current.innerHTML = `<div style="padding: 20px; color: red;">Error rendering document: ${error.message}</div>`;
      });
    }
  }, [fileBuffer]);

  return (
    <div className="w-full h-full overflow-auto bg-gray-100 p-4">
      <div 
        ref={containerRef} 
        className="max-w-4xl mx-auto bg-white shadow-lg"
        style={{ minHeight: '100%' }}
      />
    </div>
  );
};

export default ClientViewer;
