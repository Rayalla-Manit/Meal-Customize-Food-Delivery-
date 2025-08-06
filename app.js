let currentUser = null;
let cart = [];
let selectedCity = '';
let selectedPaymentMethod = '';
let orderDeliveryTime = '';

const users = [
    { email: 'demo@example.com', password: 'demo123' },
    { email: 'test@example.com', password: 'test123' }
];

// Page Navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

function goBack() {
    if (document.getElementById('cart-page').classList.contains('active')) {
        showPage('menu-page');
    } else if (document.getElementById('payment-page').classList.contains('active')) {
        showPage('cart-page');
    } else {
        showPage('cities-page');
    }
}

// Login
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        showPage('cities-page');
    } else {
        document.getElementById('error-message').textContent = 'Invalid email or password';
    }
});

// Register
document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;

    const exists = users.some(u => u.email === email);
    const message = document.getElementById('register-error-message');

    if (exists) {
        message.textContent = 'Email already registered';
    } else {
        users.push({ email, password });
        message.textContent = '';
        alert('Registration successful! Please login.');
        showPage('login-page');
    }
});

// City Selection
document.querySelectorAll('.city-card').forEach(card => {
    card.addEventListener('click', () => {
        selectedCity = card.getAttribute('data-city');
        showPage('menu-page');
        loadMenu();
        loadDietaryOptions();
    });
});

function loadMenu() {
    const menuGrid = document.getElementById('menu-items');
    menuGrid.innerHTML = menuItems.map(item =>
        `<div class="menu-item">
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <button onclick="addToCart(${item.id})" class="btn-primary">Add to Cart</button>
        </div>`
    ).join('');
}

function loadDietaryOptions() {
    const container = document.getElementById('dietary-options');
    container.innerHTML = '';
    
    Object.entries(dietaryOptions).forEach(([category, items]) => {
        const categoryTitle = category.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
        
        const categorySection = document.createElement('div');
        categorySection.className = 'dietary-category';
        categorySection.innerHTML = `
            <h3>${categoryTitle} Options</h3>
            <div class="dietary-items">
                ${items.map(item => `
                    <div class="dietary-item">
                        <img src="${item.image}" alt="${item.name}">
                        <h4>${item.name}</h4>
                        <p>₹${item.price}</p>
                        <div class="details">
                            ${category === 'low-carb' ? `<span>Carbs: ${item.carbs}g</span><span>Calories: ${item.calories}</span>` : ''}
                            ${category === 'low-fat' ? `<span>Fat: ${item.fat}g</span><span>Calories: ${item.calories}</span>` : ''}
                            ${category === 'high-protein' ? `<span>Protein: ${item.protein}g</span><span>Calories: ${item.calories}</span>` : ''}
                        </div>
                        <button onclick="addDietaryItemToCart(${item.id}, '${category}')" class="btn-primary">Add to Cart</button>
                    </div>
                `).join('')}
            </div>
        `;
        
        container.appendChild(categorySection);
    });
}

function filterMenuByDiet(category) {
    document.querySelectorAll('.diet-filter').forEach(filter => {
        filter.classList.remove('active');
    });
    
    const selectedFilter = document.querySelector(`.diet-filter[data-category="${category}"]`);
    if (selectedFilter) {
        selectedFilter.classList.add('active');
    }
    
    const menuGrid = document.getElementById('menu-items');
    
    if (category === 'all') {
        menuGrid.innerHTML = menuItems.map(item =>
            `<div class="menu-item">
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
                <button onclick="addToCart(${item.id})" class="btn-primary">Add to Cart</button>
            </div>`
        ).join('');
    } else {
        const filteredItems = menuItems.filter(item => item.category === category);
        menuGrid.innerHTML = filteredItems.map(item =>
            `<div class="menu-item">
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
                <button onclick="addToCart(${item.id})" class="btn-primary">Add to Cart</button>
            </div>`
        ).join('');
    }
}

function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    if (item) {
        cart.push({...item});
        updateCart();
        showAddedToCartNotification(item.name);
    }
}

function addDietaryItemToCart(itemId, category) {
    const item = dietaryOptions[category].find(i => i.id === itemId);
    if (item) {
        cart.push({...item});
        updateCart();
        showAddedToCartNotification(item.name);
    }
}

function showAddedToCartNotification(itemName) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = `${itemName} added to cart!`;
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.background = 'var(--success)';
    notification.style.color = 'white';
    notification.style.padding = '10px 20px';
    notification.style.borderRadius = '5px';
    notification.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
    notification.style.zIndex = '1000';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 2000);
}

