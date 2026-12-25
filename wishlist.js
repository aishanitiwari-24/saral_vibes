
// Shared Flask API URL

const API_URL = window.API_BASE_URL || "http://127.0.0.1:5000";


// Load logged-in customer's wishlist

async function loadWishlist() {

    let wishlistContainer = document.querySelector("#wishlistItems");

    try {

        // Request wishlist data from Flask

        let response = await fetch(API_URL + "/wishlist", {
            method: "GET",
            credentials: "include"
        });

        let data = await response.json();

        // Check whether customer is logged in

        if (response.status === 401) {
            wishlistContainer.textContent =
                "Please login to view your wishlist.";
            return;
        }

        if (!response.ok) {
            throw new Error(data.error || "Unable to load wishlist");
        }

        // Check whether wishlist is empty

        if (data.wishlist.length === 0) {
            wishlistContainer.textContent = "Your wishlist is empty.";
            return;
        }

        // Clear loading message

        wishlistContainer.innerHTML = "";

        // Display each saved product

        data.wishlist.forEach(function(product) {

            let productCard = document.createElement("div");
            productCard.className = "wishlist-card";

            let productImage = document.createElement("img");
            productImage.src = product.image;
            productImage.alt = product.name;

            let productName = document.createElement("h3");
            productName.textContent = product.name;

            let productPrice = document.createElement("p");
            productPrice.textContent =
                "₹" + product.price.toLocaleString("en-IN");

            let productDescription = document.createElement("p");
            productDescription.textContent = product.description;

            let removeButton = document.createElement("button");
            removeButton.textContent = "Remove from Wishlist";

            removeButton.addEventListener("click", async function() {

                try {

                    let response = await fetch(API_URL + "/wishlist", {
                        method: "DELETE",
                        credentials: "include",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            product_id: product.id
                        })
                    });

                    let data = await response.json();

                    if (!response.ok) {
                        alert(data.error || "Unable to remove product");
                        return;
                    }

                    alert(data.message);
                    loadWishlist();

                } catch (error) {

                    console.error("Remove wishlist error:", error);

                }

            });

            productCard.appendChild(productImage);
            productCard.appendChild(productName);
            productCard.appendChild(productPrice);
            productCard.appendChild(productDescription);
            productCard.appendChild(removeButton);

            wishlistContainer.appendChild(productCard);

        });

    } catch (error) {

        console.error("Wishlist error:", error);

        wishlistContainer.textContent =
            "Something went wrong while loading your wishlist.";

    }

}


// Call the function

loadWishlist();

