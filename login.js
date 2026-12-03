document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const res = await fetch('login.php', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            mobile: document.getElementById('username').value, 
            password: document.getElementById('password').value 
        })
    });
    const data = await res.json();
    if (data.status === 'success') {
        if (data.role === 'admin') window.location.href = 'admin.html';
        else window.location.href = 'index.html';
    } else alert(data.message);
});