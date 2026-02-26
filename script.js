function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let validUsername = "employee1";
    let validPassword = "12345";

    if (username === "" || password === "") {
        alert("Please enter username and password");
        return;
    }

    if (username === validUsername && password === validPassword) {
        alert("Login Successful!");

        // Hide login section
        document.getElementById("loginSection").classList.add("hidden");

        // Show dashboard
        document.getElementById("dashboard").classList.remove("hidden");

        // Display logged in username
        document.getElementById("userDisplay").innerText = username;

    } else {
        document.getElementById("error").innerText = "Invalid Username or Password!";
    }
}

function submitFeedback() {
    let toEmployee = document.getElementById("toEmployee").value;
    let category = document.getElementById("category").value;
    let comment = document.getElementById("comment").value;

    if (toEmployee === "" || category === "" || comment === "") {
        alert("Please fill all fields");
        return;
    }

    alert("Positive feedback submitted successfully!");

    document.getElementById("toEmployee").value = "";
    document.getElementById("category").value = "";
    document.getElementById("comment").value = "";
}

function logout() {
    document.getElementById("dashboard").classList.add("hidden");
    document.getElementById("loginSection").classList.remove("hidden");

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}

function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "" || password === "") {
        alert("Please enter username and password");
        return;
    }

    document.getElementById("loginSection").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
    document.getElementById("userDisplay").innerText = username;
}