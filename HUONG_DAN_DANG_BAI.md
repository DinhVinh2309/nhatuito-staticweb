# Hướng dẫn cập nhật nội dung & Deploy website Nhà Tụi Tớ

Tất cả nội dung động của website (bài tin tức, hình tập thể, hoạt động sắp tới, con số nổi bật) đều nằm gọn trong **1 file duy nhất**: [`js/data.js`](js/data.js). Bạn không cần cài đặt hay chạy lệnh build nào cả!

---

## 1. Cách đăng bài Tin tức mới

1. **Chép ảnh bìa** bài viết (nên dùng `.jpg` hoặc `.webp`, dung lượng dưới 500KB) vào thư mục `assets/images/`, ví dụ: `assets/images/chien-dich-moi.jpg`.
2. Mở file `js/data.js`, tìm mảng `posts: [` và **thêm 1 khối mới lên đầu danh sách** theo mẫu:

```js
{
  slug: "ten-bai-viet-khong-dau-2026", // duy nhất, không dấu, cách nhau bằng dấu gạch ngang
  title: "Tiêu đề bài viết mới của Nhà Tụi Tớ",
  category: "Thiện nguyện", // "Thiện nguyện" | "Gây quỹ" | "Góc sẻ chia" | "Sự kiện"
  categoryTheme: "peach", // "peach" | "mint" | "butter" | "lavender" | "sky"
  date: "2026-12-25", // định dạng YYYY-MM-DD để sắp xếp mới nhất
  dateDisplay: "25/12/2026",
  readTime: "4 phút đọc",
  author: "Ban Truyền Thông Nhà Tụi Tớ",
  cover: "assets/images/chien-dich-moi.jpg",
  featured: true, // đặt true nếu muốn hiện ở mục "Các hoạt động nổi bật" ngoài Trang chủ
  excerpt: "Đoạn tóm tắt ngắn gọn 1–2 câu hiển thị trên thẻ bài viết.",
  tags: ["Thiện nguyện", "Nhà Tụi Tớ"],
  content: `
    <p class="lead">Đoạn mở đầu nổi bật của bài viết...</p>
    <h2>Tiêu đề mục nhỏ</h2>
    <p>Nội dung chi tiết câu chuyện...</p>
    <blockquote>"Trích dẫn đáng nhớ của tình nguyện viên hoặc các bé..."</blockquote>
    <figure>
      <img src="assets/images/hinh-minh-hoa-trong-bai.jpg" alt="Mô tả ảnh" />
      <figcaption>Chú thích ảnh bên dưới.</figcaption>
    </figure>
  `
},
```

3. Lưu file và `git push` lên nhánh `main` — website trên `nhatuito.io.vn` sẽ tự động cập nhật sau 1–2 phút!

---

## 2. Cách thay hình minh họa bằng hình thật của Nhà Tụi Tớ

- **Ảnh Hero (Trang chủ)**: Thay file `assets/images/hero-illustration.jpg` (hoặc sửa đường dẫn trong `index.html`).
- **Ảnh Giới thiệu**: Thay file `assets/images/about-illustration.svg` (hoặc đổi sang `.jpg`/`.png` và sửa đường dẫn tương ứng trong `index.html`).
- **Hình tập thể (Polaroid)**: Chép ảnh tập thể vào `assets/images/` rồi sửa trường `src`, `title`, `date`, `location`, `caption` trong mảng `groupPhotos` của file `js/data.js`.

---

## 3. Cách cập nhật Hoạt động sắp tới

Mở `js/data.js`, tìm mảng `upcomingEvents: [` và chỉnh sửa/thêm sự kiện:
- `status: "open"` → hiển thị chấm xanh nhấp nháy **Đang mở đăng ký**.
- `status: "soon"` → hiển thị thẻ vàng **Sắp mở đăng ký**.

> **Mẹo**: Nếu tổ chức có sẵn link Google Form đăng ký thật, bạn có thể thay nút mở modal trong `js/home.js` bằng thẻ `<a href="LINK_GOOGLE_FORM" target="_blank">`.

---

## 4. Cách bật GitHub Pages & Trỏ tên miền `nhatuito.io.vn`

1. Push toàn bộ mã nguồn lên repository GitHub (nhánh `main`).
2. Trên GitHub, vào **Settings → Pages**:
   - Mục **Build and deployment → Source**: chọn **GitHub Actions** (đã có sẵn file `.github/workflows/deploy.yml`).
   - Mục **Custom domain**: nhập `nhatuito.io.vn` (file `CNAME` cũng đã được tạo sẵn) và tích chọn **Enforce HTTPS** sau khi DNS xác thực xong.
3. Tại nhà cung cấp tên miền `nhatuito.io.vn`, cấu hình DNS:
   - Thêm 4 bản ghi **A** cho `@` (root domain) trỏ về IP GitHub Pages:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Thêm bản ghi **CNAME** cho `www` trỏ về `<username-github-cua-ban>.github.io`.
