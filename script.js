const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const nationality = document.getElementById("nationality").value.trim();
    const gender = document.getElementById("gender").value;
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const errors = document.querySelectorAll(".error");

    errors.forEach(error => {
        error.textContent = "";
    });

    successMessage.textContent = "";

    let valid = true;

    const nameRegex = /^[A-Za-z]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // At least 8 characters, one uppercase,
    // one lowercase, one number, one special character
    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    // First Name Validation
    if (!firstName) {
        errors[0].textContent = "First Name is required";
        valid = false;
    } else if (!nameRegex.test(firstName)) {
        errors[0].textContent = "Only letters allowed";
        valid = false;
    }

    // Last Name Validation
    if (!lastName) {
        errors[1].textContent = "Last Name is required";
        valid = false;
    } else if (!nameRegex.test(lastName)) {
        errors[1].textContent = "Only letters allowed";
        valid = false;
    }

    // Nationality Validation
    if (!nationality) {
        errors[2].textContent = "Nationality is required";
        valid = false;
    }

    // Gender Validation
    if (!gender) {
        errors[3].textContent = "Please select a gender";
        valid = false;
    }

    // Email Validation
    if (!email) {
        errors[4].textContent = "Email is required";
        valid = false;
    } else if (!emailRegex.test(email)) {
        errors[4].textContent = "Enter a valid email";
        valid = false;
    }

    // Password Validation
    if (!password) {
        errors[5].textContent = "Password is required";
        valid = false;
    } else if (!passwordRegex.test(password)) {
        errors[5].textContent =
            "Password must contain uppercase, lowercase, number, special character and be at least 8 characters";
        valid = false;
    }

    // Confirm Password Validation
    if (!confirmPassword) {
        errors[6].textContent = "Confirm Password is required";
        valid = false;
    } else if (password !== confirmPassword) {
        errors[6].textContent = "Passwords do not match";
        valid = false;
    }

    // Success Message
    if (valid) {
        successMessage.textContent = "🎉 Registration Successful!";
        form.reset();
    }
});

// Show/Hide Password
document.getElementById("togglePassword")
    .addEventListener("click", function () {

        const password = document.getElementById("password");

        if (password.type === "password") {
            password.type = "text";
            this.textContent = "Hide";
        } else {
            password.type = "password";
            this.textContent = "Show";
        }
    });

// Show/Hide Confirm Password
document.getElementById("toggleConfirmPassword")
    .addEventListener("click", function () {

        const confirmPassword =
            document.getElementById("confirmPassword");

        if (confirmPassword.type === "password") {
            confirmPassword.type = "text";
            this.textContent = "Hide";
        } else {
            confirmPassword.type = "password";
            this.textContent = "Show";
        }
    });