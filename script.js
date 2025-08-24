// Daftar harga diamond
const products = [
  { name: "3 Diamond", price: "Rp1.100" },
  { name: "5 Diamond", price: "Rp1.600" },
  { name: "10 Diamond", price: "Rp3.000" },
  { name: "12 Diamond", price: "Rp3.600" },
  { name: "14 Diamond", price: "Rp4.000" },
  { name: "18 Diamond", price: "Rp5.000" },
  { name: "19 Diamond", price: "Rp5.381" },
  { name: "28 Diamond", price: "Rp8.000" },
  { name: "36 Diamond", price: "Rp10.000" },
  { name: "44 Diamond", price: "Rp12.000" },
  { name: "59 Diamond", price: "Rp16.000" },
  { name: "85 Diamond", price: "Rp22.604" },
  { name: "88 Diamond", price: "Rp23.450" },
  { name: "110 Diamond", price: "Rp29.948" }
];

// Ambil container
const container = document.getElementById("product-list");

// Generate produk otomatis
products.forEach(product => {
  const div = document.createElement("div");
  div.classList.add("product");
  div.innerHTML = `
    <span>${product.name} - ${product.price}</span>
    <button>Beli</button>
  `;
  container.appendChild(div);
});