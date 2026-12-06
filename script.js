// PORTFOLIO INTERACTIONS

document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Ryof's Portfolio!");

    // LANGUAGE SWITCHER
    const languageToggle = document.getElementById("languageToggle");

    function changeLanguage(language) {

        document.querySelectorAll("[data-en][data-ar]").forEach(function (element) {
            element.textContent = element.getAttribute("data-" + language);
        });

        document.documentElement.lang = language;
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

        languageToggle.textContent = language === "en" ? "AR" : "EN";

        localStorage.setItem("portfolioLanguage", language);
    }

    // LOAD SAVED LANGUAGE
    const savedLanguage = localStorage.getItem("portfolioLanguage") || "en";
    changeLanguage(savedLanguage);

    // TOGGLE LANGUAGE
    languageToggle.addEventListener("click", function () {
        const currentLanguage = document.documentElement.lang;
        const newLanguage = currentLanguage === "en" ? "ar" : "en";

        changeLanguage(newLanguage);
    });

});