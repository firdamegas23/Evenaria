// For Form Input Create Event
const createEventForm = document.getElementById("createEventForm");
const successMessage = document.getElementById("successMessage");

createEventForm.addEventListener("submit", function (e) {
    // Prevent page refresh
    e.preventDefault();

    // Get existing events from LocalStorage
    const savedEvents = JSON.parse(localStorage.getItem("userEvents")) || [];

    // Create new event object
    const newEvent = {
        id: Date.now(),
        title: document.getElementById("eventTitle").value,
        category: document.getElementById("eventCategory").value,
        date: document.getElementById("eventDate").value,
        location: document.getElementById("eventLocation").value,
        price: document.getElementById("eventPrice").value,
        organizer: document.getElementById("eventOrganizer").value,
        image: document.getElementById("eventImage").value,
        description: document.getElementById("eventDescription").value,
    }

    // Add new event to the array
    savedEvents.push(newEvent);

    // Save events to LocalStorage
    localStorage.setItem("userEvents", JSON.stringify(savedEvents));

    // Show Success message
    successMessage.classList.remove("d-none");

    // Reset form
    createEventForm.reset();

    // Scroll to success message
    successMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});