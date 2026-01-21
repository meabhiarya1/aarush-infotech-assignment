import React from 'react';

const OfficeFrame = ({ viewerUrl }) => {
  return (
    <div className="w-full h-full">
      <iframe
        src={viewerUrl}
        className="w-full h-full border-0"
        title="Office Document Viewer"
        allowFullScreen
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
      />
    </div>
  );
};

export default OfficeFrame;
