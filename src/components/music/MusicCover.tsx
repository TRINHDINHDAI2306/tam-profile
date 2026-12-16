import { useId } from 'react';
import { vn } from '@/lib/typography';
import styles from './MusicCover.module.css';

interface Props {
  /** Dòng chữ lớn in nghiêng – tên nghi thức đang phát. */
  title: string;
  /** Dòng chữ nhỏ dưới tên, ví dụ "Nghi thức 06". */
  caption: string;
  playing: boolean;
}

/** Bìa đĩa nhạc vẽ bằng nét vàng trên nền mận – sắc nét ở mọi kích thước, không cần ảnh. */
export function MusicCover({ title, caption, playing }: Props) {
  const lily = `lily${useId().replace(/:/g, '')}`;

  return (
    <div className={`${styles.cover} ${playing ? styles.playing : ''}`} aria-hidden="true">
      <div className={styles.inner}>
        <span className={styles.brand}>{vn('MC Anh Tâm')}</span>

        <svg className={styles.art} viewBox="4 1 112 117" focusable="false">
          {/* Một bông loa kèn, bông thứ hai là bản lật đối xứng */}
          <g id={lily} transform="rotate(-12 60 112)">
            <path d="M52 78C52 64 56 50 63 37 60 24 46 13 23 12c6 6 9 15 10 25 5 14 12 28 19 41Z" />
            <path d="M33 37c9 6 22 5 30 0" />
            <path className={styles.soft} d="M33 37c9-6 21-6 30 0" />
            <path d="M23 12c-4-2-7-5-8-9" />
            <path className={styles.spadix} d="M49 64c-2-8-3-16-2-24" />
            <path d="M52 78c3 12 6 23 8 34" />
          </g>
          <use href={`#${lily}`} transform="translate(120 0) scale(-1 1)" />
          {/* Nơ buộc cuống */}
          <path d="M60 104c-7-7-13-3-10 2 2 3 7 1 10-2Zm0 0c7-7 13-3 10 2-2 3-7 1-10-2Z" />
          <path d="M60 104c-2 5-5 9-8 12m8-12c2 5 5 9 8 12" />
          <circle className={styles.dot} cx="60" cy="24" r="1.3" />
          <circle className={styles.dot} cx="60" cy="15" r="0.8" />
        </svg>

        <span className={styles.title}>{title}</span>
        <span className={styles.caption}>{caption}</span>
      </div>
    </div>
  );
}
