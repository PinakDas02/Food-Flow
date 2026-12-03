document.addEventListener('DOMContentLoaded', () => {
    let cart = JSON.parse(localStorage.getItem('foodCart')) || [];
    const container = document.querySelector('.cart-items');
    let subtotal = 0;

    container.innerHTML = cart.length ? '' : '<h3 style="padding:20px;color:white;">Cart is empty</h3>';

    cart.forEach((item, index) => {
        subtotal += item.price * item.qty;
        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.image || 'image/logo.jpg'}" alt="${item.name}">
                <div class="item-details"><h3>${item.name}</h3></div>
                <div class="quantity">
                    <button onclick="updateQty(${index}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button onclick="updateQty(${index}, 1)">+</button>
                </div>
                <h3 class="item-total">₹${item.price * item.qty}</h3>
                <button class="delete-btn" onclick="removeItem(${index})"><i class="fa-solid fa-trash"></i></button>
            </div>`;
    });

    document.querySelector('.summary-row strong').innerText = ₹${subtotal};
    document.querySelector('.total-row strong b').innerText = ₹${subtotal};
});

function updateQty(index, change) {
    let cart = JSON.parse(localStorage.getItem('foodCart'));
    cart[index].qty += change;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    localStorage.setItem('foodCart', JSON.stringify(cart));
    location.reload();
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('foodCart'));
    cart.splice(index, 1);
    localStorage.setItem('foodCart', JSON.stringify(cart));
    location.reload();
}

// Checkout Logic
document.querySelector('.checkout-btn').addEventListener('click', async (e) => {
    e.preventDefault();
    let cart = JSON.parse(localStorage.getItem('foodCart')) || [];
    if (!cart.length) return alert("Cart is empty!");

    let total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    const res = await fetch('checkout.php', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cart, total })
    });
    const data = await res.json();
    
    if (data.status === 'success') {
        alert(Order Placed! Token: ${data.token});
        localStorage.removeItem('foodCart');
        window.location.href = 'myorder-1.html';
    } else alert(data.message);
});