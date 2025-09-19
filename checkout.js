const form = document.getElementById("checkout-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = new FormData(form);
  const details = {
    name: formData.get("name"),
    address: formData.get("address"),
    email: formData.get("email"),
    phone: formData.get("phone")
  };

  console.log("Order placed with:", details);

  alert("🎉 Thank you for your order, " + details.name + "!\nWe'll deliver your cakes soon.");

  localStorage.removeItem("cart"); 

  form.reset();
  window.location.href = "index.html";
});
