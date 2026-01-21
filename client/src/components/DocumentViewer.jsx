import React, { useState } from 'react';
import { createWopiSession } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import ErrorDisplay from './ErrorDisplay';
import ClientViewer from './ClientViewer';

const DocumentViewer = () => {
  const [fileBuffer, setFileBuffer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const FILE_ID = 'sample';

  const handleOpenDocument = async () => {
    setLoading(true);
    setError(null);
    setFileBuffer(null);

    try {
      const response = await createWopiSession(FILE_ID);
      
      if (response.success) {
        // Fetch the document file with ngrok bypass header
        const fileResponse = await fetch(response.data.viewerUrl, {
          headers: {
            'ngrok-skip-browser-warning': 'true'
          }
        });
        if (!fileResponse.ok) {
          throw new Error(`Failed to fetch document: ${fileResponse.status} ${fileResponse.statusText}`);
        }
        
        // Check if we got a valid binary response
        const contentType = fileResponse.headers.get('content-type');
        console.log('Content-Type:', contentType);
        
        // Get the file as a blob (better for binary data)
        const blob = await fileResponse.blob();
        console.log('Blob size:', blob.size, 'Type:', blob.type);
        
        setFileBuffer(blob);
      } else {
        throw new Error('Failed to create session');
      }
    } catch (err) {
      console.error('Error loading document:', err);
      setError(err.message || 'Failed to load document');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setError(null);
    setFileBuffer(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            WOPI Document Viewer
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Secure DOCX viewing with WOPI protocol integration
          </p>
        </div>
      </header>

      {/* Current Mode Indicator */}
      {fileBuffer && !loading && !error && (
        <div className="bg-blue-50 border-blue-200 border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 rounded-full bg-blue-600"></div>
              <div>
                <h3 className="font-semibold text-gray-900">
                  WOPI Document Viewer
                </h3>
                <p className="text-sm text-gray-600">
                  Document fetched via WOPI protocol and rendered in browser
                </p>
              </div>
            </div>
            <button
              onClick={handleReset}
              className="px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
            >
              Close Viewer
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!fileBuffer && !loading && !error && (
          <div className="bg-white rounded-lg shadow-md p-12">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-10 h-10 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  WOPI Document Viewer
                </h2>
                <p className="text-gray-600 mb-8">
                  View your documents securely using WOPI protocol with iframe integration
                </p>
              </div>

              <div className="border-2 border-blue-200 rounded-lg p-6 mb-6">
                <div className="flex items-start space-x-3 mb-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Features
                    </h3>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li className="flex items-center">
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Full WOPI protocol implementation
                      </li>
                      <li className="flex items-center">
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Secure JWT authentication
                      </li>
                      <li className="flex items-center">
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        External viewer integration (iframe)
                      </li>
                      <li className="flex items-center">
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Google Docs Viewer powered
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <button
                onClick={handleOpenDocument}
                className="w-full px-6 py-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors shadow-md hover:shadow-lg text-lg"
              >
                Open Document with WOPI Viewer
              </button>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <div className="flex-1">
                    <h4 className="font-semibold text-blue-900 mb-1">About WOPI Protocol</h4>
                    <p className="text-sm text-blue-800">
                      WOPI (Web Application Open Platform Interface) is Microsoft's protocol for secure document access. 
                      Your document is fetched via WOPI endpoints with JWT authentication and rendered directly in your browser.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {loading && (
          <div className="bg-white rounded-lg shadow-md p-12">
            <LoadingSpinner />
          </div>
        )}

        {error && (
          <div className="bg-white rounded-lg shadow-md p-12">
            <ErrorDisplay error={error} onRetry={handleReset} />
          </div>
        )}

        {fileBuffer && !loading && !error && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden" style={{ height: 'calc(100vh - 280px)' }}>
            <ClientViewer fileBuffer={fileBuffer} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-600">
            <p>WOPI-based Document Viewer with Iframe Integration</p>
            <p className="mt-1 text-xs text-gray-500">
              Documents are served securely through WOPI protocol with JWT authentication
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DocumentViewer;
