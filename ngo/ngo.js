// NGO Data
const ngos = [
    {
        name: "Swasthya Shakti",
        category: "women",
        purpose: "Focused on maternal health, menstrual hygiene, and reproductive awareness among rural women.",
        contact: "+91 9437001122",
        mapLink: "https://goo.gl/maps/pX9j2T7t5pE2",
        website: "https://swasthyashakti.org",
        location: "Bhubaneswar, Odisha"
    },
    {
        name: "Arogya Odisha",
        category: "poor",
        purpose: "Provides free medical camps, mobile health units, and telemedicine for economically weaker sections.",
        contact: "+91 9778884422",
        mapLink: "https://goo.gl/maps/xFv6H4zZJzB2",
        website: "https://arogyaodisha.org",
        location: "Cuttack, Odisha"
    },
    {
        name: "Seva for Health",
        category: "poor",
        purpose: "Runs rural clinics and health awareness drives for malnutrition and sanitation in interior Odisha.",
        contact: "+91 9854112233",
        mapLink: "https://goo.gl/maps/MbP9j2R7a5q9",
        website: "https://sevahealthtrust.org",
        location: "Koraput, Odisha"
    },
    {
        name: "Jeevan Jyoti Foundation",
        category: "women",
        purpose: "Provides counselling and health rehabilitation for women survivors of abuse and trafficking.",
        contact: "+91 9001122334",
        mapLink: "https://goo.gl/maps/ds9vZ8A5QzB7",
        website: "https://jeevanjyotifoundation.in",
        location: "Puri, Odisha"
    },
    {
        name: "Mission Aarogya",
        category: "poor",
        purpose: "Community-driven healthcare NGO offering vaccination, TB awareness, and nutritional support.",
        contact: "+91 8899112233",
        mapLink: "https://goo.gl/maps/VzP8zM7r5Tt9",
        website: "https://missionaarogya.org",
        location: "Sambalpur, Odisha"
    }
];

// DOM Elements
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const carousel = document.getElementById("carousel");
const backBtn = document.getElementById("backBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Function to render NGO cards
function renderNGOs() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    carousel.innerHTML = "";

    ngos.forEach(ngo => {
        const textMatch = ngo.name.toLowerCase().includes(searchTerm) || ngo.purpose.toLowerCase().includes(searchTerm);
        const categoryMatch = selectedCategory === "all" || ngo.category === selectedCategory;

        if (textMatch && categoryMatch) {
            const card = document.createElement("div");
            card.className = "scheme-card";
            card.innerHTML = `
                <h2>${ngo.name}</h2>
                <p>${ngo.purpose}</p>
                <p><b>Contact:</b> ${ngo.contact}</p>
                <a href="${ngo.mapLink}" target="_blank">📍 View Map</a>
            `;

            card.addEventListener("click", () => {
                window.open(ngo.website, "_blank");
            });

            card.querySelector("a").addEventListener("click", e => e.stopPropagation());

            carousel.appendChild(card);
        }
    });
}

// Carousel buttons functionality (with infinite scroll)
prevBtn.addEventListener("click", () => {
    if (carousel.scrollLeft === 0) {
        carousel.scrollTo({
            left: carousel.scrollWidth,
            behavior: "smooth"
        });
    } else {
        carousel.scrollBy({
            left: -carousel.offsetWidth / 3,
            behavior: "smooth"
        });
    }
});

nextBtn.addEventListener("click", () => {
    const tolerance = 1;
    if (carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - tolerance) {
        carousel.scrollTo({
            left: 0,
            behavior: "smooth"
        });
    } else {
        carousel.scrollBy({
            left: carousel.offsetWidth / 3,
            behavior: "smooth"
        });
    }
});


// Search & filter events
searchInput.addEventListener("input", renderNGOs);
categoryFilter.addEventListener("change", renderNGOs);

// Back button
backBtn.addEventListener("click", () => {
    window.location.href = "../ChatPage/chatpage.html";
});

// Initial render
renderNGOs();