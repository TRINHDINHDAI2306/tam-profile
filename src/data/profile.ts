import type { ImageAsset, MusicTrack, Profile } from '@/types/profile';
import { typeset } from '@/lib/typography';

/**
 * NỘI DUNG – lấy từ "PHẦN II: NỘI DUNG CHI TIẾT HỒ SƠ NĂNG LỰC" (docs/source/PHẦN II.docx).
 * Ảnh: điền `src` (ví dụ '/images/...webp'); để '' sẽ hiện placeholder.
 */


const img = {
  hero: {
    src: '/images/hero/vest-den-hoi-nghi.webp',
    alt: 'MC Anh Tâm trong bộ vest đen, cầm micro và kịch bản trên sân khấu hội nghị',
    position: 'center 18%',
  },
  story: {
    src: '/images/story/chan-dung-hau-truong.webp',
    alt: 'MC Anh Tâm mỉm cười bên bàn kịch bản trước giờ dẫn chương trình',
    position: 'center 28%',
  },
  about: {
    src: '/images/about/chan-dung-ngoai-troi.webp',
    alt: 'Chân dung MC Anh Tâm mỉm cười cầm micro và kịch bản tại một sự kiện ngoài trời',
    position: 'center 20%',
  },
  gala: {
    src: '/images/events/gala-dinner-hv-mc-van-minh.webp',
    alt: 'MC Anh Tâm dẫn Gala Dinner "Kết nối – Tri ân – Bứt phá" của Học viện MC Văn Minh',
    position: '48% center',
  },
  conference: {
    src: '/images/events/le-tong-ket-phung-hieu-2026.webp',
    alt: 'MC Anh Tâm dẫn Lễ tổng kết năm 2026 của Công ty Sách và Giáo dục Phụng Hiếu',
    position: '50% center',
  },
  totDongStage: {
    src: '/images/events/vang-mai-hao-khi-tot-dong.webp',
    alt: 'MC Anh Tâm trong tà áo dài vàng cùng bạn dẫn trên sân khấu chương trình nghệ thuật "Vang mãi hào khí Tốt Động – Chúc Động"',
    position: '52% center',
  },
  totDongArtist: {
    src: '/images/experience/tot-dong-cung-nghe-si.webp',
    alt: 'MC Anh Tâm trong tà áo dài vàng bên một nghệ sĩ biểu diễn tại Lễ kỷ niệm 600 năm Chiến thắng Tốt Động – Chúc Động',
    position: 'center 62%',
  },
  freshmen: {
    src: '/images/experience/chao-don-tan-sinh-vien-khoa-lich-su.webp',
    alt: 'MC Anh Tâm dẫn chương trình Chào đón tân sinh viên Khoa Lịch sử, Trường Đại học Sư phạm Hà Nội',
    position: 'center 40%',
  },
  graduation: {
    src: '/images/events/le-tot-nghiep-hv-mc-van-minh.webp',
    alt: 'MC Anh Tâm trong chiếc váy trắng ngà cầm micro dẫn Lễ tốt nghiệp Wedding K81 – Event K76 của Học viện MC Văn Minh',
    position: '62% center',
  },
  opening: {
    src: '/images/events/le-khai-truong-anh-thao-group.webp',
    alt: 'MC Anh Tâm trong chiếc váy hồng phấn dẫn Lễ khai trương Anh Thảo Group tại Hà Nội',
    position: '46% center',
  },
  talkshow: {
    src: '/images/events/toa-dam-phu-nu-viet-nam.webp',
    alt: 'MC Anh Tâm dẫn Tọa đàm "Phụ nữ Việt Nam – Khát vọng và hành trình tỏa sáng" tại xã Quảng Bị',
    position: '62% center',
  },
  openingTrade: {
    src: '/images/events/le-khai-truong-ket-noi-thinh-vuong.webp',
    alt: 'MC Anh Tâm trong tà áo dài hồng nhạt dẫn Lễ khai trương "Kết nối thịnh vượng – Vững bước tương lai" tại Hà Nội',
    position: 'center 40%',
  },
  midAutumn: {
    src: '/images/events/dem-hoi-trang-ram-quang-bi.webp',
    alt: 'MC Anh Tâm trong trang phục trắng tại Đêm hội Trăng rằm xã Quảng Bị',
    position: 'center 55%',
  },
  readingAmbassador: {
    src: '/images/events/le-phat-dong-dai-su-van-hoa-doc.webp',
    alt: 'MC Anh Tâm trong tà áo dài hồng tại Lễ phát động Cuộc thi Đại sứ Văn hóa đọc năm 2026',
    position: '55% center',
  },
  bonsaiPortrait: {
    src: '/images/events/quang-ba-cay-canh-chan-dung.webp',
    alt: 'MC Anh Tâm mỉm cười bên cây cảnh nghệ thuật trong chương trình quảng bá cây cảnh Quảng Bị',
    position: 'center 30%',
  },
  wedding: {
    src: '/images/experience/le-thanh-hon.webp',
    alt: 'MC Anh Tâm trong tà áo dài hồng dẫn Lễ thành hôn bên tháp bánh cưới và tường hoa',
    position: 'center 40%',
  },
  goldenBell: {
    src: '/images/events/hoi-thi-rung-chuong-vang.webp',
    alt: 'MC Anh Tâm trong tà áo dài xanh chụp ảnh lưu niệm cùng các thí sinh Hội thi Rung chuông vàng',
    position: 'right center',
  },
  tetReunion: {
    src: '/images/events/tet-sum-vay-kien-hung.webp',
    alt: 'MC Anh Tâm trong tà áo dài hồng trên sân khấu chương trình Tết Sum Vầy phường Kiến Hưng',
  },
  weddingPortrait: {
    src: '/images/events/le-cuoi-ao-dai-do-phong-hoa.webp',
    alt: 'MC Anh Tâm trong tà áo dài đỏ đứng cạnh phông hoa lễ cưới',
    position: 'center 40%',
  },
  launch: {
    src: '/images/events/le-ra-mat-trung-tam-van-hoa-quang-bi.webp',
    alt: 'MC Anh Tâm trong tà áo dài hồng tại Lễ ra mắt Trung tâm Văn hóa – Thể thao và Học tập cộng đồng xã Quảng Bị',
    position: 'center 45%',
  },
  promo: {
    src: '/images/experience/quang-ba-cay-canh-quang-bi.webp',
    alt: 'MC Anh Tâm giới thiệu cây cảnh nghệ thuật Quảng Bị trong chương trình quảng bá trên không gian số',
    position: '40% center',
  },
  community: {
    src: '/images/events/ngay-hoi-dai-doan-ket.webp',
    alt: 'MC Anh Tâm trong tà áo dài hồng tại Ngày hội Đại đoàn kết toàn dân tộc',
    position: 'center 40%',
  },
} satisfies Record<string, ImageAsset>;

