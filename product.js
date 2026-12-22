
// Saral Vibes product information from Flask

async function loadProduct() {

    try {

        // Send a request to Flask
        let response = await fetch("http://127.0.0.1:5000/products");

        // Check whether the response was successful
        if (!response.ok) {
            throw new Error("Unable to fetch products from Flask");
        }

        // Convert JSON response into JavaScript data
        let products = await response.json();

        console.log("Products received from Flask:", products);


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

            return;
        }


        // Add selected saree to cart

        let addToCartButton = document.querySelector("#addToCartButton");

        addToCartButton.addEventListener("click", function() {

            let cart = JSON.parse(localStorage.getItem("saralVibesCart")) || [];

            // Check whether this saree is already in the cart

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

                // Add selected saree to account wishlist

        let addToWishlistButton = document.querySelector("#addToWishlistButton");

        addToWishlistButton.addEventListener("click", async function() {

            try {

                let response = await fetch("http://127.0.0.1:5000/wishlist", {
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

    } catch (error) {

        console.error("Error loading products:", error);

        document.querySelector("#detailName").textContent = "Unable to Load Products";

        document.querySelector("#detailDescription").textContent =
            "Something went wrong while connecting to the server.";

    }

}


// Call the function

loadProduct();
