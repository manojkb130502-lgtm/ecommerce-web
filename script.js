// Check whether user is logged in

if (localStorage.getItem("isLoggedIn") !== "true") {

    window.location.href = "index.html";

}


// Product data

let products = [

    {
        id: 1,
        name: "Smart Watch",
        price: 1999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
    },

    {
        id: 2,
        name: "Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    },

    {
        id: 3,
        name: "Running Shoes",
        price: 2499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },

    {
        id: 4,
        name: "Backpack",
        price: 1299,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62"
    },

    {
        id: 5,
        name: "Sunglasses",
        price: 999,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
    },

    {
        id: 6,
        name: "Smartphone",
        price: 15999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    },

     {
        id: 7,
        name: "pot",
        price: 159,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmsGtfsJhJtYfg8ETBInrBsUn6k5Cnckkb15WA036iPw&s=10"
    },

     {
        id: 8,
        name: "Home Decor",
        price: 5159,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkCYQKkD6y4_6XKH45g2OmTHPpooDcBC2BADdt_miXUQ&s=10"
    }
    

];


// Cart

let cart = [];


// Display products

function displayProducts(productList = products) {



    let container =
        document.getElementById("productContainer");

    container.innerHTML = "";

    productList.forEach(function(product) {

        let productCard = document.createElement("div");

        productCard.className = "product-card";

        productCard.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <h3>${product.name}</h3>

            <p class="price">
                ₹${product.price}
            </p>

            <button
                onclick="addToCart(${product.id})">
                Add to Cart
            </button>

        `;

        container.appendChild(productCard);

    });

}


// Add product to cart

function addToCart(productId) {

    let product = products.find(
        function(item) {
            return item.id === productId;
        }
    );

    cart.push(product);

    updateCart();

    alert(product.name + " added to cart!");

}


// Update cart

function updateCart() {

    let cartCount =
        document.getElementById("cartCount");

    cartCount.textContent = cart.length;

    let cartItems =
        document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;


    cart.forEach(function(product, index) {

        total += product.price;

        let item = document.createElement("div");

        item.className = "cart-item";

        item.innerHTML = `

            <span>
                ${product.name}
            </span>

            <span>
                ₹${product.price}
            </span>

            <button
                onclick="removeFromCart(${index})">
                Remove
            </button>

        `;

        cartItems.appendChild(item);

    });


    document.getElementById("cartTotal")
        .textContent = total;

}


// Remove product

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();

}


// Search products

function searchProducts() {

    let searchValue =
        document.getElementById("searchInput")
        .value
        .toLowerCase();


    let filteredProducts =
        products.filter(function(product) {

            return product.name
                .toLowerCase()
                .includes(searchValue);

        });


    displayProducts(filteredProducts);

}


// Show cart

function showCart() {

    document.getElementById("cartBox")
        .classList.add("show");

}


// Close cart

function closeCart() {

    document.getElementById("cartBox")
        .classList.remove("show");

}


// Checkout

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    alert(
        "Order placed successfully! "
    );

    cart = [];

    updateCart();

    closeCart();

}


// Scroll to products

function scrollToProducts() {

    document.getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// Logout

function logout() {

    localStorage.removeItem("isLoggedIn");

    window.location.href = "index.html";

}


// Load products

displayProducts();