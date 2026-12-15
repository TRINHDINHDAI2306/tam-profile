import { profile } from '@/data/profile';
import { formatDate, plain } from '@/lib/music';
import type { MusicForm, TrackEntry } from '@/types/music';

/**
 * Phiếu chọn nhạc gửi qua Zalo – cùng cách với form đặt lịch (src/services/booking.ts):
 * web sao chép sẵn nội dung, mở khung chat Zalo với MC, khách dán và gửi.
 */
export function buildMusicMessage(form: MusicForm, chosen: TrackEntry[]): string {
  const lines: string[] = [`Chào ${profile.brand.name}, mình gửi danh sách nhạc cưới đã chọn:`];
  if (form.names.trim()) lines.push(`💍 Cô dâu & chú rể: ${form.names.trim()}`);
  if (form.date) lines.push(`📅 Ngày tổ chức: ${formatDate(form.date)}`);

  const welcome = form.welcomeSongs.map((s) => s.trim()).filter(Boolean);
  const welcomeTracks = chosen.filter((c) => c.groupId === 'welcome');
  if (welcome.length || welcomeTracks.length) {
    lines.push('', '🥂 NHẠC ĐÓN KHÁCH:');
    welcomeTracks.forEach((c) => lines.push(`  ♥ ${trackLabel(c)}`));
    welcome.forEach((s) => lines.push(`  • ${s}`));
  }

  const ceremonies = profile.music.ceremonies
    .map((c) => ({ title: c.title, items: chosen.filter((t) => t.groupId === c.id) }))
    .filter((g) => g.items.length);
  if (ceremonies.length) {
    lines.push('', '🎵 NHẠC THEO NGHI THỨC:');
    ceremonies.forEach((g) => {
      lines.push(`[${g.title}]`);
      g.items.forEach((c) => lines.push(`  ♥ ${trackLabel(c)}`));
    });
  }

  const requests = form.requests.filter((r) => r.url.trim());
  if (requests.length) {
    lines.push('', '🎬 BÀI RIÊNG (YOUTUBE):');
    requests.forEach((r, i) => {
      const cut = r.from || r.to ? ` | Cắt: ${r.from || 'đầu'} → ${r.to || 'hết'}` : '';
      lines.push(`  ${i + 1}. ${r.stage ? `${r.stage}: ` : ''}${r.url.trim()}${cut}`);
    });
  }

  if (form.notes.trim()) lines.push('', `📝 Ghi chú: ${form.notes.trim()}`);
  lines.push('', '(Gửi từ trang nghe thử nhạc)');
  return plain(lines.join('\n'));
}

const trackLabel = ({ track }: TrackEntry) =>
  [track.title, track.artist && `– ${track.artist}`, track.tag && `(${track.tag})`].filter(Boolean).join(' ');
