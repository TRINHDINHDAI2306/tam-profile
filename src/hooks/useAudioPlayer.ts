import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

/** Nguồn phát: file nhạc trên web (`src`) hoặc video YouTube (`youtube` = mã video). */
export interface MediaSource {
  src?: string;
  youtube?: string;
}

export interface AudioPlayer {
  /** Nguồn đang chọn: 'audio' (file mp3) · 'youtube' · null (chưa chọn bài). */
  mode: 'audio' | 'youtube' | null;
  playing: boolean;
  loading: boolean;
  error: boolean;
  time: number;
  duration: number;
  volume: number;
  /** Khung chứa trình phát YouTube – gắn vào một thẻ div rỗng (YouTube tự chèn iframe vào bên trong). */
  youtubeHost: RefObject<HTMLDivElement>;
  /** Phát bài mới, hoặc tạm dừng / phát tiếp nếu là bài đang chọn. Gọi trong lượt bấm (iPhone mới cho phát). */
  play: (source: MediaSource) => void;
  toggle: () => void;
  seek: (sec: number) => void;
  skip: (delta: number) => void;
  setVolume: (v: number) => void;
}

/* ===== YouTube IFrame API (chỉ tải khi khách bấm bài YouTube đầu tiên) ===== */
interface YTPlayer {
  loadVideoById(id: string): void;
  playVideo(): void;
  pauseVideo(): void;
  seekTo(sec: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  getDuration(): number;
  getPlayerState(): number;
  setVolume(v: number): void;
  destroy(): void;
}

interface YTNamespace {
  Player: new (
    el: HTMLElement,
    opts: {
      videoId: string;
      width?: string;
      height?: string;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: (e: { target: YTPlayer }) => void;
        onStateChange?: (e: { data: number }) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayer;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YTNamespace> | null = null;
function loadYouTubeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!apiPromise) {
    apiPromise = new Promise((resolve, reject) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        if (window.YT) resolve(window.YT);
      };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.async = true;
      s.onerror = () => {
        apiPromise = null;
        reject(new Error('youtube'));
      };
      document.head.appendChild(s);
    });
  }
  return apiPromise;
}

// Trạng thái của YouTube player
const YT_ENDED = 0;
const YT_PLAYING = 1;
const YT_BUFFERING = 3;

/**
 * Một trình phát cho cả trang: thẻ <audio> cho file mp3 và trình phát YouTube nhúng cho bài Việt / quốc tế.
 * `onEnded` chạy khi hết bài (để tự chuyển bài tiếp).
 */
