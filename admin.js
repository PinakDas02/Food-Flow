// =======================================
// FOOD FLOW - ADMIN DASHBOARD JAVASCRIPT
// =======================================

// Database keys (Frontend Demo)
const ORDERS_KEY = "foodOrders";
const USERS_KEY = "foodUsers";

// Get saved orders
function getOrders() {
    try {
        return JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
    } catch (error) {
        return [];
    }
}

// Get registered users
function getUsers() {
    try {
        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch (error) {
        return [];
    }
}

// Safe text display
function safeText(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));
}

// Format amount
function money(amount) {
    return "₹" + Number(amount || 0).toFixed(0);
}

// Update dashboard
function loadDashboard() {

    const orders = getOrders();
    const users = getUsers();

    // Total orders
    const totalOrders = orders.length;

    // Total users
    const totalUsers = users.length;

    // Pending orders
    const pendingOrders = orders.filter(order =>
        String(order.status).toLowerCase() === "pending"
    ).length;

    // Total revenue from paid orders
    const totalRevenue = orders.reduce((sum, order) => {

        const paid = String(order.paymentStatus || "")
            .toLowerCase() === "paid";

        return paid ? sum + Number(order.total || 0) : sum;

    }, 0);

    // Update dashboard cards
    const orderElement =
        document.getElementById("total-orders");

    const userElement =
        document.getElementById("total-users");

    const pendingElement =
        document.getElementById("pending-orders");

    const revenueElement =
        document.getElementById("total-revenue");

    if (orderElement) {
        orderElement.textContent = totalOrders;
    }

    if (userElement) {
        userElement.textContent = totalUsers;
    }

    if (pendingElement) {
        pendingElement.textContent = pendingOrders;
    }

    if (revenueElement) {
        revenueElement.textContent = money(totalRevenue);
    }

    // Display recent orders
    displayRecentOrders(orders);
}

// Show recent orders
function displayRecentOrders(orders) {

    const tableBody =
        document.getElementById("recent-orders");

    if (!tableBody) return;

    tableBody.innerHTML = "";

    if (orders.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center;">
                    No orders found
                </td>
            </tr>
        `;

        return;
    }

    // Latest orders first
    const recentOrders = [...orders].reverse().slice(0, 5);

    recentOrders.forEach((order, index) => {

        const orderNumber = safeText(
            order.orderId || ("FF-" + (orders.length - index))
        );

        const foodNames = Array.isArray(order.items)
            ? order.items.map(item =>
                safeText(item.name) + " × " +
                Number(item.quantity || 1)
            ).join(", ")
            : safeText(order.foodName || "Food Order");

        const userName = safeText(
            order.userName || "Student"
        );

        const amount = money(order.total);

        const status = safeText(
            order.status || "Pending"
        );

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${orderNumber}</td>
            <td>${foodNames}</td>
            <td>${userName}</td>
            <td>${amount}</td>
            <td>
                <span class="status">${status}</span>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

// Load when page opens
document.addEventListener("DOMContentLoaded", function() {

    loadDashboard();

});

// Refresh when another tab updates localStorage
window.addEventListener("storage", function(event) {

    if (
        event.key === ORDERS_KEY ||
        event.key === USERS_KEY
    ) {
        loadDashboard();
    }

});

// Refresh dashboard periodically
setInterval(loadDashboard, 5000);