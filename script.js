let products = JSON.parse(localStorage.getItem('nflorest_db')) || [
    { id: 1, name: "Luxury Red Bouquet", price: 450000, img: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=500" },
    { id: 2, name: "White Elegance", price: 320000, img: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?w=500" }
];

let cart = [];

function saveToDB() {
    localStorage.setItem('nflorest_db', JSON.stringify(products));
}

// Render Utama
function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    grid.innerHTML = products.map(p => `
        <div class="card">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>Rp ${p.price.toLocaleString('id-ID')}</p>
            <button onclick="addToCart(${p.id})">ADD TO BAG</button>
        </div>
    `).join('');
}

// Logika Admin (Tambah & Edit)
if (document.getElementById('product-form')) {
    document.getElementById('product-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const id = document.getElementById('p-id').value;
        const name = document.getElementById('p-name').value;
        const price = parseInt(document.getElementById('p-price').value);
        const img = document.getElementById('p-img').value;

        if (id) {
            const index = products.findIndex(p => p.id == id);
            products[index] = { id: parseInt(id), name, price, img };
        } else {
            products.push({ id: Date.now(), name, price, img });
        }

        saveToDB();
        cancelEdit();
        renderAdminProducts();
    });
}

function editProduct(id) {
    const p = products.find(i => i.id === id);
    document.getElementById('p-id').value = p.id;
    document.getElementById('p-name').value = p.name;
    document.getElementById('p-price').value = p.price;
    document.getElementById('p-img').value = p.img;
    document.getElementById('form-title').innerText = "Edit Produk";
    document.getElementById('btn-submit').innerText = "UPDATE PRODUK";
    document.getElementById('btn-cancel').style.display = "block";
}

function cancelEdit() {
    document.getElementById('product-form').reset();
    document.getElementById('p-id').value = "";
    document.getElementById('form-title').innerText = "Tambah Produk Baru";
    document.getElementById('btn-submit').innerText = "SIMPAN PRODUK";
    document.getElementById('btn-cancel').style.display = "none";
}

function renderAdminProducts() {
    const list = document.getElementById('admin-product-list');
    if (!list) return;
    list.innerHTML = products.map(p => `
        <div style="background:white; padding:15px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:center;">
            <span>${p.name}</span>
            <div>
                <button onclick="editProduct(${p.id})" style="background:#333; color:white; border:none; padding:5px 10px;">Edit</button>
                <button onclick="deleteProduct(${p.id})" style="background:red; color:white; border:none; padding:5px 10px;">Hapus</button>
            </div>
        </div>
    `).join('');
}

function deleteProduct(id) {
    if(confirm('Hapus produk ini?')) {
        products = products.filter(p => p.id !== id);
        saveToDB();
        renderAdminProducts();
    }
}

// Keranjang
function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    document.getElementById('cart-count').innerText = cart.length;
    alert(item.name + " Masuk ke keranjang!");
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
    renderCart();
}

function renderCart() {
    const itemsCont = document.getElementById('cart-items');
    let total = 0;
    itemsCont.innerHTML = cart.map((item, index) => {
        total += item.price;
        return `<p>${item.name} - Rp ${item.price.toLocaleString()}</p>`;
    }).join('');
    document.getElementById('cart-total').innerText = `Rp ${total.toLocaleString()}`;
}

function checkoutWA() {
    const nomorWA = "628123456789"; // Ganti dengan nomor WhatsApp kamu
    let teks = "Halo N FLOREST, saya ingin memesan:%0A";
    cart.forEach(item => teks += `- ${item.name}%0A`);
    window.open(`https://wa.me/${nomorWA}?text=${teks}`, '_blank');
}

renderProducts();