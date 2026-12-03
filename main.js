
let studentsList = [];

// Get HTML elements
let studentName = document.getElementById("studentName");
let grade1 = document.getElementById("grade1");
let grade2 = document.getElementById("grade2");
let grade3 = document.getElementById("grade3");
let attendance = document.getElementById("attendance");

let addBtn = document.getElementById("addBtn");
let mercyBtn = document.getElementById("mercyBtn");

let errorBox = document.getElementById("errorBox");
let studentsTable = document.getElementById("studentsTable");
let reportBox = document.getElementById("reportBox");

let searchInput = document.getElementById("searchInput");


// Student Class
class Student {

    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, g1, g2, g3, att) {

        if (name.trim() === "") {
            throw new Error("Please enter student name");
        }

        this.name = name.trim();

        this.grade1 = g1;
        this.grade2 = g2;
        this.grade3 = g3;
        this.attendance = att;
    }

    set grade1(value) {
        if (value === "") {
            throw new Error("Subject 1 is required");
        }

        value = Number(value);

        if (isNaN(value) || value < 0 || value > 100) {
            throw new Error("Subject 1 must be between 0 and 100");
        }

        this.#grade1 = value;
    }

    set grade2(value) {
        if (value === "") {
            throw new Error("Subject 2 is required");
        }

        value = Number(value);

        if (isNaN(value) || value < 0 || value > 100) {
            throw new Error("Subject 2 must be between 0 and 100");
        }

        this.#grade2 = value;
    }

    set grade3(value) {
        if (value === "") {
            throw new Error("Subject 3 is required");
        }

        value = Number(value);

        if (isNaN(value) || value < 0 || value > 100) {
            throw new Error("Subject 3 must be between 0 and 100");
        }

        this.#grade3 = value;
    }

    set attendance(value) {
        if (value === "") {
            throw new Error("Attendance is required");
        }

        value = Number(value);

        if (isNaN(value) || value < 0 || value > 100) {
            throw new Error("Attendance must be between 0 and 100");
        }

        this.#attendance = value;
    }

    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }

    get attendanceValue() {
        return this.#attendance;
    }

    get grade() {

        if (this.average >= 90) return "A";
        else if (this.average >= 80) return "B";
        else if (this.average >= 70) return "C";
        else if (this.average >= 60) return "D";
        else if (this.average >= 50) return "E";
        else return "F";

    }

}


// Add Student
addBtn.onclick = function() {

    try {

        let student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsList.push(student);

        errorBox.classList.add("d-none");

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

        showStudents();
        updateStatistics();

        reportBox.innerHTML = "A new student was added successfully.";

    }

    catch(error) {

        errorBox.innerText = error.message;
        errorBox.classList.remove("d-none");

    }

};


// Display Students
function showStudents(list = studentsList) {

    studentsTable.innerHTML = "";

    if (list.length === 0) {
        studentsTable.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">No students found</td>
            </tr>
        `;
        return;
    }

    list.forEach(function(student) {

        let index = studentsList.indexOf(student);

        studentsTable.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${escapeHTML(student.name)}</td>
                <td>${student.average.toFixed(2)}</td>
                <td>${student.attendanceValue}%</td>
                <td>
                    <span class="badge bg-primary">
                        ${student.grade}
                    </span>
                </td>
                <td>
                    <button class="btn btn-sm btn-danger"
                    onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

}


// Delete Student
function deleteStudent(index) {

    studentsList.splice(index, 1);

    showStudents();
    updateStatistics();

    reportBox.innerHTML = "Student deleted successfully.";

}


// Search Students
searchInput.oninput = function() {

    let searchValue = searchInput.value.toLowerCase();

    let result = studentsList.filter(function(student) {
        return student.name.toLowerCase().includes(searchValue);
    });

    showStudents(result);

};


// Update Statistics
function updateStatistics() {

    let total = studentsList.length;

    let passed = studentsList.filter(function(student) {
        return student.average >= 50;
    }).length;

    let failed = total - passed;

    let sum = studentsList.reduce(function(total, student) {
        return total + student.average;
    }, 0);

    let average = 0;

    if (total > 0) {
        average = sum / total;
    }

    document.getElementById("totalStudents").innerText = total;
    document.getElementById("passedStudents").innerText = passed;
    document.getElementById("failedStudents").innerText = failed;
    document.getElementById("classAverage").innerText = average.toFixed(2);

}


// Protect student name in HTML
function escapeHTML(value) {

    return value.replace(/[&<>"']/g, function(char) {

        let symbols = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return symbols[char];

    });

}


// Mercy Committee
mercyBtn.onclick = function() {

    // Get students with average between 40 and 49
    let weakStudents = studentsList.filter(function(student) {
        return student.average >= 40 && student.average <= 49;
    });

    // Add 5 marks
    let newAverages = weakStudents.map(function(student) {
        return student.average + 5;
    });

    if (weakStudents.length === 0) {

        reportBox.innerHTML = `
            <h5>Final Report</h5>
            <p>No students need mercy marks.</p>
            <p>Number of weak students: 0</p>
        `;

        return;
    }

    // Calculate total after mercy marks
    let total = newAverages.reduce(function(sum, value) {
        return sum + value;
    }, 0);

    // Calculate final average
    let finalAverage = total / newAverages.length;

    reportBox.innerHTML = `
        <h5>Mercy Committee Report</h5>

        <p>
            <strong>Number of weak students:</strong>
            ${weakStudents.length}
        </p>

        <p><strong>Students results:</strong></p>

        <ul>
            ${weakStudents.map(function(student, index) {
                return `
                    <li>
                        ${escapeHTML(student.name)}
                        - ${newAverages[index].toFixed(2)}
                    </li>
                `;
            }).join("")}
        </ul>

        <hr>

        <p>
            <strong>General Average after mercy:</strong>
            ${finalAverage.toFixed(2)}
        </p>
    `;

};
