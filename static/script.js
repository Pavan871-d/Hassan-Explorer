let places = [];
let selectedCategory = "All";

const search = document.getElementById("search");
const cards = document.getElementById("cards");
const status = document.getElementById("status");
const buttons = document.querySelectorAll("[data-category]");


async function loadPlaces() {
    try {
        const response = await fetch("/api/places");

        if (!response.ok) {
            throw new Error("Unable to load places");
        }

        places = await response.json();

        displayPlaces();

    } catch (error) {
        status.textContent =
            "Could not load destinations. Please refresh the page.";
    }
}


function displayPlaces() {
    const query = search.value.trim().toLowerCase();

    const filtered = places.filter(place => {
        const matchesCategory =
            selectedCategory === "All" ||
            place.category === selectedCategory;

        const matchesSearch =
            `${place.name} ${place.category} ${place.description}`
                .toLowerCase()
                .includes(query);

        return matchesCategory && matchesSearch;
    });

    cards.replaceChildren();

    status.textContent = filtered.length
        ? `${filtered.length} destinations found`
        : "No destinations found. Try another search.";

    filtered.forEach(place => {
        const card = document.createElement("article");
        card.className = "card";

        const art = document.createElement("div");
        art.className = `card-art ${place.category}`;
        art.textContent = place.icon;

        const content = document.createElement("div");
        content.className = "card-content";

        const category = document.createElement("span");
        category.className = "category";
        category.textContent = place.category;

        const heading = document.createElement("h3");
        heading.textContent = place.name;

        const description = document.createElement("p");
        description.textContent = place.description;

        const map = document.createElement("a");
        map.className = "map-btn";
        map.textContent = "View on Google Maps ↗";
        map.href =
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(place.location);

        map.target = "_blank";
        map.rel = "noopener noreferrer";

        content.append(category, heading, description, map);
        card.append(art, content);
        cards.appendChild(card);
    });
}


buttons.forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;

        buttons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        displayPlaces();
    });
});


search.addEventListener("input", displayPlaces);

loadPlaces();
