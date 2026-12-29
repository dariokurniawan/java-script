// Ambil data keranjang dari localStorage
let cart = JSON.parse(localStorage.getItem("shoplyCart")) || [];

const cartItems = document.getElementById("cartItems");
const totalItems = document.getElementById("totalItems");
const totalPrice = document.getElementById("totalPrice");


// SIMPAN KERANJANG
function saveCart() {
    localStorage.setItem("shoplyCart", JSON.stringify(cart));
}


// TAMPILKAN KERANJANG
function displayCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let quantityTotal = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h2>Keranjang masih kosong</h2>
                <p>Yuk, pilih produk favoritmu!</p>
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

                <img src="${product.image}" alt="${product.name}">

                <div class="cart-info">

                    <h3>${product.name}</h3>

                    <p>
                        Rp ${product.price.toLocaleString("id-ID")}
                    </p>

                    <div class="quantity">

                        <button onclick="changeQuantity(${index}, -1)">-</button>

                        <span>${product.quantity}</span>

                        <button onclick="changeQuantity(${index}, 1)">+</button>

                    </div>

                </div>

                <button class="remove-btn" onclick="removeProduct(${index})">
                    Hapus
                </button>

            </div>
        `;

    });

    totalItems.textContent = quantityTotal;

    totalPrice.textContent =
        "Rp " + total.toLocaleString("id-ID");

}


// UBAH JUMLAH PRODUK
function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    displayCart();

}


// HAPUS PRODUK
function removeProduct(index) {

    cart.splice(index, 1);

    saveCart();
    displayCart();

}


// CHECKOUT
document.getElementById("checkoutButton")
.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    alert("Fitur checkout akan segera dibuat!");

});


// JALANKAN
displayCart();
