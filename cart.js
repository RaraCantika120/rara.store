// Simpan contoh data cart (nanti bisa diisi dari index.html)
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Tampilkan isi keranjang
function renderCart() {
    let cartItems = document.getElementById("cart-items");
    let totalDiv = document.getElementById("total");
    cartItems.innerHTML = "";

    let total = 0;
    cart.forEach((item, index) => {
        let itemDiv = document.createElement("div");
        itemDiv.classList.add("cart-item");
        itemDiv.innerHTML = `
            <span>${item.name} x${item.quantity}</span>
            <span>Rp ${(item.price * item.quantity).toLocaleString()}</span>
        `;
        cartItems.appendChild(itemDiv);

        total += item.price * item.quantity;
    });

    totalDiv.textContent = "Total: Rp " + total.toLocaleString();
}

// Checkout ke WhatsApp
function checkout() {
    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    let message = "Halo, saya mau pesan di *Rara Store*:\n\n";
    let total = 0;

    cart.forEach(item => {
        message += `- ${item.name} x${item.quantity} = Rp ${(item.price * item.quantity).toLocaleString()}\n`;
        total += item.price * item.quantity;
    });

    message += `\nTotal: Rp ${total.toLocaleString()}`;

    // Nomor WhatsApp admin/penjual (ubah sesuai nomor kamu)
    let phone = "6281234567890";
    let url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}

// Render pas halaman dibuka
renderCart();