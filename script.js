let students = JSON.parse(localStorage.getItem("students")) || [];

function saveData() {
  localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {
  let name = document.getElementById("studentName").value;
  if (name === "") {
    alert("Please enter a Name");
    return;
  }

  students.push({ name: name, present: false });
  saveData();
  displayStudents();
}

function toggleAttendance(index) {
  students[index].present = !students[index].present;
  saveData();
  displayStudents();
}

function deleteStudent(index) {
  students.splice(index, 1);
  saveData();
  displayStudents();
}

function displayStudents() {
  let list = document.getElementById("studentList");
  list.innerHTML = "";

  students.forEach((student, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      ${student.name} - ${student.present ? "Present" : "Absent"}
      <button onclick="toggleAttendance(${index})">Toggle</button>
      <button onclick="deleteStudent(${index})">Delete</button>
    `;

    list.appendChild(li);
  });
}

displayStudents();