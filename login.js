document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const mobile = document.getElementById('username').value; 
    const password = document.getElementById('password').value;

    try {
        const res = await fetch('login.php', {
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mobile, password })
        });
        
        const data = await res.json();
        
        if (data.status === 'success') {
            if (data.role === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'index.html';
            }
        } else {
            alert(data.message); // Shows "Invalid credentials"
        }
    } catch (error) {
        alert("Error connecting to server.");
    }
});