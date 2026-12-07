import type { VideoItem } from '@/types/profile';
import { videoPoster } from '@/lib/video';
import styles from './VideoAlbumCard.module.css';

interface Props {
  /** Tên album, ví dụ 'Cưới hỏi'. */
  name: string;
  videos: VideoItem[];
  onOpen: () => void;
}

/** Thẻ album: ghép ảnh bìa vài video đầu, bấm vào để xem danh sách video trong album. */
export function VideoAlbumCard({ name, videos, onOpen }: Props) {
  const covers = videos.filter((v) => videoPoster(v)).slice(0, 3);

  return (
    <button
      type="button"
      className={styles.card}
      onClick={onOpen}
      aria-label={`Mở album ${name}: ${videos.length} video`}
    >
      <span className={styles.collage} aria-hidden="true">
        {covers.map((v) => (
          <img
            key={v.title}
            src={videoPoster(v)!}
            alt=""
            style={{ objectPosition: v.position }}
            loading="lazy"
            decoding="async"
          />
        ))}
      </span>
      <span className={styles.icon} aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <rect x="3" y="7" width="14" height="13" rx="2.5" fill="currentColor" />
          <path
            d="M7 4h11.5A2.5 2.5 0 0 1 21 6.5V16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path className={styles.playMark} d="M8.5 11v5.5l4.5-2.75Z" />
        </svg>
      </span>
      <span className={styles.count}>{videos.length} video</span>
      <span className={styles.caption}>
        <small>Album video</small>
        <span className={styles.title}>{name}</span>
      </span>
    </button>
  );
}
