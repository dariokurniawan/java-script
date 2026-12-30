/* =================================
   SHOPLY - HOME JAVASCRIPT
================================= */


/* =================================
   1. DATA PRODUK
================================= */

const products = [
    {
        id: 1,
        name: "Wireless Headphone",
        price: 150000,
        category: "Elektronik",
        image: "https://placehold.co/300x200?text=Headphone"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 250000,
        category: "Elektronik",
        image: "https://placehold.co/300x200?text=Smart+Watch"
    },
    {
        id: 3,
        name: "Backpack",
        price: 120000,
        category: "Fashion",
        image: "https://placehold.co/300x200?text=Backpack"
    },
    {
        id: 4,
        name: "Keyboard",
        price: 180000,
        category: "Elektronik",
        image: "https://placehold.co/300x200?text=Keyboard"
    },
    {
        id: 5,
        name: "Snack Box",
        price: 25000,
        category: "Makanan",
        image: "https://placehold.co/300x200?text=Snack"
    },
    {
        id: 6,
        name: "Wristband",
        price: 30000,
        category: "Aksesoris",
        image: "https://placehold.co/300x200?text=Wristband"
    },
    {
        id: 7,
        name: "Wireless Headphone",
        price: 250000,
        category: "Elektronik",
        image: "https://placehold.co/300x200?text=Headphone"
    },
    {
        id: 8,
        name: "Smart Watch",
        price: 350000,
        category: "Elektronik",
        image: "https://placehold.co/300x200?text=Smart+Watch"
    },
    {
        id: 9,
        name: "Wireless Mouse",
        price: 85000,
        category: "Elektronik",
        image: "https://placehold.co/300x200?text=Wireless+Mouse"
    },
    {
        id: 10,
        name: "Mechanical Keyboard",
        price: 450000,
        category: "Elektronik",
        image: "https://placehold.co/300x200?text=Keyboard"
    },
    {
        id: 11,
        name: "Digital Camera",
        price: 1200000,
        category: "Elektronik",
        image: "https://placehold.co/300x200?text=Camera"
    },
    {
        id: 12,
        name: "Bluetooth Speaker",
        price: 180000,
        category: "Elektronik",
        image: "https://placehold.co/300x200?text=Speaker"
    },
    {
        id: 13,
        name: "Sneakers",
        price: 320000,
        category: "Fashion",
        image: "https://placehold.co/300x200?text=Sneakers"
    },
    {
        id: 14,
        name: "Hoodie",
        price: 175000,
        category: "Fashion",
        image: "https://placehold.co/300x200?text=Hoodie"
    },
    {
        id: 15,
        name: "Sunglasses",
        price: 95000,
        category: "Fashion",
        image: "https://placehold.co/300x200?text=Sunglasses"
    },
    {
        id: 16,
        name: "Backpack",
        price: 200000,
        category: "Fashion",
        image: "https://placehold.co/300x200?text=Backpack"
    },
    {
        id: 17,
        name: "Denim Jacket",
        price: 280000,
        category: "Fashion",
        image: "https://placehold.co/300x200?text=Denim+Jacket"
    },
    {
        id: 18,
        name: "Casual T-Shirt",
        price: 85000,
        category: "Fashion",
        image: "https://placehold.co/300x200?text=T-Shirt"
    },
    {
        id: 19,
        name: "Perfume",
        price: 150000,
        category: "Aksesoris",
        image: "https://placehold.co/300x200?text=Perfume"
    },
    {
        id: 20,
        name: "Necklace",
        price: 110000,
        category: "Aksesoris",
        image: "https://placehold.co/300x200?text=Necklace"
    },
    {
        id: 21,
        name: "Ring",
        price: 75000,
        category: "Aksesoris",
        image: "https://placehold.co/300x200?text=Ring"
    },
    {
        id: 22,
        name: "Leather Wallet",
        price: 85000,
        category: "Aksesoris",
        image: "https://placehold.co/300x200?text=Wallet"
    },
    {
        id: 23,
        name: "Bracelet",
        price: 50000,
        category: "Aksesoris",
        image: "https://placehold.co/300x200?text=Bracelet"
    },
    {
        id: 24,
        name: "Chocolate Box",
        price: 45000,
        category: "Makanan",
        image: "https://placehold.co/300x200?text=Chocolate"
    },
    {
        id: 25,
        name: "Donuts",
        price: 30000,
        category: "Makanan",
        image: "https://placehold.co/300x200?text=Donuts"
    },
    {
        id: 26,
        name: "Cookies",
        price: 35000,
        category: "Makanan",
        image: "https://placehold.co/300x200?text=Cookies"
    },
    {
        id: 27,
        name: "Coffee",
        price: 25000,
        category: "Makanan",
        image: "https://placehold.co/300x200?text=Coffee"
    },
    {
        id: 28,
        name: "Burger",
        price: 45000,
        category: "Makanan",
        image: "https://placehold.co/300x200?text=Burger"
    },
    {
        id: 29,
        name: "Pizza",
        price: 75000,
        category: "Makanan",
        image: "https://placehold.co/300x200?text=Pizza"
    },
    {
        id: 30,
        name: "Milk Tea",
        price: 22000,
        category: "Makanan",
        image: "https://placehold.co/300x200?text=Milk+Tea"
    }
];


