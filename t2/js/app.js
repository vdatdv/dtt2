import {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent,
    getStudentById,
    emailExists
} from "./data.js";

import {
    clearErrors,
    validateForm,
    showEmailError
} from "./validation.js";

import {
    renderStudents
} from "./render.js";

const elements = {
    studentForm:
        document.getElementById("studentForm"),

    studentId:
        document.getElementById("studentId"),

    nameInput:
        document.getElementById("name"),

    emailInput:
        document.getElementById("email"),

    courseInput:
        document.getElementById("course"),

    nameError:
        document.getElementById("nameError"),

    emailError:
        document.getElementById("emailError"),

    courseError:
        document.getElementById("courseError"),

    submitBtn:
        document.getElementById("submitBtn"),

    cancelBtn:
        document.getElementById("cancelBtn"),

    searchInput:
        document.getElementById("search"),

    filterCourse:
        document.getElementById("filterCourse"),

    studentList:
        document.getElementById("studentList"),

    studentTable:
        document.getElementById("studentTable"),

    emptyMessage:
        document.getElementById("emptyMessage"),

    studentTemplate:
        document.getElementById("studentTemplate"),

    studentCount:
        document.getElementById("studentCount"),

    message:
        document.getElementById("message")
};

function showMessage(text) {
    elements.message.textContent = text;
    elements.message.hidden = false;

    setTimeout(() => {
        elements.message.hidden = true;
    }, 2000);
}

function getFilteredStudents() {
    const keyword =
        elements.searchInput.value
            .trim()
            .toLowerCase();

    const course =
        elements.filterCourse.value;

    return getStudents().filter(student => {
        const matchKeyword =
            student.name
                .toLowerCase()
                .includes(keyword)
            ||
            student.email
                .toLowerCase()
                .includes(keyword);

        const matchCourse =
            course === ""
            ||
            student.course === course;

        return matchKeyword && matchCourse;
    });
}

function refresh() {
    renderStudents(
        getFilteredStudents(),
        elements
    );
}

function resetForm() {
    elements.studentForm.reset();

    elements.studentId.value = "";

    elements.studentForm.dataset.mode =
        "create";

    elements.submitBtn.textContent =
        "Thêm học viên";

    elements.cancelBtn.hidden = true;

    clearErrors(elements);
}

function startEdit(id) {
    const student =
        getStudentById(id);

    if (!student) {
        return;
    }

    elements.studentId.value =
        student.id;

    elements.nameInput.value =
        student.name;

    elements.emailInput.value =
        student.email;

    elements.courseInput.value =
        student.course;

    elements.studentForm.dataset.mode =
        "edit";

    elements.submitBtn.textContent =
        "Cập nhật học viên";

    elements.cancelBtn.hidden = false;

    clearErrors(elements);

    elements.nameInput.focus();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

elements.studentForm.addEventListener(
    "submit",
    event => {
        event.preventDefault();

        if (!validateForm(elements)) {
            return;
        }

        const id =
            elements.studentId.value;

        const studentData = {
            name:
                elements.nameInput.value.trim(),

            email:
                elements.emailInput.value.trim(),

            course:
                elements.courseInput.value
        };

        if (
            emailExists(
                studentData.email,
                id || null
            )
        ) {
            showEmailError(
                elements,
                "Email này đã tồn tại"
            );

            return;
        }

        if (
            elements.studentForm.dataset.mode
            === "edit"
        ) {
            updateStudent(
                id,
                studentData
            );

            showMessage(
                "Cập nhật học viên thành công"
            );
        } else {
            const student = {
                id:
                    crypto.randomUUID
                        ? crypto.randomUUID()
                        : Date.now().toString(),

                ...studentData
            };

            addStudent(student);

            showMessage(
                "Thêm học viên thành công"
            );
        }

        resetForm();
        refresh();
    }
);

elements.studentList.addEventListener(
    "click",
    event => {
        const button =
            event.target.closest("button");

        if (!button) {
            return;
        }

        const id =
            button.dataset.id;

        if (!id) {
            return;
        }

        if (
            button.classList.contains(
                "edit-btn"
            )
        ) {
            startEdit(id);
            return;
        }

        if (
            button.classList.contains(
                "delete-btn"
            )
        ) {
            const accepted =
                confirm(
                    "Bạn có chắc muốn xóa học viên này?"
                );

            if (!accepted) {
                return;
            }

            deleteStudent(id);

            if (
                elements.studentId.value
                === id
            ) {
                resetForm();
            }

            showMessage(
                "Xóa học viên thành công"
            );

            refresh();
        }
    }
);

elements.cancelBtn.addEventListener(
    "click",
    resetForm
);

elements.searchInput.addEventListener(
    "input",
    refresh
);

elements.filterCourse.addEventListener(
    "change",
    refresh
);

elements.nameInput.addEventListener(
    "input",
    () => {
        elements.nameError.textContent = "";

        elements.nameInput.removeAttribute(
            "aria-invalid"
        );
    }
);

elements.emailInput.addEventListener(
    "input",
    () => {
        elements.emailError.textContent = "";

        elements.emailInput.removeAttribute(
            "aria-invalid"
        );
    }
);

elements.courseInput.addEventListener(
    "change",
    () => {
        elements.courseError.textContent = "";

        elements.courseInput.removeAttribute(
            "aria-invalid"
        );
    }
);

refresh();