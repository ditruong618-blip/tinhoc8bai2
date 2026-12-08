# Bài 2: Thông tin trong môi trường số (Tin học 8 – Kết nối tri thức với cuộc sống)

Website học tập tương tác trực tuyến thiết kế theo mô hình **Interactive Scroll & Checkpoint Path** (kết hợp trải nghiệm khám phá trực quan kiểu Brilliant.org và phản hồi/tiến trình khích lệ kiểu Duolingo). Toàn bộ nội dung bám sát SGK Tin học 8 – Chủ đề 2 – Bài 2 (trang 10–13).

## 1. Cấu trúc thư mục dự án

```text
bai2-thong-tin-trong-moi-truong-so-interactive/
├── index.html          # Trang học tập cuộn dọc 7 khu vực (Khu vực 0 -> Khu vực 6)
├── netlify.toml        # Cấu hình triển khai tĩnh trên Netlify
├── _redirects          # Quy tắc điều hướng fallback trên Netlify
├── start-local.bat     # Tập lệnh khởi chạy nhanh máy chủ cục bộ trên Windows
├── README.md           # Hướng dẫn chạy local và triển khai
├── styles/
│   ├── tokens.css      # Bảng màu, hệ thống chữ Be Vietnam Pro, biến tỷ lệ phóng to chữ và hoạt ảnh
│   ├── layout.css      # Thanh điều hướng cố định, mục lục nổi, bố cục đa dạng từng khu vực, responsive & in PDF
│   └── components.css  # Nút bấm, thẻ tương tác, kéo-thả, bảng biểu, con dấu và thông báo
└── js/
    ├── data.js         # Toàn bộ nội dung SGK, câu hỏi, đáp án, phản hồi và mục "Có thể em chưa biết?"
    ├── simulations.js  # Các mô phỏng SVG tương tác (Quả cầu số, Hình 2.1, Mã hoá bit, Lan truyền, Hình 2.2, Hình 2.3, Ngã rẽ, 4 trạm lọc, Đám mây dữ liệu)
    ├── interactions.js # Logic hoạt động tương tác, Cô trợ lý Tin học, Mindmap và Ghép chiếc khiên
    └── app.js          # Điều khiển Scrollspy, tiến trình 0-100%, điểm XP, cỡ chữ và lưu LocalStorage
```

## 2. Hướng dẫn chạy trên máy tính (LOCAL)

Website được viết hoàn toàn bằng HTML5, CSS3, JavaScript thuần và SVG/Canvas, không cần cài đặt Node.js hay công cụ build:

- **Cách 1 – Chạy nhanh trên Windows:** Nháy đúp chuột vào tệp `start-local.bat`. Máy chủ tĩnh Python sẽ khởi động tại `http://localhost:8080` và tự động mở trình duyệt.
- **Cách 2 – Mở trực tiếp tệp HTML:** Nháy đúp vào `index.html` để mở bằng Chrome, Edge hoặc Firefox (tương thích 100% chế độ `file://`).
- **Cách 3 – Dùng dòng lệnh Python:** Mở Terminal/PowerShell trong thư mục dự án và chạy:
  ```bash
  python -m http.server 8080
  ```
  Sau đó truy cập `http://localhost:8080`.

## 3. Hướng dẫn triển khai lên Netlify

1. Truy cập [Netlify](https://app.netlify.com/) và đăng nhập.
2. Chọn **Add new site → Deploy manually** (hoặc kéo thả trực tiếp).
3. Kéo thả toàn bộ thư mục `bai2-thong-tin-trong-moi-truong-so-interactive` vào khung triển khai.
4. Netlify sẽ tự động đọc `netlify.toml` và `_redirects` để xuất bản trang web tĩnh ngay lập tức.

## 4. Tính năng hỗ trợ trình chiếu trên lớp

- **Cỡ chữ linh hoạt (`A-` / `A+`):** Điều chỉnh tỷ lệ cỡ chữ từ 90% đến 125% cho màn hình máy chiếu hoặc laptop.
