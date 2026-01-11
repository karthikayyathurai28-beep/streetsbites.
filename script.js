// Checkout with WhatsApp (Hybrid Flow)
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Capture User Details
    const name = document.getElementById('customer-name').value;
    const phone = document.getElementById('customer-phone').value;
    const address = document.getElementById('customer-address').value;

    if (!name || !phone || !address) {
        alert("Please fill in all delivery details (Name, Phone, Address)!");
        return;
    }

    // Show Success Modal IMMEDIATELY for "Silent" feel
    showSuccessModal(name);

    // Construct WhatsApp Message
    let message = `*New Order from Street Bites*\n\n`;
    message += `*Customer Details:*\n`;
    message += `Name: ${name}\n`;
    message += `Phone: ${phone}\n`;
    message += `Address: ${address}\n\n`;
    message += `*Order Summary:*\n`;

    let total = 0;

    cart.forEach(item => {
        message += `- ${item.title} x ${item.qty} = ₹${item.price * item.qty}\n`;
        total += item.price * item.qty;
    });

    message += `\n*Total Amount: ₹${total}*`;

    // WhatsApp Number: 8122696217
    const phoneNumber = "918122696217";

    // Properly encode the message for URL
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Open WhatsApp in new tab after a small delay to let the modal pop
    setTimeout(() => {
        window.open(url, '_blank');
    }, 1000); // 1 second delay

    // Clear Cart
    cart = [];
    updateCartUI();
    toggleCart();

    // Clear form
    document.getElementById('customer-name').value = '';
    document.getElementById('customer-phone').value = '';
    document.getElementById('customer-address').value = '';
}

function showSuccessModal(name) {
    document.getElementById('success-name').innerText = name;
    document.getElementById('success-modal').classList.add('open');
}

function closeSuccessModal() {
    document.getElementById('success-modal').classList.remove('open');
}

/* ... existing code ... */
const menuItems = [
    {
        id: 1,
        title: "Chicken Biryani",
        desc: "Aromatic basmati rice cooked with tender chicken and authentic spices.",
        price: 180.00,
        category: "snack",
        img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "Kothu Parotta",
        desc: "Shredded parotta fried with egg, chicken salna, and spices.",
        price: 120.00,
        category: "snack",
        img: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "Smash Burger",
        desc: "Double patty, cheese, pickles, and house sauce.",
        price: 250.00,
        category: "burger",
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        title: "Chicken 65",
        desc: "Deep-fried spicy chicken marinated in ginger, garlic, and red chilies.",
        price: 150.00,
        category: "snack",
        img: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        title: "Crispy Chicken Sando",
        desc: "Fried chicken breast, spicy slaw, brioche bun.",
        price: 220.00,
        category: "burger",
        img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        title: "Rose Milk",
        desc: "Refreshing chilled milk with authentic rose syrup.",
        price: 60.00,
        category: "drink",
        img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        title: "Masala Chai",
        desc: "Traditional Indian tea brewed with cardamom and ginger.",
        price: 30.00,
        category: "drink",
        img: "https://images.unsplash.com/photo-1619066642878-95801c801d0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        title: "Pani Puri Plate",
        desc: "8 pieces of crispy puris with spicy mint water and stuffing.",
        price: 50.00,
        category: "snack",
        img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 9,
        title: "Mango Lassi",
        desc: "Thick yogurt drink blended with fresh sweet mangoes.",
        price: 90.00,
        category: "drink",
        img: "https://images.unsplash.com/photo-1582234033100-2f6ced45981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 10,
        title: "Spicy Paneer Wrap",
        desc: "Grilled paneer tikka wrapped in a soft paratha with veggies.",
        price: 140.00,
        category: "snack",
        img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
];

let cart = [];

// DOM Elements
const menuGrid = document.getElementById('menu-grid');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const cartModal = document.getElementById('cart-modal');

// Init
document.addEventListener('DOMContentLoaded', () => {
    renderMenu('all');
});

// Render Menu
function renderMenu(category) {
    menuGrid.innerHTML = '';

    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.innerText.toLowerCase() === category || (category === 'all' && btn.innerText === 'All')) {
            btn.classList.add('active');
        }
    });

    const filtered = category === 'all'
        ? menuItems
        : menuItems.filter(item => item.category === category);

    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
            <img src="${item.img}" alt="${item.title}" class="card-img">
            <div class="card-content">
                <div class="card-header">
                    <h3 class="card-title">${item.title}</h3>
                    <span class="card-price">₹${item.price.toFixed(2)}</span>
                </div>
                <p class="card-desc">${item.desc}</p>
                <button class="add-btn" onclick="addToCart(${item.id})">
                    Add to Cart
                </button>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

function filterMenu(cat) {
    renderMenu(cat);
}

// Cart Logic
function addToCart(id) {
    const item = menuItems.find(i => i.id === id);
    const existing = cart.find(i => i.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...item, qty: 1 });
    }

    updateCartUI();
    // Open cart to show user the item was added
    if (!cartModal.classList.contains('open')) {
        toggleCart();
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            removeFromCart(id);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    // Update Count
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.innerText = totalQty;

    // Render Items
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty.</div>';
    } else {
        cart.forEach(item => {
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
                <img src="${item.img}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">₹${(item.price * item.qty).toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(el);
        });
    }

    // Update Total
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    cartTotal.innerText = '₹' + total.toFixed(2);
}

// Modal
function toggleCart() {
    cartModal.classList.toggle('open');
}
