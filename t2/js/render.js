export function renderStudents(
    students,
    elements
) {
    elements.studentList.innerHTML = "";

    elements.studentCount.textContent =
        `${students.length} học viên`;

    if (students.length === 0) {
        elements.emptyMessage.hidden = false;
        elements.studentTable.hidden = true;
        return;
    }

    elements.emptyMessage.hidden = true;
    elements.studentTable.hidden = false;

    const fragment =
        document.createDocumentFragment();

    students.forEach((student, index) => {
        const clone =
            elements.studentTemplate.content.cloneNode(true);

        const row =
            clone.querySelector("tr");

        row.dataset.id = student.id;

        clone.querySelector(
            ".student-index"
        ).textContent = index + 1;

        clone.querySelector(
            ".student-name"
        ).textContent = student.name;

        clone.querySelector(
            ".student-email"
        ).textContent = student.email;

        clone.querySelector(
            ".student-course"
        ).textContent = student.course;

        clone.querySelector(
            ".edit-btn"
        ).dataset.id = student.id;

        clone.querySelector(
            ".delete-btn"
        ).dataset.id = student.id;

        fragment.appendChild(clone);
    });

    elements.studentList.appendChild(fragment);
}