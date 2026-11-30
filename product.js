// Saral Vibes product information

let products = [

    {
        id: 1,
        name: "Pink Silk Saree",
        price: 2499,
        image: "images/pink-saree.jpg",
        description: "Authentic Banarasi Collection"
    },

    {
        id: 2,
        name: "Blue Banarasi Saree",
        price: 3499,
        image: "images/blue-saree.jpg",
        description: "Elegant traditional collection"
    },

    {
        id: 3,
        name: "Red Bridal Saree",
        price: 4999,
        image: "images/red-saree.jpg",
        description: "Beautiful Traditional Bridal Collection"
    },

    {
        id: 4,
        name: "Yellow Cotton Saree",
        price: 1999,
        image: "images/yellow-saree.jpg",
        description: "Elegant and comfortable cotton collection"
    }

];

console.log(products);

// Get the selected product ID from the URL

let urlParams = new URLSearchParams(window.location.search);

let productId = Number(urlParams.get("id"));

console.log("Selected Product ID:", productId);


// Find the selected saree

let selectedProduct = products.find(function(product) {
    return product.id === productId;
});

console.log("Selected Product:", selectedProduct);


if (selectedProduct) {

    document.querySelector("#detailName").textContent = selectedProduct.name;

    document.querySelector("#detailPrice").textContent =
        "₹" + selectedProduct.price.toLocaleString("en-IN");

    document.querySelector("#detailImage").src = selectedProduct.image;

    document.querySelector("#detailDescription").textContent =
        selectedProduct.description;

} else {

    document.querySelector("#detailName").textContent = "Product Not Found";

    document.querySelector("#detailPrice").textContent = "";

    document.querySelector("#detailDescription").textContent =
        "Sorry, the saree you are looking for is not available.";

    document.querySelector("#detailImage").style.display = "none";

}