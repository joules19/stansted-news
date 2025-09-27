'use client';

import React from 'react';
import Modal from './Modal';
import Button from './Button';

interface ExternalLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
  onContinue: () => void;
}

export default function ExternalLinkModal({ isOpen, onClose, url, onContinue }: ExternalLinkModalProps) {
  const domain = React.useMemo(() => {
    try {
      return url ? new URL(url).hostname : '';
    } catch (error) {
      console.warn('Invalid URL provided to ExternalLinkModal:', url);
      return url || '';
    }
  }, [url]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-lg">
      <div className="p-8">
        <div className="flex items-start space-x-4 mb-6">
          <div className="w-12 h-12 bg-stansted-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-stansted-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-aviation-silver-800 mb-2">Leaving Stansted News</h3>
            <p className="text-aviation-silver-600">You're about to visit an external website</p>
          </div>
        </div>
        
        <div className="mb-8">
          <p className="text-aviation-silver-700 mb-4 text-base">
            You will be redirected to:
          </p>
          <div className="bg-aviation-silver-50 border border-aviation-silver-200 p-4 rounded-lg">
            <p className="font-medium text-stansted-blue-700 break-all text-sm">{domain}</p>
          </div>
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              This link will open in a new tab for your security.
            </p>
          </div>
        </div>

        <div className="flex space-x-3">
          <Button 
            variant="primary" 
            onClick={onContinue}
            className="flex-1 bg-stansted-blue-600 hover:bg-stansted-blue-700 text-white"
          >
            Continue
          </Button>
          <Button 
            variant="secondary" 
            onClick={onClose}
            className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Stay Here
          </Button>
        </div>
      </div>
    </Modal>
  );
}