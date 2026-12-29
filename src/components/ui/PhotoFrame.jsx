import { useState } from 'react';
import { Camera } from 'lucide-react';
import styles from './PhotoFrame.module.css';

/**
 * Local photo slot. Add the matching image under /public/images to replace the
 * illustrated placeholder. Missing files fail gracefully instead of showing
 * a broken-image icon.
 */
export default function PhotoFrame({
  src,
  alt = '',
  title = 'Photo coming soon',
  note = 'Add your picture to the matching public/images folder.',
  caption,
  aspect = 'landscape',
  fit = 'cover',
  tone = 'blue',
  className = '',
  eager = false,
}) {
  const [failed, setFailed] = useState(false);
  const hasImage = Boolean(src) && !failed;

  return (
    <figure className={`${styles.frame} ${styles[aspect] || ''} ${styles[fit] || ''} ${styles[tone] || ''} ${className}`.trim()}>
      {hasImage ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className={styles.placeholder} role="img" aria-label={`Photo placeholder: ${alt || title}`}>
          <span className={styles.photoNumber}>PHOTO / PORTFOLIO</span>
          <span className={styles.cameraMark}><Camera size={27} strokeWidth={1.5} /></span>
          <strong>{title}</strong>
          <small>{note}</small>
        </div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
