from database import get_products
from flask import Flask
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app, origins=["http://127.0.0.1:5500"])


#homepage
@app.route("/")     #tell flask that we are adding url route, @:introduces a python decorator
def home():
    return "Welcome To Saral Backend!"

#productpage
@app.route("/products")
def get_product():
    return get_products()
