// ===============================
// PRODUCTS DATA
// ===============================

const products = [
{
id:1,
name:"Premium White Shirt",
category:"shirt",
price:45,
rating:5,
image:"https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600"
},

{
id:2,
name:"Black T-Shirt",
category:"tshirt",
price:25,
rating:4,
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
},

{
id:3,
name:"Luxury Jacket",
category:"jacket",
price:95,
rating:5,
image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
},

{
id:4,
name:"Formal Suit",
category:"suit",
price:150,
rating:5,
image:"https://images.unsplash.com/photo-1593032465171-8bd4f6cf2e0c?w=600"
},

{
id:5,
name:"Leather Shoes",
category:"shoes",
price:85,
rating:4,
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
},

{
id:6,
name:"Classic Watch",
category:"accessories",
price:120,
rating:5,
image:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600"
},

{
id:7,
name:"Blue Casual Shirt",
category:"shirt",
price:40,
rating:4,
image:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600"
},

{
id:8,
name:"Denim Jacket",
category:"jacket",
price:90,
rating:5,
image:"https://images.unsplash.com/photo-1548883354-94bcfe321cbb?w=600"
}
];

// ===============================
// SELECT ELEMENTS
// ===============================

const productContainer =
document.getElementById("productContainer");

const cartCount =
document.getElementById("cart-count");

const cartItems =
document.getElementById("cartItems");

const cartTotal =
document.getElementById("cartTotal");

const cartModal =
document.getElementById("cartModal");

const cartBtn =
document.getElementById("cartBtn");

const closeCart =
document.getElementById("closeCart");

const categoryFilter =
document.getElementById("categoryFilter");

const sortProducts =
document.getElementById("sortProducts");

// ===============================
// CART STORAGE
// ===============================

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

// ===============================
// DISPLAY PRODUCTS
// ===============================

function displayProducts(items){

productContainer.innerHTML = "";

items.forEach(product=>{

let stars = "";

for(let i=0;i<product.rating;i++){
stars += "⭐";
}

productContainer.innerHTML += `
<div class="product-card">

<img src="${product.image}" alt="${product.name}">

<div class="product-info">

<h3>${product.name}</h3>

<div class="price">
$${product.price}
</div>

<div class="rating">
${stars}
</div>

<button
class="add-cart"
onclick="addToCart(${product.id})">
Add To Cart
</button>

</div>

</div>
`;

});

}

// ===============================
// ADD TO CART
// ===============================

function addToCart(id){

const product =
products.find(item => item.id === id);

const existing =
cart.find(item => item.id === id);

if(existing){

existing.quantity++;

}else{

cart.push({
...product,
quantity:1
});

}

saveCart();
updateCart();

}

// ===============================
// REMOVE ITEM
// ===============================

function removeItem(id){

cart =
cart.filter(item => item.id !== id);

saveCart();
updateCart();

}

// ===============================
// SAVE CART
// ===============================

function saveCart(){

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

}

// ===============================
// UPDATE CART
// ===============================

function updateCart(){

cartItems.innerHTML = "";

let total = 0;
let count = 0;

cart.forEach(item=>{

total += item.price * item.quantity;

count += item.quantity;

cartItems.innerHTML += `

<div style="
display:flex;
gap:10px;
margin-bottom:15px;
border-bottom:1px solid #ddd;
padding-bottom:10px;
">

<img
src="${item.image}"
width="70"
height="70"
style="object-fit:cover;border-radius:10px;">

<div>

<h4>${item.name}</h4>

<p>
$${item.price}
</p>

<p>
Qty: ${item.quantity}
</p>

<button
onclick="removeItem(${item.id})"
style="
background:red;
color:white;
border:none;
padding:6px 10px;
cursor:pointer;
border-radius:5px;
">

Remove

</button>

</div>

</div>

`;

});

cartCount.textContent = count;
cartTotal.textContent = total.toFixed(2);

}

// ===============================
// FILTER PRODUCTS
// ===============================

categoryFilter.addEventListener(
"change",
filterAndSort
);

// ===============================
// SORT PRODUCTS
// ===============================

sortProducts.addEventListener(
"change",
filterAndSort
);

// ===============================
// FILTER & SORT
// ===============================

function filterAndSort(){

let filtered = [...products];

const category =
categoryFilter.value;

const sort =
sortProducts.value;

// Category Filter

if(category !== "all"){

filtered =
filtered.filter(
item =>
item.category === category
);

}

// Sorting

if(sort === "low-high"){

filtered.sort(
(a,b)=>a.price-b.price
);

}

if(sort === "high-low"){

filtered.sort(
(a,b)=>b.price-a.price
);

}

if(sort === "newest"){

filtered.sort(
(a,b)=>b.id-a.id
);

}

displayProducts(filtered);

}

// ===============================
// OPEN CART
// ===============================

cartBtn.addEventListener(
"click",
()=>{

cartModal.classList.add("active");

}
);

// ===============================
// CLOSE CART
// ===============================

closeCart.addEventListener(
"click",
()=>{

cartModal.classList.remove("active");

}
);

// ===============================
// CLOSE WHEN CLICK OUTSIDE
// ===============================

window.addEventListener(
"click",
(e)=>{

if(e.target === cartModal){

cartModal.classList.remove("active");

}

}
);

// ===============================
// INITIAL LOAD
// ===============================

displayProducts(products);

updateCart();