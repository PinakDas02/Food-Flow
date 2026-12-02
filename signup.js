// ======================================
// FOOD FLOW - SIGN UP JAVASCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    const signupForm = document.getElementById("signupForm");

    const fullName = document.getElementById("fullName");
    const mobile = document.getElementById("mobile");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    // Show / Hide Password
    const toggleButtons = document.querySelectorAll(".toggle-password");

    toggleButtons.forEach(button => {

        button.addEventListener("click", function () {

            const input = document.getElementById(
                button.dataset.target
            );

            if (!input) return;

            if (input.type === "password") {
                input.type = "text";
                button.textContent = "Hide";
            } else {
                input.type = "password";
                button.textContent = "Show";
            }

        });

    });


    // Sign Up Form Validation
    if (signupForm) {

        signupForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = fullName.value.trim();
            const phone = mobile.value.trim();
            const pass = password.value;
            const confirmPass = confirmPassword.value;

            // Full Name Validation
            if (name === "") {
                alert("Please enter your full name!");
                fullName.focus();
                return;
            }

            // Mobile Number Validation
            if (!/^[6-9]\d{9}$/.test(phone)) {
                alert("Please enter a valid 10-digit mobile number!");
                mobile.focus();
                return;
            }

            // Password Validation
            if (pass.length < 8) {
                alert("Password must contain at least 8 characters!");
                password.focus();
                return;
            }

            // Confirm Password Validation
            if (pass !== confirmPass) {
                alert("Password and Confirm Password do not match!");
                confirmPassword.focus();
                return;
            }

            // Success
            alert("Sign Up form validated successfully!");

            // Actual registration will be handled
            // by PHP + MySQL backend.

        });

    }

});