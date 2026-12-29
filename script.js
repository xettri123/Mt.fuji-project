// Welcome message
window.addEventListener("load", function() {
    console.log("富士山紹介サイトへようこそ！");
});

// Navigation message
document.querySelectorAll("nav a").forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("ページを移動しました。");
    });
});

// Current year
document.querySelector("footer p").textContent =
    "© " + new Date().getFullYear() + " 富士山紹介サイト";
