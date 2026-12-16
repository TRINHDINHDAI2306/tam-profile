import type { CSSProperties } from 'react';
import type { ImageAsset } from '@/types/profile';
import { vn } from '@/lib/typography';
import { MusicIcon } from './MusicIcon';
import styles from './MusicHero.module.css';

interface Props {
  eyebrow: string;
  heading: string;
  highlight: string;
  intro: string;
  image: ImageAsset;
  /** Nút chính – nhảy xuống danh mục nghi thức. */
  stats: string;
  catalogHref: string;
  zaloUrl: string;
  phone: string;
  phoneHref: string;
}

/** Phần đầu trang: ảnh lễ cưới + tiêu đề + liên hệ nhanh. */
export function MusicHero({ eyebrow, heading, highlight, intro, image, stats, catalogHref, zaloUrl, phone, phoneHref }: Props) {
  return (
    <header className={styles.hero}>
      <div className={styles.media}>
        <img
          src={image.src}
          alt={image.alt}
          style={{ objectPosition: image.position } as CSSProperties}
          width={1080}
          height={810}
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 className={styles.title}>
          {heading} <em>{highlight}</em>
        </h1>
        <p className={styles.intro}>{intro}</p>
        <a className={styles.cta} href={catalogHref}>
          <MusicIcon name="note" className={styles.icon} />
          {vn('Xem')} {stats}
          <MusicIcon name="arrowDown" className={styles.icon} />
        </a>
        <div className={styles.meta}>
          <a className={styles.pill} href={zaloUrl} target="_blank" rel="noopener noreferrer">
            <MusicIcon name="chat" className={styles.icon} />
            {vn('Nhắn Zalo')}
          </a>
          <a className={styles.pill} href={phoneHref}>
            <MusicIcon name="phone" className={styles.icon} />
            {phone}
          </a>
        </div>
      </div>
    </header>
  );
}
