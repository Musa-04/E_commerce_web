function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    const icon = type === 'success' ? '✅' : type === 'info' ? 'ℹ️' : '⚠️';
    toast.innerHTML = `<span class="toast-icon">${icon}</span> ${message}`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('toast-exit');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

function handleAddProduct(e) {
    e.preventDefault();
    
    const title = document.getElementById('prodTitle').value;
    const category = document.getElementById('prodCategory').value;
    const price = parseFloat(document.getElementById('prodPrice').value);
    const thumbnail = document.getElementById('prodImage').value;
    const description = document.getElementById('prodDesc').value;
    
    // Create product obj compatible with main.js schema
    const newProduct = {
        id: Date.now(),
        title: title,
        category: category,
        price: price,
        rating: 5.0,
        discountPercentage: 0,
        description: description,
        thumbnail: thumbnail
    };
    
    let adminProducts = JSON.parse(localStorage.getItem('adminProducts')) || [];
    adminProducts.push(newProduct);
    
    localStorage.setItem('adminProducts', JSON.stringify(adminProducts));
    
    showToast('Product added successfully!');
    
    document.getElementById('addProductForm').reset();
    
    loadInventory();
}

function loadInventory() {
    const container = document.getElementById('adminInventory');
    if (!container) return;
    
    let adminProducts = JSON.parse(localStorage.getItem('adminProducts')) || [];
    
    if (adminProducts.length === 0) {
        container.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center;">No custom products added yet.</p>`;
        return;
    }
    
    container.innerHTML = '';
    
    adminProducts.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'inv-card';
        card.innerHTML = `
            <img src="${prod.thumbnail}" alt="${prod.title}">
            <h4 title="${prod.title}">${prod.title}</h4>
            <p>$${prod.price.toLocaleString()}</p>
            <button onclick="deleteProduct(${prod.id})">Remove</button>
        `;
        container.appendChild(card);
    });
}

function deleteProduct(id) {
    let adminProducts = JSON.parse(localStorage.getItem('adminProducts')) || [];
    adminProducts = adminProducts.filter(p => p.id !== id);
    localStorage.setItem('adminProducts', JSON.stringify(adminProducts));
    showToast('Product removed', 'info');
    loadInventory();
}

document.addEventListener('DOMContentLoaded', loadInventory);
