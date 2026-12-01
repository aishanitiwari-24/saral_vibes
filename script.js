console.log("Welcome to Saral Vibes!");
let brandName = "Saral Vibes";

console.log(brandName);

let sareePrice = 2499;

console.log(sareePrice);

const businessLocation="Banaras";
console.log(businessLocation);

let isAvailable=true;
let customerName=null;

console.log(isAvailable);
console.log(customerName);

let pinkSaree= 2499;
let blueSaree= 3499;

let totalPrice= pinkSaree+blueSaree;

console.log(totalPrice);

sareePrice=2499;

console.log(sareePrice>2000);
console.log(sareePrice<3000);
console.log(sareePrice==2499);
console.log(sareePrice!=3499);

console.log(2499 == "2499");
console.log(2499 === "2499");

let sareeAvailable = true;
let customerBudget = 3000;
let sareeCost = 2499;

console.log(sareeAvailable && sareeCost < customerBudget);
console.log(sareeAvailable || sareeCost > customerBudget);
console.log(!sareeAvailable);

let stockAvailable = false;

if(stockAvailable){
    console.log("Saree is in stock!");
}
else{
    console.log("Saree is out of stock!");
}
let sareeStock = 8;

if (sareeStock > 10) {
    console.log("Saree is in stock!");
} else if (sareeStock > 0) {
    console.log("Only a few pieces left!");
} else {
    console.log("Saree is out of stock!");
}
let stockCount = 1;

while (stockCount <= 3) {
    console.log("Saree stock:", stockCount);
    stockCount++;
}


function welcomeCustomer(customerName){
    console.log("Welcome to Saral Vibes,"+ customerName +"!");

}
welcomeCustomer("Aisha");
welcomeCustomer("Rishi");
welcomeCustomer("Aarna");


function calculateTotal(price1, price2) {
    return price1 + price2;
}

let cartTotal = calculateTotal(2499, 3499);

console.log(cartTotal);

//interaction with html page..

let heroHeading = document.querySelector(".hero h2");

console.log(heroHeading);

heroHeading.textContent = "Welcome to Saral Vibes!";

// making the button respond to click

let exploreButton= document.querySelector("#exploreButton");

exploreButton.addEventListener("click", function(){
    document.querySelector("#collection").scrollIntoView({
        behavior:"smooth"
    });
});

// ye saare product card ko access krne k liye
let allProducts = document.querySelectorAll(".product-card");
console.log(allProducts);

//count
console.log("Total products:",allProducts.length);

// extract first card product
let firstProduct =allProducts[0];
console.log(firstProduct);

let productName= firstProduct.querySelector("h3").textContent;
let productPrice= firstProduct.querySelector("h4").textContent;

console.log(productName);
console.log(productPrice);

allProducts.forEach(function(product){
    let name= product.querySelector("h3").textContent;
    let price=product.querySelector("h4").textContent;

    console.log(name,"-",price);
});

let firstProductDescription = allProducts[0].querySelector("p");
firstProductDescription.textContent = "Authentic Banarasi Collection";

let detailButtons = document.querySelectorAll(".product-card button");
console.log("Total detail buttons:", detailButtons.length);

//view detail

detailButtons.forEach(function(button, index) {

    button.addEventListener("click", function(event) {

        event.stopPropagation();

        allProducts.forEach(function(product) {
            product.classList.remove("selected-product");
        });

        let selectedProduct = allProducts[index];

        selectedProduct.classList.add("selected-product");

        let selectedName = selectedProduct.querySelector("h3").textContent;

        window.location.href = "product.html?id=" + (index + 1);

    });

});

//toggle button

allProducts.forEach(function(product) {

    product.addEventListener("click", function() {

        if (product.classList.contains("selected-product")) {

            product.classList.remove("selected-product");

        } else {

            allProducts.forEach(function(card) {
                card.classList.remove("selected-product");
            });

            product.classList.add("selected-product");

        }

    });

});

// Saree Search Functionality


let searchInput = document.querySelector("#searchInput");
let productCards = document.querySelectorAll(".product-card");
let noResultsMessage = document.querySelector("#noResults");
let categoryFilter = document.querySelector("#categoryFilter");

function filterProducts() {

    let searchText = searchInput.value.toLowerCase();
    let selectedCategory = categoryFilter.value;
    let matchingProducts = 0;

    productCards.forEach(function(card) {

        let productName = card.querySelector("h3").textContent.toLowerCase();
        let productCategories = card.dataset.category.split(" ");

        let matchesSearch = productName.includes(searchText);

        let matchesCategory =
            selectedCategory === "all" ||
            productCategories.includes(selectedCategory);

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
            matchingProducts++;
        } else {
            card.style.display = "none";
        }

    });

    if (matchingProducts === 0) {
        noResultsMessage.style.display = "block";
    } else {
        noResultsMessage.style.display = "none";
    }
}

searchInput.addEventListener("input", filterProducts);

categoryFilter.addEventListener("change", filterProducts);


// Saree Price Sorting

let sortFilter = document.querySelector("#sortFilter");

// Save the original product order
let originalProductOrder = Array.from(productCards);

// Function to get the numerical price of a saree
function getProductPrice(card) {

    let priceText = card.querySelector("h4").textContent;

    return Number(priceText.replace(/[^\d]/g, ""));
}

// Function to sort products
function sortProducts() {

    let sortedProducts = [...originalProductOrder];

    let selectedSort = sortFilter.value;

    if (selectedSort === "low-to-high") {

        sortedProducts.sort(function(a, b) {
            return getProductPrice(a) - getProductPrice(b);
        });

    } else if (selectedSort === "high-to-low") {

        sortedProducts.sort(function(a, b) {
            return getProductPrice(b) - getProductPrice(a);
        });

    }

    let productContainer = document.querySelector(".product-container");

    sortedProducts.forEach(function(product) {
        productContainer.appendChild(product);
    });

}

// Listen for sorting selection
sortFilter.addEventListener("change", sortProducts);

