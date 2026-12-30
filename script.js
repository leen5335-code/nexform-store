// NEXFORM - Shopping Store

let cart = [];

const cartButton = document.getElementById("cart-button");

// Update shopping cart
function updateCart() {
cartButton.textContent = Cart (${cart.length});
}

// Add product to cart
function addToCart(productName) {
cart.push(productName);
updateCart();

alert(`${productName} added to cart!`);
}

// Initial cart setup
updateCart();

console.log("Welcome to NEXFORM!");
