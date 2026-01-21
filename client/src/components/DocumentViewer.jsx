import React, { useState } from 'react';
import { createWopiSession, fetchDocxFile } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import ErrorDisplay from './ErrorDisplay';
import OfficeFrame from './OfficeFrame';
import ClientViewer from './ClientViewer';

const DocumentViewer = () => {
  const [viewerUrl, setViewerUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState(null); // 'office' or 'client'
  const [fileBuffer, setFileBuffer] = useState(null);

  // Default file ID - in production, this could come from props or state
  const FILE_ID = 'sample';

  const handleOpenWithOfficeOnline = async () => {
    setLoading(true);
    setError(null);
    setViewerUrl(null);
    setViewMode(null);

    try {
      // Create WOPI session
      const response = await createWopiSession(FILE_ID);
      
      if (response.success) {
        // Set viewer URL to load in iframe
        setViewerUrl(response.data.viewerUrl);
        setViewMode('office');
      } else {
        throw new Error('Failed to create session');
      }
    } catch (err) {
      setError(err.message || 'Failed to load document');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenWithClientViewer = async () => {
    setLoading(true);
    setError(null);
    setViewerUrl(null);
    setViewMode(null);
    setFileBuffer(null);

    try {
      // Create session to get access token
      const response = await createWopiSession(FILE_ID);
      
      if (response.success) {
        // Fetch the file directly
        const buffer = await fetchDocxFile(FILE_ID, response.data.accessToken);
        setFileBuffer(buffer);
        setViewMode('client');
      } else {
        throw new Error('Failed to create session');
      }
    } catch (err) {
      setError(err.message || 'Failed to load document');
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    setError(null);
    setViewerUrl(null);
    setViewMode(null);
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
            Secure DOCX viewing with Office Online integration
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!viewMode && !loading && !error && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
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
              <h2 className="text-xl font-semibold text-gray-800">
                Ready to view your document
              </h2>
              <p className="text-gray-600">
                Choose how you want to view the document
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                {/* Office Online Option */}
                <div className="border-2 border-gray-200 rounded-lg p-6 hover:border-blue-500 transition-colors">
                  <div className="flex flex-col items-center space-y-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                      </svg>
                    </div>
                    <h3 className="font-semibold text-gray-900">Office Online</h3>
                    <p className="text-sm text-gray-600 text-center">
                      Full WOPI integration with Office Add-in support
                    </p>
                    <button
                      onClick={handleOpenWithOfficeOnline}
                      className="w-full px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Open with Office Online
                    </button>
                    <p className="text-xs text-gray-500">Requires public URL</p>
                  </div>
                </div>

                {/* Client Viewer Option */}
                <div className="border-2 border-green-200 rounded-lg p-6 hover:border-green-500 transition-colors">
                  <div className="flex flex-col items-center space-y-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h3 className="font-semibold text-gray-900">Client Viewer</h3>
                    <p className="text-sm text-gray-600 text-center">
                      Direct browser rendering with WOPI authentication
                    </p>
                    <button
                      onClick={handleOpenWithClientViewer}
                      className="w-full px-6 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Open with Client Viewer
                    </button>
                    <p className="text-xs text-gray-500">Works immediately</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  Both options use WOPI protocol for secure document access
                </p>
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
            <ErrorDisplay error={error} onRetry={handleRetry} />
          </div>
        )}

        {viewMode === 'office' && viewerUrl && !loading && !error && (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-blue-900">Office Online Viewer</p>
                  <p className="text-xs text-blue-700">WOPI protocol with Office Add-in support</p>
                </div>
              </div>
              <button
                onClick={handleRetry}
                className="px-4 py-2 text-sm bg-white border border-blue-300 text-blue-700 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Switch Mode
              </button>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden" style={{ height: 'calc(100vh - 280px)' }}>
              <OfficeFrame viewerUrl={viewerUrl} />
            </div>
          </div>
        )}

        {viewMode === 'client' && fileBuffer && !loading && !error && (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-green-900">Client-Side Viewer</p>
                  <p className="text-xs text-green-700">Secure WOPI authentication with browser rendering</p>
                </div>
              </div>
              <button
                onClick={handleRetry}
                className="px-4 py-2 text-sm bg-white border border-green-300 text-green-700 rounded-lg hover:bg-green-50 transition-colors"
              >
                Switch Mode
              </button>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden" style={{ height: 'calc(100vh - 280px)' }}>
              <ClientViewer fileBuffer={fileBuffer} />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-600">
            <p>WOPI-based Document Viewer | Office Add-ins Enabled</p>
            <p className="mt-1 text-xs text-gray-500">
              Documents are served securely through WOPI protocol
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DocumentViewer;
