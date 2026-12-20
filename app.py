from database import get_products, get_connection
from flask import Flask, request , session
from flask_cors import CORS
from werkzeug.security import generate_password_hash , check_password_hash
import sqlite3

app = Flask(__name__)
app.secret_key= "saral-vibes-development-key"
CORS(app, origins=["http://127.0.0.1:5500"], supports_credentials=True)


#homepage
@app.route("/")     #tell flask that we are adding url route, @:introduces a python decorator
def home():
    return "Welcome To Saral Backend!"

#productpage
@app.route("/products")
def get_product():
    return get_products()

@app.route("/signup", methods=["POST"])
def signup():
    data = request.get_json(silent=True) or {}

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if not isinstance(name, str) or not name.strip() or not isinstance(email, str) or not email.strip() or not isinstance(password, str) or not password:
        return {"error": "All fields are required"}, 400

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



@app.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}

    email = data.get("email")
    password = data.get("password")

    if not isinstance(email, str) or not email.strip() or not isinstance(password, str) or not password:
        return {"error": "Email and password are required"}, 400

    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "SELECT id, name, password FROM users WHERE email = ?",
            (email.strip(),)
        )

        user = cursor.fetchone()

        if user is None:
            return {"error": "Invalid email or password"}, 401

        if not check_password_hash(user[2], password):
            return {"error": "Invalid email or password"}, 401

        session["user_id"] = user[0]

        return {
            "message": "Login successful",
            "name": user[1]
        }, 200

    finally:
        connection.close()

@app.route("/logout", methods=["POST"])
def logout():
    session.clear()

    return {"message": "Logout successful"}, 200

@app.route("/profile", methods=["GET"])
def profile():
    if "user_id" not in session:
        return {"error": "Please login first"}, 401

    return {"message": "You are logged in"}, 200