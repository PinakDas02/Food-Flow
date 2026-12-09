document.getElementById('signupForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const name = document.querySelector('input[placeholder="Full Name"]').value;
    const mobile = document.getElementById('mobile').value;
    const password = document.getElementById('password').value;
    
    if (password !== document.getElementById('confirmPassword').value) 
        return alert("Passwords do not match!");

    const res = await fetch('signup.php', {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, mobile, password })
    });
    const data = await res.json();
    alert(data.message);
    if (data.status === 'success') {
         window.location.href = 'login.html';
    }
});