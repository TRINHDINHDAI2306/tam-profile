import type { CSSProperties } from 'react';
import type { TrackEntry } from '@/types/music';
import type { AudioPlayer } from '@/hooks/useAudioPlayer';
import { MusicIcon } from './MusicIcon';
import styles from './MiniPlayer.module.css';

interface Props {
  entry: TrackEntry;
  player: AudioPlayer;
  favorite: boolean;
  onFavorite: () => void;
  onNext: () => void;
}

/** Thanh phát nhỏ dính đáy màn hình điện thoại – vẫn điều khiển được khi cuộn xuống danh sách bài. */
export function MiniPlayer({ entry, player, favorite, onFavorite, onNext }: Props) {
  const progress = player.duration ? (player.time / player.duration) * 100 : 0;
  return (
    <div className={styles.bar} style={{ '--p': `${progress}%` } as CSSProperties}>
      <div className={styles.text}>
        <span className={styles.title}>{entry.track.title}</span>
        <span className={styles.sub}>{entry.groupTitle}</span>
      </div>
      <button
        type="button"
        className={`${styles.btn} ${favorite ? styles.on : ''}`}
        onClick={onFavorite}
        aria-pressed={favorite}
        aria-label={favorite ? 'Bỏ chọn bài này' : 'Thả tim chọn bài này'}
      >
        <MusicIcon name="heart" filled={favorite} />
      </button>
      <button type="button" className={styles.play} onClick={player.toggle} aria-label={player.playing ? 'Tạm dừng' : 'Phát'}>
        <MusicIcon name={player.playing ? 'pause' : 'play'} />
      </button>
      <button type="button" className={styles.btn} onClick={onNext} aria-label="Bài tiếp theo">
        <MusicIcon name="next" />
      </button>
    </div>
  );
}
