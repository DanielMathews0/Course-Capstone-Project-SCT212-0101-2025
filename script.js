function searchProducts() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let cards = document.getElementsByClassName("card");

    for (let i = 0; i < cards.length; i++) {
        let productName = cards[i].getElementsByTagName("h3")[0].innerText.toLowerCase();

        if (productName.includes(input)) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
        }
    }
}
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (name === "" || email === "" || password === "") {
        document.getElementById("error").innerText = "All fields are required.";
        return false;
    }

    if (password.length < 6) {
        document.getElementById("error").innerText = "Password must be at least 6 characters.";
        return false;
    }

    alert("Registration successful!");
    return true;
}
function setUserCookie() {
    let username = document.getElementById("name").value;
    document.cookie = "username=" + username + "; max-age=86400; path=/";
}


