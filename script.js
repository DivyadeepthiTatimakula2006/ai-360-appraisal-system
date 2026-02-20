function login() {
    let username = document.getElementById("username").value;

    if (username === "") {
        alert("Please enter your name");
        return;
    }

    document.getElementById("loginSection").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
    document.getElementById("userDisplay").innerText = username;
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

    // Clear form
    document.getElementById("toEmployee").value = "";
    document.getElementById("category").value = "";
    document.getElementById("comment").value = "";
}