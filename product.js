
// Saral Vibes product information from Flask

const API_URL = window.API_BASE_URL || "http://127.0.0.1:5000";


async function loadProduct() {

    try {

        let response = await fetch(API_URL + "/products");

        if (!response.ok) {
            throw new Error("Unable to fetch products from Flask");
        }

        let products = await response.json();

        console.log("Products received from Flask:", products);

        let urlParams = new URLSearchParams(window.location.search);
        let productId = Number(urlParams.get("id"));

        console.log("Selected Product ID:", productId);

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

            return;
        }


        // ADD TO CART

        let addToCartButton = document.querySelector("#addToCartButton");

        addToCartButton.addEventListener("click", function() {

            let cart = JSON.parse(localStorage.getItem("saralVibesCart")) || [];

            let existingProduct = cart.find(function(product) {
                return product.id === selectedProduct.id;
            });

            if (existingProduct) {
                existingProduct.quantity++;
            } else {
                cart.push({
                    ...selectedProduct,
                    quantity: 1
                });
            }

            localStorage.setItem("saralVibesCart", JSON.stringify(cart));

            alert(selectedProduct.name + " added to your cart!");

        });


        // ADD TO WISHLIST

        let addToWishlistButton = document.querySelector("#addToWishlistButton");

        addToWishlistButton.addEventListener("click", async function() {

            try {

                let response = await fetch(API_URL + "/wishlist", {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        product_id: selectedProduct.id
                    })
                });

                let data = await response.json();

                if (response.status === 401) {
                    alert("Please login first to add products to your wishlist.");
                    return;
                }

                if (!response.ok) {
                    alert(data.error || "Unable to add product to wishlist.");
                    return;
                }

                alert(data.message);

            } catch (error) {

                console.error("Wishlist error:", error);
                alert("Unable to connect to the server.");

            }

        });


        // LOAD CATEGORY-BASED RECOMMENDATIONS

        await loadRecommendations(selectedProduct.id);


        // LOAD IMAGE-BASED RECOMMENDATIONS

        await loadVisualRecommendations(selectedProduct.id);


    } catch (error) {

        console.error("Error loading products:", error);

        document.querySelector("#detailName").textContent = "Unable to Load Products";

        document.querySelector("#detailDescription").textContent =
            "Something went wrong while connecting to the server.";

    }

}


// CATEGORY-BASED RECOMMENDATION FUNCTION

async function loadRecommendations(productId) {

    try {

        let response = await fetch(
            API_URL + "/recommendations/" + productId
        );

        if (!response.ok) {
            throw new Error("Unable to fetch recommendations");
        }

        let data = await response.json();

        let recommendations = data.recommendations;

        let recommendationContainer =
            document.querySelector("#recommendations");

        if (!recommendationContainer) {
            console.error("Recommendations container not found");
            return;
        }

        recommendationContainer.innerHTML = "";

        if (recommendations.length === 0) {
            recommendationContainer.textContent = "No similar sarees available.";
            return;
        }

        recommendations.forEach(function(product) {

            let productCard = document.createElement("div");
            productCard.className = "product-card";

            let productImage = document.createElement("img");
            productImage.src = product.image;
            productImage.alt = product.name;

            let productName = document.createElement("h3");
            productName.textContent = product.name;

            let productPrice = document.createElement("p");
            productPrice.textContent =
                "₹" + product.price.toLocaleString("en-IN");

            let viewButton = document.createElement("button");
            viewButton.textContent = "View Product";

            viewButton.addEventListener("click", function() {
                window.location.href = "product.html?id=" + product.id;
            });

            productCard.appendChild(productImage);
            productCard.appendChild(productName);
            productCard.appendChild(productPrice);
            productCard.appendChild(viewButton);

            recommendationContainer.appendChild(productCard);

        });

    } catch (error) {

        console.error("Recommendation error:", error);

    }

}


// IMAGE-BASED RECOMMENDATION FUNCTION

async function loadVisualRecommendations(productId) {

    try {

        let response = await fetch(
            API_URL + "/visual-recommendations/" + productId
        );

        if (!response.ok) {
            throw new Error("Unable to fetch visual recommendations");
        }

        let data = await response.json();

        let recommendations = data.recommendations;

        let visualContainer =
            document.querySelector("#visualRecommendations");

        if (!visualContainer) {
            console.error("Visual recommendations container not found");
            return;
        }

        visualContainer.innerHTML = "";

        if (recommendations.length === 0) {
            visualContainer.textContent =
                "No visually similar sarees available.";
            return;
        }

        recommendations.forEach(function(product) {

            let productCard = document.createElement("div");
            productCard.className = "product-card";

            let productImage = document.createElement("img");
            productImage.src = product.image;
            productImage.alt = product.name;

            let productName = document.createElement("h3");
            productName.textContent = product.name;

            let similarityText = document.createElement("p");
            similarityText.textContent =
                "Visual similarity: " +
                (product.similarity * 100).toFixed(2) + "%";

            let viewButton = document.createElement("button");
            viewButton.textContent = "View Product";

            viewButton.addEventListener("click", function() {
                window.location.href = "product.html?id=" + product.id;
            });

            productCard.appendChild(productImage);
            productCard.appendChild(productName);
            productCard.appendChild(similarityText);
            productCard.appendChild(viewButton);

            visualContainer.appendChild(productCard);

        });

    } catch (error) {

        console.error("Visual recommendation error:", error);

    }

}


// CALL THE FUNCTION

loadProduct();

