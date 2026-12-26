
const API_URL = window.API_BASE_URL || "http://127.0.0.1:5000";

const signupForm = document.getElementById("signupForm");
const signupMessage = document.getElementById("signupMessage");

signupForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    try {
        const response = await fetch(API_URL + "/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        });

        const result = await response.json();

        signupMessage.textContent = result.message || result.error;

        if (response.ok) {
            signupForm.reset();
        }

    } catch (error) {
        signupMessage.textContent = "Unable to connect to server.";
    }
});


