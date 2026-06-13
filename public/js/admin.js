// admin.js - Admin Dashboard Frontend Logic

let authToken = localStorage.getItem('neon_admin_token');

// DOM Elements
const loginView = document.getElementById('loginView');
const dashboardView = document.getElementById('dashboardView');
const loginForm = document.getElementById('adminLoginForm');
const loginError = document.getElementById('loginError');
const logoutBtn = document.getElementById('logoutBtn');

// Nav
const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.dashboard-section');

// Check Auth on Load
if (authToken) {
    showDashboard();
    loadOverviewStats();
}

// Login
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError.innerText = '';
    
    const username = document.getElementById('adminUser').value;
    const password = document.getElementById('adminPass').value;
    
    try {
        const res = await fetch('/api/admin/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        
        if (data.success) {
            authToken = data.token;
            localStorage.setItem('neon_admin_token', authToken);
            showDashboard();
            loadOverviewStats();
        } else {
            loginError.innerText = data.message;
        }
    } catch(err) {
        loginError.innerText = 'Server error. Please try again.';
    }
});

// Logout
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('neon_admin_token');
    authToken = null;
    loginView.classList.remove('hidden');
    dashboardView.classList.add('hidden');
    document.body.style.display = 'flex'; // center login
});

// Show Dashboard
function showDashboard() {
    loginView.classList.add('hidden');
    dashboardView.classList.remove('hidden');
    document.body.style.display = 'block'; // reset body layout
}

// Navigation Helper
navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active class
        navBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Hide all sections
        sections.forEach(s => s.classList.add('hidden'));
        
        // Show target section & load data
        const target = btn.dataset.view;
        if (target === 'overview') {
            document.getElementById('overviewSection').classList.remove('hidden');
            loadOverviewStats();
        } else if (target === 'inventory') {
            document.getElementById('inventorySection').classList.remove('hidden');
            loadInventory();
        } else if (target === 'orders') {
            document.getElementById('ordersSection').classList.remove('hidden');
            loadOrders();
        }
    });
});

// Fetch Utility for Protected Routes
async function apiFetch(url, options = {}) {
    if (!options.headers) options.headers = {};
    options.headers['Authorization'] = `Bearer ${authToken}`;
    options.headers['Content-Type'] = 'application/json';
    
    const res = await fetch(url, options);
    if (res.status === 401) {
        logoutBtn.click(); // Auto-logout if token invalid
        throw new Error('Unauthorized');
    }
    return res.json();
}

// --- Overview --- //
async function loadOverviewStats() {
    try {
        const data = await apiFetch('/api/admin/stats');
        if (data.success) {
            document.getElementById('metricSales').innerText = `$${data.totalSales}`;
            document.getElementById('metricOrders').innerText = data.activeOrders;
            document.getElementById('metricAlerts').innerText = data.lowStockProducts;
        }
    } catch(err) { console.error('Error fetching stats', err); }
}

// --- Inventory --- //
const inventoryTableBody = document.querySelector('#inventoryTable tbody');
let productsCache = [];

async function loadInventory() {
    try {
        const data = await fetch('/api/products').then(res => res.json());
        productsCache = data;
        renderInventoryTable(data);
    } catch(err) { console.error(err); }
}

function renderInventoryTable(products) {
    inventoryTableBody.innerHTML = products.map(p => `
        <tr>
            <td>${p.id}</td>
            <td><img src="${p.image}" alt="img" style="width: 40px; height: 40px; border-radius:4px; object-fit:cover;"></td>
            <td><strong>${p.name}</strong></td>
            <td>${p.category}</td>
            <td>$${p.price.toFixed(2)}</td>
            <td style="color: ${p.stock < 10 ? '#ff4d4d' : 'inherit'}">${p.stock}</td>
            <td>
                <button class="action-btn" onclick="openEditProduct('${p.id}')">Edit</button>
                <button class="action-btn del" onclick="deleteProduct('${p.id}')">Delete</button>
            </td>
        </tr>
    `).join('');
}

// Product Modal logic
const adminProductModal = document.getElementById('adminProductModal');
const adminProductForm = document.getElementById('adminProductForm');

document.getElementById('openAddProductModal').addEventListener('click', () => {
    adminProductForm.reset();
    document.getElementById('editProductId').value = '';
    document.getElementById('productModalTitle').innerHTML = 'Add <span class="accent-text">Product</span>';
    adminProductModal.classList.remove('hidden');
});

document.getElementById('closeAdminProductModal').addEventListener('click', () => {
    adminProductModal.classList.add('hidden');
});

