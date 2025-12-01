
const menuButton = document.getElementById("menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuButton.innerHTML = navLinks.classList.contains("open") ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.innerHTML = "☰";
    });
});


const contactForm = document.getElementById("contact-form-id");
const toast = document.getElementById("toast");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!name || !email) {
        showToast("Please fill required fields!", "error");
        return;
    }

    contactForm.reset();
    showToast("Message Sent Successfully!", "success");
});

function showToast(message, type) {
    toast.textContent = message;

    if (type === "error") {
        toast.style.backgroundColor = "#f44336";
    } else {
        toast.style.backgroundColor = "#0af"; 

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}
