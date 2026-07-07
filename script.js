// ===============================
// Login
// ===============================

function loginUser() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username !== "" && password !== "") {
        alert("Login Successful!");
        window.location.href = "dashboard.html";
    } else {
        alert("Please enter Username and Password.");
    }
}


// ===============================
// Register
// ===============================

function registerUser() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (name !== "" && email !== "" && password !== "") {
        alert("Registration Successful!");
        window.location.href = "login.html";
    } else {
        alert("Please fill all fields.");
    }
}


// ===============================
// SOS Button
// ===============================

function sendSOS() {

    alert("🚨 Emergency Alert Sent Successfully!");

}


// ===============================
// Incident Report
// ===============================

function submitReport() {

    alert("Incident Report Submitted Successfully!");

}


// ===============================
// Contact Form
// ===============================

function sendMessage() {

    alert("Your message has been sent.");

}


// ===============================
// Profile
// ===============================

function editProfile() {

    alert("Profile Edit Option");

}

function logout() {

    alert("Logged Out Successfully!");

    window.location.href = "login.html";

}


// ===============================
// Dashboard Buttons
// ===============================

function openSafety() {

    window.location.href = "monitor.html";

}

function openSOS() {

    window.location.href = "sos.html";

}

function openReport() {

    window.location.href = "incident.html";

}

function openNotification() {

    window.location.href = "notification.html";

}

function openProfile() {

    window.location.href = "profile.html";

}

function openContact() {

    window.location.href = "contact.html";

}