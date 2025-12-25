// GLOBAL
let batch = 0;
const batchSize = 12;
let currentList = productsData;
const productGrid = document.getElementById("productGrid");


// LOAD PRODUCTS
function loadProducts() {
  const start = batch * batchSize;
  const end = start + batchSize;
  const items = currentList.slice(start, end);

  items.forEach(product => {
    const card = document.createElement("div");
    card.className = "product";

    card.innerHTML = `
      <img src="${product.img}" alt="">
      <div class="info">
        <div class="name">${product.name}</div>
        <div class="brand">${product.brand}</div>
        <div class="price">₹${product.price}</div>
        <button class="puma-btn add-btn">Add to Cart</button>
      </div>
    `;

    // OPEN PRODUCT PAGE
    card.addEventListener("click", (e) => {
      if (!e.target.classList.contains("add-btn")) {
        const url =
          `productpage.html?name=${encodeURIComponent(product.name)}&price=${product.price}` +
          `&img=${encodeURIComponent(product.img)}&desc=${encodeURIComponent(product.desc)}` +
          `&brand=${product.brand}&material=${product.material}&category=${product.category}`;

        window.location.href = url;
      }
    });

    // ADD TO CART
    card.querySelector(".add-btn").onclick = (e) => {
      e.stopPropagation();
      addToCart(product, 1, true);
    };

    productGrid.appendChild(card);

    setTimeout(() => card.classList.add("show"), 10);
  });

  batch++;
}


// APPLY FILTERS
function applyFilters() {
  let text = document.getElementById("searchInput").value.toLowerCase();
  let sortVal = document.getElementById("sort").value;

  let filtered = productsData.filter(p =>
    p.name.toLowerCase().includes(text)
  );

  if (sortVal === "low") {
    filtered.sort((a, b) => a.price - b.price);
  }
  else if (sortVal === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }
  else if (sortVal === "az") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }
  else if (sortVal === "za") {
    filtered.sort((a, b) => b.name.localeCompare(a.name));
  }

  currentList = filtered;
  productGrid.innerHTML = "";
  batch = 0;

  loadProducts();
}


// INFINITE SCROLL
window.addEventListener("scroll", () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 300) {
    loadProducts();
  }
});


// INITIAL LOAD
loadProducts();
