const STORAGE_KEY = "student_manager";

function loadStudents() {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY));

        if (Array.isArray(data)) {
            return data;
        }

        return [];
    } catch {
        return [];
    }
}

let students = loadStudents();

function saveStudents() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(students)
    );
}

export function getStudents() {
    return [...students];
}

export function addStudent(student) {
    students = [
        ...students,
        student
    ];

    saveStudents();
}

export function updateStudent(id, data) {
    students = students.map(student => {
        if (student.id === id) {
            return {
                ...student,
                ...data
            };
        }

        return student;
    });

    saveStudents();
}

export function deleteStudent(id) {
    students = students.filter(
        student => student.id !== id
    );

    saveStudents();
}

export function getStudentById(id) {
    return students.find(
        student => student.id === id
    );
}

export function emailExists(email, ignoreId = null) {
    return students.some(student => {
        return (
            student.email.toLowerCase() === email.toLowerCase()
            && student.id !== ignoreId
        );
    });
}