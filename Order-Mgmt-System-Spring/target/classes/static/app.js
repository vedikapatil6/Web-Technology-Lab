const API_URL = '/api/orders';

document.addEventListener('DOMContentLoaded', () => {
    loadOrders();
    
    const form = document.getElementById('order-form');
    form.addEventListener('submit', handleFormSubmit);

    document.getElementById('cancel-btn').addEventListener('click', resetForm);
});

async function loadOrders() {
    try {
        const response = await fetch(API_URL);
        const orders = await response.json();
        renderTable(orders);
    } catch (error) {
        console.error('Error fetching orders:', error);
    }
}

function renderTable(orders) {
    const tbody = document.getElementById('order-tbody');
    tbody.innerHTML = '';

    orders.forEach(order => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${order.id}</td>
            <td>${order.customerName}</td>
            <td>${order.productName}</td>
            <td>${order.quantity}</td>
            <td>$${order.price.toFixed(2)}</td>
            <td>${order.status}</td>
            <td>
                <button class="btn action-btn edit-btn" onclick="editOrder(${order.id})">Edit</button>
                <button class="btn action-btn delete-btn" onclick="deleteOrder(${order.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

async function handleFormSubmit(event) {
    event.preventDefault();

    const orderId = document.getElementById('orderId').value;
    const orderData = {
        customerName: document.getElementById('customerName').value,
        productName: document.getElementById('productName').value,
        quantity: parseInt(document.getElementById('quantity').value, 10),
        price: parseFloat(document.getElementById('price').value),
        status: document.getElementById('status').value
    };

    try {
        if (orderId) {
            // Update
            await fetch(`${API_URL}/${orderId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            });
        } else {
            // Create
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            });
        }
        resetForm();
        loadOrders();
    } catch (error) {
        console.error('Error saving order:', error);
    }
}

async function editOrder(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const order = await response.json();

        document.getElementById('orderId').value = order.id;
        document.getElementById('customerName').value = order.customerName;
        document.getElementById('productName').value = order.productName;
        document.getElementById('quantity').value = order.quantity;
        document.getElementById('price').value = order.price;
        document.getElementById('status').value = order.status;

        document.getElementById('form-title').textContent = 'Update Order';
        document.getElementById('submit-btn').textContent = 'Update Order';
        document.getElementById('cancel-btn').style.display = 'inline-block';
        
        window.scrollTo(0, 0);
    } catch (error) {
        console.error('Error fetching order for edit:', error);
    }
}

async function deleteOrder(id) {
    if (confirm('Are you sure you want to delete this order?')) {
        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            loadOrders();
        } catch (error) {
            console.error('Error deleting order:', error);
        }
    }
}

function resetForm() {
    document.getElementById('order-form').reset();
    document.getElementById('orderId').value = '';
    document.getElementById('form-title').textContent = 'Create New Order';
    document.getElementById('submit-btn').textContent = 'Save Order';
    document.getElementById('cancel-btn').style.display = 'none';
}
