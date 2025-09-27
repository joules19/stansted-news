'use client';

import { useState, useCallback, useRef } from 'react';

export function useExternalLink() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingUrl, setPendingUrl] = useState<string>('');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const openExternalLink = useCallback((url: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    setPendingUrl(url);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    timeoutRef.current = setTimeout(() => {
      setPendingUrl('');
    }, 300); // Wait for modal animation to complete
  }, []);

  const continueToLink = useCallback(() => {
    if (pendingUrl) {
      try {
        window.open(pendingUrl, '_blank', 'noopener,noreferrer');
      } catch (error) {
        console.error('Failed to open external link:', error);
        // Fallback: try to navigate in same tab
        window.location.href = pendingUrl;
      }
    }
    closeModal();
  }, [pendingUrl, closeModal]);

  return {
    isModalOpen,
    pendingUrl,
    openExternalLink,
    closeModal,
    continueToLink
  };
}