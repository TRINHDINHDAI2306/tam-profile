import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { profile } from '@/data/profile';
import { useAudioPlayer } from '@/hooks/useAudioPlayer';
import { useStoredState } from '@/hooks/useStoredState';
import { copyText, zaloChatUrl } from '@/services/booking';
import { buildMusicMessage } from '@/services/music';
import { vn } from '@/lib/typography';
import { EMPTY_MUSIC_FORM, type TrackEntry } from '@/types/music';
import type { MusicCredit } from '@/types/profile';
import Logo from '@/components/common/Logo';
import { MusicIcon } from './MusicIcon';
import { MusicHero } from './MusicHero';
import { MusicPlayer } from './MusicPlayer';
import { MiniPlayer } from './MiniPlayer';
import { WelcomeCard } from './WelcomeCard';
import { MusicCatalog } from './MusicCatalog';
import { WeddingGallery } from './WeddingGallery';
import { MusicSlip } from './MusicSlip';
import { MusicCredits } from './MusicCredits';
import { SendModal } from './SendModal';
import styles from './MusicApp.module.css';

const { music, contact, brand } = profile;
const WELCOME_ID = music.welcome.id;

/** Nhóm theo thứ tự trên trang: nhạc đón khách rồi các nghi thức. */
const GROUPS = [music.welcome, ...music.ceremonies];

/** Chỉ những bài đã có file nhạc. */
const ENTRIES: TrackEntry[] = GROUPS.flatMap((g) =>
  g.tracks.filter((t) => t.src || t.youtube).map((track) => ({ track, groupId: g.id, groupTitle: g.title })),
);
const BY_ID = new Map(ENTRIES.map((e) => [e.track.id, e]));
const CEREMONY_ENTRIES = ENTRIES.filter((e) => e.groupId !== WELCOME_ID);
const WELCOME_ENTRIES = ENTRIES.filter((e) => e.groupId === WELCOME_ID);

/** Mỗi bản thu một dòng ghi nguồn (một bài có thể nằm ở nhiều nghi thức). */
const keyOf = (t: TrackEntry['track']) => t.youtube || t.src;
const CREDITS = [...new Map(ENTRIES.map((e) => [keyOf(e.track), e.track])).values()]
  .filter((t): t is typeof t & { credit: MusicCredit } => !!t.credit)
  .map(({ title, artist, credit }) => ({ title, artist, credit }));
const UNIQUE_TRACKS = new Set(ENTRIES.map((e) => keyOf(e.track))).size;

const codeOf = (groupId: string) => {
  const i = music.ceremonies.findIndex((c) => c.id === groupId);
  return i < 0 ? '' : String(i + 1).padStart(2, '0');
};

