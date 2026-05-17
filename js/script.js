// Responsive navigation
let menuButton = document.getElementById("menuButton");
let navLinks = document.getElementById("navLinks");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("show-menu");
    });
}

// Interactive service cards
let detailButtons = document.querySelectorAll(".details-button");

detailButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        let details = button.nextElementSibling;
        details.classList.toggle("show");

        if (details.classList.contains("show")) {
            button.textContent = "Hide Details";
        } else {
            button.textContent = "Show Details";
        }
    });
});

// Contact/Booking form validation
let bookingForm = document.getElementById("bookingForm");
let formMessage = document.getElementById("formMessage");

if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let fullName = document.getElementById("fullName");
        let email = document.getElementById("email");
        let phone = document.getElementById("phone");
        let service = document.getElementById("service");
        let requestType = document.getElementById("requestType");
        let message = document.getElementById("message");

        if (
            fullName.value.trim() === "" ||
            email.value.trim() === "" ||
            phone.value.trim() === "" ||
            service.value === "" ||
            requestType.value === "" ||
            message.value.trim() === ""
        ) {
            formMessage.textContent = "Please complete all required fields.";
            formMessage.className = "error";
            return;
        }

        if (!email.checkValidity()) {
            formMessage.textContent = "Please enter a valid email address.";
            formMessage.className = "error";
            return;
        }

        formMessage.textContent = "Thank you. Your request has been submitted successfully.";
        formMessage.className = "success";
        bookingForm.reset();
    });
}
