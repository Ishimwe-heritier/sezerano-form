const form = document.getElementById("regForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const password = document.getElementById("password");
    const confirmPass = document.getElementById("confirmPass");

    document.querySelectorAll(".error").forEach(el => el.textContent = "");

    if (name.value.trim() === "") {
        name.nextElementSibling.textContent = "Name required";
        isValid = false;
    }

    const emailPattern = /\S+@\S+\.\S+/;
    if (!emailPattern.test(email.value)) {
        email.nextElementSibling.textContent = "Invalid email";
        isValid = false;
    }

    if (phone.value.length < 10 || isNaN(phone.value)) {
        phone.nextElementSibling.textContent = "Invalid phone";
        isValid = false;
    }

    if (password.value.length < 6) {
        password.nextElementSibling.textContent = "Min 6 characters";
        isValid = false;
    }

    if (password.value !== confirmPass.value) {
        confirmPass.nextElementSibling.textContent = "Passwords don't match";
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted successfully!");
    }
});
