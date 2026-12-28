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
├── docs/
│   └── screenshots/ (30 ảnh giao diện demo)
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
├── ex11/
│   ├── index.html
│   ├── css/style.css
│   └── images/ (6 ảnh)
├── ex12/
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   └── images/Nen.gif
├── ex13/
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   └── images/ (00.gif–09.gif, haicham.gif)
├── ex14/
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   └── images/ (6 ảnh)
├── ex15/
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
├── ex16/
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
├── ex17/
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
├── ex18/
│   ├── index.html
│   ├── css/style.css
│   └── images/Diendien.jpg
├── ex19/
│   ├── index.html
│   ├── css/style.css
│   └── images/muine.jpg
├── ex20/
│   ├── index.html
│   ├── css/style.css
│   └── images/hoahong.gif
├── ex21/
│   ├── index.html
│   ├── css/style.css
│   └── images/ (4 ảnh)
├── ex22/
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
├── ex23/
│   ├── index.html
│   ├── css/style.css
│   └── images/ (6 ảnh)
├── ex24/
│   ├── index.html
│   └── css/style.css
├── ex25/
│   ├── index.html
│   ├── css/style.css
│   └── images/ (3 ảnh)
├── ex26/
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
├── ex27/
│   ├── index.html
│   ├── css/style.css
│   └── images/ (3 ảnh)
├── ex28/
│   ├── index.html
│   ├── css/style.css
│   └── images/ (3 ảnh)
├── ex29/
│   ├── index.html
│   └── css/style.css
└── ex30/
    ├── index.html
    └── css/style.css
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
- **`ex12/` – Ứng dụng In lịch tờ theo Ngày – Tháng – Năm**: Tờ lịch bloc truyền thống, tính thứ trong tuần bằng `Intl.DateTimeFormat('vi-VN')`, lời chào theo buổi và xử lý form không tải lại trang (`preventDefault()`).
- **`ex13/` – Đồng hồ số điện tử thời gian thực**: Đồng hồ LED 7 thanh dùng ảnh GIF `00.gif`–`09.gif` và `haicham.gif`, cập nhật mỗi giây với `setInterval` kèm lời chào theo giờ hệ thống.
- **`ex14/` – Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam"**: Kết xuất tự động 6 thẻ kỳ quan từ mảng dữ liệu đối tượng JavaScript vào lưới CSS Grid 3 cột responsive, dải tiêu đề xanh lá – chữ vàng và viền nhấn dưới chân ảnh.
- **`ex15/` – Ứng dụng Máy tính bỏ túi đơn giản (Calculator)**: Bàn phím lưới 4 cột × 5 hàng (nút `0` kéo dài 2 cột), màn hình 2 dòng monospace nền xanh rêu tối và bộ phân tích – tính biểu thức toán học an toàn bằng JavaScript.
- **`ex16/` – Ứng dụng Quản lý danh sách việc cần làm (To-do List)**: Thêm công việc mới qua `<form>`, đánh dấu hoàn thành (`.done`), xoá công việc và tự động cập nhật bộ đếm số việc chưa hoàn thành.
- **`ex17/` – Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)**: Biểu mẫu đăng ký 4 trường (Họ tên, Email, Mật khẩu, Xác nhận mật khẩu) kiểm tra theo thời gian thực (`input` & `submit`) với phản hồi trực quan viền xanh/đỏ.
- **`ex18/` – Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột**: Bố cục bài báo 2 cột (`2fr 1fr`), chữ cái đầu rơi chỉ ở đoạn văn đầu tiên (`p:first-of-type::first-letter`) và hộp `<aside>` chia 7 đặc sản miền Nam thành 2 cột (`columns: 2`).
- **`ex19/` – Trang địa danh "Mũi Né – Huyền bí và quyến rũ"**: Bố cục 2 cột ảnh trái – chữ phải (`300px 1fr`), tiêu đề vàng đồng đổ bóng kép (`text-shadow`), khung viền nét đứt cam (`2px dashed #E07B00`) và tô nổi bật từ khóa địa danh.
- **`ex20/` – Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter**: Trình thử nghiệm 13 hiệu ứng ảnh (`filter`, `transform`, `<svg><filter id="song">`) với chữ ánh kim `background-clip: text` và chuyển đổi mượt bằng CSS thuần (`:has()`).
- **`ex21/` – Bố cục cổng thông tin 4 vùng với CSS Grid Areas**: Phân vùng giao diện `banner`, `menu`, `main`, `qc` bằng `grid-template-areas` kèm media query gộp về 1 cột trên thiết bị di động.
- **`ex22/` – Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS**: Quản lý bảng màu bằng biến CSS trong `:root` và `body.toi`, kết hợp nút gạt (Toggle Switch) bằng JavaScript và hiệu ứng chuyển màu mượt `transition`.
- **`ex23/` – Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom**: Lưới 6 ảnh danh thắng 3 cột responsive, phóng to mượt khi rê chuột (`transform: scale(1.12)`) trong khung `overflow: hidden` và lớp phủ gradient chú thích đáy ảnh.
- **`ex24/` – Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)**: Lưới 3 cột (`repeat(3, 1fr)`) bằng CSS thuần, thẻ cao bằng nhau nhờ Flexbox dọc và làm nổi bật gói Pro ở giữa với viền chàm `#4f46e5` cùng `translateY(-10px)`.
- **`ex25/` – Trang du lịch CSE.TLU Travel (Bootstrap 6)**: Thanh điều hướng `navbar lg:navbar-expand` với `<dialog class="drawer">`, khối Hero và lưới 3 thẻ điểm đến (`row g-7`, `md:col-4`).
- **`ex26/` – Form đăng ký CLB Lập trình Web (Bootstrap 6)**: Biểu mẫu `.form-field`, `md:col-6`, radio/checkbox, xác thực `data-bs-validate` + `checkValidity()` và hiển thị thông báo `.alert.theme-success` bằng JavaScript.
- **`ex27/` – Trang sản phẩm du lịch với Card, Modal & Accordion (Bootstrap 6)**: Lưới 3 thẻ địa danh (`sm:col-6 lg:col-4`), Accordion `<details name="ac">` và hộp thoại `<dialog class="dialog" id="md">` cập nhật nội dung động qua sự kiện `show.bs.dialog`.
- **`ex28/` – Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)**: Bộ trình chiếu ảnh `#trinh.carousel.carousel-overlay.slide` kèm hộp chú thích nền mờ, nút điều khiển & chỉ mục phủ trên ảnh kết hợp `nav-pills` / `tab-content` 3 tab thông tin.
- **`ex29/` – Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)**: Bảng `.table-responsive` với đầu bảng `<thead data-bs-theme="dark">`, huy hiệu `.badge.theme-*` và thanh phân trang `.pagination` tương tác chuyển trang bằng JS module.
- **`ex30/` – Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)**: Bố cục toàn màn hình với thanh bên `.sidebar.bg-inverse` cố định `230px`, hàng 4 thẻ chỉ số KPI kèm thanh `.progress` 6px và danh sách tiến độ theo chương `.list-group-flush`.

