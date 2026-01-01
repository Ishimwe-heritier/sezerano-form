form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;

    if (!name || !email || !course) return;

    const studentData = { name, email, course };

    let stored = JSON.parse(localStorage.getItem("students") || "[]");
    stored.push(studentData);
    localStorage.setItem("students", JSON.stringify(stored));

    displayStudents();
});

function displayStudents() {
    const listDiv = document.getElementById("studentList") || document.createElement("div");
    listDiv.id = "studentList";
    listDiv.innerHTML = "<h3>Submitted Students:</h3>";

    const students = JSON.parse(localStorage.getItem("students") || "[]");
    students.forEach((s, i) => {
        listDiv.innerHTML += `<p>${i+1}. ${s.name} - ${s.email} - ${s.course}</p>`;
    });

    form.after(listDiv);
}

displayStudents();
