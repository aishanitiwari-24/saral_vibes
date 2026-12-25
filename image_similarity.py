
import os
import sqlite3
import math
from PIL import Image


def get_image_histogram(image_path):
    """Generate a normalized RGB colour histogram."""

    image = Image.open(image_path).convert("RGB")
    image = image.resize((100, 100))

    histogram = image.histogram()

    total = sum(histogram)

    return [value / total for value in histogram]


def calculate_similarity(histogram1, histogram2):
    """Calculate cosine similarity between two histograms."""

    dot_product = sum(
        a * b for a, b in zip(histogram1, histogram2)
    )

    magnitude1 = math.sqrt(sum(a * a for a in histogram1))
    magnitude2 = math.sqrt(sum(b * b for b in histogram2))

    if magnitude1 == 0 or magnitude2 == 0:
        return 0

    return dot_product / (magnitude1 * magnitude2)


def get_similar_images(product_id, limit=3):
    """Find visually similar products using colour histograms."""

    connection = sqlite3.connect("saral_vibes.db")
    connection.row_factory = sqlite3.Row

    products = connection.execute(
        "SELECT id, name, image FROM products"
    ).fetchall()

    connection.close()

    selected_product = next(
        (product for product in products if product["id"] == product_id),
        None
    )

    if selected_product is None:
        return None

    base_path = os.path.dirname(os.path.abspath(__file__))

    selected_image = os.path.join(
        base_path, selected_product["image"]
    )

    if not os.path.exists(selected_image):
        return []

    selected_histogram = get_image_histogram(selected_image)

    similarities = []

    for product in products:

        if product["id"] == product_id:
            continue

        image_path = os.path.join(base_path, product["image"])

        if not os.path.exists(image_path):
            continue

        try:
            histogram = get_image_histogram(image_path)

            score = calculate_similarity(
                selected_histogram,
                histogram
            )

            similarities.append({
                "id": product["id"],
                "name": product["name"],
                "image": product["image"],
                "similarity": round(score, 4)
            })

        except (OSError, ValueError):
            continue

    similarities.sort(
        key=lambda item: item["similarity"],
        reverse=True
    )

    return similarities[:limit]
