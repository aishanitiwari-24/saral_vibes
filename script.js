
const API_URL = window.API_BASE_URL || "http://127.0.0.1:5000";

console.log("Welcome to Saral Vibes!");
let brandName = "Saral Vibes";

console.log(brandName);

let sareePrice = 2499;

console.log(sareePrice);

const businessLocation = "Banaras";
console.log(businessLocation);

let isAvailable = true;
let customerName = null;

console.log(isAvailable);
console.log(customerName);

let pinkSaree = 2499;
let blueSaree = 3499;

let totalPrice = pinkSaree + blueSaree;

console.log(totalPrice);

sareePrice = 2499;

console.log(sareePrice > 2000);
console.log(sareePrice < 3000);
console.log(sareePrice == 2499);
console.log(sareePrice != 3499);

console.log(2499 == "2499");
console.log(2499 === "2499");

let sareeAvailable = true;
let customerBudget = 3000;
let sareeCost = 2499;

console.log(sareeAvailable && sareeCost < customerBudget);
console.log(sareeAvailable || sareeCost > customerBudget);
console.log(!sareeAvailable);

let stockAvailable = false;

if (stockAvailable) {
    console.log("Saree is in stock!");
} else {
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


function welcomeCustomer(customerName) {
    console.log("Welcome to Saral Vibes," + customerName + "!");
}

welcomeCustomer("Aisha");
welcomeCustomer("Rishi");
welcomeCustomer("Aarna");


function calculateTotal(price1, price2) {
    return price1 + price2;
}

let cartTotal = calculateTotal(2499, 3499);

console.log(cartTotal);


// INTERACTION WITH HTML PAGE

let heroHeading = document.querySelector(".hero h2");

console.log(heroHeading);

heroHeading.textContent = "Welcome to Saral Vibes!";


// MAKING THE BUTTON RESPOND TO CLICK

let exploreButton = document.querySelector("#exploreButton");

exploreButton.addEventListener("click", function() {
    document.querySelector("#collection").scrollIntoView({
        behavior: "smooth"
    });
});


function setupProductFeatures() {

    // Select all dynamically created product cards

    let allProducts = document.querySelectorAll(".product-card");

    // Card selection functionality

    allProducts.forEach(function(product) {

        product.addEventListener("click", function() {

            allProducts.forEach(function(card) {
                card.classList.remove("selected-product");
            });

            product.classList.add("selected-product");

        });

    });


    // Search and category filtering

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


    // Price sorting

    let sortFilter = document.querySelector("#sortFilter");

    let originalProductOrder = Array.from(productCards);

    function getProductPrice(card) {

        let priceText = card.querySelector("h4").textContent;

        return Number(priceText.replace(/[^\d]/g, ""));

    }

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


    sortFilter.addEventListener("change", sortProducts);

}


// CONNECTING IT TO HTML DYNAMICALLY

function displayProducts(products) {

    let productContainer = document.querySelector("#productContainer");

    productContainer.innerHTML = "";

    products.forEach(function(product) {

        let card = document.createElement("div");
        card.classList.add("product-card");

        card.dataset.category = product.category.join(" ");

        let image = document.createElement("img");
        image.setAttribute("src", product.image);
        image.setAttribute("alt", product.name);
        card.appendChild(image);

        let heading = document.createElement("h3");
        heading.textContent = product.name;
        card.appendChild(heading);

        let description = document.createElement("p");
        description.textContent = product.description;
        card.appendChild(description);

        let price = document.createElement("h4");
        price.textContent = "₹" + product.price;
        card.appendChild(price);

        let button = document.createElement("button");
        button.textContent = "View Details";

        button.addEventListener("click", function() {
            window.location.href = "product.html?id=" + product.id;
        });

        card.appendChild(button);

        productContainer.appendChild(card);

    });

}


async function loadProducts() {

    try {

        let response = await fetch(API_URL + "/products");

        if (!response.ok) {
            throw new Error("Unable to load products!");
        }

        let products = await response.json();

        displayProducts(products);

        setupProductFeatures();

    } catch (error) {

        console.log(error.message);

    }

}


loadProducts();
