import { useEffect } from 'react';
import { createPortal } from 'react-dom';

/** Full-screen YouTube player, using Elementor's lightbox classes so the original CSS styles it. */
export default function VideoLightbox({ youtubeId, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const src = `https://www.youtube.com/embed/${youtubeId}?feature=oembed&autoplay=1&controls=1&rel=0&cc_load_policy=0`;

  return createPortal(
    <div
      className="dialog-widget dialog-lightbox-widget dialog-type-buttons dialog-type-lightbox elementor-lightbox"
      style={{ display: 'block' }}
      onClick={onClose}
    >
      <div className="dialog-widget-content dialog-lightbox-widget-content">
        <div className="dialog-close-button dialog-lightbox-close-button" role="button" tabIndex={0} aria-label="Close" onClick={onClose}>
          <svg aria-hidden="true" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
            <path d="M742 167L500 408 258 167C246 154 233 150 217 150 196 150 179 158 167 167 154 179 150 196 150 212 150 229 154 242 171 254L408 500 167 742C138 771 138 800 167 829 196 858 225 858 254 829L496 587 738 829C750 842 767 846 783 846 800 846 817 842 829 829 842 817 846 804 846 783 846 767 842 750 829 737L588 500 833 258C863 229 863 200 833 171 804 137 775 137 742 167Z" />
          </svg>
        </div>
        <div className="dialog-message dialog-lightbox-message">
          <div className="elementor-video-container" onClick={(e) => e.stopPropagation()}>
            <div className="elementor-video-wrapper elementor-video-landscape" style={{ '--video-aspect-ratio': 21 / 9 }}>
              <iframe
                src={src}
                title="Force Motors video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ aspectRatio: '21 / 9' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
