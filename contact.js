const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get form values
    const fullname = document.getElementById("fullname").value.trim();
    const number = document.getElementById("number").value.trim();
    const email = document.getElementById("email").value.trim();
    const query = document.getElementById("query").value;
    const words = document.getElementById("words").value.trim();

    // Check empty fields
    if (!fullname || !number || !email || !query || !words) {
        alert("Please fill in all the fields.");
        return;
    }

    // Validate phone number
    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(number)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Display confirmation
    alert("Your form has been validated successfully! Submission service is not connected yet.");

    // Reset form
    contactForm.reset();

});