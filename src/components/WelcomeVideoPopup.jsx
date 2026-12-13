import { useState } from 'react';
import { welcomeVideoUrl } from '../data/home.js';

/** Video popup shown when the home page opens. Closing it removes the iframe, which stops playback. */
export default function WelcomeVideoPopup() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div id="image-popup" style={{ display: 'flex' }}>
      <div className="image-popup-content">
        <span className="close-image-popup" role="button" aria-label="Close video" onClick={() => setOpen(false)}>
          X
        </span>
        <div className="video-popup-wrapper">
          <iframe
            src={welcomeVideoUrl}
            title="Force Motors"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
