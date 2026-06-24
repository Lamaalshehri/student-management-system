let selectedRow = null;

window.onload = function () {
    loadStudents();
};

function addStudent() {

    let id = document.getElementById("studentId").value;
    let name = document.getElementById("studentName").value;
    let major = document.getElementById("studentMajor").value;

    if (id === "" || name === "" || major === "") {
        alert("Please fill all fields");
        return;
    }

    let students = getStudentsFromStorage();

    students.push({
        id: id,
        name: name,
        major: major
    });

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    clearFields();
    loadStudents();

    showNotification("Student Added Successfully!");
}

function loadStudents() {

    let students = getStudentsFromStorage();

    let table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach((student, index) => {

        let row = table.insertRow();

        row.insertCell(0).innerHTML = student.id;
        row.insertCell(1).innerHTML = student.name;
        row.insertCell(2).innerHTML = student.major;

        row.insertCell(3).innerHTML =
            `<button class="edit-btn" onclick="editStudent(${index})">Edit</button>
             <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>`;
    });

    document.getElementById("totalStudents").innerText =
        students.length;
}

function deleteStudent(index) {

    let students = getStudentsFromStorage();

    students.splice(index, 1);

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    loadStudents();

    showNotification("Student Deleted!");
}

function editStudent(index) {

    let students = getStudentsFromStorage();

    selectedRow = index;

    document.getElementById("studentId").value =
        students[index].id;

    document.getElementById("studentName").value =
        students[index].name;

    document.getElementById("studentMajor").value =
        students[index].major;

    document.getElementById("addBtn").style.display = "none";
    document.getElementById("updateBtn").style.display = "inline";
}

function updateStudent() {

    let students = getStudentsFromStorage();

    students[selectedRow].id =
        document.getElementById("studentId").value;

    students[selectedRow].name =
        document.getElementById("studentName").value;

    students[selectedRow].major =
        document.getElementById("studentMajor").value;

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    loadStudents();

    clearFields();

    document.getElementById("addBtn").style.display = "inline";
    document.getElementById("updateBtn").style.display = "none";

    showNotification("Student Updated!");
}

function searchStudent() {

    let input =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    let rows =
        document.querySelectorAll("#studentTable tr");

    rows.forEach(row => {

        let text =
            row.textContent.toLowerCase();

        row.style.display =
            text.includes(input)
                ? ""
                : "none";
    });
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

function showNotification(message) {

    let note =
        document.getElementById("notification");

    note.innerText = message;
    note.style.display = "block";

    setTimeout(() => {
        note.style.display = "none";
    }, 2000);
}

function getStudentsFromStorage() {

    return JSON.parse(
        localStorage.getItem("students")
    ) || [];
}

function clearFields() {

    document.getElementById("studentId").value = "";
    document.getElementById("studentName").value = "";
    document.getElementById("studentMajor").value = "";
}

function exportData() {

    let students =
        getStudentsFromStorage();

    let data =
        "data:text/json;charset=utf-8," +
        encodeURIComponent(
            JSON.stringify(students)
        );

    let link =
        document.createElement("a");

    link.setAttribute("href", data);
    link.setAttribute(
        "download",
        "students.json"
    );

    link.click();
}