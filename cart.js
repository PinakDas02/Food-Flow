// =====================================
// FOOD FLOW - CART JAVASCRIPT
// =====================================

const CART_KEY = "foodCart";

// Get cart data
function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (error) {
        return [];
    }
}

// Save cart data
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Format price
function formatPrice(amount) {
    return "₹" + Number(amount).toFixed(0);
}

// Prevent unsafe HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

// Display all cart items
function displayCart() {

    const cartItems = document.getElementById("cart-items");
    const itemCount = document.getElementById("item-count");
    const subtotalElement = document.getElementById("subtotal");
    const deliveryElement = document.getElementById("delivery");
    const totalElement = document.getElementById("grand-total");

    if (!cartItems) return;

    let cart = getCart();

    let subtotal = 0;
    let totalItems = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h2>Your Cart is Empty!</h2>
                <p>Add your favourite food to continue.</p>
                <a href="menu.html" class="continue-btn">
                    Continue Shopping
                </a>
            </div>
        `;

    } else {

        cart.forEach((item, index) => {

            const price = Number(item.price) || 0;
            const quantity = Math.max(1, Number(item.quantity) || 1);

            const itemTotal = price * quantity;

            subtotal += itemTotal;
            totalItems += quantity;

            const image = item.image || "images/default-food.png";

            cartItems.innerHTML += `

                <div class="cart-item">

                    <img
                        src="${escapeHTML(image)}"
                        alt="${escapeHTML(item.name)}"
                        class="item-image"
                        onerror="this.src='images/default-food.png'"
                    >

                    <div class="item-info">

                        <h3>${escapeHTML(item.name)}</h3>

                        <p class="item-price">
                            ${formatPrice(price)}
                        </p>

                        <span class="available">
                            <i class="fas fa-check-circle"></i>
                            Available
                        </span>

                    </div>

                    <div class="quantity">

                        <button
                            type="button"
                            data-action="decrease"
                            data-index="${index}">
                            −
                        </button>

                        <span>${quantity}</span>

                        <button
                            type="button"
                            data-action="increase"
                            data-index="${index}">
                            +
                        </button>

                    </div>

                    <h3 class="item-total">
                        ${formatPrice(itemTotal)}
                    </h3>

                    <button
                        type="button"
                        class="delete-btn"
                        data-action="remove"
                        data-index="${index}"
                        aria-label="Remove ${escapeHTML(item.name)}">

                        <i class="fas fa-trash"></i>

                    </button>

                </div>

            `;
        });
    }

    // Delivery charge
    const delivery = 0;

    // Grand total
    const grandTotal = subtotal + delivery;

    // Update all amounts
    if (itemCount) {
        itemCount.textContent = totalItems;
    }

    if (subtotalElement) {
        subtotalElement.textContent = formatPrice(subtotal);
    }

    if (deliveryElement) {
        deliveryElement.textContent = formatPrice(delivery);
    }

    if (totalElement) {
        totalElement.textContent = formatPrice(grandTotal);
    }
}

// Change item quantity
function changeQuantity(index, change) {

    let cart = getCart();

    if (!cart[index]) return;

    let newQuantity =
        Number(cart[index].quantity) + change;

    if (newQuantity <= 0) {
        cart.splice(index, 1);
    } else {
        cart[index].quantity = newQuantity;
    }

    saveCart(cart);
    displayCart();
}

// Remove one item
function removeItem(index) {

    let cart = getCart();

    if (!cart[index]) return;

    cart.splice(index, 1);

    saveCart(cart);
    displayCart();
}

// Clear complete cart
function clearCart() {

    if (getCart().length === 0) return;

    if (confirm("Are you sure you want to clear your cart?")) {

        localStorage.removeItem(CART_KEY);

        displayCart();
    }
}

// Checkout
function checkout() {

    let cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Save order details for checkout page
    const subtotal = cart.reduce((sum, item) => {
        return sum + Number(item.price) * Number(item.quantity);
    }, 0);

    const order = {
        items: cart,
        subtotal: subtotal,
        delivery: 0,
        total: subtotal,
        date: new Date().toISOString()
    };

    localStorage.setItem(
        "pendingOrder",
        JSON.stringify(order)
    );

    window.location.href = "checkout.html";
}

// Button click events
document.addEventListener("click", function(event) {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const action = button.dataset.action;
    const index = Number(button.dataset.index);

    if (action === "increase") {
        changeQuantity(index, 1);
    }

    if (action === "decrease") {
        changeQuantity(index, -1);
    }

    if (action === "remove") {
        removeItem(index);
    }
});

// Clear cart button
document.addEventListener("DOMContentLoaded", function() {

    const clearButton = document.querySelector(".clear-btn");

    if (clearButton) {
        clearButton.addEventListener("click", clearCart);
    }

    const checkoutButton = document.querySelector(".checkout-btn");

    if (checkoutButton) {
        checkoutButton.addEventListener("click", checkout);
    }

    displayCart();
});

// Update when cart changes in another browser tab
window.addEventListener("storage", function(event) {
    if (event.key === CART_KEY) {
        displayCart();
    }
});