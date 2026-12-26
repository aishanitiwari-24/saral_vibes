from database import (
    get_products,
    get_connection,
    get_wishlist,
    add_product,
    update_product,
    get_recommendations
)

from image_similarity import get_similar_images

from flask import Flask, request, session
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
import sqlite3
from functools import wraps
import os


app = Flask(__name__)
app.secret_key = os.environ.get("FLASK_SECRET_KEY")

# Session cookie settings
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "None"
app.config["SESSION_COOKIE_SECURE"] = True

# CORS configuration
CORS(
    app,
    origins=[
        "http://127.0.0.1:5500",
        "https://saral-vibes-frontend.onrender.com"
    ],
    supports_credentials=True
)


# LOGIN REQUIRED DECORATOR
def login_required(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        if "user_id" not in session:
            return {"error": "Please login first"}, 401

        return function(*args, **kwargs)

    return wrapper


# ADMIN REQUIRED DECORATOR
def admin_required(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        if "user_id" not in session:
            return {"error": "Please login first"}, 401

        if session.get("role") != "admin":
            return {"error": "Admin access required"}, 403

        return function(*args, **kwargs)

    return wrapper


# HOMEPAGE
@app.route("/")
def home():
    return "Welcome To Saral Backend!"


# PRODUCT PAGE
@app.route("/products")
def get_product():
    return get_products()


# PRODUCT RECOMMENDATIONS
@app.route("/recommendations/<int:product_id>")
def product_recommendations(product_id):
    recommendations = get_recommendations(product_id)

    if recommendations is None:
        return {"error": "Product not found"}, 404

    return {"recommendations": recommendations}, 200


# VISUAL SIMILARITY RECOMMENDATIONS
@app.route("/visual-recommendations/<int:product_id>")
def visual_recommendations(product_id):
    recommendations = get_similar_images(product_id)

    if recommendations is None:
        return {"error": "Product not found"}, 404

    return {"recommendations": recommendations}, 200


# ADMIN: VIEW ALL PRODUCTS
@app.route("/admin/products", methods=["GET"])
@admin_required
def admin_get_products():
    return get_products(), 200


# ADMIN: ADD PRODUCT
@app.route("/admin/products", methods=["POST"])
@admin_required
def create_product():
    data = request.get_json(silent=True) or {}

    name = data.get("name")
    category = data.get("category")
    price = data.get("price")
    image = data.get("image")
    description = data.get("description")
    stock = data.get("stock")

    if not isinstance(name, str) or not name.strip():
        return {"error": "Product name is required"}, 400

    if not isinstance(category, str) or not category.strip():
        return {"error": "Category is required"}, 400

    if not isinstance(image, str) or not image.strip():
        return {"error": "Image path is required"}, 400

    if not isinstance(description, str) or not description.strip():
        return {"error": "Description is required"}, 400

    if type(price) is not int or price <= 0:
        return {"error": "Valid price is required"}, 400

    if type(stock) is not int or stock < 0:
        return {"error": "Valid stock quantity is required"}, 400

    product_id = add_product(
        name.strip(),
        category.strip(),
        price,
        image.strip(),
        description.strip(),
        stock
    )

    return {
        "message": "Product added successfully",
        "product_id": product_id
    }, 201


# ADMIN: EDIT PRODUCT
@app.route("/admin/products/<int:product_id>", methods=["PUT"])
@admin_required
def edit_product(product_id):
    data = request.get_json(silent=True) or {}

    name = data.get("name")
    category = data.get("category")
    price = data.get("price")
    image = data.get("image")
    description = data.get("description")
    stock = data.get("stock")

    if not isinstance(name, str) or not name.strip():
        return {"error": "Product name is required"}, 400

    if not isinstance(category, str) or not category.strip():
        return {"error": "Category is required"}, 400

    if not isinstance(image, str) or not image.strip():
        return {"error": "Image path is required"}, 400

    if not isinstance(description, str) or not description.strip():
        return {"error": "Description is required"}, 400

    if type(price) is not int or price <= 0:
        return {"error": "Valid price is required"}, 400

    if type(stock) is not int or stock < 0:
        return {"error": "Valid stock quantity is required"}, 400

    updated = update_product(
        product_id,
        name.strip(),
        category.strip(),
        price,
        image.strip(),
        description.strip(),
        stock
    )

    if updated == 0:
        return {"error": "Product not found"}, 404

    return {"message": "Product updated successfully"}, 200


# SIGNUP
@app.route("/signup", methods=["POST"])
def signup():
    data = request.get_json(silent=True) or {}

    name = data.get("name")
    email = data.get("email", "")
    password = data.get("password")

    if (
        not isinstance(name, str) or not name.strip()
        or not isinstance(email, str) or not email.strip()
        or not isinstance(password, str) or not password
    ):
        return {"error": "All fields are required"}, 400

    name = name.strip()
    email = email.strip().lower()

    hashed_password = generate_password_hash(password)

    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute("""
            INSERT INTO users (name, email, password)
            VALUES (?, ?, ?)
        """, (name, email, hashed_password))

        connection.commit()

        return {"message": "Account created successfully"}, 201

    except sqlite3.IntegrityError:
        return {"error": "Email already registered"}, 409

    finally:
        connection.close()


# LOGIN
@app.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}

    email = data.get("email", "")
    password = data.get("password")

    if (
        not isinstance(email, str) or not email.strip()
        or not isinstance(password, str) or not password
    ):
        return {"error": "Email and password are required"}, 400

    email = email.strip().lower()

    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "SELECT id, name, password, role FROM users WHERE email = ?",
            (email,)
        )

        user = cursor.fetchone()

        if user is None:
            return {"error": "Invalid email or password"}, 401

        if not check_password_hash(user[2], password):
            return {"error": "Invalid email or password"}, 401

        session["user_id"] = user[0]
        session["role"] = user[3]

        return {
            "message": "Login successful",
            "name": user[1]
        }, 200

    finally:
        connection.close()


