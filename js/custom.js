
// Light and dark theme

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function() {

    if (document.documentElement.getAttribute("data-bs-theme") === "light") {

        document.documentElement.setAttribute("data-bs-theme", "dark");
        themeButton.textContent = "Light Mode";

    } else {

        document.documentElement.setAttribute("data-bs-theme", "light");
        themeButton.textContent = "Dark Mode";

    }

});
