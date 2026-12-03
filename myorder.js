
document.addEventListener("DOMContentLoaded", () => {

    const orderTable = document.querySelector("#orderItems");
    const totalAmount = document.querySelector("#totalAmount");
    const clearCartBtn = document.querySelector("#clearCartBtn");
    const checkoutBtn = document.querySelector("#checkoutBtn");
    const previousOrders = document.querySelector("#previousOrders");

    // Get cart data
    function getCart() {
        return JSON.parse(localStorage.getItem("cart")) || [];
    }

    // Save cart data
    function saveCart(cart) {
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    // Display current orders
    function displayOrders() {

        const cart = getCart();

        orderTable.innerHTML = "";

        let total = 0;

        if (cart.length === 0) {
            orderTable.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align:center;padding:30px;">
                        Your cart is empty!
                    </td>
                </tr>
            `;
        }

        cart.forEach((item, index) => {

            const name = item.name || item.title || "Food Item";
            const price = Number(item.price) || 0;
            const quantity = Number(item.quantity) || 1;
            const itemTotal = price * quantity;

            total += itemTotal;

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${name}</td>
                <td>₹${price}</td>
                <td>${quantity}</td>
                <td>₹${itemTotal}</td>
                <td>
                    <button class="remove-btn" data-index="${index}">
                        Remove
                    </button>
                </td>
            `;

            orderTable.appendChild(row);
        });

        totalAmount.textContent = "₹" + total;
    }

    // Remove individual item
    orderTable.addEventListener("click", (e) => {

        if (e.target.classList.contains("remove-btn")) {

            const index = Number(e.target.dataset.index);

            const cart = getCart();

            cart.splice(index, 1);

            saveCart(cart);

            displayOrders();
        }
    });

    // Clear entire cart
    clearCartBtn.addEventListener("click", () => {

        if (confirm("Are you sure you want to clear your cart?")) {

            saveCart([]);

            displayOrders();
        }
    });

    // Proceed to checkout
    checkoutBtn.addEventListener("click", () => {

        const cart = getCart();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        window.location.href = "checkout.html";
    });

    // Previous Orders
    function displayPreviousOrders() {

        const orders = JSON.parse(
            localStorage.getItem("foodFlowOrders")
        ) || [];

        previousOrders.innerHTML = "";

        if (orders.length === 0) {

            previousOrders.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align:center;padding:20px;">
                        No previous orders found.
                    </td>
                </tr>
            `;

            return;
        }

        orders.forEach(order => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${order.date}</td>
                <td>${order.items}</td>
                <td>₹${order.total}</td>
                <td>${order.status}</td>
            `;

            previousOrders.appendChild(row);
        });
    }

    // Initial display
    displayOrders();
    displayPreviousOrders();

});