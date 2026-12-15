import type { TrackEntry } from '@/types/music';
import { vn } from '@/lib/typography';
import { MusicIcon } from './MusicIcon';
import styles from './TrackList.module.css';

interface Props {
  items: TrackEntry[];
  currentId: string | null;
  playing: boolean;
  favorites: Set<string>;
  onPlay: (id: string) => void;
  onFavorite: (id: string) => void;
  /** Hiện tên nghi thức dưới tên bài (khi tìm kiếm / lọc bài đã chọn trên nhiều thư mục). */
  showGroup?: boolean;
  /** Danh sách dài: cuộn trong khung (chỉ áp dụng ở máy tính). */
  scroll?: boolean;
  emptyText: string;
}

/** Danh sách bài: bấm dòng để nghe thử, nút "Chọn" bên phải để thả tim. */
export function TrackList({ items, currentId, playing, favorites, onPlay, onFavorite, showGroup, scroll, emptyText }: Props) {
  if (!items.length) return <p className={styles.empty}>{emptyText}</p>;

  return (
    <ol className={`${styles.list} ${scroll ? styles.scroll : ''}`}>
      {items.map(({ track, groupTitle }) => {
        const active = track.id === currentId;
        const fav = favorites.has(track.id);
        const meta = [showGroup ? groupTitle : track.artist, track.duration].filter(Boolean).join(' · ');
        const metaMobile = [showGroup ? groupTitle : track.artist, track.tag, track.duration].filter(Boolean).join(' · ');
        return (
          <li key={track.id} className={`${styles.row} ${active ? styles.active : ''}`}>
            <button
              type="button"
              className={styles.main}
              onClick={() => onPlay(track.id)}
              aria-label={`${active && playing ? 'Tạm dừng' : 'Nghe thử'} ${track.title}`}
            >
              <span className={styles.play} aria-hidden="true">
                {active && playing ? (
                  <span className={styles.eq}>
                    <span />
                    <span />
                    <span />
                  </span>
                ) : (
                  <MusicIcon name="play" />
                )}
              </span>
              <span className={styles.text}>
                <span className={styles.titleRow}>
                  <span className={styles.title}>{track.title}</span>
                  {track.tag && <span className={styles.tag}>{track.tag}</span>}
                  {track.youtube && (
                    <span className={styles.yt} title="Phát từ video chính thức trên YouTube">
                      <span className={styles.srOnly}>YouTube</span>
                    </span>
                  )}
                </span>
                {meta && <span className={`${styles.meta} ${styles.metaWide}`}>{meta}</span>}
                {metaMobile && <span className={`${styles.meta} ${styles.metaNarrow}`}>{metaMobile}</span>}
              </span>
            </button>
            <button
              type="button"
              className={`${styles.pick} ${fav ? styles.pickOn : ''}`}
              onClick={() => onFavorite(track.id)}
              aria-pressed={fav}
              aria-label={fav ? `Bỏ chọn ${track.title}` : `Thả tim chọn ${track.title}`}
            >
              <MusicIcon name="heart" filled={fav} className={styles.pickIcon} />
              <span className={styles.pickText}>{fav ? vn('Đã chọn') : 'Chọn'}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
