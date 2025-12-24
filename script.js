// =========================================
// 1. PRODUCT DATABASE (Converted to INR)
// =========================================
const products = [
    // --- SPORTS ---
    { id: 1, name: "Nike Air Zoom", category: "sports", price: 9960, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80" },
    { id: 2, name: "Jordan Retro Red", category: "sports", price: 13280, img: "https://cdn.flightclub.com/TEMPLATE/805430/1.jpg" },
    { id: 3, name: "Asics Running Blue", category: "sports", price: 7470, img: "https://images.asics.com/is/image/asics/1011B974_401_SR_RT_GLB?$sfcc-product$" },
    { id: 4, name: "New Balance Sport", category: "sports", price: 9130, img: "https://media.wired.com/photos/5d154dd7c4e1580009f9fe26/master/pass/gear_new-balance-990.jpg" },
    { id: 5, name: "Puma Racer", category: "sports", price: 7055, img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=500&q=80" },

    // --- CASUAL ---
    { id: 6, name: "Vans Old Skool", category: "casual", price: 4980, img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=500&q=80" },
    { id: 7, name: "Converse High", category: "casual", price: 4565, img: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=500&q=80" },
    { id: 8, name: "Nike Air Force 1", category: "casual", price: 8300, img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=500&q=80" },
    { id: 9, name: "Street Sneakers", category: "casual", price: 6225, img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=500&q=80" },
    { id: 10, name: "White Kicks", category: "casual", price: 7055, img: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=500&q=80" },

    // --- FORMAL ---
    { id: 11, name: "Brown Oxford", category: "formal", price: 12450, img: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=500&q=80" },
    { id: 12, name: "Black Derby", category: "formal", price: 14940, img: "https://m.media-amazon.com/images/I/81jnyjifEmL._UL1500_.jpg" },
    { id: 13, name: "Italian Loafer", category: "formal", price: 16600, img: "https://rosagilberto.com/cdn/shop/files/Afwan66_4e0e19b6-618e-4316-a5b9-ac21a1713264.jpg?v=1708568418&width=2048" },
    { id: 14, name: "Tan Brogue", category: "formal", price: 10790, img: "https://cdn.shopify.com/s/files/1/0437/7837/products/Image27_139cc1a7-c9a2-47b6-9ca6-4f1843ca910e.jpg?v=1578948241" },
    { id: 15, name: "Suede Chelsea", category: "formal", price: 13280, img: "http://d2ob0iztsaxy5v.cloudfront.net/product/320118/3201186250_zm.jpg" }
];

let cart = [];

// Helper for currency formatting
function formatINR(amount) {
    return "₹" + amount.toLocaleString('en-IN');
}

// =========================================
// 2. RENDER & FILTER LOGIC
// =========================================

function renderProducts(category) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = ''; 

    const filtered = category === 'all' 
        ? products 
        : products.filter(item => item.category === category);

    document.getElementById('page-title').innerText = category === 'all' 
        ? "All Collection" 
        : category.toUpperCase() + " SHOES";

    filtered.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.animationDelay = `${index * 0.05}s`;

        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <span class="category">${product.category}</span>
            <h3>${product.name}</h3>
            <span class="price">${formatINR(product.price)}</span>
            <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        grid.appendChild(card);
    });
}

// =========================================
// 3. CART SYSTEM
// =========================================

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCartUI();
    document.getElementById('cart-modal').style.display = "flex";
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('cart-total-price').innerText = formatINR(total);

    const cartContainer = document.getElementById('cart-items-container');
    cartContainer.innerHTML = ""; 

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p class='empty-msg'>Your cart is empty.</p>";
        return;
    }

    cart.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'cart-item-row';
        div.innerHTML = `
            <img src="${item.img}" class="cart-thumb">
            <div class="cart-details">
                <h4>${item.name}</h4>
                <span class="item-price">${formatINR(item.price)}</span>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${index})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        cartContainer.appendChild(div);
    });
}

// =========================================
// 4. MODAL & CHECKOUT
// =========================================

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === "flex" ? "none" : "flex";
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Please add items to your cart first!");
        return;
    }
    
    const total = document.getElementById('cart-total-price').innerText;
    alert(`Success! Your order for ${total} has been placed.`);
    
    cart = [];
    document.getElementById('cart-count').innerText = "0";
    updateCartUI();
    toggleCart(); 
}

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
    
    const menuIcon = document.querySelector('.menu-toggle i');
    if (sidebar.classList.contains('active')) {
        menuIcon.classList.replace('fa-bars', 'fa-times');
    } else {
        menuIcon.classList.replace('fa-times', 'fa-bars');
    }
}

// Filter and UI logic
function filterSelection(category, element) {
    const links = document.querySelectorAll('.nav-links li');
    links.forEach(link => link.classList.remove('active'));
    element.classList.add('active');
    renderProducts(category);
}

// Initialization
window.onload = () => {
    renderProducts('all');
};