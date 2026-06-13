// cart.js - Handles Cart State and Slide-out UI

let cart = JSON.parse(localStorage.getItem('neon_cart')) || [];

// Elements
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartDrawer = document.getElementById('cartDrawer');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItems');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const checkoutBtn = document.getElementById('checkoutBtn');

function saveCart() {
    localStorage.setItem('neon_cart', JSON.stringify(cart));
    updateCartIcon();
    renderCart();
}

function updateCartIcon() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = count;
}

window.addToCart = function(productId, maxStock) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    // Check quantity from modal if open, else 1
    const qtyInput = document.getElementById('pdQty');
    const qtyToAdd = qtyInput ? parseInt(qtyInput.value) : 1;
    
    const existing = cart.find(item => item.id === productId);
    
    if (existing) {
        if (existing.quantity + qtyToAdd > maxStock) {
             alert(`Cannot add more. We only have ${maxStock} in stock.`);
             return;
        }
        existing.quantity += qtyToAdd;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: qtyToAdd
        });
    }
    
    saveCart();
    closeDetailsModal();
    openCart();
};

window.removeFromCart = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
};

function renderCart() {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="color: var(--text-muted); text-align:center; margin-top: 2rem;">Your cart is empty.</p>';
        cartSubtotalEl.innerText = '$0.00';
        checkoutBtn.disabled = true;
        checkoutBtn.style.opacity = '0.5';
        return;
    }
    
    checkoutBtn.disabled = false;
    checkoutBtn.style.opacity = '1';
    
    let subtotal = 0;
    
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        
        const el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div style="font-size: 0.8rem; color: var(--text-muted)">Qty: ${item.quantity} </div>
                <button class="remove-item" onclick="removeFromCart('${item.id}')">Remove</button>
            </div>
            <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        `;
        cartItemsContainer.appendChild(el);
    });
    
    cartSubtotalEl.innerText = `$${subtotal.toFixed(2)}`;
}

function openCart() {
    cartDrawer.classList.remove('hidden');
    // Ensure accurate rendering when opening
    renderCart(); 
}

function closeCart() {
    cartDrawer.classList.add('hidden');
}

// Event Listeners
cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);

// Initial Render
updateCartIcon();
