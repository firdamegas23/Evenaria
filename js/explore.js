// EXPLORE EVENTS DATA

const events = [
    {
        id: 1,
        title: "Kpop Noraebang",
        category: "Fandom",
        date: "2026-12-20",
        location: "Jakarta",
        price: "Free Entry",
        image: "./assets/images/event-1.jpg"
    },
    {
        id: 2,
        title: "Pottery & Painting Workshop",
        category: "Creative",
        date: "2026-12-17",
        location: "Bandung",
        price: "Rp. 75.000,-",
        image: "./assets/images/event-2.jpg"
    },
    {
        id: 3,
        title: "Night Music Fest",
        category: "Music",
        date: "2026-12-08",
        location: "Yogyakarta",
        price: "Rp. 125.000,-",
        image: "./assets/images/event-3.jpg"
    },
    {
        id: 4,
        title: "Sunday Color Run",
        category: "Community",
        date: "2026-12-28",
        location: "Jakarta",
        price: "Free Entry",
        image: "./assets/images/event-4.jpg"
    }, 
    {
        id: 5,
        title: "Crochet Your Life",
        category: "Creative",
        date: "2027-01-01",
        location: "Bogor",
        price: "Rp. 75.000,-",
        image: "./assets/images/event-5.jpg"
    }, 
    {
        id: 6,
        title: "Make Your Melody",
        category: "Music",
        date: "2026-12-30",
        location: "Bekasi",
        price: "Rp. 65.000,-",
        image: "./assets/images/event-6.jpg"
    }
];

// Get events input by users
const userEvents = JSON.parse(localStorage.getItem("userEvents")) || [];

// Combine default events and new event created by user
const allEvents = [...events, ...userEvents];

// Change format Date 
function formatDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

// Input in HTML Elements
const exploreContainer = document.getElementById("exploreEvents");
const searchInput = document.getElementById("searchEvent");
const categoryFilter = document.getElementById("filterCategory");
const eventCount = document.getElementById("eventCount");

// Get Category from URL
const urlParams = new URLSearchParams(window.location.search);
const selectedCategory = urlParams.get("category");

// Set Category Filter based on URL
if (selectedCategory) {
    categoryFilter.value = selectedCategory;
}


// DISPLAY EVENT
function displayEvents(data) {
    eventCount.textContent = `${data.length} Events`;

    if (data.length === 0) {
        exploreContainer.innerHTML = `
            <div class="no-events">
                <i class="bi bi-calendar-x"></i>

                <h4>No Events Found</h4>
                <p>
                    Sorry, we couldn't find any events. <br>
                    Try another keyword or category.
                </p>
            </div>
        `;
        return;
    }

    exploreContainer.innerHTML = data.map(event => {
        return `
            <div class="col-6 col-lg-3" data-aos="fade-up" data-aos-delay="150">
                <div class="explore-card">
                    <div class="explore-card-image">
                        <img src="${event.image}" alt="${event.title}">
                    </div>

                    <div class="explore-card-content">
                        <span class="explore-card-category">
                            ${event.category}
                        </span>

                        <h5 class="explore-card-title">${event.title}</h5>
                        <p class="explore-card-info">
                            <i class="bi bi-calendar3"></i>
                            ${formatDate(event.date)}
                        </p>
                        <p class="explore-card-info">
                            <i class="bi bi-geo-alt"></i>
                            ${event.location}
                        </p>

                        <div class="explore-card-footer">
                            <span class="explore-card-price">${event.price}</span>
                            <a class="explore-card-link" href="event-detail.html?id=${event.id}">
                                Details
                                <i class="bi bi-arrow-right"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}


// SEARCH & FILTER
function filterEvents() {
    const keyword = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredEvents = allEvents.filter(event => {
        const matchSearch = event.title.toLowerCase().includes(keyword);
        
        const matchCategory = selectedCategory === "All" || event.category === selectedCategory;
        
        return matchSearch && matchCategory;
    });
    displayEvents(filteredEvents);
}

// EVENT LISTENERS
searchInput.addEventListener("input", filterEvents);
categoryFilter.addEventListener("change", filterEvents);

// Initial Display
if (selectedCategory) {
    filterEvents();
} else {
    displayEvents(allEvents);
}


