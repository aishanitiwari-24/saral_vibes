import sqlite3


def get_connection():
    connection = sqlite3.connect("saral_vibes.db")
    return connection


def create_table():
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            price INTEGER NOT NULL,
            image TEXT NOT NULL,
            description TEXT NOT NULL,
            stock INTEGER NOT NULL
        )
    """)

    connection.commit()
    connection.close()


def insert_products():
    connection = get_connection()
    cursor = connection.cursor()
    cursor.executemany("""
    INSERT OR IGNORE INTO products
    (id, name, category, price, image, description, stock)
    VALUES (?, ?, ?, ?, ?, ?, ?)
""", [
    (1, "Pink Silk Saree", "silk,banarasi", 2499,
     "images/pink-saree.jpg", "Authentic Banarasi Collection", 3),

    (2, "Blue Banarasi Saree", "banarasi", 3499,
     "images/blue-saree.jpg", "Elegant traditional collection", 5),

    (3, "Red Bridal Saree", "bridal", 4999,
     "images/red-saree.jpg", "Beautiful Traditional Bridal Collection", 2),

    (4, "Yellow Cotton Saree", "cotton", 1999,
     "images/yellow-saree.jpg", "Elegant and comfortable cotton collection", 4)
])
    connection.commit()
    connection.close()

def get_products():
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("SELECT * FROM products")
    results = cursor.fetchall()

    products = []

    for row in results:
        product = {
            "id": row[0],
            "name": row[1],
            "category": row[2].split(","),
            "price": row[3],
            "image": row[4],
            "description": row[5],
            "stock": row[6]
        }

        products.append(product)

    connection.close()

    return products


def create_users_table():
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL
        )
    """)

    connection.commit()
    connection.close()

if __name__ == "__main__":
    create_table()
    insert_products()
    products = get_products()
    print(products)
    create_users_table()