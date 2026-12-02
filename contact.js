// =====================================
// FOOD FLOW - CONTACT PAGE JAVASCRIPT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    const name = document.getElementById("contactName");
    const email = document.getElementById("contactEmail");
    const subject = document.getElementById("contactSubject");
    const message = document.getElementById("contactMessage");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const userName = name.value.trim();
        const userEmail = email.value.trim();
        const userSubject = subject.value.trim();
        const userMessage = message.value.trim();

        // Name validation
        if (userName === "") {
            alert("Please enter your name!");
            name.focus();
            return;
        }

        // Email validation
        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(userEmail)) {
            alert("Please enter a valid email address!");
            email.focus();
            return;
        }

        // Subject validation
        if (userSubject === "") {
            alert("Please enter your subject!");
            subject.focus();
            return;
        }

        // Message validation
        if (userMessage.length < 10) {
            alert("Message must contain at least 10 characters!");
            message.focus();
            return;
        }

        // Success message
        alert(
            "Thank you, " + userName +
            "! Your message has been submitted successfully."
        );

        // Reset form
        contactForm.reset();

    });

});