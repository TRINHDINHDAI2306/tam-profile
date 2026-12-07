import { useEffect, useMemo, useRef, useState } from 'react';
import type { VideoItem } from '@/types/profile';
import { profile } from '@/data/profile';
import { vn } from '@/lib/typography';
import { isVideoShown, videoSource } from '@/lib/video';
import { Section } from '@/components/common/Section';
import { Reveal } from '@/components/common/Reveal';
import { VideoPoster } from '@/components/common/VideoPoster';
import { VideoPlayer } from '@/components/common/VideoPlayer';
import { VideoModal } from '@/components/common/VideoModal';
import { FilterChips } from '@/components/common/FilterChips';
import { VideoAlbumCard } from '@/components/common/VideoAlbumCard';
import styles from './Videos.module.css';

/**
 * Video: video chính tự chạy (tắt tiếng) khi cuộn tới; các video bên dưới bấm mới chạy (xem toàn màn hình).
 * Mỗi lúc chỉ một video chạy – xem pauseOtherVideos() trong src/lib/video.ts.
 * Video bên dưới chia theo mục (`group`, mặc định `category`) – bấm nút để lọc.
 * Video có `album` gộp thành 1 thẻ album (hiện ở "Tất cả") – bấm vào mới hiện các video trong album.
 */
const ALL = 'Tất cả';
const groupOf = (v: { group?: string; category: string }) => v.group ?? v.category;

export function Videos() {
  const { heading, intro, featured, clips } = profile.videos;
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [filter, setFilter] = useState(ALL);
  const [album, setAlbum] = useState<string | null>(null);
  const backRef = useRef<HTMLButtonElement>(null);

  const main = isVideoShown(featured) ? featured : null;
  const mainSource = main && videoSource(main);
  const all = useMemo(() => clips.filter(isVideoShown), [clips]);

  const { albums, singles, groups, counts } = useMemo(() => {
    const albums = new Map<string, VideoItem[]>();
    const singles: VideoItem[] = [];
    const counts: Record<string, number> = { [ALL]: all.length };
    for (const v of all) {
      if (v.album) albums.set(v.album, [...(albums.get(v.album) ?? []), v]);
      else {
        singles.push(v);
        counts[groupOf(v)] = (counts[groupOf(v)] ?? 0) + 1;
      }
    }
    const groups = [ALL, ...Object.keys(counts).filter((g) => g !== ALL)];
    return { albums: [...albums], singles, groups, counts };
  }, [all]);

  const albumVideos = album === null ? null : (albums.find(([name]) => name === album)?.[1] ?? []);
  const list = albumVideos ?? (filter === ALL ? singles : singles.filter((v) => groupOf(v) === filter));
  const albumCards = album === null && filter === ALL ? albums : [];
  const playable = list.filter((v) => videoSource(v) !== null);

  // Mở / đóng album: đưa con trỏ bàn phím tới nút quay lại cho dễ thao tác
  useEffect(() => {
    if (album !== null) backRef.current?.focus({ preventScroll: true });
  }, [album]);

  const showAlbum = (name: string | null) => {
    setAlbum(name);
    setOpen(null);
  };

  if (!main && all.length === 0) return null;

  return (
    <Section id="video" eyebrow="Video sự kiện" title={heading} subtitle={intro}>
      {main && (
        <Reveal className={styles.main}>
          <div className={styles.featured}>
            {mainSource?.kind === 'file' ? (
              // File MP4: tự chạy (tắt tiếng) khi cuộn tới
              <VideoPlayer video={main} autoplayInView />
            ) : playing ? (
              <VideoPlayer video={main} />
            ) : (
              <VideoPoster video={main} ratio="16 / 9" onPlay={() => setPlaying(true)} />
            )}
          </div>
          <div className={styles.meta}>
            <small>{main.category}</small>
            <h3>{main.title}</h3>
            {main.duration && <span className={styles.duration}>{main.duration}</span>}
          </div>
        </Reveal>
      )}

      {all.length > 0 && (
        <>
          <div className={styles.listHead}>
            <h3>{album === null ? vn('Video theo chương trình') : vn(`Album ${album}`)}</h3>
            {albumCards.length + list.length > 1 && (
              <span className={styles.hint} aria-hidden="true">
                Vuốt để xem thêm →
              </span>
            )}
          </div>
          {album !== null ? (
            <button ref={backRef} type="button" className={styles.back} onClick={() => showAlbum(null)}>
              <span aria-hidden="true">‹</span> {vn('Tất cả video')}
            </button>
          ) : (
            groups.length > 2 && (
              <FilterChips
                options={groups}
                value={filter}
                counts={counts}
                label="Lọc video theo mục"
                align="start"
                onChange={(g) => {
                  setFilter(g);
                  setOpen(null);
                }}
              />
            )
          )}
          {/* Mọi thẻ cùng khung 16:9 cho đều hàng; video quay dọc vẫn mở đúng khung 9:16 khi xem */}
          {/* key: đổi mục / mở album thì danh sách vuốt quay về thẻ đầu */}
          <ul key={album ?? filter} className={`snap-row ${styles.row} ${list.length === 0 ? styles.albumsOnly : ''}`}>
            {albumCards.map(([name, videos]) => (
              <li key={`album-${name}`}>
                <VideoAlbumCard name={name} videos={videos} onOpen={() => showAlbum(name)} />
              </li>
            ))}
            {list.map((v) => (
              <li key={v.title}>
                <VideoPoster video={v} ratio="16 / 9" showCaption onPlay={() => setOpen(playable.indexOf(v))} />
              </li>
            ))}
          </ul>
        </>
      )}

      <VideoModal videos={playable} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </Section>
  );
}
