const form = document.querySelector("form")
const emailInput = document.querySelector("#email"); // Ensure your input has id="email"
const container_1 = document.querySelector(".container");
const container_2 = document.querySelector(".container-2");

form.addEventListener('submit', (e) => {
    e.preventDefault(); 
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailPattern.test(emailInput.value)) {
        container_1.classList.add("space");
        container_2.classList.remove("space");
    } else {
        alert("Please enter a valid email address.");
    }
});