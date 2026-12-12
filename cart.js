
// Get the cart section from HTML
let cartItems = document.querySelector("#cartItems");

// Retrieve saved cart products
let cart = JSON.parse(localStorage.getItem("saralVibesCart")) || [];


// Calculate the total price of all products
let total = 0;

cart.forEach(function(product) {
    total = total + (product.price * product.quantity);
});

// Display the calculated total
document.querySelector("#cartTotal").textContent =
    "Total: ₹" + total.toLocaleString("en-IN");


// Display a message if the cart is empty
if (cart.length === 0) {

    cartItems.textContent = "Your cart is empty.";

} else {

    // Display each product
    cart.forEach(function(product) {

        let productDiv = document.createElement("div");

        let productName = document.createElement("h3");
        productName.textContent = product.name;

        let productImage = document.createElement("img");
        productImage.src = product.image;
        productImage.alt = product.name;
        productImage.width = 150;

        let productPrice = document.createElement("p");
        productPrice.textContent =
            "Price: ₹" + product.price.toLocaleString("en-IN");

        let productQuantity = document.createElement("p");
        productQuantity.textContent =
            "Quantity: " + product.quantity;

        productDiv.appendChild(productImage);
        productDiv.appendChild(productName);
        productDiv.appendChild(productPrice);
        productDiv.appendChild(productQuantity);

        cartItems.appendChild(productDiv);

    });

}
// Select the Clear Cart button
let clearCartButton = document.querySelector("#clearCartButton");

// Handle the button click
clearCartButton.addEventListener("click", function() {

    localStorage.removeItem("saralVibesCart");

    location.reload();

});