// AMBIL DATA KERANJANG
let cart = JSON.parse(
    localStorage.getItem("shoplyCart")
) || [];

const cartItems = document.getElementById("cartItems");
const totalItems = document.getElementById("totalItems");
const totalPrice = document.getElementById("totalPrice");
const checkoutButton = document.getElementById("checkoutButton");


// ======================================
// FORMAT RUPIAH
// ======================================

function formatRupiah(price) {
    return "Rp " + Number(price).toLocaleString("id-ID");
}


// ======================================
// SIMPAN KERANJANG
// ======================================

function saveCart() {

    localStorage.setItem(
        "shoplyCart",
        JSON.stringify(cart)
    );

}


// ======================================
// NOTIFIKASI
// ======================================

function showNotification(message) {

    let notification = document.getElementById("cartMessage");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "cartMessage";

        notification.className = "cart-message";

        document.body.appendChild(notification);

    }

    notification.textContent = message;

    notification.classList.add("show");

    clearTimeout(window.cartNotificationTimer);

    window.cartNotificationTimer = setTimeout(function() {

        notification.classList.remove("show");

    }, 2000);

}


// ======================================
// TAMPILKAN KERANJANG
// ======================================

function displayCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let quantityTotal = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h2>Keranjang masih kosong</h2>
                <p>Yuk, pilih produk favoritmu!</p>
                <a href="Home.html">Mulai Belanja →</a>
            </div>
        `;

        totalItems.textContent = 0;
        totalPrice.textContent = "Rp 0";

        return;

    }


    cart.forEach(function(product, index) {

        total += product.price * product.quantity;

        quantityTotal += product.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="cart-info">

                    <h3>${product.name}</h3>

                    <p>${formatRupiah(product.price)}</p>

                    <div class="quantity">

                        <button
                            onclick="changeQuantity(${index}, -1)"
                        >−</button>

                        <span>${product.quantity}</span>

                        <button
                            onclick="changeQuantity(${index}, 1)"
                        >+</button>

                    </div>

                </div>

                <button
                    class="remove-btn"
                    onclick="removeProduct(${index})"
                >
                    Hapus
                </button>

            </div>

        `;

    });


    totalItems.textContent = quantityTotal;

    totalPrice.textContent = formatRupiah(total);

}


// ======================================
// TAMBAH / KURANGI JUMLAH
// ======================================

function changeQuantity(index, change) {

    if (!cart[index]) return;

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

        showNotification("Produk dihapus dari keranjang!");

    } else {

        showNotification("Jumlah produk diperbarui!");

    }

    saveCart();

    displayCart();

}


// ======================================
// HAPUS PRODUK
// ======================================

function removeProduct(index) {

    if (!cart[index]) return;

    const productName = cart[index].name;

    cart.splice(index, 1);

    saveCart();

    displayCart();

    showNotification(productName + " berhasil dihapus!");

}


// ======================================
// CHECKOUT
// ======================================

checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {

        showNotification("Keranjang masih kosong!");

        return;

    }

    showNotification("Fitur checkout segera hadir!");

});


// ======================================
// JALANKAN
// ======================================

displayCart();