/** Trang nghe thử nhạc cưới (/nhac/): nghe, thả tim, gửi danh sách qua Zalo. */
export default function MusicApp() {
  const [favState, setFavState] = useStoredState('mcanhtam_music_favs_v1', { ids: [] as string[] });
  const [form, setForm] = useStoredState('mcanhtam_music_form_v1', EMPTY_MUSIC_FORM);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [sendText, setSendText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState('');
  const [playerVisible, setPlayerVisible] = useState(true);
  const slipRef = useRef<HTMLElement>(null);
  const playerRef = useRef<HTMLElement>(null);
  const toastTimer = useRef<number>();

  // Bỏ các mã bài cũ không còn trong danh sách (đổi tên / xoá bài).
  const favorites = useMemo(() => new Set(favState.ids.filter((id) => BY_ID.has(id))), [favState.ids]);
  const chosen = useMemo(() => ENTRIES.filter((e) => favorites.has(e.track.id)), [favorites]);
  const chosenGroups = useMemo(() => new Set(chosen.map((c) => c.groupId)).size, [chosen]);
  const current = currentId ? (BY_ID.get(currentId) ?? null) : null;
  const cover = (current && GROUPS.find((g) => g.id === current.groupId)?.cover) || music.cover;

  // Thanh phát nhỏ chỉ hiện khi trình phát lớn đã cuộn khỏi màn hình.
  useEffect(() => {
    const el = playerRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setPlayerVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2400);
  }, []);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  // Hết bài thì tự phát bài kế tiếp.
  const player = useAudioPlayer(() => playAt(indexOfCurrent() + 1));

  const indexOfCurrent = () => ENTRIES.findIndex((e) => e.track.id === currentId);
  const playAt = (i: number) => {
    const e = ENTRIES[i];
    if (!e) return;
    setCurrentId(e.track.id);
    player.play(e.track);
  };
  const next = () => playAt(currentId ? indexOfCurrent() + 1 : 0);
  const prev = () => {
    if (player.time > 3) return player.seek(0);
    playAt(Math.max(indexOfCurrent() - 1, 0));
  };

  const playTrack = (id: string) => {
    const e = BY_ID.get(id);
    if (!e) return;
    setCurrentId(id);
    player.play(e.track);
    // Bài YouTube hiện video trong khung trình phát: điện thoại cuộn lên để khách thấy (iPhone cần chạm vào video để phát).
    if (e.track.youtube && !playerVisible) {
      playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const toggleFavorite = (id: string) => {
    const on = favorites.has(id);
    setFavState((prev) => ({ ids: on ? prev.ids.filter((x) => x !== id) : [...prev.ids.filter((x) => x !== id), id] }));
    showToast(on ? vn('Đã bỏ chọn') : vn(`♥ Đã thả tim · ${favorites.size + 1} bài đã chọn`));
  };

  const copySlip = async () => {
    const ok = await copyText(buildMusicMessage(form, chosen));
    showToast(ok ? vn('Đã sao chép phiếu nhạc') : vn('Chưa sao chép được – hãy thử lại'));
  };

  const sendSlip = async () => {
    const text = buildMusicMessage(form, chosen);
    setCopied(await copyText(text));
    setSendText(text);
  };

  const recopy = async () => {
    const ok = await copyText(sendText ?? '');
    setCopied(ok);
    if (ok) showToast(vn('Đã sao chép phiếu nhạc'));
  };

  const closeModal = useCallback(() => setSendText(null), []);
  const scrollToSlip = () => slipRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const listProps = {
    currentId,
    playing: player.playing,
    favorites,
    onPlay: playTrack,
    onFavorite: toggleFavorite,
  };
  const showMini = !!current && !playerVisible;

  return (
    <div className={`${styles.page} ${showMini ? styles.withMini : ''}`}>
      <nav className={styles.topbar} aria-label="Điều hướng">
        <a href="/" className={styles.brand} aria-label={`Về trang ${brand.name}`}>
          <span className={styles.logo}>
            <Logo />
          </span>
          <span className={styles.brandName}>{brand.name}</span>
        </a>
        <a href="/" className={styles.back}>
          <MusicIcon name="back" className={styles.backIcon} />
          {vn('Trang chính')}
        </a>
      </nav>

      <MusicHero
        eyebrow={music.eyebrow}
        heading={music.heading}
        highlight={music.highlight}
        intro={music.intro}
        image={music.heroImage}
        stats={vn(`${music.ceremonies.length} nghi thức · ${UNIQUE_TRACKS} bản nhạc`)}
        zaloUrl={zaloChatUrl()}
        phone={contact.phone}
        phoneHref={`tel:${contact.zalo}`}
      />

      <main className={styles.grid}>
        <aside className={styles.playerCol}>
          <div className={styles.sticky}>
            <MusicPlayer
              ref={playerRef}
              entry={current}
              code={current ? codeOf(current.groupId) : ''}
              player={player}
              cover={cover}
              favorite={!!currentId && favorites.has(currentId)}
              onFavorite={() => currentId && toggleFavorite(currentId)}
              onPrev={prev}
              onNext={next}
            />
            <div className={styles.summary}>
              <span className={`${styles.summaryCount} ${chosen.length ? styles.summaryCountOn : ''}`}>{chosen.length}</span>
              <span className={styles.summaryText}>
                <span className={styles.summaryTitle}>{vn('Bài đã thả tim')}</span>
                <span className={styles.summarySub}>
                  {chosen.length ? vn(`Trong ${chosenGroups} mục nhạc`) : vn('Chưa chọn bài')}
                </span>
              </span>
              <button type="button" className={styles.summaryBtn} onClick={scrollToSlip}>
                {vn('Điền phiếu')}
                <MusicIcon name="arrowDown" className={styles.summaryIcon} />
              </button>
            </div>
          </div>
        </aside>

        <div className={styles.catalogCol}>
          <WelcomeCard
            heading={music.welcome.title}
            description={music.welcome.description}
            items={WELCOME_ENTRIES}
            songs={form.welcomeSongs}
            onSongsChange={(welcomeSongs) => setForm((f) => ({ ...f, welcomeSongs }))}
            {...listProps}
          />
          <MusicCatalog ceremonies={music.ceremonies} entries={CEREMONY_ENTRIES} {...listProps} />
        </div>
      </main>

      <div className={styles.stack}>
        <WeddingGallery {...music.gallery} />

        <MusicSlip
          ref={slipRef}
          groups={GROUPS}
          chosen={chosen}
          form={form}
          onFormChange={setForm}
          onRemove={toggleFavorite}
          onClear={() => setFavState({ ids: [] })}
          onSend={sendSlip}
          onCopy={copySlip}
        />

        <MusicCredits note={music.creditsNote} items={CREDITS} />
      </div>

      <footer className={styles.footer}>
        © {new Date().getFullYear()} {brand.name} · <a href="/">{vn('Trang chính')}</a> ·{' '}
        <a href={zaloChatUrl()} target="_blank" rel="noopener noreferrer">
          Zalo
        </a>
      </footer>

      {showMini && current && (
        <MiniPlayer
          entry={current}
          player={player}
          favorite={favorites.has(current.track.id)}
          onFavorite={() => toggleFavorite(current.track.id)}
          onNext={next}
        />
      )}

      <SendModal text={sendText} copied={copied} zaloUrl={zaloChatUrl()} onClose={closeModal} onCopy={recopy} />

      <div className={`${styles.toast} ${toast ? styles.toastOn : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}
