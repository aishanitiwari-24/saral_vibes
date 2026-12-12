from flask import Flask
from flask_cors import CORS

app = Flask(__name__)

CORS(app, origins=["http://127.0.0.1:5500"])

#list of products using dictonary which is used by flask to convert it into json for contacting it with the frontend using response.json
products = [
    {
        "id": 1,
        "name": "Pink Silk Saree",
        "category": ["silk", "banarasi"],
        "price": 2499,
        "image": "images/pink-saree.jpg",
        "description": "Authentic Banarasi Collection",
        "stock": 3
    },
    {
        "id": 2,
        "name": "Blue Banarasi Saree",
        "category": ["banarasi"],
        "price": 3499,
        "image": "images/blue-saree.jpg",
        "description": "Elegant traditional collection",
        "stock": 5
    },
    {
        "id": 3,
        "name": "Red Bridal Saree",
        "category": ["bridal"],
        "price": 4999,
        "image": "images/red-saree.jpg",
        "description": "Beautiful Traditional Bridal Collection",
        "stock": 2
    },
    {
        "id": 4,
        "name": "Yellow Cotton Saree",
        "category": ["cotton"],
        "price": 1999,
        "image": "images/yellow-saree.jpg",
        "description": "Elegant and comfortable cotton collection",
        "stock": 4
    }
]

#homepage
@app.route("/")     #tell flask that we are adding url route, @:introduces a python decorator
def home():
    return "Welcome To Saral Backend!"

#productpage
@app.route("/products")
def get_product():
    return products
