const products = [
    {
         name: "Wireless Headphone",
         price: 150000,
         image: "https://placehold.co/300x200?text=Headphone"
    },
    {
         name: "Smart Watch",
         price: 250000,
         image: "https://placehold.co/300x200?text=Smart+Watch"
    },
    {
         name: "Backpack",
         price: 120000,
         image: "https://placehold.co/300x200?text=Backpack"
    },
    {
         name: "Keyboard",
         price: 180000,
         image: "https://placehold.co/300x200?text=Keyboard"
    }
];

const productList = document.getElementById("productList");

products.forEach(function(product) {
     productList.innerHTML += `
         <div class="product-card">

         <img src="${product.image}" alt="${product.name}">

         <h3>${product.name}</h3>

         <p>Rp ${product.price.toLocaleString("id-ID")}</p>

         </div>
     `;

});
