// POPULAR EVENT DATA

const events = [
    {
        id: 1,
        title: "Kpop Noraebang",
        category: "Fandom",
        date: "20 December 2026",
        location: "Jakarta",
        price: "Free Entry",
        image: "./assets/images/event-1.jpg"
    },

    {
        id: 2,
        title: "Pottery & Painting Workshop",
        category: "Creative",
        date: "17 December 2026",
        location: "Bandung",
        price: "Rp. 75.000,-",
        image: "./assets/images/event-2.jpg"
    },

    {
        id: 3,
        title: "Night Music Fest",
        category: "Music",
        date: "8 December 2026",
        location: "Yogyakarta",
        price: "Rp. 125.000,-",
        image: "./assets/images/event-3.jpg"
    },

    {
        id: 4,
        title: "Sunday Color Run",
        category: "Community",
        date: "28 Desember 2026",
        location: "Jakarta",
        price: "Free Entry",
        image: "./assets/images/event-4.jpg"
    }
];

// Display Popular Events
const popularContainer = document.getElementById("popularEvents");

function displayEvents() {
    popularContainer.innerHTML = events.map(event => {
        return `
            <div class="col-lg-6 col-lg-3" data-aos="fade-up" data-aos-delay="150">
                <div class="event-card">
                    <!-- Event Poster -->
                    <div class="event-poster">
                        <img src="${event.image}" alt="${event.title}">
                        <span class="event-category-badge">
                            ${event.category}
                        </span>
                    </div>

                    <!-- Event Poster -->
                    <div class="event-content">
                        <div class="event-date">
                            <i class="bi bi-calendar3 me-1"></i>
                            ${event.date}
                        </div>

                        <h5 class="event-title">${event.title}</h5>
                        <p class="event-info">
                            <i class="bi bi-geo-alt"></i>
                            ${event.location}
                        </p>

                        <!-- Event Footer -->
                        <div class="event-footer">
                            <span class="event-price">
                                ${event.price}
                            </span>
                            <a class="event-detail-link" href="event-detail.html?id=${event.id}">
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

// Display events when page Loads
displayEvents();


// UPCOMING EVENTS DATA
const upcomingEvents = [
    {
        id: 1,
        title: "Kpop Noraebang",
        category: "Fandom",
        day: "20",
        month: "DEC",
        year: 2026,
        location: "Jakarta",
        image: "./assets/images/event-1.jpg"
    },
    {
        id: 4,
        title: "Sunday Color Run",
        category: "Community",
        day: "28",
        month: "DEC",
        year: 2026,
        location: "Jakarta",
        image: "./assets/images/event-4.jpg"
    },
    {
        id: 5,
        title: "Crochet Your Life",
        category: "Creative",
        day: "1",
        month: "JAN",
        year: 2027,
        location: "Bogor",
        image: "./assets/images/event-5.jpg"
    },
    {
        id: 6,
        title: "Make Your Melody",
        category: "Music",
        day: "30",
        month: "DEC",
        year: 2026,
        location: "Bekasi",
        image: "./assets/images/event-6.jpg"
    }
];

// DISPLAY UPCOMING EVENTS
const upcomingContainer = document.getElementById("upcomingEvents");

function displayUpcomingEvents() {
    upcomingContainer.innerHTML = upcomingEvents.map(event => {
        return `
            <div class="col-12 col-xl-4" data-aos="fade-up" data-aos-delay="150">
                <div class="upcoming-card">
                    <!-- Event Image -->
                    <div class="upcoming-image">
                        <img src="${event.image}" alt="${event.title}">

                        <!-- Event Image -->
                        <div class="upcoming-date">
                            <span class="day">${event.day}</span>
                            <span class="month">${event.month} ${event.year}</span>
                        </div>
                    </div>

                    <!-- Event Content -->
                    <div class="upcoming-content">
                        <span class="upcoming-category">${event.category}</span>
                        <h5 class="upcoming-title">${event.title}</h5>
                        <p class="upcoming-info">
                            <i class="bi bi-geo-alt"></i>
                            ${event.location}
                        <p>
                        <a class="upcoming-detail" href="event-detail.html?id=${event.id}">
                            View Details
                            <i class="bi bi-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

// Display Upcoming Events
displayUpcomingEvents();
 