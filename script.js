const categoryContainer = document.getElementById("btn_container2");
const cardContainer = document.getElementById("card_container");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");
const cartBtn = document.getElementById("cartBtn");
const shopNowBtn = document.getElementById("shopNowBtn");
const productCount = document.getElementById("productCount");

let allProducts = [];
let currentCategory = "all";
let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();

async function fetchProducts(){
  try{
    cardContainer.innerHTML = `<div class="empty_msg">Loading products...</div>`;

    const api = await fetch("https://dummyjson.com/products?limit=194");
    const response = await api.json();

    allProducts = response.products;
    createCategoryButtons(allProducts);
    displayProducts(allProducts);
  }
  catch(error){
    cardContainer.innerHTML = `<div class="empty_msg">Something went wrong. Please try again.</div>`;
  }
}

fetchProducts();

function createCategoryButtons(products){
  const categories = [...new Set(products.map(product => product.category))];

  categoryContainer.innerHTML = `<button class="active" data-category="all">All</button>`;

  categories.forEach(category => {
    categoryContainer.innerHTML += `
      <button data-category="${category}">
        ${formatCategory(category)}
      </button>
    `;
  });

  document.querySelectorAll("#btn_container2 button").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("#btn_container2 button").forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      currentCategory = button.dataset.category;
      applyFilters();
    });
  });
}

function displayProducts(products){
  cardContainer.innerHTML = "";
  productCount.innerText = `${products.length} products found`;

  if(products.length === 0){
    cardContainer.innerHTML = `<div class="empty_msg">No products found</div>`;
    return;
  }

  products.forEach(product => {
    cardContainer.innerHTML += `
      <div class="card">
        <div class="card_top">
          <span class="badge discount">-${Math.round(product.discountPercentage)}%</span>
          <span class="badge rating">⭐ ${product.rating}</span>
        </div>

        <div class="card_img">
          <img src="${product.thumbnail}" alt="${product.title}">
        </div>

        <div class="card_content">
          <h2>${product.title}</h2>
          <p>${product.description.slice(0, 78)}...</p>

          <div class="price_row">
            <span class="price">$${product.price}</span>
            <span class="stock">In stock</span>
          </div>

          <button class="add_btn" onclick="addToCart(${product.id})">
            Add To Cart
          </button>
        </div>
      </div>
    `;
  });
}

function applyFilters(){
  const searchValue = searchInput.value.toLowerCase().trim();

  let filteredProducts = allProducts.filter(product => {
    const matchesCategory = currentCategory === "all" || product.category === currentCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchValue) ||
                          product.category.toLowerCase().includes(searchValue);

    return matchesCategory && matchesSearch;
  });

  displayProducts(filteredProducts);
}

searchInput.addEventListener("input", applyFilters);

cartBtn.addEventListener("click", () => {
  location.href = "Cart.html";
});

shopNowBtn.addEventListener("click", () => {
  document.getElementById("product_section").scrollIntoView({ behavior: "smooth" });
});

function addToCart(id){
  const product = allProducts.find(item => item.id === id);
  const existingProduct = cart.find(item => item.id === id);

  if(existingProduct){
    existingProduct.qty += 1;
  }
  else{
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      img: product.thumbnail,
      qty: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount(){
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.innerText = totalQty;
}

function formatCategory(category){
  return category
    .split("-")
    .map(word => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}