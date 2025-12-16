import React, { useEffect } from 'react';
import clsx from 'clsx';

export default function ImageModal({ src, alt, isOpen, onClose }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="image-modal-overlay" onClick={onClose}>
      <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="image-modal-close" onClick={onClose}>&times;</span>
        <img 
          src={src} 
          alt={alt} 
          className="image-modal-img"
          onClick={(e) => e.stopPropagation()}
        />
        <div className="image-modal-caption">{alt}</div>
      </div>
    </div>
  );
}