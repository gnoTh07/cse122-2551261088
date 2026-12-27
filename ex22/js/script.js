const toggleButton = document.getElementById("toggle-theme");
const statusText = document.getElementById("trang-thai");

if (toggleButton && statusText) {
    toggleButton.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("toi");
        toggleButton.setAttribute("aria-checked", String(isDark));
        toggleButton.setAttribute(
            "aria-label",
            isDark ? "Tắt chế độ tối" : "Bật chế độ tối"
        );
        statusText.textContent = isDark
            ? "Đây là giao diện ở chế độ TỐI (đang bật)."
            : "Đây là giao diện ở chế độ SÁNG (đang bật).";
    });
}
