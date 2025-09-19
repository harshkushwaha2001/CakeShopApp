const cartItemsContainer = document.getElementById("cart-items");
const totalAmountEl = document.getElementById("total-amount");

let cart = JSON.parse(localStorage.getItem("cart")) || [];


function renderCart() {
  cartItemsContainer.innerHTML = ""; 

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
    totalAmountEl.textContent = "0.00";
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>₹${item.price.toFixed(2)}</p>
      <button onclick="removeFromCart(${index})">Remove</button>
    `;

    cartItemsContainer.appendChild(div);
    total += item.price;
  });

  totalAmountEl.textContent = total.toFixed(2);
}

function removeFromCart(index) {
  if (confirm(`Remove ${cart[index].name} from cart?`)) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  }
}

renderCart();
