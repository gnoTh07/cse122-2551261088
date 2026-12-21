const registerForm = document.getElementById("registerForm");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const fullNameMsg = document.getElementById("fullNameMsg");
const emailMsg = document.getElementById("emailMsg");
const passwordMsg = document.getElementById("passwordMsg");
const confirmPasswordMsg = document.getElementById("confirmPasswordMsg");
const formResult = document.getElementById("formResult");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setFieldState(inputEl, msgEl, isValid, message) {
    inputEl.classList.remove("loi", "ok");
    msgEl.classList.remove("loi", "ok");

    if (isValid) {
        inputEl.classList.add("ok");
        inputEl.setAttribute("aria-invalid", "false");
        msgEl.classList.add("ok");
        msgEl.textContent = "✓ Hợp lệ";
    } else {
        inputEl.classList.add("loi");
        inputEl.setAttribute("aria-invalid", "true");
        msgEl.classList.add("loi");
        msgEl.textContent = `✗ ${message}`;
    }

    return isValid;
}

function validateFullName() {
    const value = fullNameInput.value.trim();
    if (!value) {
        return setFieldState(fullNameInput, fullNameMsg, false, "Họ và tên không được để trống");
    }
    if (value.length < 2) {
        return setFieldState(fullNameInput, fullNameMsg, false, "Họ và tên phải có ít nhất 2 ký tự");
    }
    return setFieldState(fullNameInput, fullNameMsg, true);
}

function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
        return setFieldState(emailInput, emailMsg, false, "Email không được để trống");
    }
    if (!value.includes("@")) {
        return setFieldState(emailInput, emailMsg, false, "Email không hợp lệ (thiếu ký tự @)");
    }
    const parts = value.split("@");
    if (parts.length !== 2 || !parts[1] || !parts[1].includes(".")) {
        return setFieldState(emailInput, emailMsg, false, "Email không hợp lệ (thiếu tên miền)");
    }
    if (!EMAIL_REGEX.test(value)) {
        return setFieldState(emailInput, emailMsg, false, "Email không đúng định dạng chuẩn");
    }
    return setFieldState(emailInput, emailMsg, true);
}

function validatePassword() {
    const value = passwordInput.value;
    if (!value) {
        return setFieldState(passwordInput, passwordMsg, false, "Mật khẩu không được để trống");
    }
    if (value.length < 6) {
        return setFieldState(passwordInput, passwordMsg, false, "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return setFieldState(passwordInput, passwordMsg, true);
}

function validateConfirmPassword() {
    const value = confirmPasswordInput.value;
    if (!value) {
        return setFieldState(
            confirmPasswordInput,
            confirmPasswordMsg,
            false,
            "Vui lòng nhập xác nhận mật khẩu"
        );
    }
    if (value !== passwordInput.value) {
        return setFieldState(
            confirmPasswordInput,
            confirmPasswordMsg,
            false,
            "Mật khẩu xác nhận không khớp"
        );
    }
    return setFieldState(confirmPasswordInput, confirmPasswordMsg, true);
}

function hideResult() {
    formResult.classList.remove("visible");
    formResult.textContent = "";
}

fullNameInput.addEventListener("input", () => {
    hideResult();
    validateFullName();
});

emailInput.addEventListener("input", () => {
    hideResult();
    validateEmail();
});

passwordInput.addEventListener("input", () => {
    hideResult();
    validatePassword();
    if (confirmPasswordInput.value.length > 0 || confirmPasswordInput.classList.contains("loi") || confirmPasswordInput.classList.contains("ok")) {
        validateConfirmPassword();
    }
});

confirmPasswordInput.addEventListener("input", () => {
    hideResult();
    validateConfirmPassword();
});

registerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const isNameOk = validateFullName();
    const isEmailOk = validateEmail();
    const isPasswordOk = validatePassword();
    const isConfirmOk = validateConfirmPassword();

    if (isNameOk && isEmailOk && isPasswordOk && isConfirmOk) {
        formResult.textContent = `✓ Đăng ký tài khoản thành công cho ${fullNameInput.value.trim()} (${emailInput.value.trim()}).`;
        formResult.classList.add("visible");
    } else {
        hideResult();
        const firstInvalid = registerForm.querySelector("input.loi");
        if (firstInvalid) {
            firstInvalid.focus();
        }
    }
});
