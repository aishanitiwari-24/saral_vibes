
const API_URL = window.API_BASE_URL || "http://127.0.0.1:5000";

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch(API_URL + "/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const result = await response.json();

        loginMessage.textContent = result.message || result.error;

        if (response.ok) {
            loginForm.reset();
        }

    } catch (error) {
        loginMessage.textContent = "Unable to connect to server.";
    }
});