import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Tag } from 'lucide-react';

export default function LightboxModal({ isOpen, photos, currentIndex, onClose, onPrev, onNext }) {
  if (!isOpen || !photos || photos.length === 0) return null;

  const currentPhoto = photos[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose} aria-label="Close Lightbox">
          <X size={20} />
        </button>

        <div className="lightbox-main-view">
          <img src={currentPhoto.src} alt={currentPhoto.title} />

          {photos.length > 1 && (
            <>
              <button className="lightbox-nav-btn prev" onClick={onPrev} aria-label="Previous Photo">
                <ChevronLeft size={24} />
              </button>
              <button className="lightbox-nav-btn next" onClick={onNext} aria-label="Next Photo">
                <ChevronRight size={24} />
              </button>
            </>
          )}
        </div>

        <div className="lightbox-details">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.8rem', background: 'rgba(236, 72, 153, 0.2)', border: '1px solid var(--border-highlight)', color: '#f472b6', padding: '0.2rem 0.6rem', borderRadius: '12px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <Tag size={12} /> {currentPhoto.categoryName}
            </span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Image {currentIndex + 1} of {photos.length}
            </span>
          </div>

          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: '0.5rem', color: 'var(--text-main)' }}>
            {currentPhoto.title}
          </h3>

          <p style={{ fontSize: '0.9rem', color: 'var(--text-body)' }}>
            {currentPhoto.description}
          </p>
        </div>
      </div>
    </div>
  );
}
