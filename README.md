
# SARAL VIBES

An online saree shopping platform focused on bringing beautiful traditional Banarasi sarees to customers across India.

## About the Project

Saral Vibes is a web-based e-commerce project developed to showcase and sell sarees online. It provides customers with an interactive shopping experience, including product browsing, cart management, wishlists and product recommendations.

## Features

- Responsive homepage and product collection.
- Product search, category filtering and sorting.
- Individual product details.
- Customer signup and login.
- Shopping cart management.
- Wishlist management.
- Content-based product recommendations.
- Image-based visual recommendations.
- Admin dashboard.
- SQLite database integration.
- Responsive mobile-friendly design.

## Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Python
- Flask
- Flask-CORS

**Database**
- SQLite

**Image Processing**
- Pillow (PIL)

## Project Structure

- `index.html` – Homepage
- `style.css` – Website styling and responsive design
- `script.js` – Homepage functionality
- `product.html` – Product details page
- `product.js` – Product display and recommendations
- `cart.html` – Shopping cart page
- `cart.js` – Cart functionality
- `wishlist.html` – Wishlist page
- `wishlist.js` – Wishlist functionality
- `signup.html` – Customer registration
- `signup.js` – Signup functionality
- `login.html` – Customer login
- `login.js` – Login functionality
- `admin.html` – Admin dashboard page
- `admin.js` – Admin dashboard functionality
- `app.py` – Flask backend and API routes
- `database.py` – Database operations
- `image_similarity.py` – Image similarity calculations
- `saral_vibes.db` – SQLite database
- `images/` – Product images

## How to Run

1. Clone or download this repository.
2. Install the required Python packages:

   `py -m pip install flask flask-cors pillow`

3. Start the Flask backend:

   `py -m flask --app app run --debug`

4. Open the frontend using VS Code Live Server.
5. Explore the Saral Vibes website.

## Future Scope

- Advanced AI/ML-based product recommendations.
- Virtual saree try-on experience.
- Improved visual similarity using advanced image-processing and machine-learning techniques.
- Online payment integration.
- Order tracking and management.

## Project Goal

To make traditional saree shopping more accessible through a simple, user-friendly online platform.
