# Hướng dẫn cập nhật nội dung website Nhà Tụi Tớ (React Static)

Toàn bộ dữ liệu bài tin tức, hình tập thể, hoạt động sắp tới và các con số nổi bật đều nằm gọn trong **1 file duy nhất**: [`src/data/siteData.js`](src/data/siteData.js).

---

## 1. Cách đăng bài Tin tức mới

1. **Chép ảnh bìa** bài viết (`.jpg` hoặc `.webp`, dưới 500KB) vào thư mục `public/images/`, ví dụ: `public/images/chien-dich-moi.jpg`.
2. Mở file `src/data/siteData.js`, tìm mảng `NEWS_POSTS = [` và **thêm 1 khối mới lên đầu danh sách**:

```js
{
  slug: 'ten-bai-viet-khong-dau-2026',
  facebookUrl: 'https://web.facebook.com/nhatuito/posts/...', // link bài viết Facebook cụ thể
  title: 'Tiêu đề đầy đủ của bài viết',
  shortTitle: 'Tiêu đề gọn cho thẻ nổi bật',
  category: 'Thiện nguyện', // 'Thiện nguyện' | 'Gây quỹ' | 'Góc sẻ chia' | 'Sự kiện'
  categoryTheme: 'peach', // 'peach' | 'mint' | 'butter' | 'lavender' | 'sky'
  blockTheme: 'sky', // 'sky' | 'coral' | 'butter' | 'lavender' (màu khối ở Trang chủ)
  date: '2026-12-28',
  dateDisplay: '28/12/2026',
  readTime: '4 phút đọc',
  author: 'Ban Truyền Thông Nhà Tụi Tớ',
  cover: '/images/chien-dich-moi.jpg',
  featured: true, // true nếu muốn hiện ở 3 thẻ màu nổi bật ngoài Trang chủ
  excerpt: 'Đoạn tóm tắt ngắn 1–2 câu.',
  tags: ['Thiện nguyện', 'Nhà Tụi Tớ'],
  content: `
    <p class="lead">Đoạn mở đầu...</p>
    <h2>Mục nhỏ</h2>
    <p>Nội dung chi tiết...</p>
  `
},
```

3. Commit và `git push` lên nhánh `main` — GitHub Actions sẽ tự động `npm run build` và cập nhật lên `https://nhatuito.io.vn` sau 1–2 phút!

---

## 2. Cách thay hình minh họa bằng hình thật

- Chép ảnh thật của Nhà Tụi Tớ vào thư mục `public/images/`.
- Sửa đường dẫn `/images/...` tương ứng trong `src/data/siteData.js` (mảng `GROUP_PHOTOS` cho hình tập thể, `NEWS_POSTS` cho bài viết) hoặc `src/pages/HomePage.jsx` (ảnh ở mục _Về Nhà Tụi Tớ_).

---

## 3. Chạy thử trên máy trước khi push

```bash
npm install
npm run dev
```

Mở đường dẫn `http://localhost:5173` để xem trước ngay lập tức mọi thay đổi.
