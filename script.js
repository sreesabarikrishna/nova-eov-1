// Wait until the page is fully loaded
window.addEventListener("load", () => {

    const intro = document.getElementById("intro");
    const mainContent = document.getElementById("mainContent");

    // Hide intro after 3 seconds
    setTimeout(() => {
        intro.style.display = "none";
        mainContent.style.opacity = "1";
    }, 3000);

});