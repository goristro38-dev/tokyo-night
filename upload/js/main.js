
function welcomeVisitor() {
    let visitorName = prompt("Welcome to TOKYO / 26! What's your name?");

    if (visitorName && visitorName.trim() !== "") {
        alert("Welcome, " + visitorName + "! Enjoy exploring Tokyo.");
    } else {
        alert("Welcome to TOKYO / 26. Enjoy exploring!");
    }
}

window.addEventListener("load", welcomeVisitor);
