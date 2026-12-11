// Login form
let loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    // Stop page from refreshing
    event.preventDefault();

    // Get user input
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let message = document.getElementById("loginMessage");

    // Correct login details
    let correctEmail = "truerize@gmail.com";
    let correctPassword = "Truerize102";

    // Check login
    if (email === correctEmail && password === correctPassword) {

        message.textContent = "Login successful!";
        message.style.color = "green";

        // Save login status
        localStorage.setItem("isLoggedIn", "true");

        // Go to shopping page
        setTimeout(function() {
            window.location.href = "shop.html";
        }, 1000);

    } else {

        message.textContent = "Invalid email or password!";
        message.style.color = "red";
    }

});