window.openEditProduct = (id) => {
    const product = productsCache.find(p => p.id === id);
    if(!product) return;
    
    document.getElementById('editProductId').value = product.id;
    document.getElementById('pName').value = product.name;
    document.getElementById('pCategory').value = product.category;
    document.getElementById('pPrice').value = product.price;
    document.getElementById('pStock').value = product.stock;
    document.getElementById('pImage').value = product.image;
    document.getElementById('pDesc').value = product.description;
    document.getElementById('pSpecs').value = product.specs.join(', ');
    
    document.getElementById('productModalTitle').innerHTML = 'Edit <span class="accent-text">Product</span>';
    adminProductModal.classList.remove('hidden');
};

adminProductForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('editProductId').value;
    const saveBtn = document.getElementById('saveProductBtn');
    saveBtn.innerText = 'Saving...';
    
    const payload = {
        name: document.getElementById('pName').value,
        category: document.getElementById('pCategory').value,
        price: parseFloat(document.getElementById('pPrice').value),
        stock: parseInt(document.getElementById('pStock').value),
        image: document.getElementById('pImage').value,
        description: document.getElementById('pDesc').value,
        specs: document.getElementById('pSpecs').value.split(',').map(s => s.trim())
    };
    
    try {
        const url = id ? `/api/admin/products/${id}` : '/api/admin/products';
        const method = id ? 'PUT' : 'POST';
        
        await apiFetch(url, { method, body: JSON.stringify(payload) });
        adminProductModal.classList.add('hidden');
        loadInventory(); // reload
    } catch(err) {
        alert('Failed to save product');
    } finally {
        saveBtn.innerText = 'Save Product';
    }
});

window.deleteProduct = async (id) => {
    if(confirm('Are you sure you want to delete this product?')) {
        try {
            await apiFetch(`/api/admin/products/${id}`, { method: 'DELETE' });
            loadInventory();
        } catch(err) { alert('Failed to delete product'); }
    }
}

// --- Orders --- //
const ordersTableBody = document.querySelector('#ordersTable tbody');
let ordersCache = [];

async function loadOrders() {
    try {
        const orders = await apiFetch('/api/admin/orders');
        ordersCache = orders;
        renderOrdersTable(orders);
    } catch(err) { console.error(err); }
}

function renderOrdersTable(orders) {
    ordersTableBody.innerHTML = orders.map(o => `
        <tr>
            <td><strong>${o.orderId}</strong></td>
            <td>${new Date(o.date).toLocaleDateString()}</td>
            <td>$${o.summary.total}</td>
            <td><span class="status-badge status-${o.status}">${o.status}</span></td>
            <td style="text-transform: capitalize;">${o.paymentMethod}</td>
            <td>
                <button class="action-btn" onclick="openOrderDetails('${o.orderId}')">View Details</button>
            </td>
        </tr>
    `).join('');
}

// Order Modal Logic
const adminOrderModal = document.getElementById('adminOrderModal');
let currentViewingOrderId = null;

window.openOrderDetails = (orderId) => {
    const order = ordersCache.find(o => o.orderId === orderId);
    if(!order) return;
    
    currentViewingOrderId = orderId;
    document.getElementById('orderModalId').innerText = orderId;
    
    const itemsHtml = order.items.map(i => `
        <div style="display:flex; justify-content:space-between; border-bottom:1px solid var(--border-color); padding:0.5rem 0;">
            <span>${i.quantity}x ${i.name}</span>
            <span>$${(i.price * i.quantity).toFixed(2)}</span>
        </div>
    `).join('');
    
    document.getElementById('orderModalDetails').innerHTML = `
        <p><strong>Date:</strong> ${new Date(order.date).toLocaleString()}</p>
        <p><strong>Payment Method:</strong> <span style="text-transform:capitalize;">${order.paymentMethod}</span></p>
        <div style="margin: 1.5rem 0; background: var(--bg-elevated); padding: 1rem; border-radius:8px;">
            <h4 style="margin-bottom: 0.8rem; color:var(--text-muted);">Items</h4>
            ${itemsHtml}
            <div style="display:flex; justify-content:space-between; margin-top:1rem; font-weight:700;">
                <span>Total Amount</span>
                <span class="accent-text">$${order.summary.total}</span>
            </div>
        </div>
    `;
    
    document.getElementById('orderStatusSelect').value = order.status;
    adminOrderModal.classList.remove('hidden');
};

document.getElementById('closeAdminOrderModal').addEventListener('click', () => {
    adminOrderModal.classList.add('hidden');
});

document.getElementById('updateStatusBtn').addEventListener('click', async () => {
    const status = document.getElementById('orderStatusSelect').value;
    const btn = document.getElementById('updateStatusBtn');
    btn.innerText = '...';
    
    try {
        await apiFetch(`/api/admin/orders/${currentViewingOrderId}/status`, {
            method: 'PUT',
            body: JSON.stringify({ status })
        });
        adminOrderModal.classList.add('hidden');
        loadOrders(); // reload
    } catch(err) { alert('Failed to update status'); }
    finally { btn.innerText = 'Update'; }
});
