import { useMemo, useRef, useState } from 'react';
import type { MusicCeremony } from '@/types/profile';
import type { TrackEntry } from '@/types/music';
import { fold, plain } from '@/lib/music';
import { vn } from '@/lib/typography';
import { MusicIcon } from './MusicIcon';
import { TrackList } from './TrackList';
import styles from './MusicCatalog.module.css';

interface Props {
  ceremonies: MusicCeremony[];
  /** Mọi bài đã có file (gồm cả nhạc đón khách) – để tìm kiếm và lọc bài đã chọn. */
  entries: TrackEntry[];
  currentId: string | null;
  playing: boolean;
  favorites: Set<string>;
  onPlay: (id: string) => void;
  onFavorite: (id: string) => void;
}

const ALL = '';
const code = (i: number) => String(i + 1).padStart(2, '0');

/** Danh mục theo nghi thức: ô thư mục, lọc theo nhóm nhạc cụ, tìm kiếm, lọc bài đã chọn. */
export function MusicCatalog({ ceremonies, entries, currentId, playing, favorites, onPlay, onFavorite }: Props) {
  const [activeId, setActiveId] = useState(ceremonies[0]?.id ?? '');
  const [tag, setTag] = useState(ALL);
  const [query, setQuery] = useState('');
  const [favOnly, setFavOnly] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const activeIndex = Math.max(
    ceremonies.findIndex((c) => c.id === activeId),
    0,
  );
  const active = ceremonies[activeIndex];
  const q = fold(query.trim());
  const searching = q.length > 0 || favOnly;

  const folderItems = useMemo(() => entries.filter((e) => e.groupId === active?.id), [entries, active]);
  const tags = useMemo(
    () => [...new Set(folderItems.map((e) => e.track.tag).filter((t): t is string => !!t))],
    [folderItems],
  );

  const items = searching
    ? entries.filter(
        (e) =>
          (!favOnly || favorites.has(e.track.id)) &&
          (!q || fold(`${e.track.title} ${e.track.artist ?? ''} ${e.track.tag ?? ''} ${e.groupTitle}`).includes(q)),
      )
    : folderItems.filter((e) => tag === ALL || e.track.tag === tag);

  const count = (id: string) => entries.filter((e) => e.groupId === id).length;

  const openFolder = (id: string) => {
    setActiveId(id);
    setTag(ALL);
    setQuery('');
    setFavOnly(false);
    // Điện thoại / máy tính bảng: cuộn tới danh sách bài ngay bên dưới lưới thư mục.
    if (window.matchMedia('(max-width: 1023px)').matches) {
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
  };

  return (
    <section id="danh-muc" className={styles.card} aria-labelledby="catalog-heading">
      <div className={styles.toolbar}>
        <h2 id="catalog-heading" className={styles.heading}>
          {vn('Danh mục theo nghi thức')}
        </h2>
        <div className={styles.tools}>
          <button
            type="button"
            className={`${styles.favBtn} ${favOnly ? styles.favBtnOn : ''}`}
            onClick={() => setFavOnly((v) => !v)}
            aria-pressed={favOnly}
          >
            <MusicIcon name="heart" filled className={styles.favIcon} />
            {vn('Đã chọn')} ({favorites.size})
          </button>
          <label className={styles.search}>
            <MusicIcon name="search" className={styles.searchIcon} />
            <input
              type="search"
              className={styles.searchInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm bài hát…"
              aria-label="Tìm tên bài hát"
              enterKeyHint="search"
              autoComplete="off"
            />
          </label>
        </div>
      </div>

      <div className={styles.label}>
        <span>{vn(`Chọn thư mục nghi thức · ${ceremonies.length} mục`)}</span>
        <span className={styles.labelHint}>{vn('Chạm vào từng mục để mở bài hát')}</span>
      </div>

      <div className={styles.folders}>
        {ceremonies.map((c, i) => {
          const on = !searching && c.id === active?.id;
          return (
            <button
              key={c.id}
              type="button"
              className={`${styles.folder} ${on ? styles.folderOn : ''}`}
              onClick={() => openFolder(c.id)}
              aria-pressed={on}
              title={plain(c.title)}
            >
              <span className={styles.code}>{code(i)}</span>
              <span className={styles.folderText}>
                <span className={styles.folderTitle}>{c.title}</span>
                <span className={styles.folderCount}>{count(c.id) ? `${count(c.id)} bản nhạc` : vn("Đang cập nhật")}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div ref={panelRef} className={styles.panel}>
        <div className={styles.panelHead}>
          {searching ? (
            <>
              <h3 className={styles.panelTitle}>{favOnly && !q ? vn('Bài bạn đã thả tim') : vn('Kết quả tìm kiếm')}</h3>
              <p className={styles.panelDesc}>
                {items.length} bản nhạc
                {q && favOnly ? vn(' trong danh sách đã chọn') : ''}
              </p>
            </>
          ) : (
            active && (
              <>
                <h3 className={styles.panelTitle}>
                  <span className={styles.panelCode}>{code(activeIndex)}.</span> {active.title}
                </h3>
                <p className={styles.panelDesc}>{active.description}</p>
              </>
            )
          )}
        </div>

        {!searching && tags.length > 1 && (
          <div className={styles.tags} role="group" aria-label="Lọc theo loại nhạc">
            {[ALL, ...tags].map((t) => (
              <button
                key={t || 'all'}
                type="button"
                className={`${styles.tagBtn} ${tag === t ? styles.tagOn : ''}`}
                onClick={() => setTag(t)}
                aria-pressed={tag === t}
              >
                {t || vn('Tất cả')}
              </button>
            ))}
          </div>
        )}

        <TrackList
          items={items}
          currentId={currentId}
          playing={playing}
          favorites={favorites}
          onPlay={onPlay}
          onFavorite={onFavorite}
          showGroup={searching}
          scroll
          emptyText={
            favOnly && !q
              ? vn('Bạn chưa thả tim bài nào. Bấm ♡ Chọn cạnh bài hát để chọn.')
              : q
                ? vn('Không tìm thấy bài phù hợp. Bạn có thể dán link YouTube bài mình muốn ở phiếu cuối trang.')
                : vn('Nhạc cho nghi thức này đang được cập nhật.')
          }
        />
      </div>
    </section>
  );
}
