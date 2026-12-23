from flask import Flask, render_template, jsonify

app = Flask(__name__)

places = [
    {
        "id": 1,
        "name": "Belur",
        "category": "Heritage",
        "icon": "🏛️",
        "description": "Explore the beautiful Chennakeshava Temple and its intricate Hoysala carvings.",
        "location": "Chennakeshava Temple Belur"
    },
    {
        "id": 2,
        "name": "Halebidu",
        "category": "Heritage",
        "icon": "🛕",
        "description": "Discover the historic Hoysaleswara Temple and its remarkable stone sculptures.",
        "location": "Hoysaleswara Temple Halebidu"
    },
    {
        "id": 3,
        "name": "Shravanabelagola",
        "category": "Spiritual",
        "icon": "⛰️",
        "description": "Visit the famous monolithic Gomateshwara statue atop Vindhyagiri Hill.",
        "location": "Gomateshwara Shravanabelagola"
    },
    {
        "id": 4,
        "name": "Sakleshpur",
        "category": "Nature",
        "icon": "🌄",
        "description": "Enjoy green hills, coffee plantations and scenic Western Ghats landscapes.",
        "location": "Sakleshpur Karnataka"
    },
    {
        "id": 5,
        "name": "Manjarabad Fort",
        "category": "Heritage",
        "icon": "🏰",
        "description": "Explore a historic star-shaped fort with beautiful countryside views.",
        "location": "Manjarabad Fort"
    },
    {
        "id": 6,
        "name": "Gorur Dam",
        "category": "Nature",
        "icon": "🌊",
        "description": "Discover the scenic Hemavathi reservoir near Gorur.",
        "location": "Gorur Hemavathi Dam Hassan"
    }
]


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/places")
def get_places():
    return jsonify(places)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)