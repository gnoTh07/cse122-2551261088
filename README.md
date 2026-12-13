# CSE122 – Bài tập HTML/CSS

Kho lưu trữ các bài tập thực hành thiết kế web cơ bản (HTML5 & CSS3) cho học phần **CSE122**.

## Thông tin tác giả

- **GitHub:** [gnoTh07](https://github.com/gnoTh07)
- **MSSV:** `2551261088`
- **Học phần:** CSE122

## Cấu trúc thư mục

```text
.
├── .gitignore
├── README.md
├── ex02/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── greatwall.jpg
├── ex03/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── vinh-ha-long.jpg
└── ex04/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        └── da-nang.jpg
```

## Mô tả các bài tập

- **`ex02/` – Banner quảng cáo tour "Hành trình Trung Hoa"**: Bố cục thẻ quảng cáo nền gradient vàng, ảnh Vạn Lý Trường Thành căn nổi bên phải (`float: right`), đổ bóng chữ và responsive cho màn hình nhỏ (`<= 650px`).
- **`ex03/` – Bài viết giới thiệu Vịnh Hạ Long**: Bố cục bài báo có đoạn mở đầu nổi bật (sapo), ảnh căn nổi bên phải và hiệu ứng chữ cái đầu lớn (drop cap) với `::first-letter`.
- **`ex04/` – Bài viết "Đà Nẵng - Thành phố đáng sống"**: Tiêu đề hai dòng, ảnh banner toàn chiều rộng dùng `object-fit: cover`, tiêu đề phụ căn phải và hiệu ứng drop cap `::first-letter`.

## Kiến thức áp dụng

- Cấu trúc HTML5 ngữ nghĩa (`<main>`, `<article>`, `<header>`, `<footer>`).
- Khai báo `alt`, `width`, `height` cho thẻ `<img>` nhằm tối ưu khả năng tiếp cận và tránh giật bố cục (Layout Shift).
- Mô hình hộp (`box-sizing: border-box`), bố cục `float`/`clear` và `flexbox`.
- Phần tử giả (`::first-letter`, `::after`), responsive với `@media` và quản lý bảng màu bằng CSS Variables (`:root`).

## Cách chạy dự án

1. Clone repository về máy:
   ```bash
   git clone https://github.com/gnoTh07/cse122-2551261088.git
   cd cse122-2551261088
   ```
2. Mở trực tiếp tệp `index.html` trong thư mục bài tập mong muốn (ví dụ `ex02/index.html`) bằng trình duyệt web, **hoặc** dùng tiện ích **Live Server** trên VS Code để xem trực tiếp và tự động tải lại khi chỉnh sửa.

## Quy ước commit

Dự án áp dụng chuẩn **Conventional Commits** để lịch sử phát triển rõ ràng, dễ theo dõi:

- `feat(<phạm vi>): ...` – thêm tính năng hoặc nội dung mới
- `fix(<phạm vi>): ...` – sửa lỗi hiển thị hoặc kỹ thuật
- `style(<phạm vi>): ...` – chỉnh sửa định dạng, bố cục CSS
- `refactor(<phạm vi>): ...` – cải thiện cấu trúc mã nguồn (semantic, biến CSS...)
- `docs: ...` – cập nhật tài liệu, README
- `chore: ...` – cấu hình dự án (`.gitignore`...)