export function useAudioPlayer(onEnded: () => void): AudioPlayer {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytRef = useRef<YTPlayer | null>(null);
  const ytIdRef = useRef('');
  const youtubeHost = useRef<HTMLDivElement>(null);
  const volumeRef = useRef(1);
  const endedRef = useRef(onEnded);
  endedRef.current = onEnded;

  const [mode, setMode] = useState<AudioPlayer['mode']>(null);
  const modeRef = useRef<AudioPlayer['mode']>(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(1);

  const switchMode = (m: AudioPlayer['mode']) => {
    modeRef.current = m;
    setMode(m);
  };

  const getAudio = () => {
    if (!audioRef.current) {
      const a = new Audio();
      a.preload = 'metadata';
      audioRef.current = a;
    }
    return audioRef.current;
  };

  /* ----- <audio> ----- */
  useEffect(() => {
    const a = getAudio();
    const isAudio = () => modeRef.current === 'audio';
    const on = {
      play: () => isAudio() && setPlaying(true),
      pause: () => isAudio() && setPlaying(false),
      waiting: () => isAudio() && setLoading(true),
      playing: () => {
        if (!isAudio()) return;
        setLoading(false);
        setError(false);
      },
      canplay: () => isAudio() && setLoading(false),
      timeupdate: () => {
        if (!isAudio()) return;
        setTime(a.currentTime);
        if (!a.paused && a.currentTime > 0) setLoading(false);
      },
      loadedmetadata: () => isAudio() && setDuration(a.duration),
      durationchange: () => isAudio() && setDuration(a.duration),
      ended: () => isAudio() && endedRef.current(),
      error: () => {
        if (!isAudio() || !a.getAttribute('src')) return;
        setError(true);
        setLoading(false);
        setPlaying(false);
      },
    };
    const entries = Object.entries(on) as [keyof HTMLMediaElementEventMap, () => void][];
    entries.forEach(([e, fn]) => a.addEventListener(e, fn));
    return () => {
      entries.forEach(([e, fn]) => a.removeEventListener(e, fn));
      a.pause();
      ytRef.current?.destroy();
    };
  }, []);

  /* ----- YouTube: đọc thời gian phát định kỳ ----- */
  useEffect(() => {
    if (mode !== 'youtube' || !playing) return;
    const id = window.setInterval(() => {
      const yt = ytRef.current;
      if (!yt) return;
      setTime(yt.getCurrentTime());
      setDuration(yt.getDuration());
    }, 250);
    return () => window.clearInterval(id);
  }, [mode, playing]);

  const onYTState = useCallback((state: number) => {
    if (modeRef.current !== 'youtube') return;
    const yt = ytRef.current;
    if (yt) setDuration(yt.getDuration());
    if (state === YT_PLAYING) {
      setPlaying(true);
      setLoading(false);
      setError(false);
    } else if (state === YT_BUFFERING) {
      setLoading(true);
    } else {
      setPlaying(false);
      setLoading(false);
      if (state === YT_ENDED) endedRef.current();
    }
  }, []);

  const playYouTube = (id: string) => {
    getAudio().pause();
    switchMode('youtube');
    setTime(0);
    setDuration(0);
    setError(false);
    setLoading(true);
    ytIdRef.current = id;

    if (ytRef.current) {
      ytRef.current.loadVideoById(id);
      return;
    }
    const host = youtubeHost.current;
    if (!host) return;
    // YouTube thay thẻ được truyền vào bằng iframe – dùng thẻ con tự tạo để React không bị mất node.
    const mount = document.createElement('div');
    host.replaceChildren(mount);
    loadYouTubeApi()
      .then((YT) => {
        ytRef.current = new YT.Player(mount, {
          videoId: ytIdRef.current,
          width: '100%',
          height: '100%',
          playerVars: { autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1 },
          events: {
            onReady: (e) => {
              e.target.setVolume(Math.round(volumeRef.current * 100));
              // iPhone có thể chặn tự phát: bỏ trạng thái "đang tải", khách chạm nút phát / video là chạy.
              setLoading(false);
              e.target.playVideo();
            },
            onStateChange: (e) => onYTState(e.data),
            onError: () => {
              setError(true);
              setLoading(false);
              setPlaying(false);
            },
          },
        });
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  };

  const play = useCallback((source: MediaSource) => {
    if (source.youtube) {
      if (modeRef.current === 'youtube' && ytIdRef.current === source.youtube && ytRef.current) {
        const yt = ytRef.current;
        if (yt.getPlayerState() === YT_PLAYING) yt.pauseVideo();
        else yt.playVideo();
        return;
      }
      playYouTube(source.youtube);
      return;
    }
    if (!source.src) return;
    const a = getAudio();
    if (modeRef.current === 'audio' && a.getAttribute('src') === source.src) {
      if (a.paused) void a.play().catch(() => setPlaying(false));
      else a.pause();
      return;
    }
    ytRef.current?.pauseVideo();
    switchMode('audio');
    a.src = source.src;
    setTime(0);
    setDuration(0);
    setError(false);
    setLoading(true);
    setPlaying(false);
    void a.play().catch(() => {
      setPlaying(false);
      setLoading(false);
    });
  }, []);

  const toggle = useCallback(() => {
    if (modeRef.current === 'youtube') {
      const yt = ytRef.current;
      if (!yt) return;
      if (yt.getPlayerState() === YT_PLAYING) yt.pauseVideo();
      else yt.playVideo();
      return;
    }
    const a = getAudio();
    if (!a.getAttribute('src')) return;
    if (a.paused) void a.play().catch(() => setPlaying(false));
    else a.pause();
  }, []);

  const seek = useCallback((sec: number) => {
    if (modeRef.current === 'youtube') {
      const yt = ytRef.current;
      if (!yt) return;
      const t = Math.min(Math.max(sec, 0), yt.getDuration() || sec);
      yt.seekTo(t, true);
      setTime(t);
      return;
    }
    const a = getAudio();
    if (!Number.isFinite(a.duration)) return;
    a.currentTime = Math.min(Math.max(sec, 0), a.duration);
    setTime(a.currentTime);
  }, []);

  const skip = useCallback(
    (delta: number) => {
      const now = modeRef.current === 'youtube' ? (ytRef.current?.getCurrentTime() ?? 0) : getAudio().currentTime;
      seek(now + delta);
    },
    [seek],
  );

  const setVolume = useCallback((v: number) => {
    volumeRef.current = v;
    getAudio().volume = v;
    ytRef.current?.setVolume(Math.round(v * 100));
    setVolumeState(v);
  }, []);

  return { mode, playing, loading, error, time, duration, volume, youtubeHost, play, toggle, seek, skip, setVolume };
}
