// This button switches the website between light mode and dark mode.
const themeButton = document.getElementById("theme-toggle");

if (themeButton) {
    // Check if the visitor used dark mode before.
    if (localStorage.getItem("websiteTheme") === "dark") {
        document.body.classList.add("dark-mode");
        themeButton.querySelector("span").textContent = "Light mode";
    }

    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("websiteTheme", "dark");
            themeButton.querySelector("span").textContent = "Light mode";
        } else {
            localStorage.setItem("websiteTheme", "light");
            themeButton.querySelector("span").textContent = "Dark mode";
        }
    });
}
