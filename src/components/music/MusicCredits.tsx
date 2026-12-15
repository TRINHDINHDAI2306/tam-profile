import type { MusicCredit } from '@/types/profile';
import { vn } from '@/lib/typography';
import styles from './MusicCredits.module.css';

interface Props {
  note: string;
  items: { title: string; artist?: string; credit: MusicCredit }[];
}

/** Nguồn bản thu – ghi công tác giả và giấy phép (bắt buộc với nhạc Creative Commons). */
export function MusicCredits({ note, items }: Props) {
  if (!items.length) return null;
  return (
    <details className={styles.box}>
      <summary className={styles.summary}>
        {vn('Nguồn bản thu & giấy phép')} ({items.length})
      </summary>
      <p className={styles.note}>{note}</p>
      <ul className={styles.list}>
        {items.map(({ title, artist, credit }) => (
          <li key={credit.source}>
            <a href={credit.source} target="_blank" rel="noopener noreferrer">
              {title}
              {artist && ` – ${artist}`}
            </a>
            {' · '}
            {credit.author} ·{' '}
            {credit.licenseUrl ? (
              <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer license">
                {credit.license}
              </a>
            ) : (
              credit.license
            )}
          </li>
        ))}
      </ul>
    </details>
  );
}