## Kiến thức áp dụng

- Cấu trúc HTML5 ngữ nghĩa (`<main>`, `<header>`, `<nav>`, `<article>`, `<section>`, `<aside>`, `<figure>`, `<footer>`).
- Khai báo `alt`, `width`, `height` cho thẻ `<img>` nhằm tối ưu khả năng tiếp cận và tránh giật bố cục (Layout Shift).
- Mô hình hộp (`box-sizing: border-box`), bố cục `float`/`clear`, Flexbox và CSS Grid.
- Bảng dữ liệu (`<table>`), biểu mẫu (`<form>`), liên kết neo (`#id`) và phần tử giả (`::first-letter`, `::after`).
- Lập trình tương tác JavaScript (`Date`, `Intl.DateTimeFormat`, `setInterval`, DOM Events, `checkValidity()`).
- Thiết kế responsive với `@media`, quản lý bảng màu bằng CSS Variables (`:root`) và thư viện **Bootstrap 6 (`6.0.0-alpha.2`)**.

## Cách chạy dự án

1. Clone repository về máy:
   ```bash
   git clone https://github.com/gnoTh07/cse122-2551261088.git
   cd cse122-2551261088
   ```
2. Mở trực tiếp tệp `index.html` trong thư mục bài tập mong muốn (ví dụ `ex01/index.html` … `ex11/index.html`) bằng trình duyệt web, **hoặc** dùng tiện ích **Live Server** trên VS Code để xem trực tiếp và tự động tải lại khi chỉnh sửa.

## Ảnh chụp giao diện demo

| Bài | Minh họa | Bài | Minh họa |
| :---: | :---: | :---: | :---: |
| **Ex08** | ![Ex08](docs/screenshots/ex08.png) | **Ex09** | ![Ex09](docs/screenshots/ex09.png) |
| **Ex10** | ![Ex10](docs/screenshots/ex10.png) | **Ex11** | ![Ex11](docs/screenshots/ex11.png) |
| **Ex12** | ![Ex12](docs/screenshots/ex12.png) | **Ex13** | ![Ex13](docs/screenshots/ex13.png) |
| **Ex14** | ![Ex14](docs/screenshots/ex14.png) | **Ex15** | ![Ex15](docs/screenshots/ex15.png) |
| **Ex16** | ![Ex16](docs/screenshots/ex16.png) | **Ex17** | ![Ex17](docs/screenshots/ex17.png) |
| **Ex18** | ![Ex18](docs/screenshots/ex18.png) | **Ex19** | ![Ex19](docs/screenshots/ex19.png) |
| **Ex20** | ![Ex20](docs/screenshots/ex20.png) | **Ex21** | ![Ex21](docs/screenshots/ex21.png) |
| **Ex22** | ![Ex22](docs/screenshots/ex22.png) | **Ex23** | ![Ex23](docs/screenshots/ex23.png) |
| **Ex24** | ![Ex24](docs/screenshots/ex24.png) | **Ex25** | ![Ex25](docs/screenshots/ex25.png) |
| **Ex26** | ![Ex26](docs/screenshots/ex26.png) | **Ex27** | ![Ex27](docs/screenshots/ex27.png) |
| **Ex28** | ![Ex28](docs/screenshots/ex28.png) | **Ex29** | ![Ex29](docs/screenshots/ex29.png) |
| **Ex30** | ![Ex30](docs/screenshots/ex30.png) | | |

*(Ảnh giao diện các bài `ex01`–`ex07` cũng được lưu đầy đủ trong thư mục `docs/screenshots/`.)*

## Quy ước commit

Dự án áp dụng chuẩn **Conventional Commits** để lịch sử phát triển rõ ràng, dễ theo dõi:

- `feat(<phạm vi>): ...` – thêm tính năng hoặc nội dung mới
- `fix(<phạm vi>): ...` – sửa lỗi hiển thị hoặc kỹ thuật
- `style(<phạm vi>): ...` – chỉnh sửa định dạng, bố cục CSS
- `refactor(<phạm vi>): ...` – cải thiện cấu trúc mã nguồn (semantic, biến CSS...)
- `docs: ...` – cập nhật tài liệu, README
- `chore: ...` – cấu hình dự án (`.gitignore`...)