# LOGOUT
@app.route("/logout", methods=["POST"])
def logout():
    session.clear()

    return {"message": "Logout successful"}, 200


# PROFILE
@app.route("/profile", methods=["GET"])
@login_required
def profile():
    return {"message": "You are logged in"}, 200


# CHECK WISHLIST USER
@app.route("/check-wishlist-user", methods=["GET"])
@login_required
def check_wishlist_user():

    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "SELECT id FROM users WHERE id = ?",
            (session["user_id"],)
        )

        user_exists = cursor.fetchone() is not None

        return {
            "session_user_id": session["user_id"],
            "user_exists": user_exists
        }, 200

    finally:
        connection.close()


# GET WISHLIST
@app.route("/wishlist", methods=["GET"])
@login_required
def wishlist():
    user_id = session["user_id"]
    saved_items = get_wishlist(user_id)

    return {
        "wishlist": saved_items
    }, 200


# ADD TO WISHLIST
@app.route("/wishlist", methods=["POST"])
@login_required
def add_to_wishlist():
    data = request.get_json(silent=True) or {}
    product_id = data.get("product_id")

    if not isinstance(product_id, int) or isinstance(product_id, bool):
        return {"error": "Valid product ID is required"}, 400

    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "SELECT id FROM products WHERE id = ?",
            (product_id,)
        )

        if cursor.fetchone() is None:
            return {"error": "Product not found"}, 404

        cursor.execute("""
            INSERT OR IGNORE INTO wishlist (user_id, product_id)
            VALUES (?, ?)
        """, (session["user_id"], product_id))

        connection.commit()

        if cursor.rowcount == 0:
            return {"message": "Product already in wishlist"}, 200

        return {"message": "Product added to wishlist"}, 201

    finally:
        connection.close()


# REMOVE FROM WISHLIST
@app.route("/wishlist", methods=["DELETE"])
@login_required
def remove_from_wishlist():
    data = request.get_json(silent=True) or {}
    product_id = data.get("product_id")

    if not isinstance(product_id, int) or isinstance(product_id, bool):
        return {"error": "Valid product ID is required"}, 400

    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute("""
            DELETE FROM wishlist
            WHERE user_id = ? AND product_id = ?
        """, (session["user_id"], product_id))

        connection.commit()

        if cursor.rowcount == 0:
            return {"error": "Product not found in wishlist"}, 404

        return {"message": "Product removed from wishlist"}, 200

    finally:
        connection.close()


if __name__ == "__main__":
    app.run(debug=True)
