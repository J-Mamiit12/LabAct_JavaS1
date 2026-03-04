// 1. Function to handle + and - buttons
function changeQty(inputId, amount) {
    let input = document.getElementById(inputId);
    if (!input) return; // Safety check in case ID is wrong
    
    let currentValue = parseInt(input.value) || 0;
    let newValue = currentValue + amount;
    
    // Prevent the quantity from dropping below 0
    if (newValue < 0) newValue = 0; 
    
    input.value = newValue;
}

// Load the cart from the browser's memory, or start an empty one
let cart = JSON.parse(localStorage.getItem('periCart')) || [];

// 2. Function to Add Items to the Cart
function addToCart(itemName, price, inputId) {
    let qtyInput = document.getElementById(inputId);
    let qty = parseInt(qtyInput.value) || 0;

    if (qty <= 0) {
        alert("Please enter a quantity first by clicking the + button!");
        return;
    }

    // Check if the item is already in the cart
    let existingItem = cart.find(item => item.name === itemName);
    if (existingItem) {
        existingItem.qty += qty; // Add to existing quantity
    } else {
        cart.push({ name: itemName, price: price, qty: qty }); // Add new item
    }

    // Save to memory and update the screen
    localStorage.setItem('periCart', JSON.stringify(cart));
    updateCartDisplay();

    // Reset the input box back to 0
    qtyInput.value = 0;
}

// 3. Function to Remove Items
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('periCart', JSON.stringify(cart));
    updateCartDisplay();
}

// 4. Function to Update the Sidebar Display
function updateCartDisplay() {
    let cartContainer = document.getElementById('cart-items');
    if (!cartContainer) return; // Stop if there's no cart on this page

    cartContainer.innerHTML = ''; // Clear it out
    let originalTotal = 0;

    if (cart.length === 0) {
        cartContainer.innerHTML = '<p style="text-align:center; color:#888; padding: 20px 0;">Your cart is empty.</p>';
    }

    // Loop through the cart and display items
    cart.forEach((item, index) => {
        let itemTotal = item.price * item.qty;
        originalTotal += itemTotal;

        cartContainer.innerHTML += `
            <div class="cart-item">
                <div class="item-details">
                    <span class="item-qty">${item.qty}x</span>
                    <span class="item-name">${item.name}</span>
                </div>
                <div class="item-price-row">
                    <span>₱${itemTotal.toLocaleString('en-PH', {minimumFractionDigits: 2})}</span>
                    <button class="remove-btn" onclick="removeFromCart(${index})">✕</button>
                </div>
            </div>
        `;
    });

    calculateFinalTotal(originalTotal);
}

// 5. Calculate Discounts and Totals
function calculateFinalTotal(originalTotal) {
    let ageInput = document.getElementById('age');
    let age = ageInput ? (parseInt(ageInput.value) || 0) : 0;
    let discountAmount = 0;

    if (age >= 60) {
        discountAmount = originalTotal * 0.12;
    }

    let finalPayable = originalTotal - discountAmount;

    // Update the text on the screen
    if (document.getElementById('total')) {
        document.getElementById('total').innerText = originalTotal.toLocaleString('en-PH', {minimumFractionDigits: 2});
        document.getElementById('discount').innerText = discountAmount.toLocaleString('en-PH', {minimumFractionDigits: 2});
        document.getElementById('final').innerText = finalPayable.toLocaleString('en-PH', {minimumFractionDigits: 2});
    }
}

// 6. Complete Order
function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty! Add some food first.");
        return;
    }
    alert("Order Placed Successfully! Cooking your food now...");
    cart = []; // Empty the cart
    localStorage.removeItem('periCart');
    updateCartDisplay();
}

// 7. Run this every time the page loads or the Age changes
window.onload = () => {
    updateCartDisplay();
    
    let ageInput = document.getElementById('age');
    if(ageInput) {
        ageInput.addEventListener('input', () => {
            let originalTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
            calculateFinalTotal(originalTotal);
        });
    }
};