/* =================================
   2. VARIABEL
================================= */

let cart = [];

let selectedCategory = "Semua";

const productList = document.getElementById("productList");


/* =================================
   3. MENAMPILKAN PRODUK
================================= */

function displayProducts(data) {

    productList.innerHTML = "";

    if (data.length === 0) {

        productList.innerHTML = "<p>Produk tidak ditemukan.</p>";
        return;

    }

    data.forEach(function(product) {

        productList.innerHTML += `

            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p>Rp ${product.price.toLocaleString("id-ID")}</p>

                <small>${product.category}</small>

                <br><br>

                <button onclick="addToCart(${product.id})">
                    Tambah ke Keranjang
                </button>

            </div>

        `;

    });

}

/* =================================
   4. NAVBAR
================================= */

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const menu = link.textContent.trim();

        if (menu.includes("Keranjang")) {

            window.location.href = "Keranjang.html";
            return;

        }

        event.preventDefault();

        if (menu.includes("Home")) {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }

        else if (menu.includes("Produk")) {

            document.querySelector(".products").scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

/* =================================
   5. HERO BUTTON
================================= */

const heroButton = document.querySelector(".hero button");

heroButton.addEventListener("click", function() {

    document.querySelector(".products").scrollIntoView({
        behavior: "smooth"
    });

});


/* =================================
   6. KATEGORI
================================= */

const categoryButtons = document.querySelectorAll(
    ".category-list button"
);

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.textContent.trim();

        let filteredProducts;

        if (selectedCategory === "Semua") {

            filteredProducts = products;

        } else {

            filteredProducts = products.filter(function(product) {

                return product.category === selectedCategory;

            });

        }

        displayProducts(filteredProducts);

        categoryButtons.forEach(function(btn) {

            btn.style.background = "white";
            btn.style.color = "#333";

        });

        button.style.background = "#6554e8";
        button.style.color = "white";

    });

});



/* =================================
   7. SEARCH PRODUCT
================================= */

const searchButton = document.querySelector(".search-box button");
const searchInput = document.querySelector(".search-box input");

function searchProduct() {

    const keyword = searchInput.value.toLowerCase().trim();

    // Jika pencarian kosong
    if (keyword === "") {
        displayProducts(products);
        return;
    }

    // Filter produk
    const result = products.filter(function(product) {

        return (
            product.name.toLowerCase().includes(keyword) ||
            product.category.toLowerCase().includes(keyword)
        );

    });

    // Tampilkan hasil pencarian
    displayProducts(result);

    // Scroll ke produk
    document.querySelector(".products").scrollIntoView({
        behavior: "smooth"
    });

}

// Klik tombol cari
searchButton.addEventListener("click", searchProduct);

// Tekan Enter untuk mencari
searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchProduct();
    }

});

// ======================================
// NOTIFIKASI KERANJANG
// ======================================

let notificationTimer;

function showCartNotification() {

    const notification = document.getElementById(
        "cartNotification"
    );

    notification.classList.add("show");

    clearTimeout(notificationTimer);

    notificationTimer = setTimeout(function() {
        notification.classList.remove("show");
    }, 2000);

}


// ======================================
// TAMBAHKAN PRODUK KE KERANJANG
// ======================================

function addToCart(id) {

    const product = products.find(function(item) {
        return item.id === id;
    });

    if (!product) {
        return;
    }

    let cart = JSON.parse(
        localStorage.getItem("shoplyCart")
    ) || [];

    const existingProduct = cart.find(function(item) {
        return item.id === id;
    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    localStorage.setItem(
        "shoplyCart",
        JSON.stringify(cart)
    );

    updateCartCount();

    showCartNotification();

}


/* =================================
   10. JALANKAN WEBSITE
================================= */

displayProducts(products);

console.log("SHOPLY berhasil dijalankan!");


/* =================================
  11.  UPDATE JUMLAH KERANJANG
================================= */

function updateCartCount() {

    let cart = JSON.parse(localStorage.getItem("shoplyCart")) || [];

    let total = 0;

    cart.forEach(function(product) {
        total += product.quantity;
    });

    document.getElementById("cartCount").textContent = total;
}

