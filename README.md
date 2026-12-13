# CSE122 – Bài tập HTML/CSS

Kho lưu trữ các bài tập thực hành thiết kế web cơ bản (HTML5 & CSS3) cho học phần **CSE122**.

## Thông tin tác giả

- **Họ và tên:** Lê Văn Thông
- **GitHub:** [gnoTh07](https://github.com/gnoTh07)
- **MSSV:** `2551261088`
- **Học phần:** CSE122

## Cấu trúc thư mục

```text
.
├── .gitignore
├── README.md
├── ex01/
│   ├── index.html
│   └── css/style.css
├── ex02/
│   ├── index.html
│   ├── css/style.css
│   └── images/greatwall.jpg
├── ex03/
│   ├── index.html
│   ├── css/style.css
│   └── images/vinh-ha-long.jpg
├── ex04/
│   ├── index.html
│   ├── css/style.css
│   └── images/da-nang.jpg
├── ex05/
│   ├── index.html
│   ├── css/style.css
│   └── images/Rose.gif
├── ex06/
│   ├── index.html
│   ├── css/style.css
│   └── images/Bat.gif
├── ex07/
│   ├── index.html
│   ├── css/style.css
│   └── images/DoubleRich.jpg
├── ex08/
│   ├── index.html
│   ├── css/style.css
│   └── images/ (7 ảnh)
├── ex09/
│   ├── index.html
│   └── css/style.css
├── ex10/
│   ├── index.html
│   └── css/style.css
└── ex11/
    ├── index.html
    ├── css/style.css
    └── images/ (6 ảnh)
```

## Mô tả các bài tập

- **`ex01/` – Bài thơ "Bốn mùa"**: Khung bài thơ căn giữa màn hình, các khổ thơ phân tách bằng đường kẻ ngang và phối màu xen kẽ.
- **`ex02/` – Banner quảng cáo tour "Hành trình Trung Hoa"**: Bố cục thẻ quảng cáo nền gradient vàng, ảnh Vạn Lý Trường Thành căn nổi bên phải (`float: right`), đổ bóng chữ và responsive (`<= 650px`).
- **`ex03/` – Bài viết giới thiệu Vịnh Hạ Long**: Bố cục bài báo có đoạn mở đầu nổi bật (sapo), ảnh căn nổi bên phải và hiệu ứng chữ cái đầu lớn (drop cap) với `::first-letter`.
- **`ex04/` – Bài viết "Đà Nẵng - Thành phố đáng sống"**: Tiêu đề hai dòng, ảnh banner toàn chiều rộng dùng `object-fit: cover`, tiêu đề phụ căn phải và hiệu ứng drop cap `::first-letter`.
- **`ex05/` – Giới thiệu Công ty Hoa tươi Nhân Ái**: Bố cục Grid 2 cột kết hợp ảnh minh họa và danh sách dấu đầu dòng kiểu vuông (`square`) / tròn rỗng (`circle`).
- **`ex06/` – Các món ngon Hà Nội**: Bố cục Grid kết hợp ảnh minh họa và bảng (`<table>`) có màu nền xen kẽ từng dòng (zebra striping).
- **`ex07/` – Chương trình khuyến mãi Double Rich**: Bố cục Grid 3 cột có vạch ngăn dọc ở giữa, ảnh sản phẩm định vị `position: absolute` và co giãn responsive.
- **`ex08/` – Trang tin "Ai? Cái gì? Ở đâu?"**: Thanh điều hướng chuyên mục dùng liên kết neo (`#id`), nút "Về đầu trang" và cuộn mượt (`scroll-behavior: smooth`).
- **`ex09/` – Hồ sơ cá nhân (CV)**: Bố cục thẻ CV 2 cột dùng `<aside>` cho thông tin cá nhân và thẻ kỹ năng dạng pill (`border-radius: 999px`).
- **`ex10/` – Biểu mẫu liên hệ**: Form nhập liệu đầy đủ `<label>`, `<input>`, `<select>`, `<textarea>`, xác thực trường bắt buộc (`required`) và nút gửi/nhập lại.
- **`ex11/` – Thư viện ảnh Việt Nam**: Bộ sưu tập 6 danh thắng dùng `<figure>` / `<figcaption>` kết hợp lưới CSS Grid responsive (3 → 2 → 1 cột).

## Kiến thức áp dụng

- Cấu trúc HTML5 ngữ nghĩa (`<main>`, `<header>`, `<nav>`, `<article>`, `<section>`, `<aside>`, `<figure>`, `<footer>`).
- Khai báo `alt`, `width`, `height` cho thẻ `<img>` nhằm tối ưu khả năng tiếp cận và tránh giật bố cục (Layout Shift).
- Mô hình hộp (`box-sizing: border-box`), bố cục `float`/`clear`, Flexbox và CSS Grid.
- Bảng dữ liệu (`<table>`), biểu mẫu (`<form>`), liên kết neo (`#id`) và phần tử giả (`::first-letter`, `::after`).
- Thiết kế responsive với `@media` và quản lý bảng màu bằng CSS Variables (`:root`).

## Cách chạy dự án

1. Clone repository về máy:
   ```bash
   git clone https://github.com/gnoTh07/cse122-2551261088.git
   cd cse122-2551261088
   ```
2. Mở trực tiếp tệp `index.html` trong thư mục bài tập mong muốn (ví dụ `ex01/index.html` … `ex11/index.html`) bằng trình duyệt web, **hoặc** dùng tiện ích **Live Server** trên VS Code để xem trực tiếp và tự động tải lại khi chỉnh sửa.

## Quy ước commit

Dự án áp dụng chuẩn **Conventional Commits** để lịch sử phát triển rõ ràng, dễ theo dõi:

- `feat(<phạm vi>): ...` – thêm tính năng hoặc nội dung mới
- `fix(<phạm vi>): ...` – sửa lỗi hiển thị hoặc kỹ thuật
- `style(<phạm vi>): ...` – chỉnh sửa định dạng, bố cục CSS
- `refactor(<phạm vi>): ...` – cải thiện cấu trúc mã nguồn (semantic, biến CSS...)
- `docs: ...` – cập nhật tài liệu, README
- `chore: ...` – cấu hình dự án (`.gitignore`...)
