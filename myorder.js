document.addEventListener('DOMContentLoaded', loadOrders);

async function loadOrders() {
    const res = await fetch('get_orders.php');
    const orders = await res.json();
    const tbody = document.getElementById('orderHistory');
    
    if (!orders.length) return tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No orders found.</td></tr>';

    tbody.innerHTML = '';
    orders.forEach(order => {
        let btn = order.can_cancel 
            ? <button onclick="cancelOrder(${order.id})" style="background:red;color:white;border:none;padding:5px 10px;border-radius:5px;cursor:pointer;">Cancel (10m)</button> 
            : <span style="color:gray;">N/A</span>;

        tbody.innerHTML += `
            <tr>
                <td>${order.formatted_date}</td>
                <td>Token: ${order.token_number}</td>
                <td>₹${order.total_amount}</td>
                <td><span class="status">${order.status}</span></td>
                <td>${btn}</td>
            </tr>`;
    });
}

async function cancelOrder(id) {
    if (!confirm("Cancel this order?")) return;
    const res = await fetch('cancel_order.php', {
        method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'order_id=' + id
    });
    const data = await res.json();
    alert(data.message);
    if (data.status === 'success') loadOrders();
}