function addCustomRecipe() {
    const recipeText = document.getElementById('custom-recipe-text').value.trim();
    
    if (!recipeText) {
        alert('Please describe your custom recipe');
        return;
    }
    
    const customRecipe = {
        id: Date.now(),
        name: `Custom Recipe: ${recipeText.substring(0, 20)}${recipeText.length > 20 ? '...' : ''}`,
        price: 250, // Default price for custom recipes
        isCustom: true,
        description: recipeText
    };
    
    cart.push(customRecipe);
    updateCart();
    document.getElementById('custom-recipe-text').value = '';
    showAddedToCartNotification('Custom Recipe');
}

function updateCart() {
    const count = cart.length;
    document.getElementById('cart-count').textContent = count;

    const cartItems = document.getElementById('cart-items');
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    cartItems.innerHTML = cart.map((item, index) =>
        `<div class="cart-item">
            <span>${item.name}</span>
            <span>₹${item.price}</span>
            <button onclick="removeFromCart(${index})" class="btn-primary">Remove</button>
        </div>`
    ).join('');

    document.getElementById('total').textContent = total;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function showCart() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    showPage('cart-page');
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    showPage('payment-page');
    loadPaymentMethods();
}

function loadPaymentMethods() {
    const container = document.getElementById('payment-methods');
    container.innerHTML = paymentMethods.map(method => 
        `<div class="payment-method" data-id="${method.id}" onclick="selectPaymentMethod('${method.id}')">
            <span class="payment-icon">${method.image}</span>
            <span>${method.name}</span>
        </div>`
    ).join('');
}

function selectPaymentMethod(methodId) {
    selectedPaymentMethod = methodId;
    document.querySelectorAll('.payment-method').forEach(method => {
        method.classList.remove('selected');
    });
    document.querySelector(`.payment-method[data-id="${methodId}"]`).classList.add('selected');
}

function processPayment() {
    if (!selectedPaymentMethod) {
        alert('Please select a payment method');
        return;
    }
    
    // Calculate random delivery time between 30-40 minutes
    const deliveryMinutes = Math.floor(Math.random() * 11) + 30;
    orderDeliveryTime = `${deliveryMinutes} minutes`;
    
    showPage('confirmation-page');
    displayOrderConfirmation();
}

function displayOrderConfirmation() {
    const confirmationElement = document.getElementById('order-confirmation');
    const orderTotal = cart.reduce((sum, item) => sum + item.price, 0);
    
    confirmationElement.innerHTML = `
        <h2>Order Placed Successfully!</h2>
        <div class="order-details">
            <p>Your food will be delivered in <strong>${orderDeliveryTime}</strong></p>
            <p>Order Total: ₹${orderTotal}</p>
            <p>Delivery Address: ${selectedCity}</p>
            <p>Payment Method: ${paymentMethods.find(method => method.id === selectedPaymentMethod).name}</p>
        </div>
        <p>Once your order arrives, please let us know:</p>
        <div class="delivery-check">
            <button onclick="showDeliveryStatus(true)" class="btn-primary">Food Delivered</button>
            <button onclick="showDeliveryStatus(false)" class="btn-primary">Not Yet Delivered</button>
        </div>
    `;
}

function showDeliveryStatus(isDelivered) {
    if (isDelivered) {
        showFeedbackModal();
    } else {
        showCustomerCareModal();
    }
}

function showFeedbackModal() {
    const modal = document.getElementById('feedback-modal');
    modal.classList.add('active');
}

function showCustomerCareModal() {
    const modal = document.getElementById('customer-care-modal');
    modal.classList.add('active');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('active');
}

function setRating(rating) {
    document.querySelectorAll('.star').forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
    document.getElementById('rating-value').value = rating;
}

function submitFeedback() {
    const rating = document.getElementById('rating-value').value;
    const comment = document.getElementById('feedback-comment').value;
    
    if (!rating) {
        alert('Please select a rating');
        return;
    }
    
    // In a real app, we would send this to the server
    alert('Thank you for your feedback!');
    closeModal('feedback-modal');
    resetOrder();
}

function resetOrder() {
    cart = [];
    selectedPaymentMethod = '';
    orderDeliveryTime = '';
    updateCart();
    showPage('menu-page');
}

function contactCustomerCare() {
    // In a real app, this might initiate a call or chat
    alert('Our customer service team will contact you shortly.');
    closeModal('customer-care-modal');
}

document.addEventListener('DOMContentLoaded', () => {
    showPage('login-page');
});