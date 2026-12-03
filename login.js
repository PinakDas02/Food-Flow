

document.addEventListener("DOMContentLoaded", function () {

    // Get HTML elements
    const loginForm = document.getElementById("loginForm");
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const rememberMe = document.getElementById("rememberMe");
    const forgotPassword = document.getElementById("forgotPassword");

    // Load saved username
    const savedUsername = localStorage.getItem("savedUsername");

    if (savedUsername && username) {
        username.value = savedUsername;

        if (rememberMe) {
            rememberMe.checked = true;
        }
    }

    // Login Form Submit
    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const user = username.value.trim();
            const pass = password.value.trim();

            // Empty validation
            if (user === "" || pass === "") {
                alert("Please enter username and password!");
                return;
            }

            // Password length validation
            if (pass.length < 6) {
                alert("Password must be at least 6 characters!");
                return;
            }

            // Remember Me
            if (rememberMe && rememberMe.checked) {

                localStorage.setItem("savedUsername", user);

            } else {

                localStorage.removeItem("savedUsername");

            }

            // Frontend demo only
            alert("Login form submitted successfully!");

            // Actual login authentication
            // will be handled by PHP backend later.

        });

    }

    // Forgot Password
    if (forgotPassword) {

        forgotPassword.addEventListener("click", function (event) {

            event.preventDefault();

            alert("Please contact the administrator to reset your password.");

        });

    }

});