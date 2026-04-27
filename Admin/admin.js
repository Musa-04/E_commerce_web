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

function switchAdminTab(tabName, event) {
    if (event) event.preventDefault();
    document.querySelectorAll('.admin-sidebar a').forEach(a => a.classList.remove('active'));
    if (event) event.currentTarget.classList.add('active');
    
    document.getElementById('dashboardTab').style.display = tabName === 'dashboard' ? 'block' : 'none';
    document.getElementById('productsTab').style.display = tabName === 'products' ? 'block' : 'none';
    document.getElementById('ordersTab').style.display = tabName === 'orders' ? 'block' : 'none';
    document.getElementById('customersTab').style.display = tabName === 'customers' ? 'block' : 'none';
    
    if (tabName === 'dashboard') loadDashboardMetrics();
    if (tabName === 'orders') loadAllOrders();
    if (tabName === 'customers') loadAllCustomers();
}

function loadDashboardMetrics() {
    let allOrders = [];
    let totalRevenue = 0;
    
    for(let i=0; i<localStorage.length; i++) {
        const key = localStorage.key(i);
        if(key && key.startsWith('orders_')) {
            const userOrders = JSON.parse(localStorage.getItem(key)) || [];
            allOrders = allOrders.concat(userOrders);
        }
    }
    
    totalRevenue = allOrders.reduce((sum, order) => sum + (order.total || 0), 0);
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    document.getElementById('metricRevenue').textContent = '₹' + totalRevenue.toLocaleString('en-IN');
    document.getElementById('metricOrders').textContent = allOrders.length;
    document.getElementById('metricCustomers').textContent = users.length;
}

function loadAllCustomers() {
    const container = document.getElementById('adminCustomersGrid');
    if(!container) return;
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    container.innerHTML = '';
    
    if(users.length === 0) {
        container.innerHTML = '<p style="color:var(--text-muted); grid-column:1/-1;">No users registered yet.</p>';
        return;
    }
    
    users.forEach(user => {
        const card = document.createElement('div');
        card.className = 'inv-card';
        card.style.textAlign = 'left';
        card.innerHTML = `
            <div style="width: 50px; height: 50px; border-radius: 50%; background: var(--gradient-primary); display: flex; align-items: center; justify-content: center; font-size: 24px; color: white; margin-bottom: 15px;">
                ${user.name.charAt(0).toUpperCase()}
            </div>
            <h4 style="color:var(--text-primary); font-size:16px; margin-bottom:4px;">${user.name}</h4>
            <p style="color:var(--text-muted); font-size:13px;">${user.email}</p>
        `;
        container.appendChild(card);
    });
}

function loadAllOrders() {
    const container = document.getElementById('adminOrdersGrid');
    if(!container) return;
    
    let allOrders = [];
    for(let i=0; i<localStorage.length; i++) {
        const key = localStorage.key(i);
        if(key && key.startsWith('orders_')) {
            const userOrders = JSON.parse(localStorage.getItem(key)) || [];
            allOrders = allOrders.concat(userOrders.map(o => ({...o, storageKey: key})));
        }
    }
    
    allOrders.reverse();
    
    container.innerHTML = '';
    if(allOrders.length === 0) {
        container.innerHTML = '<p style="color:var(--text-muted); grid-column:1/-1;">No orders received yet.</p>';
        return;
    }
    
    allOrders.forEach(order => {
        const card = document.createElement('div');
        card.className = 'inv-card';
        card.style.textAlign = 'left';
        card.innerHTML = `
            <div style="background:var(--bg-secondary); padding:10px; border-radius:8px; margin-bottom:10px;">
                <h4 style="color:var(--accent); margin:0; font-size:14px;">${order.id}</h4>
                <p style="font-size:12px; margin:4px 0 0 0; color:var(--text-muted);">${order.date}</p>
            </div>
            <p style="margin-bottom:6px; font-size:14px;"><strong>Customer:</strong><br><span style="color:var(--text-muted)">${order.customerName}</span></p>
            <p style="margin-bottom:6px; font-size:14px;"><strong>Total:</strong> ₹${order.total.toLocaleString('en-IN')}</p>
            <p style="margin-bottom:6px; font-size:14px;"><strong>Status:</strong> <span style="color:${order.status==='Processing'?'orange':(order.status==='Return Requested'?'var(--danger)':'var(--success)')}">${order.status}</span></p>
            ${order.status === 'Return Requested' ? `<div style="margin-bottom:10px; padding:10px; background:rgba(255,71,87,0.1); border-left: 2px solid var(--danger); border-radius:4px;"><p style="margin:0; font-size:12px; color:var(--text-primary);"><strong>Reason:</strong> ${order.returnReason}</p></div>` : ''}
            ${order.status === 'Processing' ? `<button onclick="proceedOrder('${order.storageKey}', '${order.id}')" style="background:var(--success); margin-top:10px; width:100%; border:none; padding:10px; border-radius:8px; color:white; cursor:pointer;">Proceed (Ship)</button>` : ''}
            ${order.status === 'Return Requested' ? `<button onclick="proceedReturn('${order.storageKey}', '${order.id}')" style="background:var(--warning); margin-top:5px; width:100%; border:none; padding:10px; border-radius:8px; color:black; font-weight:bold; cursor:pointer;">Approve Return</button>` : ''}
        `;
        container.appendChild(card);
    });
}

function proceedOrder(storageKey, orderId) {
    let userOrders = JSON.parse(localStorage.getItem(storageKey)) || [];
    const index = userOrders.findIndex(o => o.id === orderId);
    if (index !== -1) {
        userOrders[index].status = 'Shipped';
        localStorage.setItem(storageKey, JSON.stringify(userOrders));
        
        const customerEmail = storageKey.replace('orders_', '');
        localStorage.setItem('adminNotification_' + customerEmail, `🎉 Your order ${orderId} has been Shipped!`);
        
        showToast('Order marked as shipped!', 'success');
        loadAllOrders();
    }
}

function proceedReturn(storageKey, orderId) {
    let userOrders = JSON.parse(localStorage.getItem(storageKey)) || [];
    const index = userOrders.findIndex(o => o.id === orderId);
    if (index !== -1) {
        userOrders[index].status = 'Returned';
        localStorage.setItem(storageKey, JSON.stringify(userOrders));
        
        const customerEmail = storageKey.replace('orders_', '');
        localStorage.setItem('adminNotification_' + customerEmail, `✅ Your return for order ${orderId} has been approved and processed!`);
        
        showToast('Return Approved & Processed!', 'success');
        loadAllOrders();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadInventory();
    loadDashboardMetrics();
});
