
   // CART DATA
let cart = [];
let total = 0;


function addToCart(product, price) {
  cart.push({ product, price });
  total += price;
  displayCart();
}


function displayCart() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = "";

  cart.forEach(item => {
    let li = document.createElement("li");
    li.textContent = item.product + " - $" + item.price;
    cartItems.appendChild(li);
  });

  cartTotal.textContent = "Total: $" + total;
}


function showDetails(name, desc, price, image) {
  document.getElementById("modal-title").innerText = name;
  document.getElementById("modal-desc").innerText = desc;
  document.getElementById("modal-price").innerText = "Price: $" + price;
  document.getElementById("modal-image").src = image;

  document.getElementById("modal-btn").onclick = function () {
    addToCart(name, price);
    closeModal();
  };

  document.getElementById("product-modal").style.display = "block";
}


function closeModal() {
  document.getElementById("product-modal").style.display = "none";
}


function searchProduct() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let cards = document.getElementsByClassName("card");

  for (let i = 0; i < cards.length; i++) {
    let productName = cards[i]
      .getElementsByTagName("h3")[0]
      .innerText
      .toLowerCase();

    if (productName.includes(input)) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }
}