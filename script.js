document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if(name && email && message) {
        document.getElementById("formResponse").textContent = `Thank you, ${name}. Your message has been received!`;
        document.getElementById("contactForm").reset();
    } else {
        document.getElementById("formResponse").textContent = "Please fill in all the fields.";
    }
});