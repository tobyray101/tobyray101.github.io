document.getElementById("shop-button").onclick = function() {
    window.location.href = "https://dustandglory.com/product-category/christmas/";
};

document.getElementById("countryproduct").onclick = function() {
    window.location.href = "https://dustnglory.co.uk/product/all-i-want-for-xmas-t-shirt/";
};

document.getElementById("about-button").onclick = function() {
    window.location.href = "https://dustnglory.co.uk/";
};

document.getElementById("instagram").onclick = function() {
    window.location.href = "https://www.instagram.com/dustandgloryuk/";
};

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});