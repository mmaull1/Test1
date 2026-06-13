// checkout.js - Checkout Modal, Payment Toggle, and API Integration

// Elements
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckoutModal = document.getElementById('closeCheckoutModal');
const paymentOptions = document.getElementsByName('paymentOption');
const standardFields = document.getElementById('standardPaymentFields');
const web3Fields = document.getElementById('web3PaymentFields');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutError = document.getElementById('checkoutError');

const summaryItems = document.getElementById('checkoutSummaryItems');
const summarySubtotal = document.getElementById('summarySubtotal');
const summaryTax = document.getElementById('summaryTax');
const summaryShipping = document.getElementById('summaryShipping');
const summaryTotal = document.getElementById('summaryTotal');

const confirmationModal = document.getElementById('confirmationModal');
const confirmOrderId = document.getElementById('confirmOrderId');
const continueShoppingBtn = document.getElementById('continueShoppingBtn');
const submitOrderBtn = document.getElementById('submitOrderBtn');

// Open Checkout Modal
document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) return;
    
    // Calculate estimates for display
    let subtotal = 0;
    summaryItems.innerHTML = '';
    
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        summaryItems.innerHTML += `
            <div style="display:flex; justify-content:space-between; margin-bottom: 0.5rem; font-size: 0.9rem;">
                <span>${item.quantity}x ${item.name}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `;
    });
    
    const tax = subtotal * 0.08;
    const shipping = subtotal > 100 ? 0 : 15.00;
    const total = subtotal + tax + shipping;
    
    summarySubtotal.innerText = `$${subtotal.toFixed(2)}`;
    summaryTax.innerText = `$${tax.toFixed(2)}`;
    summaryShipping.innerText = subtotal > 100 ? 'Free' : `$${shipping.toFixed(2)}`;
    summaryTotal.innerText = `$${total.toFixed(2)}`;
    
    checkoutError.innerText = '';
    closeCart();
    checkoutModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
});

// Close Checkout
closeCheckoutModal.addEventListener('click', () => {
    checkoutModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
});

// Toggle Payment Methods
paymentOptions.forEach(option => {
    option.addEventListener('change', (e) => {
        if (e.target.value === 'standard') {
            standardFields.classList.remove('hidden');
            web3Fields.classList.add('hidden');
            
            // Toggle required attributes for validation
            document.getElementById('ccNumber').required = true;
            document.getElementById('walletAddress').required = false;
        } else {
            standardFields.classList.add('hidden');
            web3Fields.classList.remove('hidden');
            
            document.getElementById('ccNumber').required = false;
            document.getElementById('walletAddress').required = true;
        }
    });
});

// Handle Checkout Submission
checkoutForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    checkoutError.innerText = '';
    submitOrderBtn.disabled = true;
    submitOrderBtn.innerText = 'Processing...';
    
    const paymentMethod = document.querySelector('input[name="paymentOption"]:checked').value;
    
    const payload = {
        cart: cart.map(item => ({ id: item.id, quantity: item.quantity })),
        paymentMethod,
        paymentDetails: {}
    };
    
    if (paymentMethod === 'standard') {
        payload.paymentDetails.cardNumber = document.getElementById('ccNumber').value;
    } else {
        payload.paymentDetails.walletAddress = document.getElementById('walletAddress').value;
    }
    
    try {
        const response = await fetch('/api/checkout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Success flow
            cart = [];
            saveCart();
            checkoutModal.classList.add('hidden');
            
            confirmOrderId.innerText = data.orderId;
            confirmationModal.classList.remove('hidden');
            
            // Refresh products to show updated stock
            initApp();
        } else {
            checkoutError.innerText = data.message || 'Checkout failed. Please try again.';
        }
    } catch (err) {
        checkoutError.innerText = 'Network error. Please try again later.';
    } finally {
        submitOrderBtn.disabled = false;
        submitOrderBtn.innerText = 'Pay Now';
    }
});

// Continue Shopping
continueShoppingBtn.addEventListener('click', () => {
    confirmationModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
});
