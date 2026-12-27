# 🏡 Website Nhà Tụi Tớ (`nhatuito.io.vn`) — React Static Web

Website tĩnh xây dựng bằng **React + Vite** của tổ chức công tác xã hội **Nhà Tụi Tớ**, thiết kế theo phong cách cộng đồng hiện đại với bảng màu **pastel dễ thương**, nổi bật với **Hero khu phố hoạt hình chuyển động** và triển khai tự động trên **GitHub Pages**.

## ✨ Điểm nổi bật
- **Hero Khu phố hoạt hình động (`NeighborhoodHero.jsx`)**: Khung cảnh khu phố nhộn nhịp vẽ tay dễ thương với nhà cửa, tiệm bánh, tiệm sách, nhà chung Nhà Tụi Tớ, cây cối đung đưa, mây trôi, chim bay, người dân đi bộ cùng cún cưng và xe cộ qua lại 2 làn đường — có nút chuyển **Ban ngày / Hoàng hôn** và **Tạm dừng chuyển động**.
- **Trang chủ (`HomePage.jsx`)**:
  - Thanh chạy chữ tương phản pastel đặc trưng.
  - Phần **Về Nhà Tụi Tớ** bố cục bất đối xứng, khung ảnh bo góc mềm, thanh tiến độ chiến dịch và bộ đếm số chạy động.
  - **Các hoạt động nổi bật** dạng 3 cột thẻ khối màu pastel (Xanh trời, Hồng san hô, Vàng bơ).
  - **Hình tập thể** kiểu khung Polaroid dán washi tape kèm **Lightbox** phóng to & lướt ảnh.
  - **Các hoạt động sắp tới** kèm hộp thoại đăng ký nhanh.
- **Trang Tin tức (`/tin-tuc`) & Chi tiết bài viết (`/bai-viet/:slug`)**:
  - Lọc theo danh mục, tìm kiếm tiếng Việt không dấu, bài mới nhất nổi bật, thanh tiến trình đọc bài pastel và chia sẻ liên kết.

## 🚀 Chạy trên máy (Local)
```bash
npm install
npm run dev
```

Build bản tĩnh (xuất ra thư mục `dist/`, tự động kèm `CNAME`, `.nojekyll` và `404.html` cho GitHub Pages):
```bash
npm run build
npm run preview
```

## 📂 Cấu trúc thư mục
```text
├── public/
│   ├── CNAME                    # Tên miền riêng: nhatuito.io.vn
│   ├── .nojekyll                # Tắt Jekyll trên GitHub Pages
│   ├── favicon.svg              # Biểu tượng ngôi nhà trái tim
│   └── images/                  # Bộ hình minh họa pastel (dễ thay ảnh thật)
├── src/
│   ├── data/siteData.js         # Dữ liệu bài viết, ảnh tập thể, sự kiện, số liệu
│   ├── styles/global.css        # Design system pastel & keyframes khu phố động
│   ├── components/
│   │   ├── NeighborhoodHero.jsx # Hero khu phố hoạt hình động
│   │   ├── Header.jsx           # Thanh điều hướng & menu mobile
│   │   ├── Footer.jsx           # Chân trang
│   │   ├── PostCard.jsx         # Thẻ bài tin tức
│   │   ├── Modals.jsx           # Lightbox hình tập thể & Modal đăng ký
│   │   └── UiHelpers.jsx        # Scroll reveal, Counter, BackToTop, Toast
│   ├── pages/
│   │   ├── HomePage.jsx         # Trang chủ
│   │   ├── NewsPage.jsx         # Trang Tin tức
│   │   └── ArticlePage.jsx      # Trang Chi tiết bài viết
│   ├── App.jsx
│   └── main.jsx
├── .github/workflows/deploy.yml # Tự động build & deploy lên GitHub Pages
└── HUONG_DAN_DANG_BAI.md        # Hướng dẫn thêm bài & thay ảnh
```

Xem chi tiết cách đăng bài viết mới và thay hình ảnh tại [HUONG_DAN_DANG_BAI.md](HUONG_DAN_DANG_BAI.md).
