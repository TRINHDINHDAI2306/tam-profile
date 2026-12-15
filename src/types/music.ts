import type { MusicTrack } from './profile';

/** Một bài kèm thư mục (nghi thức) chứa nó – dùng cho trình phát và phiếu chọn nhạc. */
export interface TrackEntry {
  track: MusicTrack;
  groupId: string;
  groupTitle: string;
}

/** Bài khách muốn phát (link YouTube) ở một giai đoạn, có thể cắt đoạn. */
export interface SongRequest {
  stage: string;
  url: string;
  from: string;
  to: string;
}

/** Phiếu chọn nhạc – lưu nháp trên máy khách. */
export interface MusicForm {
  names: string;
  date: string;
  /** Nhạc đón khách tự chọn: mỗi dòng là tên bài hoặc link YouTube. */
  welcomeSongs: string[];
  requests: SongRequest[];
  notes: string;
}

export const emptyRequest = (): SongRequest => ({ stage: '', url: '', from: '', to: '' });

export const EMPTY_MUSIC_FORM: MusicForm = {
  names: '',
  date: '',
  welcomeSongs: [''],
  requests: [emptyRequest()],
  notes: '',
};
