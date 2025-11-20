const nameInput = document.getElementById("name");
const rollInput = document.getElementById("roll");
const marksInput = document.getElementById("marks");
const addBtn = document.getElementById("addBtn");
const updateBtn = document.getElementById("updateBtn");
const removeBtn = document.getElementById("removeBtn");
const searchInput = document.getElementById("search");
const tableBody = document.getElementById("studentTable");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

function renderTable(data = students) {
  tableBody.innerHTML = "";

  if (data.length == 0) {
    tableBody.innerHTML = `<tr><td colspan="4">No records found</td></tr>`;
    return;
  }

  data.forEach((student, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
    <tr>
        <td>${student.name}</td>
        <td>${student.roll}</td>
        <td>${student.marks}</td>
        <td>
            <button class="edit" onclick="editStudent(${index})">Edit</button>
            <button class="delete" onclick="deleteStudent(${index})">Delete</button>
        </td>
    </tr>
    `;

    tableBody.appendChild(row);
  });
}

addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const roll = rollInput.value.trim();
  const marks = marksInput.value.trim();

  if (!name || !roll || !marks) {
    alert("Please fill in all fields!");
    return;
  }

  const exists = students.some((student) => student.roll === roll);
  if (exists) {
    alert("Student with this roll number already exists!");
    return;
  }

  const newStudent = { name, roll, marks };
  students.push(newStudent);
  localStorage.setItem("students", JSON.stringify(students));
  renderTable();
  

  nameInput.value = "";
  rollInput.value = "";
  marksInput.value = "";
});

function deleteStudent(index) {
  if (confirm("Are you sure you want to delete this record?")) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    renderTable();
  }
}

function editStudent(index) {
  const student = students[index];
  nameInput.value = student.name;
  rollInput.value = student.roll;
  marksInput.value = student.marks;

  editIndex = index;
  addBtn.style.display = "none";
  updateBtn.style.display = "inline-block";
}

updateBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const roll = rollInput.value.trim();
  const marks = marksInput.value.trim();

  if (!name || !roll || !marks) {
    alert("Please fill in the fields!");
    return;
  }

  students[editIndex] = { name, roll, marks };
  localStorage.setItem("students", JSON.stringify(students));
  renderTable();
  
  nameInput.value = "";
  rollInput.value = "";
  marksInput.value = "";

  addBtn.style.display = "inline-block";
  updateBtn.style.display = "none";
});

removeBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to remove all records?")) {
    students = [];
    localStorage.setItem("students", JSON.stringify(students));
    renderTable();
  }
});

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = students.filter(
    (student) =>
      student.name.toLowerCase().includes(keyword) ||
      student.roll.toLowerCase().includes(keyword)
  );
  renderTable(filtered);
});

renderTable();
