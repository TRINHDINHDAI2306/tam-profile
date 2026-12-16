import { forwardRef, type CSSProperties } from 'react';
import type { ImageAsset } from '@/types/profile';
import type { TrackEntry } from '@/types/music';
import type { AudioPlayer } from '@/hooks/useAudioPlayer';
import { formatTime } from '@/lib/music';
import { vn } from '@/lib/typography';
import { MusicCover } from './MusicCover';
import { MusicIcon } from './MusicIcon';
import styles from './MusicPlayer.module.css';

interface Props {
  entry: TrackEntry | null;
  /** Số thứ tự nghi thức của bài đang phát, ví dụ '02' ('' với nhạc đón khách). */
  code: string;
  player: AudioPlayer;
  /** Ảnh hiện khi chưa chọn bài. */
  cover: ImageAsset;
  favorite: boolean;
  onFavorite: () => void;
  onPrev: () => void;
  onNext: () => void;
}

/** Thẻ trình phát: ảnh bìa đóng khung, tên bài, thanh tua, nút điều khiển, âm lượng. */
export const MusicPlayer = forwardRef<HTMLElement, Props>(function MusicPlayer(
  { entry, code, player, cover, favorite, onFavorite, onPrev, onNext },
  ref,
) {
  const { playing, loading, error, time, duration, volume } = player;
  const isVideo = !!entry?.track.youtube;
  const progress = duration ? (time / duration) * 100 : 0;
  const status = !entry
    ? vn('Sẵn sàng nghe thử')
    : error
      ? vn('Không tải được bài này')
      : loading
        ? vn('Đang tải…')
        : playing
          ? vn('Đang phát')
          : vn('Tạm dừng');

  return (
    <section ref={ref} className={styles.card} aria-label="Trình phát nhạc nghe thử">
      <p className={`${styles.status} ${playing ? styles.statusOn : ''}`} aria-live="polite">
        <span className={styles.dot} aria-hidden="true" />
        {status}
        {isVideo && <span className={styles.ytBadge}>YouTube</span>}
      </p>

      <div className={`${styles.frame} ${isVideo ? styles.frameVideo : ''}`}>
        <div className={styles.art}>
          {/* Trình phát YouTube (video chính thức) – chỉ hiện khi bài đang chọn là bài YouTube */}
          <div ref={player.youtubeHost} className={styles.video} aria-hidden={!isVideo} />
          {entry ? (
            <MusicCover
              title={entry.groupTitle}
              caption={code ? vn(`Nghi thức ${code}`) : vn('Tuyển chọn')}
              playing={playing && !isVideo}
            />
          ) : (
            <img className={styles.photo} src={cover.src} alt={cover.alt} width={640} height={640} decoding="async" />
          )}
          <span className={`${styles.eq} ${playing ? styles.eqOn : ''}`} aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.head}>
          <div className={styles.headText}>
            <h2 className={styles.title}>{entry ? entry.track.title : vn('Chọn một bản nhạc để nghe thử')}</h2>
            <p className={styles.sub}>
              {entry ? [entry.track.artist, entry.track.tag].filter(Boolean).join(' · ') : vn('Thư mục nhạc cưới tuyển chọn')}
            </p>
          </div>
          <button
            type="button"
            className={`${styles.heart} ${favorite ? styles.heartOn : ''}`}
            onClick={onFavorite}
            disabled={!entry}
            aria-pressed={favorite}
            aria-label={favorite ? 'Bỏ chọn bài này' : 'Thả tim chọn bài này'}
          >
            <MusicIcon name="heart" filled={favorite} />
          </button>
        </div>

        <input
          type="range"
          className={styles.range}
          min={0}
          max={duration || 0}
          step={0.1}
          value={Math.min(time, duration || 0)}
          onChange={(e) => player.seek(Number(e.target.value))}
          disabled={!entry || !duration}
          style={{ '--p': `${progress}%` } as CSSProperties}
          aria-label="Thanh tua bài nhạc"
          aria-valuetext={`${formatTime(time)} / ${formatTime(duration)}`}
        />
        <div className={styles.times}>
          <span>{formatTime(time)}</span>
          <button type="button" className={styles.chorus} onClick={() => player.skip(35)} disabled={!entry || !duration}>
            {vn('Nghe cao trào')} +35s
          </button>
          <span>{entry && !duration && entry.track.duration ? entry.track.duration : formatTime(duration)}</span>
        </div>

        <div className={styles.controls}>
          <button type="button" className={styles.ctrl} onClick={() => player.skip(-10)} disabled={!entry} aria-label="Lùi 10 giây">
            −10s
          </button>
          <button type="button" className={styles.ctrl} onClick={onPrev} disabled={!entry} aria-label="Bài trước">
            <MusicIcon name="prev" />
          </button>
          <button
            type="button"
            className={`${styles.play} ${loading ? styles.playLoading : ''}`}
            onClick={entry ? player.toggle : onNext}
            aria-label={playing ? 'Tạm dừng' : 'Phát'}
          >
            <MusicIcon name={playing ? 'pause' : 'play'} />
          </button>
          <button type="button" className={styles.ctrl} onClick={onNext} aria-label="Bài tiếp theo">
            <MusicIcon name="next" />
          </button>
          <button type="button" className={styles.ctrl} onClick={() => player.skip(15)} disabled={!entry} aria-label="Tua tới 15 giây">
            +15s
          </button>
        </div>

        <label className={styles.volume}>
          <MusicIcon name="volume" className={styles.volumeIcon} />
          <span className={styles.srOnly}>Âm lượng</span>
          <input
            type="range"
            className={`${styles.range} ${styles.volumeRange}`}
            min={0}
            max={1}
            step={0.02}
            value={volume}
            onChange={(e) => player.setVolume(Number(e.target.value))}
            style={{ '--p': `${volume * 100}%` } as CSSProperties}
          />
        </label>
      </div>
    </section>
  );
});
