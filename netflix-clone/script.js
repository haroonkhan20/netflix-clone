// FAQ accordion: one answer open at a time
const faqButtons = document.querySelectorAll(".faqbox");

faqButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const item = button.parentElement;
        const willOpen = !item.classList.contains("open");
        document.querySelectorAll(".faqitem").forEach((other) => {
            other.classList.remove("open");
            other.querySelector(".faqbox").setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
            item.classList.add("open");
            button.setAttribute("aria-expanded", "true");
        }
    });
});

// Email check on the "Get started" form (front end only: nothing is sent anywhere)
const form = document.getElementById("signup-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = form.email.value.trim();
    const looksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    message.className = looksValid ? "ok" : "error";
    message.textContent = looksValid
        ? "Thanks! This is a demo, so no account was created."
        : "Please enter a valid email address.";
});
