export function clearErrors(elements) {
    elements.nameError.textContent = "";
    elements.emailError.textContent = "";
    elements.courseError.textContent = "";

    elements.nameInput.removeAttribute("aria-invalid");
    elements.emailInput.removeAttribute("aria-invalid");
    elements.courseInput.removeAttribute("aria-invalid");
}

function setError(input, error, message) {
    input.setAttribute("aria-invalid", "true");
    error.textContent = message;
}

export function validateForm(elements) {
    clearErrors(elements);

    const name = elements.nameInput.value.trim();
    const email = elements.emailInput.value.trim();
    const course = elements.courseInput.value;

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let firstError = null;
    let valid = true;

    if (name.length < 2) {
        setError(
            elements.nameInput,
            elements.nameError,
            "Vui lòng nhập họ và tên"
        );

        firstError = elements.nameInput;
        valid = false;
    }

    if (email === "") {
        setError(
            elements.emailInput,
            elements.emailError,
            "Vui lòng nhập email"
        );

        if (!firstError) {
            firstError = elements.emailInput;
        }

        valid = false;
    } else if (!emailPattern.test(email)) {
        setError(
            elements.emailInput,
            elements.emailError,
            "Email không đúng định dạng"
        );

        if (!firstError) {
            firstError = elements.emailInput;
        }

        valid = false;
    }

    if (course === "") {
        setError(
            elements.courseInput,
            elements.courseError,
            "Vui lòng chọn khóa học"
        );

        if (!firstError) {
            firstError = elements.courseInput;
        }

        valid = false;
    }

    if (firstError) {
        firstError.focus();
    }

    return valid;
}

export function showEmailError(elements, message) {
    setError(
        elements.emailInput,
        elements.emailError,
        message
    );

    elements.emailInput.focus();
}