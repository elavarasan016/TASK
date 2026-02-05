// Check session when page loads
window.onload = function () {
    let user = sessionStorage.getItem("user");

    if (user !== null) {
        showDashboard(user);
    }
};

function login() {
    let username = document.getElementById("username").value;

    if (username === "") {
        alert("Please enter username");
        return;
    }

    // Store username in sessionStorage
    sessionStorage.setItem("user", username);

    showDashboard(username);
}

function showDashboard(username) {
    document.getElementById("login").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    document.getElementById("user").innerText = username;
}

function logout() {
    sessionStorage.clear();
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("login").style.display = "block";
    document.getElementById("username").value = "";
}
