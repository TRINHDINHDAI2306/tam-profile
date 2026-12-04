import { useMemo, useState } from 'react';
import { profile } from '@/data/profile';
import { vn } from '@/lib/typography';
import { isVideoShown, videoSource } from '@/lib/video';
import { Section } from '@/components/common/Section';
import { Reveal } from '@/components/common/Reveal';
import { VideoPoster } from '@/components/common/VideoPoster';
import { VideoPlayer } from '@/components/common/VideoPlayer';
import { VideoModal } from '@/components/common/VideoModal';
import { FilterChips } from '@/components/common/FilterChips';
import styles from './Videos.module.css';

/**
 * Video: video chính tự chạy (tắt tiếng) khi cuộn tới; các video bên dưới bấm mới chạy (xem toàn màn hình).
 * Mỗi lúc chỉ một video chạy – xem pauseOtherVideos() trong src/lib/video.ts.
 * Video bên dưới chia theo mục (`group`, mặc định `category`) – bấm nút để lọc.
 */
const ALL = 'Tất cả';
const groupOf = (v: { group?: string; category: string }) => v.group ?? v.category;

export function Videos() {
  const { heading, intro, featured, clips } = profile.videos;
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  const main = isVideoShown(featured) ? featured : null;
  const mainSource = main && videoSource(main);
  const [filter, setFilter] = useState(ALL);
  const all = useMemo(() => clips.filter(isVideoShown), [clips]);

  const { groups, counts } = useMemo(() => {
    const counts: Record<string, number> = { [ALL]: all.length };
    for (const v of all) counts[groupOf(v)] = (counts[groupOf(v)] ?? 0) + 1;
    return { groups: [ALL, ...Object.keys(counts).filter((g) => g !== ALL)], counts };
  }, [all]);

  const list = filter === ALL ? all : all.filter((v) => groupOf(v) === filter);
  const playable = list.filter((v) => videoSource(v) !== null);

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
            <h3>{vn('Video theo chương trình')}</h3>
            {list.length > 1 && (
              <span className={styles.hint} aria-hidden="true">
                Vuốt để xem thêm →
              </span>
            )}
          </div>
          {groups.length > 2 && (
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
          )}
          {/* Mọi thẻ cùng khung 16:9 cho đều hàng; video quay dọc vẫn mở đúng khung 9:16 khi xem */}
          {/* key: đổi mục thì danh sách vuốt quay về video đầu */}
          <ul key={filter} className={`snap-row ${styles.row}`}>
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
