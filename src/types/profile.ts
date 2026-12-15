import type { EventTypeId } from './booking';

/** Ảnh: để `src` rỗng ('') thì SmartImage hiển thị placeholder kèm `label`. */
export interface ImageAsset {
  src: string;
  alt: string;
  /** Mô tả ảnh cần chụp/bổ sung – hiển thị trên placeholder. */
  label?: string;
  /** Điểm lấy nét khi cắt ảnh (CSS object-position), ví dụ 'center 20%'. */
  position?: string;
}

export interface NavItem {
  id: string;
  label: string;
}

/** Trang 1 – Bìa */
export interface Hero {
  firstName: string;
  /** Phần tên in nghiêng, tô màu nhấn. */
  highlightName: string;
  roles: string[];
  /** Slogan chính. */
  tagline: string;
  portrait: ImageAsset;
  /** Nhãn nổi trên ảnh (tuỳ chọn). Chỉ điền khi có số liệu thật. */
  badge?: { value: string; label: string };
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

/** Trang 2 – Lời ngỏ */
export interface Story {
  heading: string;
  paragraphs: string[];
  photo: ImageAsset;
}

export interface Pillar {
  title: string;
  /** Vai trò ngắn gọn hiển thị dưới tiêu đề, ví dụ 'Biên tập viên'. */
  role?: string;
  description: string;
}

/** Trang 3 – Giới thiệu */
export interface About {
  heading: string;
  intro: string;
  photo: ImageAsset;
  fields: string[];
  pillars: Pillar[];
}

/** Trang 4 & 5 – Các không gian sự kiện */
export interface ExperienceArea {
  title: string;
  /** Chương trình tiêu biểu (nếu có). */
  highlight?: string;
  description: string;
  image: ImageAsset;
  /** Loại chương trình được chọn sẵn trong form khi bấm "Đặt lịch". */
  bookingType: EventTypeId;
}

/** Trang 6 – Phong cách dẫn */
export interface HostingStyle {
  title: string;
  description: string;
  /** Phù hợp với loại chương trình nào (nếu có). */
  suitableFor?: string;
}

/** Triết lý làm nghề */
export interface Philosophy {
  heading: string;
  paragraphs: string[];
}

export interface EventItem {
  caption: string;
  category: string;
  image: ImageAsset;
}

/**
 * Video – một trong hai nguồn:
 *  - `src`: file MP4 đã nén đặt trong public/videos (ví dụ '/videos/ten-video.mp4') – được ưu tiên.
 *  - `youtube`: link YouTube (youtube.com/watch?v=…, youtu.be/…, youtube.com/shorts/…).
 * Không có nguồn nào thì hiện khung chờ kèm `label` (chỉ khi chạy dev – bản build tự ẩn).
 */
export interface VideoItem {
  src?: string;
  youtube?: string;
  title: string;
  /** Nhãn nhỏ hiện trên thẻ video, ví dụ 'Trung thu'. */
  category: string;
  /** Mục để lọc ở phần Video, ví dụ 'Cưới hỏi'. Bỏ trống thì dùng `category`. */
  group?: string;
  /** Gộp vào một thẻ album ở phần Video, ví dụ 'Cưới hỏi' – bấm thẻ mới hiện các video trong album. */
  album?: string;
  /** 'landscape' = ngang 16:9 (mặc định) · 'portrait' = dọc 9:16 (quay dọc, Shorts, TikTok/Reels). */
  orientation?: 'landscape' | 'portrait';
  /** Ảnh bìa (ví dụ '/images/videos/...webp'); bỏ trống thì dùng ảnh bìa YouTube (nếu có). */
  poster?: string;
  /** Điểm lấy nét khi cắt ảnh bìa (CSS object-position), ví dụ 'center 30%'. */
  position?: string;
  /** Thời lượng hiển thị, ví dụ '1:30'. */
  duration?: string;
  /** Ghi chú video cần bổ sung – hiển thị trên khung chờ. */
  label?: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface Contact {
  /** Số hiển thị, ví dụ '0901 234 567'. */
  phone: string;
  /** Số Zalo (chỉ chữ số) – dùng cho link https://zalo.me/<số>. */
  zalo: string;
  email: string;
  area: string;
  /** Giờ nhận liên hệ (tuỳ chọn). */
  hours?: string;
  /** Trang 8 – Lời hẹn với đối tác, hiển thị ở phần Đặt lịch. */
  invitation: {
    /** Nhãn nhỏ phía trên tiêu đề phần Đặt lịch. */
    label: string;
    /** Câu mở đầu – hiển thị dưới tiêu đề. */
    lead: string;
    /** Lời nhắn – hiển thị phía trên nút liên hệ nhanh. */
    message: string;
  };
}

/**
 * Trang nghe thử nhạc cưới (/nhac/).
 * File nhạc đặt trong public/music/ (mp3), điền `src: '/music/...'`.
 */
/** Nguồn bản thu – bắt buộc với nhạc giấy phép mở (CC BY / CC BY-SA): ghi tác giả, giấy phép, link gốc. */
export interface MusicCredit {
  /** Tác giả bản thu / người phối. */
  author: string;
  /** Tên giấy phép, ví dụ 'CC BY 3.0', 'Phạm vi công cộng'. */
  license: string;
  licenseUrl?: string;
  /** Trang gốc của file (Wikimedia Commons…). */
  source: string;
}

export interface MusicTrack {
  /** Mã bài, không trùng nhau – dùng để lưu bài khách đã thả tim. */
  id: string;
  title: string;
  /** Đường dẫn file nhạc, ví dụ '/music/canon-in-d.mp3' ('' nếu phát từ YouTube). */
  src: string;
  /** Mã video YouTube chính thức (11 ký tự) – bài có bản quyền chỉ phát qua trình phát nhúng của YouTube. */
  youtube?: string;
  /** Tác giả / bản phối, ví dụ 'Pachelbel'. */
  artist?: string;
  /** Nhóm lọc trong thư mục, ví dụ 'Piano', 'Hòa tấu', 'Violin'. */
  tag?: string;
  /** Thời lượng hiển thị trước khi phát, ví dụ '3:12'. */
  duration?: string;
  credit?: MusicCredit;
}

/** Một nghi thức trong lễ cưới = một thư mục nhạc. */
export interface MusicCeremony {
  id: string;
  title: string;
  description: string;
  tracks: MusicTrack[];
  /** Ảnh bìa riêng trên trình phát (bỏ trống thì dùng ảnh bìa chung). */
  cover?: ImageAsset;
}

export interface MusicPage {
  /** Nhãn nhỏ phía trên tiêu đề. */
  eyebrow: string;
  heading: string;
  /** Phần tiêu đề in nghiêng, tô màu nhấn. */
  highlight: string;
  intro: string;
  /** Ảnh lớn ở phần đầu trang. */
  heroImage: ImageAsset;
  /** Ảnh bìa chung trên trình phát. */
  cover: ImageAsset;
  /** Nhạc phát lúc đón khách: bài có sẵn để nghe thử + ô cho khách tự ghi bài muốn phát. */
  welcome: MusicCeremony;
  /** Các nghi thức theo đúng thứ tự diễn ra trong lễ cưới. */
  ceremonies: MusicCeremony[];
  /** Dải ảnh MC dẫn lễ cưới + nút đặt lịch. */
  gallery: { label: string; heading: string; text: string; images: ImageAsset[]; cta: { label: string; href: string } };
  /** Ghi chú ở mục nguồn bản thu. */
  creditsNote: string;
}

export interface Profile {
  brand: { monogram: string; name: string; tagline: string };
  nav: NavItem[];
  hero: Hero;
  highlights: { label: string; items: string[] };
  story: Story;
  about: About;
  experience: { heading: string; subtitle: string; areas: ExperienceArea[] };
  styles: { heading: string; intro: string; items: HostingStyle[] };
  philosophy: Philosophy;
  events: EventItem[];
  /** Video: `featured` (nên là video ngang) phát ngay tại chỗ; `clips` là dãy video vuốt ngang. */
  videos: { heading: string; intro: string; featured: VideoItem; clips: VideoItem[] };
  contact: Contact;
  socials: SocialLink[];
  /** Trang nghe thử nhạc cưới (/nhac/). */
  music: MusicPage;
}
