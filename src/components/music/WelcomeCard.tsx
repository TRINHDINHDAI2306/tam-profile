import { useState } from 'react';
import type { TrackEntry } from '@/types/music';
import { vn } from '@/lib/typography';
import { MusicIcon } from './MusicIcon';
import { TrackList } from './TrackList';
import styles from './WelcomeCard.module.css';

interface Props {
  heading: string;
  description: string;
  items: TrackEntry[];
  currentId: string | null;
  playing: boolean;
  favorites: Set<string>;
  onPlay: (id: string) => void;
  onFavorite: (id: string) => void;
  /** Bài khách tự ghi (tên bài hoặc link YouTube) – nằm trong phiếu chọn nhạc. */
  songs: string[];
  onSongsChange: (songs: string[]) => void;
}

const PREVIEW = 4;

/** Nhạc đón khách: nghe thử bài có sẵn + khách tự ghi bài muốn phát. */
export function WelcomeCard({ heading, description, items, songs, onSongsChange, ...list }: Props) {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? items : items.slice(0, PREVIEW);

  const update = (i: number, value: string) => onSongsChange(songs.map((s, j) => (j === i ? value : s)));
  const remove = (i: number) => onSongsChange(songs.length > 1 ? songs.filter((_, j) => j !== i) : ['']);

  return (
    <section className={styles.card} aria-labelledby="welcome-heading">
      <div className={styles.head}>
        <span className={styles.badge} aria-hidden="true">
          <MusicIcon name="headphones" />
        </span>
        <div>
          <h2 id="welcome-heading" className={styles.heading}>
            {heading}
          </h2>
          <p className={styles.desc}>{description}</p>
        </div>
      </div>

      {items.length > 0 && (
        <div className={styles.list}>
          <TrackList items={shown} emptyText="" {...list} />
          {items.length > PREVIEW && (
            <button type="button" className={styles.more} onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
              {expanded ? vn('Thu gọn') : vn(`Xem thêm ${items.length - PREVIEW} bản nhạc`)}
              <MusicIcon name="arrowDown" className={`${styles.moreIcon} ${expanded ? styles.moreIconUp : ''}`} />
            </button>
          )}
        </div>
      )}

      <div className={styles.own}>
        <div className={styles.ownHead}>
          <span className={styles.ownLabel} id="welcome-songs-label">
            {vn('Bài bạn tự chọn thêm')}
          </span>
          <button type="button" className={styles.add} onClick={() => onSongsChange([...songs, ''])}>
            <MusicIcon name="plus" className={styles.addIcon} />
            {vn('Thêm bài')}
          </button>
        </div>
        <div className={styles.rows} role="group" aria-labelledby="welcome-songs-label">
          {songs.map((s, i) => (
            <div key={i} className={styles.row}>
              <input
                type="text"
                className={styles.input}
                value={s}
                onChange={(e) => update(i, e.target.value)}
                placeholder="Tên bài hát hoặc link YouTube"
                aria-label={`Bài đón khách ${i + 1}`}
              />
              <button type="button" className={styles.remove} onClick={() => remove(i)} aria-label={`Xoá dòng ${i + 1}`}>
                <MusicIcon name="close" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
