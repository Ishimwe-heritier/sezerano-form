const form = document.getElementById("regForm");
const extraFields = document.getElementById("extraFields");
const addFieldBtn = document.getElementById("addFieldBtn");

function validateInput(id, errorId, message, condition) {
    const input = document.getElementById(id);
    const error = document.getElementById(errorId);

    input.addEventListener("input", () => {
        if (condition(input.value)) {
            error.textContent = "";
        } else {
            error.textContent = message;
        }
    });
}

validateInput("name", "nameError", "Name required", v => v.trim() !== "");
validateInput("email", "emailError", "Invalid email", v => v.includes("@"));
validateInput("course", "courseError", "Select a course", v => v !== "");

addFieldBtn.addEventListener("click", () => {
    const newField = document.createElement("input");
    newField.type = "text";
    newField.placeholder = "Enter phone number";
    newField.id = "phone";

    extraFields.appendChild(newField);
});
