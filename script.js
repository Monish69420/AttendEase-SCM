let students = JSON.parse(localStorage.getItem("students")) || [];

function saveData() {
  localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {
  let name = document.getElementById("studentName").value;
  if (name === "") {
    alert("Enter a name");
    return;
  }

  students.push({ name: name, present: false });
  document.getElementById("studentName").value = "";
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
      <span>${student.name}</span>
      <div>
        <span class="status ${student.present ? "present" : "absent"}">
          ${student.present ? "Present" : "Absent"}
        </span>
        <div class="actions">
          <button onclick="toggleAttendance(${index})">Toggle</button>
          <button onclick="deleteStudent(${index})">Delete</button>
        </div>
      </div>
    `;

    list.appendChild(li);
  });
}

displayStudents();