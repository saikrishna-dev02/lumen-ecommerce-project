const continueShoppingBtn = document.querySelector(".continue_btn");
const cartLength = document.querySelector(".cart_length");
const cartItemsContainer = document.querySelector(".cart_items_container");
const totalPriceElements = document.querySelectorAll(".total_price");
const placeOrderBtn = document.querySelector(".place_order_btn");

let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

continueShoppingBtn.addEventListener("click", () => {
  location.href = "index.html";
});

function saveCart(){
  localStorage.setItem("cart", JSON.stringify(cartItems));
}

function displayCart(){
  cartItemsContainer.innerHTML = "";

  if(cartItems.length === 0){
    cartLength.innerText = "0 Items";

    cartItemsContainer.innerHTML = `
      <div class="empty_cart">
        <h2>Your Cart Is Empty 🛒</h2>
        <p>Add some amazing products from Lumen.</p>
      </div>
    `;

    updateTotal(0);
    return;
  }

  let totalQty = 0;
  let totalAmount = 0;

  cartItems.forEach((product, index) => {
    totalQty += product.qty;
    totalAmount += product.qty * product.price;

    cartItemsContainer.innerHTML += `
      <section class="cart_product">
        <img src="${product.img}" alt="${product.title}">

        <div class="cart_details">
          <h2>${product.title}</h2>
          <h3>$${product.price}</h3>

          <div class="quantity_box">
            <button class="decrease_btn" data-index="${index}">-</button>
            <span>${product.qty}</span>
            <button class="increase_btn" data-index="${index}">+</button>
          </div>
        </div>

        <button class="delete_btn" data-index="${index}">
          <i class="fa-solid fa-trash"></i>
          Delete
        </button>
      </section>
    `;
  });

  cartLength.innerText = `${totalQty} Items`;
  updateTotal(totalAmount);
  addCartEvents();
}

function updateTotal(amount){
  totalPriceElements.forEach(element => {
    element.innerText = `$${amount.toFixed(2)}`;
  });
}

function addCartEvents(){
  document.querySelectorAll(".increase_btn").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);
      cartItems[index].qty++;
      saveCart();
      displayCart();
    });
  });

  document.querySelectorAll(".decrease_btn").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);

      if(cartItems[index].qty > 1){
        cartItems[index].qty--;
      }
      else{
        cartItems.splice(index, 1);
      }

      saveCart();
      displayCart();
    });
  });

  document.querySelectorAll(".delete_btn").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);
      cartItems.splice(index, 1);
      saveCart();
      displayCart();
    });
  });
}

placeOrderBtn.addEventListener("click", () => {
  if(cartItems.length === 0){
    alert("Your cart is empty");
    return;
  }

  const orderId = Math.floor(Math.random() * 9000) + 1000;

  alert(`Order placed successfully!\nYour Order ID is: LUM${orderId}`);

  localStorage.removeItem("cart");
  location.href = "index.html";
});

displayCart();