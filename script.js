let cartCount = 0;

function addToCart(productName) {
  cartCount++;
  document.getElementById('cart-count').innerText = cartCount;
  alert(`${productName} added to cart!`);
}

function toggleMenu() {
  const nav = document.getElementById('nav-links');
  nav.classList.toggle('show');
}

function openCart() {
  alert(`You have ${cartCount} item(s) in your cart.`);
}

function myFunction(x) {
  x.classList.toggle("change");
}