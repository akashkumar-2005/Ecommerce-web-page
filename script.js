document.addEventListener('DOMContentLoaded', () => {
    const productsContainer = document.getElementById('products');
    const searchInput = document.getElementById('search');
    const categorySelect = document.getElementById('category');
    const cartBtn = document.getElementById('cart-btn');
    const cartCount = document.getElementById('cart-count');
    const cartDropdown = document.getElementById('cart-dropdown');
    const cartItems = document.getElementById('cart-items');
    const checkoutBtn = document.getElementById('checkout-btn');

    let products = [];
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Fetch products from API
    async function fetchProducts() {
        try {
            const response = await fetch('https://fakestoreapi.com/products');
            products = await response.json();
            displayProducts(products);
            populateCategories(products);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    }

    // Display products
    function displayProducts(productList) {
        productsContainer.innerHTML = '';
        productList.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.title}">
                <h3>${product.title}</h3>
                <p>$${product.price}</p>
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
            `;
            productsContainer.appendChild(productCard);
        });
    }

    // Populate category filter
    function populateCategories(productList) {
        const categories = [...new Set(productList.map(p => p.category))];
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            categorySelect.appendChild(option);
        });
    }

    // Filter and search products
    function filterProducts() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedCategory = categorySelect.value;
        let filtered = products.filter(product =>
            product.title.toLowerCase().includes(searchTerm)
        );
        if (selectedCategory) {
            filtered = filtered.filter(product => product.category === selectedCategory);
        }
        displayProducts(filtered);
    }

    // Add to cart
    function addToCart(productId) {
        const product = products.find(p => p.id == productId);
        const existingItem = cart.find(item => item.id == productId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCart();
        saveCart();
    }

    // Update cart display
    function updateCart() {
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartItems.innerHTML = '';
        cart.forEach(item => {
            const li = document.createElement('li');
            li.textContent = `${item.title} - $${item.price} x ${item.quantity}`;
            cartItems.appendChild(li);
        });
    }

    // Save cart to localStorage
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    // Event listeners
    searchInput.addEventListener('input', filterProducts);
    categorySelect.addEventListener('change', filterProducts);
    cartBtn.addEventListener('click', () => {
        cartDropdown.classList.toggle('show');
    });
    productsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            addToCart(e.target.dataset.id);
        }
    });
    checkoutBtn.addEventListener('click', () => {
        alert('Checkout functionality not implemented yet.');
    });

    // Initialize
    fetchProducts();
    updateCart();
});
