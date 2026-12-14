const formLich = document.getElementById("form-lich");
const inputNgay = document.getElementById("ngay");
const inputThang = document.getElementById("thang");
const inputNam = document.getElementById("nam");

const elNam = document.getElementById("hien-thi-nam");
const elThang = document.getElementById("hien-thi-thang");
const elNgay = document.getElementById("hien-thi-ngay");
const elThu = document.getElementById("hien-thi-thu");
const elLoiChao = document.getElementById("loi-chao");
const elThongBaoLoi = document.getElementById("thong-bao-loi");

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function layLoiChaoTheoGio(hour) {
    if (hour < 12) {
        return "Chào buổi sáng!";
    }
    if (hour < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
}

function vietHoaChuCaiDau(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function hienThiToLich(day, month, year) {
    const date = new Date(year, month - 1, day);
    const isValid =
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day;

    if (!isValid) {
        elThongBaoLoi.textContent = "Ngày/Tháng/Năm không hợp lệ. Vui lòng kiểm tra lại.";
        return false;
    }

    elThongBaoLoi.textContent = "";
    elNam.textContent = String(year);
    elThang.textContent = `Tháng ${month}`;
    elNgay.textContent = String(day);
    elThu.textContent = vietHoaChuCaiDau(weekdayFormatter.format(date));
    return true;
}

function khoiTao() {
    const now = new Date();
    const day = now.getDate();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    inputNgay.value = day;
    inputThang.value = month;
    inputNam.value = year;

    elLoiChao.textContent = layLoiChaoTheoGio(now.getHours());
    hienThiToLich(day, month, year);
}

formLich.addEventListener("submit", function (event) {
    event.preventDefault();
    const day = parseInt(inputNgay.value, 10);
    const month = parseInt(inputThang.value, 10);
    const year = parseInt(inputNam.value, 10);

    if (Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(year)) {
        elThongBaoLoi.textContent = "Vui lòng nhập đầy đủ Ngày, Tháng và Năm.";
        return;
    }

    hienThiToLich(day, month, year);
});

khoiTao();
