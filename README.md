# Website Profile – MC Anh Tâm

Trang giới thiệu cá nhân một trang (one-page) cho MC nữ: tông **hồng sang**, **ưu tiên điện thoại**, có **form đặt lịch**.

**Công nghệ:** Vite 6 · React 18 · TypeScript (strict) · CSS Modules. Không dùng backend.

## Chạy dự án

```bash
npm install
npm run dev        # http://localhost:5173 – xem trên điện thoại: http://<IP-máy-tính>:5173 (cùng wifi)
npm run build      # kiểm tra TypeScript + build ra thư mục dist/
npm run preview    # xem bản build
```

## Sửa nội dung & ảnh

Mọi chữ, ảnh, số điện thoại, Zalo… nằm trong **một file**: `src/data/profile.ts` (nội dung lấy từ `docs/source/PHẦN II.docx`).

- Ảnh: đặt vào `public/images/...`, điền `src: '/images/...'`. Để trống `src` sẽ hiện khung placeholder.
- Danh sách ảnh cần chụp: `docs/04-IMAGE-CHECKLIST.md`.
- Video: khai báo trong `videos` của `src/data/profile.ts`. Hai cách:
  - **File MP4**: video gốc để trong `raw-videos/` (không đưa lên git/web), nén bằng ffmpeg sang
    `public/videos/*.mp4` (H.264 1080p: `-preset slow -crf 20 -maxrate 4500k -bufsize 9000k -movflags +faststart`,
    giữ mỗi file < 90MB vì GitHub giới hạn 100MB/file), ảnh bìa WebP trong `public/images/videos/`,
    rồi điền `src` + `poster`. Video iPhone HDR (HLG) nên chuyển SDR trước bằng `avconvert` để màu không bị bạc.
  - **YouTube**: dán link vào `youtube`.
  `featured` phát ngay tại chỗ (nên là video ngang); video quay dọc đặt `orientation: 'portrait'`.
  Mỗi video trong `clips` có `album` (Cưới hỏi, Workshop – Hội thi, Cộng đồng, Quảng bá…): video cùng album gộp thành 1 thẻ,
  bấm vào mới hiện các video trong album. Thêm album mới chỉ cần ghi tên mới vào `album`.
  Nút "Xem video dẫn chương trình" ở Hero tự hiện khi `featured` có nguồn.

## Trang nghe thử nhạc cưới – `/nhac/`

Trang riêng (cùng tên miền) để khách nghe thử nhạc theo từng nghi thức cưới, thả tim bài ưng ý và gửi danh sách qua Zalo
(cùng cách với form đặt lịch). Mã nguồn: `nhac/index.html` → `src/music.tsx` → `src/components/music/`.
Khung trình phát: chưa chọn bài thì hiện ảnh `music.cover` (`public/images/music/`); đang phát thì hiện bìa vẽ bằng SVG
(`MusicCover`) tự đổi theo tên nghi thức.

Nhạc mẫu hiện có là bản thu không lời **phạm vi công cộng / Creative Commons** lấy từ Wikimedia Commons
(Kevin MacLeod, Chopin, Debussy, Bach…). Nguồn và giấy phép từng bài hiện ở mục "Nguồn bản thu" cuối trang – bắt buộc giữ
khi dùng nhạc CC BY / CC BY-SA. Không đưa file nhạc có bản quyền (nhạc Việt/nhạc pop) vào `public/music/` nếu chưa có quyền sử dụng.

Bài hát Việt / quốc tế phát bằng **video YouTube chính thức** (nhúng qua YouTube IFrame API, không tải file về):
khai báo trong `YOUTUBE` – `'<khoa>': { title, artist, tag: VIET | INTL, youtube: '<ID video>', duration }`.
ID là phần sau `watch?v=` của video trên kênh chính chủ ca sĩ / hãng đĩa; mở thử `https://www.youtube.com/embed/<ID>` –
nếu báo "Video không khả dụng" thì video đó bị chặn nhúng, chọn video khác. Bài YouTube cần mạng khi nghe.

Thêm / đổi nhạc (`src/data/profile.ts`):
1. Chuyển file sang mp3 và cân bằng âm lượng, đặt tên không dấu vào `public/music/<khoa>.mp3`:
   `ffmpeg -i bai-goc.ogg -vn -map_metadata -1 -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 44100 -ac 2 -b:a 128k public/music/<khoa>.mp3`
2. Khai báo bài trong `MUSIC` (tên, tác giả, `tag` để lọc: Piano / Hòa tấu / Violin / Jazz…, `credit` nếu là nhạc giấy phép mở).
3. Ghi thời lượng vào `DURATIONS` (`'<khoa>': '3:12'`) – **bài không có trong `DURATIONS` sẽ không hiện** (tránh hiện bài chưa có file).
4. Xếp bài vào nghi thức: `tracks: pick('trao-nhan', 'nocturne-op9-2', '<khoa>')` – dùng được cả khóa trong `MUSIC` lẫn `YOUTUBE`.
   Một bài dùng ở nhiều nghi thức không tốn thêm file.

## Form đặt lịch

Khách điền 2 bước rồi bấm **Gửi qua Zalo**: nội dung đặt lịch được sao chép sẵn và Zalo mở khung chat với MC – khách dán và gửi. Không cần máy chủ hay cấu hình – xem `docs/06-BOOKING-FORM.md`.

## Cấu trúc

```
src/
├─ data/profile.ts        nội dung
├─ types/                 kiểu dữ liệu (profile, booking)
├─ styles/tokens.css      màu, font, khoảng cách (bảng màu "hồng sang")
├─ lib/ services/         kiểm tra form, soạn tin nhắn Zalo
├─ hooks/                 scroll-spy, khóa cuộn
└─ components/
   ├─ common/             Section, SmartImage, Reveal, Lightbox
   ├─ layout/             Header, Footer, MobileCtaBar
   ├─ sections/           Hero, Partners, Story, About, Experience, HostingStyles, Values, Philosophy, Events, Booking
   └─ booking/            BookingForm, Field, BookingSuccess
```

## Tài liệu

| File | Nội dung |
|---|---|
| `docs/01-SPEC.md` | Yêu cầu, bảng màu, bố cục từng section |
| `docs/02-PLAN.md` | Kế hoạch & trạng thái |
| `docs/03-REVIEW.md` | Đánh giá kỹ thuật React + TypeScript |
| `docs/04-IMAGE-CHECKLIST.md` | Ảnh cần bổ sung |
| `docs/05-GEMINI-TASKS.md` | Prompt giao việc cho Gemini (Antigravity) |
| `docs/06-BOOKING-FORM.md` | Form đặt lịch & cách kết nối |
| `AGENTS.md` | Quy tắc chung cho AI agent |

## Deploy

Vercel / Netlify: build command `npm run build`, output `dist` (cần HTTPS để nút sao chép tin nhắn hoạt động – Vercel/Netlify có sẵn).
