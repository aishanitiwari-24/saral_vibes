
import sqlite3


def get_connection():
    connection = sqlite3.connect("saral_vibes.db")
    connection.execute("PRAGMA foreign_keys = ON")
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


def add_product(name, category, price, image, description, stock):
    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute("""
            INSERT INTO products
            (name, category, price, image, description, stock)
            VALUES (?, ?, ?, ?, ?, ?)
        """, (name, category, price, image, description, stock))

        connection.commit()
        return cursor.lastrowid

    finally:
        connection.close()


def update_product(product_id, name, category, price, image, description, stock):
    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute("""
            UPDATE products
            SET name = ?,
                category = ?,
                price = ?,
                image = ?,
                description = ?,
                stock = ?
            WHERE id = ?
        """, (
            name,
            category,
            price,
            image,
            description,
            stock,
            product_id
        ))

        connection.commit()
        return cursor.rowcount

    finally:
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


def get_wishlist(user_id):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        SELECT products.id, products.name, products.price,
               products.image, products.description
        FROM wishlist
        JOIN products ON wishlist.product_id = products.id
        WHERE wishlist.user_id = ?
    """, (user_id,))

    results = cursor.fetchall()
    connection.close()

    wishlist = []

    for row in results:
        wishlist.append({
            "id": row[0],
            "name": row[1],
            "price": row[2],
            "image": row[3],
            "description": row[4]
        })

    return wishlist


def create_users_table():
    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password TEXT NOT NULL
            )
        """)

        cursor.execute("PRAGMA table_info(users)")
        columns = [row[1] for row in cursor.fetchall()]

        if "role" not in columns:
            cursor.execute("""
                ALTER TABLE users
                ADD COLUMN role TEXT NOT NULL DEFAULT 'customer'
            """)

        connection.commit()

    finally:
        connection.close()


def create_wishlist_table():
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS wishlist (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users(id),
            FOREIGN KEY (product_id) REFERENCES products(id),
            UNIQUE(user_id, product_id)
        )
    """)

    connection.commit()
    connection.close()


def get_recommendations(product_id):
    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "SELECT category FROM products WHERE id = ?",
            (product_id,)
        )

        selected_product = cursor.fetchone()

        if selected_product is None:
            return None

        selected_categories = {
            category.strip().lower()
            for category in selected_product[0].split(",")
            if category.strip()
        }

        cursor.execute("""
            SELECT id, name, category, price, image, description, stock
            FROM products
            WHERE id != ?
            ORDER BY id
        """, (product_id,))

        results = cursor.fetchall()
        recommendations = []

        for row in results:
            product_categories = {
                category.strip().lower()
                for category in row[2].split(",")
                if category.strip()
            }

            common_categories = selected_categories & product_categories
            union_categories = selected_categories | product_categories

            if common_categories and union_categories:
                similarity_score = (
                    len(common_categories) / len(union_categories)
                )

                recommendations.append({
                    "id": row[0],
                    "name": row[1],
                    "category": row[2].split(","),
                    "price": row[3],
                    "image": row[4],
                    "description": row[5],
                    "stock": row[6],
                    "score": similarity_score
                })

        recommendations.sort(
            key=lambda product: product["score"],
            reverse=True
        )

        for product in recommendations:
            del product["score"]

        return recommendations

    finally:
        connection.close()


if __name__ == "__main__":
    create_table()
    insert_products()
    products = get_products()
    print(products)
    create_users_table()
    create_wishlist_table()
