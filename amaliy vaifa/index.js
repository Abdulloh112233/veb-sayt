const API = "https://fakestoreapi.com/products";
let products = [];
let currentId = null;
const productsDiv = document.getElementById("products");
const infoModal = new bootstrap.Modal(document.getElementById("infoModal"));
const editModal = new bootstrap.Modal(document.getElementById("editModal"));

async function getProducts() {
  const res = await fetch(API);
  const data = await res.json();
  // Faqat elektronika (noutbuklar shu kategoriyaga kiradi)
  products = data.filter(p => p.category === "electronics");
  render();
}

function render() {
  productsDiv.innerHTML = "";
  products.forEach(p => {
    const col = document.createElement("div");
    col.className = "col-md-3 mb-4";
    const card = document.createElement("div");
    card.className = "card shadow-sm h-100 border-0";
    card.innerHTML = `
      <img src="${p.image}" class="card-img-top">
      <div class="card-body text-center">
        <h6 class="fw-bold">${p.title.substring(0, 30)}...</h6>
        <p class="text-success fw-bold fs-5">$${p.price}</p>
        <div class="d-flex gap-2">
           <button class="btn btn-outline-primary btn-sm flex-fill" onclick="openInfo(${p.id})">Batafsil</button>
           <button class="btn btn-outline-warning btn-sm flex-fill" onclick="openEdit(${p.id})">Edit</button>
        </div>
        <button class="btn btn-danger btn-sm w-100 mt-2" onclick="deleteProduct(${p.id})">O'chirish</button>
      </div>
    `;
    col.appendChild(card);
    productsDiv.appendChild(col);
  });
}

async function openInfo(id) {
  const res = await fetch(`${API}/${id}`);
  const data = await res.json();
  document.getElementById("infoImage").src = data.image;
  document.getElementById("infoTitle").innerText = data.title;
  document.getElementById("infoPrice").innerText = "Narxi: $" + data.price;
  document.getElementById("infoDesc").innerText = data.description;
  infoModal.show();
}

async function openEdit(id) {
  const res = await fetch(`${API}/${id}`);
  const data = await res.json();
  currentId = id;
  document.getElementById("editTitle").value = data.title;
  document.getElementById("editPrice").value = data.price;
  document.getElementById("editImage").value = data.image;
  editModal.show();
}

async function saveUpdate() {
  const updated = { title: editTitle.value, price: editPrice.value, image: editImage.value };
  await fetch(`${API}/${currentId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updated)
  });
  const index = products.findIndex(p => p.id === currentId);
  products[index] = { ...products[index], ...updated };
  render();
  editModal.hide();
}

async function deleteProduct(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  products = products.filter(p => p.id !== id);
  render();
}

async function addProduct() {
  const newProduct = { title: title.value, price: price.value, image: image.value, category: "electronics" };
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newProduct)
  });
  const data = await res.json();
  products.unshift(data);
  render();
}