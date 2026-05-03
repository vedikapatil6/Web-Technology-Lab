const apiUrl = '/api/products';
const authHeaders = {
    'Content-Type': 'application/json',
    'Authorization': 'Basic ' + btoa('admin:admin123')
};

document.getElementById('loadBtn').addEventListener('click', loadProducts);
document.getElementById('productForm').addEventListener('submit', saveProduct);
document.getElementById('clearBtn').addEventListener('click', clearForm);

async function loadProducts() {
    const errorMsg = document.getElementById('errorMsg');
    errorMsg.textContent = '';
    
    try {
        const response = await fetch(apiUrl, { headers: authHeaders });
        if (!response.ok) {
            if (response.status === 401) throw new Error('Unauthorized: Invalid Credentials');
            throw new Error('Failed to load products');
        }
        
        const products = await response.json();
        const tbody = document.querySelector('#productTable tbody');
        tbody.innerHTML = '';
        
        products.forEach(product => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>$${product.price.toFixed(2)}</td>
                <td>${product.quantity}</td>
                <td>
                    <button class="btn btn-edit" onclick="editProduct('${product.id}', '${product.name}', '${product.category}', ${product.price}, ${product.quantity})">Edit</button>
                    <button class="btn btn-danger" onclick="deleteProduct('${product.id}')">Delete</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        errorMsg.textContent = err.message;
    }
}

async function saveProduct(e) {
    e.preventDefault();
    
    const id = document.getElementById('productId').value;
    const product = {
        name: document.getElementById('name').value,
        category: document.getElementById('category').value,
        price: parseFloat(document.getElementById('price').value),
        quantity: parseInt(document.getElementById('quantity').value)
    };

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${apiUrl}/${id}` : apiUrl;

    try {
        const response = await fetch(url, {
            method: method,
            headers: authHeaders,
            body: JSON.stringify(product)
        });

        if (response.ok) {
            clearForm();
            loadProducts();
        } else {
            alert('Error saving product');
        }
    } catch (err) {
        console.error(err);
    }
}

async function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        try {
            await fetch(`${apiUrl}/${id}`, {
                method: 'DELETE',
                headers: authHeaders
            });
            loadProducts();
        } catch (err) {
            console.error(err);
        }
    }
}

function editProduct(id, name, category, price, quantity) {
    document.getElementById('productId').value = id;
    document.getElementById('name').value = name;
    document.getElementById('category').value = category;
    document.getElementById('price').value = price;
    document.getElementById('quantity').value = quantity;
}

function clearForm() {
    document.getElementById('productId').value = '';
    document.getElementById('name').value = '';
    document.getElementById('category').value = '';
    document.getElementById('price').value = '';
    document.getElementById('quantity').value = '';
}
