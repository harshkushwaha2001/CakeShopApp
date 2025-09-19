const cakes = [
  {
    name: "Chocolate Cake",
    price: 159,
    image: "./images/chocolatecake.png"
  },
  {
    name: "Vanilla Delight",
    price: 120,
    image: "./images/vanilladelight.png"
  },
  {
    name: "Strawberry Love",
    price: 140,
    image: "./images/strawberrylove.png"
  },
  {
    name: "Red Velvet",
    price: 170,
    image: "./images/redvelvet.png"
  },
  {
    name: "Black Forest",
    price: 160,
    image: "./images/blackforest.png"
  },
  {
    name: "Lemon Zest",
    price: 130,
    image: "./images/lemonzest.png"
  },
  {
    name: "Blueberry Bliss",
    price: 150,
    image: "./images/blueberrybliss.png"
  },
  {
    name: "Carrot Cake",
    price: 130,
    image: "./images/carrotcake.png"
  },
  {
    name: "Coffee Crave",
    price: 150,
    image: "./images/coffeecrave.png"
  },
  {
    name: "Raspberry Ripple",
    price: 145,
    image: "./images/raspberry.png"
  },

];


const cakeContainer = document.getElementById("cake-container");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");


let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartCount = cart.length;
let cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

cartCountEl.textContent = cartCount;
cartTotalEl.textContent = cartTotal.toFixed(2);


cakes.forEach((cake, index) => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${cake.image}" alt="${cake.name}">
    <h3>${cake.name}</h3>
    <p>₹${cake.price.toFixed(2)}</p>
    <button onclick="addToCart(${index})">Add to Cart</button>
  `;

  cakeContainer.appendChild(card);
});

function addToCart(index) {
  cart.push(cakes[index]);
  localStorage.setItem("cart", JSON.stringify(cart));


  cartCount++;
  cartTotal += cakes[index].price;

  cartCountEl.textContent = cartCount;
  cartTotalEl.textContent = cartTotal.toFixed(2);

  alert(`${cakes[index].name} added to cart!`);
}
 function openAbout() {
    document.getElementById("about-modal").style.display = "flex";
  }

  function closeAbout() {
    document.getElementById("about-modal").style.display = "none";
  }