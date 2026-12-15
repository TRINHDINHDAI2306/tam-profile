import type { CSSProperties } from 'react';
import type { MusicPage } from '@/types/profile';
import { MusicIcon } from './MusicIcon';
import styles from './WeddingGallery.module.css';

/** Dải ảnh MC Anh Tâm dẫn lễ cưới + nút đặt lịch. */
export function WeddingGallery({ label, heading, text, images, cta }: MusicPage['gallery']) {
  return (
    <section className={styles.band} aria-labelledby="gallery-heading">
      <div className={styles.text}>
        <p className={styles.label}>{label}</p>
        <h2 id="gallery-heading" className={styles.heading}>
          {heading}
        </h2>
        <p className={styles.body}>{text}</p>
        <a className={styles.cta} href={cta.href}>
          {cta.label}
          <MusicIcon name="external" className={styles.ctaIcon} />
        </a>
      </div>
      <div className={styles.photos}>
        {images.map((img) => (
          <figure key={img.src} className={styles.photo}>
            <img
              src={img.src}
              alt={img.alt}
              style={{ objectPosition: img.position } as CSSProperties}
              loading="lazy"
              decoding="async"
              width={600}
              height={800}
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
