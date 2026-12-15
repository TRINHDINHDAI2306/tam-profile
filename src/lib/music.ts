/** Hàm thuần cho trang nghe thử nhạc. */

/** Bỏ dấu tiếng Việt + chữ thường – để tìm kiếm không cần gõ dấu. */
export const fold = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/\u00a0/g, ' ')
    .toLowerCase();

/** 75 → "1:15". */
export const formatTime = (sec: number) => {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const s = Math.floor(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

/** "2026-12-31" → "31/12/2026". */
export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-');
  return y && m && d ? `${d}/${m}/${y}` : iso;
};

/** Bỏ dấu cách không ngắt (từ typeset) để tin nhắn là chữ thuần. */
export const plain = (s: string) => s.replace(/\u00a0/g, ' ');
