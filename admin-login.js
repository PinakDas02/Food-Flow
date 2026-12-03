document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("adminLoginForm");
    const usernameInput = document.querySelector('input[name="admin_username"]');
    const passwordInput = document.querySelector('input[name="admin_password"]');
    const rememberCheckbox = document.querySelector('input[name="remember"]');
    const submitBtn = document.querySelector(".login-btn");
    const messageBox = document.getElementById("loginMessage");

    if (!loginForm) return;

    // Restore saved username if "Remember Me" was previously checked
    const savedUsername = localStorage.getItem("foodflow_admin_username");
    if (savedUsername && usernameInput) {
        usernameInput.value = savedUsername;
        if (rememberCheckbox) {
            rememberCheckbox.checked = true;
        }
    }

    function showMessage(text, type = "error") {
        if (!messageBox) return;
        messageBox.textContent = text;
        messageBox.className = `login-message ${type}`;
        messageBox.style.display = "block";
    }

    function clearMessage() {
        if (!messageBox) return;
        messageBox.textContent = "";
        messageBox.className = "login-message";
        messageBox.style.display = "none";
    }

    function setLoading(isLoading) {
        if (!submitBtn) return;
        submitBtn.disabled = isLoading;
        submitBtn.innerHTML = isLoading
            ? 'Logging in... <i class="fas fa-spinner fa-spin"></i>'
            : 'Login to Dashboard <i class="fas fa-arrow-right"></i>';
    }

    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        clearMessage();

        const username = usernameInput ? usernameInput.value.trim() : "";
        const password = passwordInput ? passwordInput.value : "";
        const rememberMe = rememberCheckbox ? rememberCheckbox.checked : false;

        if (!username || !password) {
            showMessage("Please enter both username and password.", "error");
            return;
        }

        setLoading(true);

        try {
            // Replace this block with your actual backend authentication endpoint, e.g.:
            // const response = await fetch("/api/admin/login", {
            //     method: "POST",
            //     headers: { "Content-Type": "application/json" },
            //     credentials: "include",
            //     body: JSON.stringify({ username, password, rememberMe })
            // });
            // const data = await response.json();
            // if (!response.ok) {
            //     throw new Error(data.message || "Invalid admin credentials.");
            // }

            // Simulated network delay for frontend testing
            await new Promise((resolve) => setTimeout(resolve, 700));

            if (rememberMe) {
                localStorage.setItem("foodflow_admin_username", username);
            } else {
                localStorage.removeItem("foodflow_admin_username");
            }

            showMessage("Login successful! Redirecting to dashboard...", "success");

            setTimeout(() => {
                window.location.href = "admin-dashboard.html";
            }, 600);
        } catch (error) {
            showMessage(error.message || "Login failed. Please try again.", "error");
            setLoading(false);
        }
    });
});