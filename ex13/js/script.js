const imgH1 = document.getElementById("h1");
const imgH2 = document.getElementById("h2");
const imgM1 = document.getElementById("m1");
const imgM2 = document.getElementById("m2");
const imgS1 = document.getElementById("s1");
const imgS2 = document.getElementById("s2");
const colons = document.querySelectorAll(".colon");
const elGreeting = document.getElementById("greeting");
const elDateText = document.getElementById("date-text");

const dateFormatter = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
});

function setDigit(imgEl, digit) {
    imgEl.src = `images/0${digit}.gif`;
    imgEl.alt = String(digit);
}

function getGreeting(hour) {
    if (hour < 12) {
        return "Chào buổi sáng!";
    }
    if (hour < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
}

function capNhat() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    setDigit(imgH1, Math.floor(hours / 10));
    setDigit(imgH2, hours % 10);
    setDigit(imgM1, Math.floor(minutes / 10));
    setDigit(imgM2, minutes % 10);
    setDigit(imgS1, Math.floor(seconds / 10));
    setDigit(imgS2, seconds % 10);

    colons.forEach(function (colon) {
        colon.classList.toggle("is-dim", seconds % 2 === 1);
    });

    elGreeting.textContent = getGreeting(hours);
    const formattedDate = dateFormatter.format(now);
    elDateText.textContent = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
}

capNhat();
setInterval(capNhat, 1000);
