const productForm = document.getElementById("productForm");
const productId = document.getElementById("productId");
const productName = document.getElementById("productName");
const productCategory = document.getElementById("productCategory");
const productPrice = document.getElementById("productPrice");
const productImage = document.getElementById("productImage");
const productDescription = document.getElementById("productDescription");
const productStock = document.getElementById("productStock");

const saveProductButton = document.getElementById("saveProductButton");
const cancelEditButton = document.getElementById("cancelEditButton");
const adminMessage = document.getElementById("adminMessage");
const adminProductList = document.getElementById("adminProductList");

const API_URL = window.API_BASE_URL || "http://127.0.0.1:5000";

async function loadAdminProducts() {
    try {
        const response = await fetch(`${API_URL}/admin/products`, {
            credentials: "include"
        });

        const data = await response.json();

        if (!response.ok) {
            adminMessage.textContent = data.error || "Unable to load products.";
            return;
        }

        displayAdminProducts(data);

    } catch (error) {
        adminMessage.textContent = "Unable to connect to the server.";
    }
}

function displayAdminProducts(products) {
    adminProductList.innerHTML = "";

    products.forEach(product => {
        const productCard = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = `Price: ₹${product.price}`;

        const stock = document.createElement("p");
        stock.textContent = `Stock: ${product.stock}`;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit Product";
        editButton.addEventListener("click", () => {
            editProduct(product);
        });

        productCard.appendChild(name);
        productCard.appendChild(price);
        productCard.appendChild(stock);
        productCard.appendChild(editButton);

        adminProductList.appendChild(productCard);
    });
}

function editProduct(product) {
    productId.value = product.id;
    productName.value = product.name;
    productCategory.value = product.category.join(",");
    productPrice.value = product.price;
    productImage.value = product.image;
    productDescription.value = product.description;
    productStock.value = product.stock;

    saveProductButton.textContent = "Update Product";
    adminMessage.textContent = "Editing selected product.";
}

function resetProductForm() {
    productForm.reset();
    productId.value = "";
    saveProductButton.textContent = "Add Product";
    adminMessage.textContent = "";
}

cancelEditButton.addEventListener("click", resetProductForm);

productForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const productData = {
        name: productName.value.trim(),
        category: productCategory.value.trim(),
        price: Number(productPrice.value),
        image: productImage.value.trim(),
        description: productDescription.value.trim(),
        stock: Number(productStock.value)
    };

    const id = productId.value;

    const url = id
        ? `${API_URL}/admin/products/${id}`
        : `${API_URL}/admin/products`;

    const method = id ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(productData)
        });

        const data = await response.json();

        if (!response.ok) {
            adminMessage.textContent = data.error || "Something went wrong.";
            return;
        }

        resetProductForm();
        adminMessage.textContent = data.message;
        loadAdminProducts();

    } catch (error) {
        adminMessage.textContent = "Unable to connect to the server.";
    }
});

loadAdminProducts();


