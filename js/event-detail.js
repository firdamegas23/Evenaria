// EVENT DETAIL DATA

const events = [
    {
        id: 1,
        title: "Kpop Noraebang",
        category: "Fandom",
        date: "2026-12-20",
        location: "Jakarta",
        price: "Free Entry",
        image: "./assets/images/event-1.jpg",
        description: "Join us for a fun singing together",
        organizer: "Kpopers Indonesia"
    },

    {
        id: 2,
        title: "Pottery & Painting Workshop",
        category: "Creative",
        date: "2026-12-17",
        location: "Bandung",
        price: "Rp. 75.000,-",
        image: "./assets/images/event-2.jpg",
        description: "Explore your creativity through pottery and painting. This workshop is perfect for beginners who want to create something special.",
        organizer: "Creative Studio"
    },
    {
        id: 3,
        title: "Night Music Fest",
        category: "Music",
        date: "2026-12-08",
        location: "Yogyakarta",
        price: "Rp. 125.000,-",
        image: "./assets/images/event-3.jpg",
        description: "Enjoy an unforgettable night filled with soft music, local musicians and a cozy atmosphere.",
        organizer: "Musikaloka"
    },
    {
        id: 4,
        title: "Sunday Color Run",
        category: "Community",
        date: "2026-12-28",
        location: "Jakarta",
        price: "Free Entry",
        image: "./assets/images/event-4.jpg",
        description: "Experience joy and happiness in a healthy way",
        organizer: "FunRun"
    },
    {
        id: 5,
        title: "Crochet Your Life",
        category: "Creative",
        date: "2027-01-01",
        location: "Bogor",
        price: "Rp. 75.000,-",
        image: "./assets/images/event-5.jpg",
        description: "Experience the tranquility of crochet. Friendly for beginner",
        organizer: "Amigurumi Club"
    }, 
    {
        id: 6,
        title: "Make Your Melody",
        category: "Music",
        date: "2026-12-30",
        location: "Bekasi",
        price: "Rp. 65.000,-",
        image: "./assets/images/event-6.jpg",
        description: "Experience music the way your heart desires",
        organizer: "DoReMi"
    }
];

// Get events input by users
const userEvents = JSON.parse(localStorage.getItem("userEvents")) || [];

// Combine default events and event created by user
const allEvents = [...events, ...userEvents];

// Get Event ID from Url
const urlParams = new URLSearchParams(window.location.search);
const eventId = Number(urlParams.get("id"));

// Find event based on ID
const selectedEvent = allEvents.find(event => event.id === eventId);

// Change format Date 
function formatDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

// Display event detail
const eventDetail = document.getElementById("eventDetail");

if (selectedEvent) {
    eventDetail.innerHTML = `
        <div class="row g-5 align-items-start">
            <div class="col-lg-7">
                <img src="${selectedEvent.image}" alt="${selectedEvent.title}" class="event-detail-image">
            </div>

            <div class="col-lg-5">
                <span class="explore-card-category">
                    ${selectedEvent.category}
                </span>

                <h1 class="event-detail-title mt-3">${selectedEvent.title}</h1>
                <p class="event-detail-description">
                    ${selectedEvent.description}
                </p>

                <div class="event-info">
                    <p>
                        <i class="bi bi-calendar-event"></i>
                        ${formatDate(selectedEvent.date)}
                    </p>
                    <p>
                        <i class="bi bi-geo-alt"></i>
                        ${selectedEvent.location}
                    </p>
                    <p>
                        <i class="bi bi-ticket-perforated"></i>
                        ${selectedEvent.price}
                    </p>
                    <p>
                        <i class="bi bi-person"></i>
                        ${selectedEvent.organizer}
                    </p>
                </div>

                <button class="btn btn-custom-primary w-100 mt-3" disabled>
                    Registration Coming Soon
                </button>
            </div>
        </div>
    `;
} else {
    eventDetail.innerHTML = `
        <div class="text-center py-5">
            <h2>Oops! Event Not Found</h2>
            <p class="text-muted">
                Sorry, we couldn't find the event you're looking for.
            </p>
            <a class="btn btn-custom-primary" href="explore.html">
                Explore Events
            </a>
        </div>
    `;
}

// BACK BUTTON
const backButton = document.getElementById("backButton");

backButton.addEventListener("click", function(event) {
    event.preventDefault();

    if (document.referrer && new URL(document.referrer).origin === window.location.origin) {
        window.history.back();
    } else {
        window.location.href = "explore.html";
    }
});