'use client';

import React from 'react';
import { useExternalLink } from '@/hooks/useExternalLink';
import ExternalLinkModal from './ExternalLinkModal';

interface ExternalLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export default function ExternalLink({ href, children, className = '' }: ExternalLinkProps) {
  const { isModalOpen, pendingUrl, openExternalLink, closeModal, continueToLink } = useExternalLink();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    openExternalLink(href);
  };

  return (
    <>
      <a 
        href={href}
        onClick={handleClick}
        className={`text-stansted-blue-600 hover:text-stansted-blue-700 underline cursor-pointer transition-colors ${className}`}
      >
        {children}
      </a>
      <ExternalLinkModal
        isOpen={isModalOpen}
        onClose={closeModal}
        url={pendingUrl}
        onContinue={continueToLink}
      />
    </>
  );
}