/* ===== NHẠC MẪU – trang /nhac/ =====
 * Mỗi bản thu khai báo 1 lần ở MUSIC (file trong public/music/<khoá>.mp3), rồi xếp vào nghi thức bằng pick().
 * Nhạc có giấy phép mở phải giữ `credit` (tác giả, giấy phép, link gốc) – hiển thị ở mục "Nguồn bản thu".
 */
const MACLEOD = 'Kevin MacLeod (incompetech.com)';
const CC_BY_3 = { license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/' };
const CC_BY_SA_4 = { license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const CC0 = { license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' };
const PD = { license: 'Phạm vi công cộng' };
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

const MUSIC: Record<string, Omit<MusicTrack, 'id' | 'src'>> = {
  'canon-in-d': { title: 'Canon in D', artist: 'Pachelbel', tag: 'Hòa tấu', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Canon_in_D_Major.ogg') } },
  'gymnopedie-1': { title: 'Gymnopédie No. 1', artist: 'Satie', tag: 'Piano', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Erik_Satie_Gymnopedie_No_1.ogg') } },
  'gymnopedie-2': { title: 'Gymnopédie No. 2', artist: 'Satie', tag: 'Piano', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Erik_Satie_Gymnopedie_No_2.ogg') } },
  'gymnopedie-3': { title: 'Gymnopédie No. 3', artist: 'Satie', tag: 'Piano', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Erik_Satie_Gymnopedie_No_3.ogg') } },
  'prelude-in-c': { title: 'Prelude in C', artist: 'J. S. Bach', tag: 'Piano', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_J_S_Bach_Prelude_in_C_-_BWV_846.ogg') } },
  'sheep-may-safely-graze': { title: 'Sheep May Safely Graze', artist: 'J. S. Bach', tag: 'Hòa tấu', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_J_S_Bach_Sheep_May_Safely_Graze_-_BWV_208.ogg') } },
  'sugar-plum-fairy': { title: 'Dance of the Sugar Plum Fairy', artist: 'Tchaikovsky', tag: 'Hòa tấu', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_P_I_Tchaikovsky_Dance_of_the_Sugar_Plum_Fairy.ogg') } },
  'trio-piano-violin-viola': { title: 'Trio for Piano, Violin & Viola', artist: 'Kevin MacLeod', tag: 'Violin', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Trio_for_Piano_Violin_and_Viola.ogg') } },
  'divertimento-k131': { title: 'Divertimento K. 131', artist: 'Mozart', tag: 'Hòa tấu', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_W_A_Mozart_Divertimento_K131.ogg') } },
  'bridal-chorus': { title: 'Bridal Chorus', artist: 'Wagner', tag: 'Hòa tấu', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Wagner_Bridal_Chorus.ogg') } },
  'bridal-chorus-piano': { title: 'Bridal Chorus (Piano)', artist: 'Wagner', tag: 'Piano', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Wagner_Bridal_Chorus_-_piano.ogg') } },
  'consort-for-brass': { title: 'Consort for Brass', artist: 'Kevin MacLeod', tag: 'Kèn đồng', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Consort_for_Brass.ogg') } },
  'running-fanfare': { title: 'Running Fanfare', artist: 'Kevin MacLeod', tag: 'Kèn đồng', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Running_Fanfare.ogg') } },
  'call-to-adventure': { title: 'Call to Adventure', artist: 'Kevin MacLeod', tag: 'Hòa tấu', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Call_to_Adventure.ogg') } },
  'winner-winner': { title: 'Winner Winner', artist: 'Kevin MacLeod', tag: 'Sôi động', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Winner_Winner.ogg') } },
  parisian: { title: 'Parisian', artist: 'Kevin MacLeod', tag: 'Jazz', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Parisian.ogg') } },
  'dances-and-dames': { title: 'Dances and Dames', artist: 'Kevin MacLeod', tag: 'Jazz', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Dances_and_Dames.ogg') } },
  'snow-drop': { title: 'Snow Drop', artist: 'Kevin MacLeod', tag: 'Piano', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Snow_Drop.ogg') } },
  carefree: { title: 'Carefree', artist: 'Kevin MacLeod', tag: 'Sôi động', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Carefree.ogg') } },
  'bathed-in-the-light': { title: 'Bathed in the Light', artist: 'Kevin MacLeod', tag: 'Hòa tấu', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Bathed_in_the_Light.ogg') } },
  'radio-martini': { title: 'Radio Martini', artist: 'Kevin MacLeod', tag: 'Jazz', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Radio_Martini.ogg') } },
  'beach-party': { title: 'Beach Party', artist: 'Kevin MacLeod', tag: 'Sôi động', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Beach_Party.ogg') } },
  'monkeys-spinning-monkeys': { title: 'Monkeys Spinning Monkeys', artist: 'Kevin MacLeod', tag: 'Sôi động', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_Monkeys_Spinning_Monkeys.ogg') } },
  'meditation-impromptu-1': { title: 'Meditation Impromptu 01', artist: 'Kevin MacLeod', tag: 'Piano', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_01_-_Meditation_Impromptu_01.ogg') } },
  'meditation-impromptu-2': { title: 'Meditation Impromptu 02', artist: 'Kevin MacLeod', tag: 'Piano', credit: { author: MACLEOD, ...CC_BY_3, source: commons('Kevin_MacLeod_-_02_-_Meditation_Impromptu_02.ogg') } },
  'nocturne-op9-2': { title: 'Nocturne Op. 9 No. 2', artist: 'Chopin', tag: 'Piano', credit: { author: 'Peter Johnston', ...CC0, source: commons('Chopin_Nocturne_No._2_in_E_Flat_Major,_Op._9.ogg') } },
  'nocturne-c-sharp-minor': { title: 'Nocturne in C-sharp minor', artist: 'Chopin', tag: 'Piano', credit: { author: 'Wikimedia Commons', ...CC_BY_3, source: commons('Chopin,_Nocturne_in_C-sharp_minor,_Op._Posth.ogg') } },
  'valse-op64-3': { title: 'Valse Op. 64 No. 3', artist: 'Chopin', tag: 'Piano', credit: { author: 'Diana Hughes', ...CC0, source: commons('Chopin-waltz-in-a-flat-major-op-64-no-3-by-Diana-Hughes.ogg') } },
  'valse-op69-1': { title: 'Valse Op. 69 No. 1', artist: 'Chopin', tag: 'Piano', credit: { author: 'Wikimedia Commons', ...CC0, source: commons('Chopin-waltz-op-69-no-1-in-a-flat-major.ogg') } },
  'air-bach': { title: 'Air on the G String', artist: 'J. S. Bach', tag: 'Hòa tấu', credit: { author: 'Wikimedia Commons', ...PD, source: commons('Air_(Bach).ogg') } },
  'salut-d-amour': { title: "Salut d'Amour", artist: 'Elgar', tag: 'Violin', credit: { author: 'Emanuel Salvador (violin), Pau Casan (piano)', ...CC_BY_3, source: commons("Edward_Elgar_-_Salut_d'amour,_Op._12_-_Emanuel_Salvador_and_Pau_Casan_(2011).ogg") } },
  'eine-kleine-nachtmusik': { title: 'Eine kleine Nachtmusik', artist: 'Mozart', tag: 'Hòa tấu', credit: { author: 'Wikimedia Commons', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', source: commons('Mozart_-_Eine_kleine_Nachtmusik_-_1._Allegro.ogg') } },
  'swan-lake-waltz': { title: 'Swan Lake – Waltz', artist: 'Tchaikovsky', tag: 'Hòa tấu', credit: { author: 'Wikimedia Commons', ...PD, source: commons('Tchaikovsky_Swan_Lake_Op.20_No.2.Waltz.ogg') } },
  czardas: { title: 'Swan Lake – Czardas', artist: 'Tchaikovsky', tag: 'Sôi động', credit: { author: 'Wikimedia Commons', ...PD, source: commons('Tchaikovsky_Swan_Lake_Op.20_No.20._Hungarian_Dance-Czardas.ogg') } },
  'thunder-and-lightning': { title: 'Thunder and Lightning Polka', artist: 'Johann Strauss II', tag: 'Sôi động', credit: { author: 'Chiayi Symphony Orchestra', ...PD, source: commons('Johann_Strauss_II_-_Thunder_and_Lightning_Polka_Op.324.ogg') } },
  'clair-de-lune': { title: 'Clair de Lune', artist: 'Debussy', tag: 'Piano', credit: { author: 'Wikimedia Commons', ...PD, source: commons('Clair_de_lune_(Claude_Debussy)_Suite_bergamasque.ogg') } },
  'arabesque-2': { title: 'Arabesque No. 2', artist: 'Debussy', tag: 'Piano', credit: { author: 'Jason M. C. Han', ...CC_BY_SA_4, source: commons('Claude_Debussy_-_2nd_Arabesque_(JMC,_Han).oga') } },
  'blue-danube': { title: 'The Blue Danube', artist: 'Johann Strauss II', tag: 'Piano', credit: { author: 'Jason M. C. Han', ...CC_BY_SA_4, source: commons('Blue_Danube_(Exercise_and_variations-collections_in_piano)_JMC,_Han.ogg') } },
};

/* Bài hát Việt & quốc tế: phát qua trình phát nhúng của YouTube (video chính thức của ca sĩ / hãng phát hành, đã kiểm tra cho phép nhúng).
 * Không tải file về web – bài có bản quyền. Thêm bài: lấy mã 11 ký tự sau "watch?v=" của video chính thức. */
const VIET = 'Nhạc Việt';
const INTL = 'Quốc tế';
const YOUTUBE: Record<string, Omit<MusicTrack, 'id' | 'src'>> = {
  'mot-doi': { title: 'Một Đời', artist: '14 Casper & Bon Nghiêm', tag: VIET, youtube: 'JgTZvDbaTtg', duration: '5:29' },
  'ngay-dau-tien': { title: 'Ngày Đầu Tiên', artist: 'Đức Phúc', tag: VIET, youtube: 'rIXhXaQ8tiM', duration: '5:40' },
  'hon-ca-yeu': { title: 'Hơn Cả Yêu', artist: 'Đức Phúc', tag: VIET, youtube: '__kGJZ-kPno', duration: '5:43' },
  'anh-nang-cua-anh': { title: 'Ánh Nắng Của Anh', artist: 'Đức Phúc', tag: VIET, youtube: 'ds_U7Ifvsx4', duration: '4:26' },
  'em-dong-y': { title: 'Em Đồng Ý (I Do)', artist: 'Đức Phúc, 911 & Khắc Hưng', tag: VIET, youtube: 'IOe0tNoUGv8', duration: '3:42' },
  'thanh-xuan': { title: 'Thanh Xuân', artist: 'Da LAB', tag: VIET, youtube: 'GgQFO8dL5XQ', duration: '4:01' },
  'mot-nha': { title: 'Một Nhà', artist: 'Da LAB', tag: VIET, youtube: 'TKlXc3iywoM', duration: '3:06' },
  'roi-nang-cai-ly': { title: 'Rồi Nâng Cái Ly', artist: 'Nal', tag: VIET, youtube: 'jPO17W-_r1M', duration: '3:44' },
  'gap-go-yeu-duong': { title: 'Gặp Gỡ, Yêu Đương Và Được Bên Em', artist: 'Phan Mạnh Quỳnh', tag: VIET, youtube: 'Xh0YQp9odv4', duration: '4:13' },
  'dieu-cha-chua-noi': { title: 'Điều Cha Chưa Nói', artist: 'Ali Hoàng Dương', tag: VIET, youtube: '5rKLpmsjlWQ', duration: '4:52' },
  'cong-chua-cua-ba': { title: 'Công Chúa Của Ba', artist: 'Han Sara', tag: VIET, youtube: 'QPOfJ6Yjk7c', duration: '4:16' },
  'ngoi-nha-hanh-phuc': { title: 'Ngôi Nhà Hạnh Phúc', artist: 'Nhật Phát', tag: VIET, youtube: 'vKuHQRTS20U', duration: '3:28' },
  '50-nam-ve-sau': { title: '50 Năm Về Sau', artist: 'Đặng Thanh Tuyền', tag: VIET, youtube: 'k7YJHCR9JBE', duration: '5:00' },
  'anh-van-yeu-moi-em': { title: 'Anh Vẫn Yêu Mỗi Em Đến Giây Cuối Cùng', artist: 'Trọng Hiếu', tag: VIET, youtube: 'fkQeBfnAce8', duration: '4:09' },
  'co-em-la-nha': { title: 'Có Em Là Nhà', artist: 'MIN', tag: VIET, youtube: 'HFQrc7WuGTk', duration: '4:11' },
  'goi-con-tim-lam-qua': { title: 'Gói Con Tim Làm Quà', artist: 'Nguyễn Hùng', tag: VIET, youtube: '72qtZ2ezb44', duration: '4:04' },
  'yeu-em-hon-moi-ngay': { title: 'Yêu Em Hơn Mỗi Ngày', artist: 'Andiez', tag: VIET, youtube: 'q0b5UrP-YuE', duration: '4:59' },
  'ngay-chung-doi': { title: 'Ngày Chung Đôi', artist: 'Văn Mai Hương', tag: VIET, youtube: '0Q8KsWGQn2E', duration: '4:22' },
  'tup-leu-ly-tuong': { title: 'Túp Lều Lý Tưởng', artist: 'Quang Linh', tag: VIET, youtube: 'raDY3tNbERM', duration: '4:10' },
  perfect: { title: 'Perfect', artist: 'Ed Sheeran', tag: INTL, youtube: '2Vv-BfVoq4g', duration: '4:42' },
  'a-thousand-years': { title: 'A Thousand Years', artist: 'Christina Perri', tag: INTL, youtube: 'rtOvBOTyX00', duration: '4:48' },
  'marry-you': { title: 'Marry You', artist: 'Bruno Mars', tag: INTL, youtube: 'dElRVQFqj-k', duration: '3:48' },
  'beautiful-in-white': { title: 'Beautiful In White', artist: 'Shane Filan', tag: INTL, youtube: '06-XXOTP3Gc', duration: '3:56' },
  'love-story': { title: 'Love Story', artist: 'Taylor Swift', tag: INTL, youtube: '8xg3vE8Ie_E', duration: '3:57' },
  'cant-help-falling-in-love': { title: "Can't Help Falling In Love", artist: 'Elvis Presley', tag: INTL, youtube: 'vGJTaP6anOU', duration: '3:01' },
  'young-and-beautiful': { title: 'Young and Beautiful', artist: 'Lana Del Rey', tag: INTL, youtube: 'o_1aF54DO60', duration: '3:59' },
  'you-raise-me-up': { title: 'You Raise Me Up', artist: 'Westlife', tag: INTL, youtube: '9bxc9hbwkkw', duration: '4:01' },
  'nothing-gonna-change': { title: "Nothing's Gonna Change My Love For You", artist: 'Westlife', tag: INTL, youtube: 'dmVtts8oPjA', duration: '3:49' },
  'die-with-a-smile': { title: 'Die With A Smile', artist: 'Lady Gaga & Bruno Mars', tag: INTL, youtube: 'kPa7bsKwL-c', duration: '4:13' },
  'you-are-the-reason': { title: 'You Are The Reason', artist: 'Calum Scott', tag: INTL, youtube: 'ShZ978fBl6Y', duration: '3:25' },
  sugar: { title: 'Sugar', artist: 'Maroon 5', tag: INTL, youtube: '09R8_2nJtjg', duration: '5:02' },
  lover: { title: 'Lover', artist: 'Taylor Swift', tag: INTL, youtube: '-BjZmE2gtdo', duration: '3:59' },
};

/** Thời lượng từng file có trong public/music (tự sinh bằng ffprobe khi chuyển nhạc). Bài chưa có file sẽ không hiện. */
const DURATIONS: Record<string, string> = {
  'air-bach': '4:19',
  'arabesque-2': '4:29',
  'bathed-in-the-light': '2:46',
  'beach-party': '0:49',
  'blue-danube': '7:18',
  'bridal-chorus-piano': '1:42',
  'bridal-chorus': '2:19',
  'call-to-adventure': '4:07',
  'canon-in-d': '5:55',
  'carefree': '3:25',
  'clair-de-lune': '5:04',
  'consort-for-brass': '0:50',
  'czardas': '3:21',
  'dances-and-dames': '2:26',
  'divertimento-k131': '2:02',
  'eine-kleine-nachtmusik': '5:55',
  'gymnopedie-1': '3:07',
  'gymnopedie-2': '2:39',
  'gymnopedie-3': '2:25',
  'meditation-impromptu-1': '3:32',
  'meditation-impromptu-2': '4:09',
  'monkeys-spinning-monkeys': '2:05',
  'nocturne-c-sharp-minor': '4:12',
  'nocturne-op9-2': '4:19',
  'parisian': '0:41',
  'prelude-in-c': '2:58',
  'radio-martini': '2:47',
  'running-fanfare': '0:22',
  'salut-d-amour': '2:44',
  'sheep-may-safely-graze': '3:57',
  'snow-drop': '4:38',
  'sugar-plum-fairy': '1:59',
  'swan-lake-waltz': '4:24',
  'thunder-and-lightning': '3:10',
  'trio-piano-violin-viola': '1:24',
  'valse-op64-3': '3:04',
  'valse-op69-1': '4:08',
  'winner-winner': '3:18',
};

/** Lấy bài (file mp3 trong MUSIC hoặc video trong YOUTUBE) cho một nghi thức – `id` gồm mã nghi thức để thả tim riêng từng nơi. */
const pick = (group: string, ...keys: string[]): MusicTrack[] =>
  keys.flatMap((key): MusicTrack[] => {
    const id = `${group}--${key}`;
    if (YOUTUBE[key]) return [{ ...YOUTUBE[key], id, src: '' }];
    if (MUSIC[key] && key in DURATIONS) return [{ ...MUSIC[key], id, src: `/music/${key}.mp3`, duration: DURATIONS[key] }];
    return [];
  });

const content: Profile = {
  brand: {
    monogram: 'AT',
    name: 'MC Anh Tâm',
    tagline: 'Sự đồng hành trọn vẹn.',
  },

  nav: [
    { id: 'about', label: 'Giới thiệu' },
    { id: 'experience', label: 'Kinh nghiệm' },
    { id: 'style', label: 'Phong cách' },
    { id: 'video', label: 'Video' },
    { id: 'events', label: 'Hình ảnh' },
    { id: 'contact', label: 'Đặt lịch' },
  ],

  /* TRANG 1 – BÌA */
  hero: {
    firstName: 'MC Anh',
    highlightName: 'Tâm',
    roles: ['Người dẫn chương trình', 'Biên tập viên', 'Nhà giáo dục'],
    tagline: 'Sự đồng hành trọn vẹn.',
    portrait: img.hero,
    primaryCta: { label: 'Đặt lịch ngay', href: '#contact' },
    secondaryCta: { label: 'Xem hình ảnh', href: '#events' },
  },

  highlights: {
    label: 'Dấu ấn tiêu biểu',
    items: [
      'Kỷ niệm 600 năm Chiến thắng Tốt Động',
      'Rung Chuông Vàng',
      'Voi Land',
      'Học viện MC Văn Minh',
      'Công ty Sách và Giáo dục Phụng Hiếu',
      'Ngày hội Đại đoàn kết toàn dân tộc',
      'Livestream nông sản địa phương',
    ],
  },

  /* TRANG 2 – LỜI NGỎ */
  story: {
    heading:
      'Người ta có thể quên một câu dẫn hay, nhưng sẽ nhớ mãi cảm giác được kết nối và trân trọng trên sân khấu',
    paragraphs: [
      'Tôi thích cảm giác đứng trên sân khấu. Thích cái khoảnh khắc bước ra ánh đèn, cầm micro và thấy hàng trăm đôi mắt đang cùng chia sẻ một không gian, một cảm xúc.',
      'Với tôi lúc mình đứng giữa sân khấu và khán giả, dùng sự chân thành, một chút duyên dáng, một chút tinh ý để kéo mọi người xích lại gần nhau hơn. Có những chương trình cần sự trang nghiêm, sâu lắng; có những buổi tiệc cần sự rộn ràng, quậy hết mình; cũng có những dấu ấn mộc. Ở đâu có người nghe, ở đó tôi muốn mang đến sự trọn vẹn.',
      'Tôi làm giáo dục, làm biên tập nội dung và làm MC. Ba công việc tưởng khác nhau nhưng lại gặp nhau ở một điểm: hiểu người nghe cần gì, biết chọn đúng lời để nói và luôn giữ sự tử tế với từng khoảnh khắc mình xuất hiện.',
    ],
    photo: img.story,
  },

  /* TRANG 3 – GIỚI THIỆU */
  about: {
    heading: 'Vì sao giữa hàng vạn profile, bạn có thể chọn MC Anh Tâm?',
    intro:
      'Được biết đến trong vai trò là một nhà giáo, một biên tập viên tại Voi Land và một người dẫn chương trình tâm huyết, MC Anh Tâm mang đến một màu sắc riêng biệt trên sân khấu: sự chỉn chu trong ngôn từ, sắc sảo trong tư duy nội dung và ấm áp trong phong thái giao tiếp.',
    photo: img.about,
    fields: ['Người dẫn chương trình', 'Biên tập viên tại Voi Land', 'Nhà giáo dục'],
    pillars: [
      {
        title: 'Tư duy của người làm nội dung',
        role: 'Biên tập viên',
        description:
          'Không dừng lại ở việc dẫn dắt theo lối mòn, Anh Tâm có khả năng phân tích cấu trúc chương trình, biên tập lời dẫn linh hoạt và chắt lọc thông điệp đắt giá để tôn vinh đúng trọng tâm của từng sự kiện.',
      },
      {
        title: 'Phong thái của người làm giáo dục',
        role: 'Nhà giáo',
        description:
          'Tạo dựng niềm tin tuyệt đối với khách hàng và khán giả nhờ sự điềm đạm, chuẩn xác về kiến thức nền tảng, khả năng làm chủ không gian và xử lý tình huống văn minh, tinh tế.',
      },
      {
        title: 'Bản lĩnh của người cầm micro đa sắc màu',
        role: 'Người dẫn chương trình',
        description:
          'Với mọi sự kiện, MC Anh Tâm luôn biết cách điều chỉnh "tần số" của mình để hòa quyện trọn vẹn với tinh thần của từng chương trình.',
      },
    ],
  },

  /* TRANG 4 & 5 – HÀNH TRÌNH VÀ KINH NGHIỆM */
  experience: {
    heading: 'Dấu ấn qua từng không gian sự kiện',
    subtitle: 'Hành trình và kinh nghiệm sân khấu',
    areas: [
      {
        title: 'Sự kiện Văn hóa – Lịch sử',
        highlight: 'Chương trình Kỷ niệm 600 năm Chiến thắng Tốt Động',
        description:
          'Với những chương trình mang chiều sâu lịch sử và tinh thần dân tộc, MC Anh Tâm thể hiện phong thái trang trọng, giọng đọc trầm ấm, hào sảng và giàu sức gợi.',
        image: img.totDongArtist,
        bookingType: 'culture',
      },
      {
        title: 'Hội nghị – Tọa đàm chuyên đề',
        description:
          'Đề cao sự chuẩn mực, khúc chiết và khả năng điều phối nhịp nhàng. Anh Tâm đóng vai trò là người giữ lửa cho các cuộc đối thoại, kết nối mạch lạc giữa diễn giả.',
        image: img.talkshow,
        bookingType: 'conference',
      },
      {
        title: 'Chương trình Giáo dục & Sân chơi trí tuệ',
        highlight: 'Chương trình Rung Chuông Vàng và các hoạt động giáo dục học đường',
        description:
          'Anh Tâm tạo nên không khí hào hứng, công bằng truyền cảm hứng giúp các em tự tin tỏa sáng.',
        image: img.freshmen,
        bookingType: 'education',
      },
      {
        title: 'Gala Dinner & GEN Party',
        description:
          'Khả năng hoạt náo văn minh, hài hước có chừng mực giúp khuấy động không khí, gắn kết tập thể và tạo nên những đêm tiệc bùng nổ cảm xúc.',
        image: img.gala,
        bookingType: 'gala',
      },
      {
        title: 'Livestream & Quảng bá thương mại',
        highlight: 'Các phiên Livestream quảng bá nông sản địa phương',
        description:
          'Anh Tâm chọn cách kể câu chuyện phía sau mỗi sản phẩm. Sự chân thành và am hiểu nội dung giúp tạo dựng niềm tin bền vững giữa người sản xuất và khách hàng.',
        image: img.promo,
        bookingType: 'livestream',
      },
      {
        title: 'Sự kiện Cưới hỏi & Dấu mốc gia đình',
        description:
          'Nhẹ nhàng, ấm áp và tinh tế. Anh Tâm nâng niu từng khoảnh khắc thiêng liêng, kết nối nhịp cầu tình thân giữa hai gia đình.',
        image: img.wedding,
        bookingType: 'wedding',
      },
      {
        title: 'Hoạt động Cộng đồng',
        description:
          'Gần gũi, nhiệt huyết và giàu tính lan tỏa, góp phần kết nối những tấm lòng nhân ái và nhân rộng các giá trị tích cực trong xã hội.',
        image: img.community,
        bookingType: 'community',
      },
    ],
  },

  /* TRANG 6 – PHONG CÁCH DẪN CHƯƠNG TRÌNH */
  styles: {
    heading: 'Đa sắc màu trong một bản sắc nhất quán',
    intro:
      'Mỗi sân khấu là một cuộc gặp gỡ ngắn ngủi, Anh Tâm sẽ dẫn bằng cả trái tim, để từng phút giây trôi qua đều trở thành ký ức đẹp.',
    items: [
      {
        title: 'Trang trọng & Lịch lãm',
        description: 'Chuẩn mực trong từng câu chữ, điềm đạm trong phong thái.',
        suitableFor: 'Sự kiện chính thống, hội nghị, lễ kỷ niệm',
      },
      {
        title: 'Cảm xúc & Truyền cảm hứng',
        description: 'Chạm đến chiều sâu tâm hồn bằng giọng nói ấm áp và ngôn từ giàu hình ảnh.',
        suitableFor: 'Chương trình nghệ thuật, tri ân, sự kiện gia đình',
      },
      {
        title: 'Trẻ trung & Năng động',
        description: 'Nhịp dẫn nhanh, hiện đại, bắt kịp xu hướng.',
        suitableFor: 'Sân chơi học đường, GEN Party, sự kiện ra mắt',
      },
      {
        title: 'Hoạt náo & Kết nối tập thể',
        description:
          'Khuấy động không khí bằng sự dí dỏm tinh tế, tạo sự gắn kết tự nhiên mà không gây cảm giác gượng gạo hay ồn ào.',
      },
      {
        title: 'Gần gũi & Chân thành',
        description: 'Mộc mạc, thuyết phục và giàu sức lan tỏa.',
        suitableFor: 'Hoạt động cộng đồng, quảng bá thương mại',
      },
    ],
  },

  /* TRIẾT LÝ LÀM NGHỀ */
  philosophy: {
    heading: 'Kết nối từ sự hiện diện trọn vẹn',
    paragraphs: [
      'Anh Tâm tin rằng điều làm nên linh hồn của một sự kiện không nằm ở kịch bản dài bao nhiêu trang, mà nằm ở việc người đứng trên sân khấu có thật sự đặt trái tim mình vào đó hay không.',
      'Sân khấu có thể rực rỡ hoặc mộc mạc, khán giả có thể hàng trăm người hay chỉ một góc nhỏ thân tình – nhưng chỉ cần mình đứng đó với sự trân trọng, nói bằng sự thật lòng và bắt đúng nhịp cảm xúc của người nghe, thì từng khoảnh khắc trôi qua đều trở nên đáng giá.',
    ],
  },

  /* HÌNH ẢNH SỰ KIỆN (ảnh thật) */
  events: [
    {
      caption: 'Chương trình nghệ thuật "Vang mãi hào khí Tốt Động – Chúc Động"',
      category: 'Văn hóa – Lịch sử',
      image: img.totDongStage,
    },
    { caption: 'Lễ khai trương Anh Thảo Group', category: 'Khai trương', image: img.opening },
    {
      caption: 'Lễ ra mắt Trung tâm Văn hóa – Thể thao xã Quảng Bị',
      category: 'Cộng đồng',
      image: img.launch,
    },
    { caption: 'Đêm hội Trăng rằm – xã Quảng Bị', category: 'Cộng đồng', image: img.midAutumn },
    { caption: 'Gala Dinner – Học viện MC Văn Minh', category: 'Gala Dinner', image: img.gala },
    {
      caption: 'Tọa đàm "Phụ nữ Việt Nam – Khát vọng và hành trình tỏa sáng"',
      category: 'Tọa đàm',
      image: img.talkshow,
    },
    { caption: 'Lễ khai trương "Kết nối thịnh vượng – Vững bước tương lai"', category: 'Khai trương', image: img.openingTrade },
    {
      caption: 'Lễ tốt nghiệp Wedding K81 – Event K76, Học viện MC Văn Minh',
      category: 'Giáo dục',
      image: img.graduation,
    },
    { caption: 'Dẫn lễ cưới', category: 'Cưới hỏi', image: img.weddingPortrait },
    { caption: 'Quảng bá cây cảnh nghệ thuật Quảng Bị', category: 'Quảng bá', image: img.bonsaiPortrait },
    /* Ảnh thứ 11 trải ngang (xem wideLayout trong Events.tsx) – nên là ảnh ngang. */
    { caption: 'Hội thi Rung chuông vàng', category: 'Giáo dục', image: img.goldenBell },
    { caption: 'Chương trình Tết Sum Vầy – phường Kiến Hưng', category: 'Cộng đồng', image: img.tetReunion },
    { caption: 'Lễ phát động Cuộc thi Đại sứ Văn hóa đọc năm 2026', category: 'Giáo dục', image: img.readingAmbassador },
  ],

  /*
   * VIDEO – file MP4 đã nén trong public/videos (+ ảnh bìa trong public/images/videos), hoặc link YouTube.
   * Video gốc nằm trong raw-videos/ (không đưa lên web). Video quay dọc đặt orientation: 'portrait'.
   */
  /*
   * `album`: các video cùng album gộp thành 1 thẻ (Cưới hỏi, Workshop – Hội thi, Cộng đồng, Quảng bá…),
   * bấm thẻ mới hiện từng video. Thứ tự thẻ album theo thứ tự video xuất hiện bên dưới.
   * Video không có `album` hiện thành thẻ riêng (lọc theo `group` nếu có).
   */
  videos: {
    heading: 'Khoảnh khắc qua ống kính',
    intro: 'Bấm vào video để xem phong thái dẫn chương trình của MC Anh Tâm trên sân khấu.',
    featured: {
      src: '/videos/ky-niem-600-nam-tot-dong.mp4',
      poster: '/images/videos/ky-niem-600-nam-tot-dong.webp',
      title: 'Lễ kỷ niệm 600 năm Chiến thắng Tốt Động – Chúc Động (1426 – 2026)',
      category: 'Văn hóa – Lịch sử',
      duration: '1:20',
    },
    clips: [
      {
        src: '/videos/le-vu-quy.mp4',
        poster: '/images/videos/le-vu-quy.webp',
        position: 'center 45%',
        title: 'Dẫn lễ vu quy',
        category: 'Cưới hỏi',
        album: 'Cưới hỏi',
        orientation: 'portrait',
        duration: '0:57',
      },
      {
        src: '/videos/le-cuoi-ao-dai-do.mp4',
        poster: '/images/videos/le-cuoi-ao-dai-do.webp',
        title: 'Dẫn lễ cưới ngoài trời',
        category: 'Cưới hỏi',
        album: 'Cưới hỏi',
        orientation: 'portrait',
        duration: '1:03',
      },
      {
        src: '/videos/lumina-academi-workshop-3d.mp4',
        poster: '/images/videos/lumina-academi-workshop-3d.webp',
        title: 'Workshop đào tạo 3D chuyên nghiệp – Học viện Lumina Academi, sinh viên Đại học Quốc gia Hà Nội',
        category: 'Workshop',
        album: 'Workshop, Hội thi',
        orientation: 'portrait',
        duration: '1:53',
      },
      {
        src: '/videos/lumina-academi-workshop-3d-2.mp4',
        poster: '/images/videos/lumina-academi-workshop-3d-2.webp',
        title: 'Workshop đào tạo 3D chuyên nghiệp – Học viện Lumina Academi (phần 2)',
        category: 'Workshop',
        album: 'Workshop, Hội thi',
        orientation: 'portrait',
        duration: '1:02',
      },
      {
        src: '/videos/hoi-thi-thcs-phu-la.mp4',
        poster: '/images/videos/hoi-thi-thcs-phu-la.webp',
        position: 'center 68%',
        title: 'Hội thi chào mừng ngày Nhà giáo Việt Nam – Trường THCS Phú La',
        category: 'Hội thi',
        album: 'Workshop, Hội thi',
        orientation: 'portrait',
        duration: '1:40',
      },
      {
        src: '/videos/ngay-hoi-dai-doan-ket.mp4',
        poster: '/images/videos/ngay-hoi-dai-doan-ket.webp',
        title: 'Ngày hội Đại đoàn kết toàn dân tộc – Thôn 5, xã Quảng Bị',
        category: 'Cộng đồng',
        album: 'Cộng đồng',
        duration: '1:54',
      },
      {
        src: '/videos/toa-dam-cong-an-xa-mttq.mp4',
        poster: '/images/videos/toa-dam-cong-an-xa-mttq.webp',
        title: 'Tọa đàm Công an xã và Ủy ban Mặt trận Tổ quốc Việt Nam xã',
        category: 'Tọa đàm',
        album: 'Cộng đồng',
        duration: '0:18',
      },
      {
        src: '/videos/trang-ram-quang-bi-2026.mp4',
        poster: '/images/videos/trang-ram-quang-bi-2026.webp',
        title: 'Đêm hội Trăng rằm – xã Quảng Bị',
        category: 'Trung thu',
        album: 'Cộng đồng',
        duration: '2:44',
      },
      {
        src: '/videos/cay-canh-nghe-thuat-quang-bi.mp4',
        poster: '/images/videos/cay-canh-nghe-thuat-quang-bi.webp',
        title: 'Đưa cây cảnh nghệ thuật Quảng Bị lên không gian số',
        category: 'Quảng bá địa phương',
        album: 'Quảng bá',
        duration: '0:33',
      },
      {
        src: '/videos/hau-truong-ghi-hinh-nha-xuong.mp4',
        poster: '/images/videos/hau-truong-ghi-hinh-nha-xuong.webp',
        position: 'center 40%',
        title: 'Hậu trường ghi hình tại nhà xưởng',
        category: 'Hậu trường',
        album: 'Quảng bá',
        orientation: 'portrait',
        duration: '0:11',
      },
    ],
  },

  contact: {
    phone: '0973 125 895',
    zalo: '0973125895',
    email: 'tamhnue2003@gmail.com',
    area: 'Hà Nội',
    /* TRANG 8 – LỜI HẸN VỚI ĐỐI TÁC */
    invitation: {
      label: 'Lời hẹn với đối tác',
      lead: 'Một chương trình thành công không chỉ nằm ở kịch bản hay sân khấu đẹp, mà nằm ở cảm giác người tham dự mang về sau khi ra về.',
      message:
        'Nếu bạn đang tìm một người dẫn chương trình có lửa nghề, bắt nhịp nhanh, xử lý sân khấu linh hoạt, nói chuyện có duyên và làm việc hết mình, tôi rất vui được đồng hành cùng bạn. Tôi không hứa những lời hoa mỹ – tôi cam kết sự nghiêm túc, sự chuẩn bị kỹ và nỗ lực để bạn không phải thất vọng khi chọn mình.',
    },
  },

  socials: [{ label: 'Facebook', url: 'https://www.facebook.com/Tam.nguyen28.02.2003' }],

  /* TRANG NGHE THỬ NHẠC CƯỚI – /nhac/ (danh sách bài: `MUSIC` ở cuối file) */
  music: {
    eyebrow: 'Nhạc cưới · MC Anh Tâm',
    heading: 'Thư mục',
    highlight: 'nhạc cưới nghe thử',
    intro:
      'Chọn từng nghi thức bên dưới để nghe thử và thả tim ♥ những bản nhạc bạn ưng ý. Chọn xong, điền phiếu ở cuối trang để gửi danh sách qua Zalo cho MC Anh Tâm.',
    heroImage: img.wedding,
    cover: {
      src: '/images/music/tuong-hoa-trang.webp',
      alt: 'Tường hoa trắng và hồng đào trong lễ cưới do MC Anh Tâm dẫn',
    },
    welcome: {
      id: 'don-khach',
      title: 'Nhạc đón khách',
      description:
        'Nhạc phát trong lúc đón khách. Nghe thử các bản có sẵn, hoặc ghi tên bài / dán link YouTube những bài bạn muốn vào ô bên dưới.',
      cover: {
        src: '/images/music/tuong-hoa-tim.webp',
        alt: 'Tường hoa tím và trắng trong lễ cưới do MC Anh Tâm dẫn',
      },
      tracks: pick('don-khach', 'co-em-la-nha', 'yeu-em-hon-moi-ngay', 'lover', 'eine-kleine-nachtmusik', 'divertimento-k131', 'valse-op64-3', 'parisian', 'radio-martini', 'dances-and-dames', 'valse-op69-1', 'bathed-in-the-light', 'carefree'),
    },
    ceremonies: [
      {
        id: 'mc-gioi-thieu',
        title: 'MC giới thiệu',
        description: 'Nhạc nền không lời, nhẹ nhàng cho lời dẫn mở đầu buổi lễ',
        tracks: pick('mc-gioi-thieu', 'gymnopedie-1', 'prelude-in-c', 'air-bach', 'meditation-impromptu-1', 'clair-de-lune'),
      },
      {
        id: 'chu-re-xuat-hien',
        title: 'Chú rể xuất hiện',
        description: 'Khoảnh khắc chú rể tự tin bước lên sân khấu',
        tracks: pick('chu-re-xuat-hien', 'anh-nang-cua-anh', 'hon-ca-yeu', 'em-dong-y', 'marry-you', 'consort-for-brass', 'running-fanfare', 'call-to-adventure', 'winner-winner'),
      },
      {
        id: 'ba-dan-co-dau',
        title: 'Ba dẫn cô dâu lên lễ đường',
        description: 'Giai điệu xúc động khi ba trao tay cô dâu',
        tracks: pick('ba-dan-co-dau', 'dieu-cha-chua-noi', 'cong-chua-cua-ba', 'beautiful-in-white', 'love-story', 'bridal-chorus', 'bridal-chorus-piano', 'canon-in-d', 'sheep-may-safely-graze'),
      },
      {
        id: 'co-dau-chu-re',
        title: 'Cô dâu & chú rể lên lễ đường',
        description: 'Bước chân sánh đôi tiến về lễ đường',
        tracks: pick('co-dau-chu-re', 'mot-doi', 'ngoi-nha-hanh-phuc', 'cant-help-falling-in-love', 'young-and-beautiful', 'canon-in-d', 'bridal-chorus', 'trio-piano-violin-viola'),
      },
      {
        id: 'ba-me-len-san-khau',
        title: 'Ba mẹ lên sân khấu',
        description: 'Tôn vinh hai bên gia đình',
        tracks: pick('ba-me-len-san-khau', 'thanh-xuan', '50-nam-ve-sau', 'you-raise-me-up', 'nothing-gonna-change', 'salut-d-amour', 'sheep-may-safely-graze', 'air-bach'),
      },
      {
        id: 'trao-nhan',
        title: 'Trao nhẫn',
        description: 'Bản tình ca của lời hẹn ước',
        tracks: pick('trao-nhan', 'em-dong-y', 'gap-go-yeu-duong', 'anh-van-yeu-moi-em', 'a-thousand-years', 'perfect', 'nocturne-op9-2', 'clair-de-lune', 'gymnopedie-2'),
      },
      {
        id: 'rot-ruou',
        title: 'Rót rượu & rót cát',
        description: 'Nghi thức gắn kết trăm năm',
        tracks: pick('rot-ruou', 'mot-nha', 'co-em-la-nha', 'ngay-dau-tien', 'die-with-a-smile', 'arabesque-2', 'gymnopedie-3', 'swan-lake-waltz'),
      },
      {
        id: 'cat-banh',
        title: 'Cắt bánh',
        description: 'Khoảnh khắc ngọt ngào bên tháp bánh cưới',
        tracks: pick('cat-banh', 'ngay-dau-tien', 'goi-con-tim-lam-qua', 'yeu-em-hon-moi-ngay', 'lover', 'perfect', 'sugar-plum-fairy', 'swan-lake-waltz', 'valse-op69-1'),
      },
      {
        id: 'moi-ruou-ba-me',
        title: 'Mời rượu ba mẹ',
        description: 'Lời cảm ơn gửi đến đấng sinh thành',
        tracks: pick('moi-ruou-ba-me', 'hon-ca-yeu', 'dieu-cha-chua-noi', 'you-are-the-reason', 'you-raise-me-up', 'nocturne-c-sharp-minor', 'air-bach', 'salut-d-amour'),
      },
      {
        id: 'nang-ly',
        title: 'Nâng ly khai tiệc',
        description: 'Giai điệu tươi vui chúc mừng khai tiệc',
        tracks: pick('nang-ly', 'roi-nang-cai-ly', 'ngay-chung-doi', 'tup-leu-ly-tuong', 'sugar', 'marry-you', 'thunder-and-lightning', 'czardas', 'blue-danube', 'monkeys-spinning-monkeys'),
      },
    ],
    gallery: {
      label: 'Lễ cưới cùng MC Anh Tâm',
      heading: 'Âm nhạc đúng lúc, lời dẫn đúng nhịp',
      text: 'Nhạc bạn chọn được MC Anh Tâm sắp theo kịch bản, phối hợp cùng ekip âm thanh để từng nghi thức diễn ra liền mạch.',
      images: [img.wedding, img.weddingPortrait, { src: '/images/videos/le-vu-quy.webp', alt: 'MC Anh Tâm dẫn Lễ vu quy trước sân khấu hoa đỏ', position: 'center 35%' }],
      cta: { label: 'Đặt lịch MC lễ cưới', href: '/#contact' },
    },
    creditsNote:
      'Bài hát Việt và quốc tế được phát trực tiếp từ video chính thức trên YouTube của ca sĩ / hãng phát hành. Các bản không lời là bản thu thuộc phạm vi công cộng hoặc giấy phép mở (Creative Commons), lấy từ Wikimedia Commons và chuyển sang mp3.',
  },
};

/** Nội dung đã xử lý ngắt dòng tiếng Việt (giữ từ ghép trên cùng một dòng) – xem src/lib/typography.ts. */
export const profile: Profile = typeset(content);
