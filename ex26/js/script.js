const formClb = document.getElementById("frmClb");
const boxKetQua = document.getElementById("ketQua");

formClb.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!formClb.checkValidity()) {
        formClb.reportValidity();
        return;
    }

    const hoTen = document.getElementById("hoTen").value.trim();
    const maSv = document.getElementById("maSv").value.trim();
    const lop = document.getElementById("lop").value;
    const kyNangRadio = formClb.querySelector('input[name="kn"]:checked');
    const kyNang = kyNangRadio ? kyNangRadio.value : "";

    boxKetQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
    boxKetQua.classList.remove("d-none");
});

formClb.addEventListener("reset", function () {
    boxKetQua.classList.add("d-none");
    boxKetQua.textContent = "";
});
