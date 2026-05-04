/* МЕНЮ */
function toggleMenu() {
    const menu = document.getElementById("sideMenu");
    if (!menu) return;
    menu.classList.toggle("open");
}

/* ---------------------- */
/*      СЛАЙДЕР JS        */
/* ---------------------- */

let slideIndex = 0;
let slides = null;

document.addEventListener("DOMContentLoaded", () => {
    slides = document.querySelectorAll(".slide");
    if (slides.length > 0) {
        showSlide(slideIndex);
        setInterval(nextSlide, 4000);
    }
});

function showSlide(index) {
    if (!slides) return;
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

function nextSlide() {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
}

function prevSlide() {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide(slideIndex);
}

/* ---------------------- */
/*      ГАЛЕРИЯ JS        */
/* ---------------------- */

const galleryImages = [
    "images/g1.jpg",
    "images/g2.jpg",
    "images/g3.jpg",
    "images/g4.jpg",
    "images/g5.jpg",
    "images/g6.jpg",
    "images/g7.jpg",
    "images/g8.jpg",
    "images/g9.jpg",
    "images/g10.jpg",
    "images/g11.jpg",
    "images/g12.jpg"
];

let currentIndex = 0;

function showImage(src) {
    const idx = galleryImages.indexOf(src);
    currentIndex = idx >= 0 ? idx : 0;

    const big = document.getElementById("bigImage");
    if (big) big.src = galleryImages[currentIndex];

    openLightbox(galleryImages[currentIndex]);
}

function nextImage(event) {
    if (event) event.stopPropagation();
    currentIndex = (currentIndex + 1) % galleryImages.length;
    updateImages();
}

function prevImage(event) {
    if (event) event.stopPropagation();
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    updateImages();
}

function updateImages() {
    const src = galleryImages[currentIndex];
    const big = document.getElementById("bigImage");
    const lbImg = document.getElementById("lightboxImage");

    if (big) big.src = src;
    if (lbImg) lbImg.src = src;
}

setInterval(() => {
    const lb = document.getElementById("lightbox");

    if (lb && lb.style.display === "flex") {
        nextImage(null);
    } else {
        currentIndex = (currentIndex + 1) % galleryImages.length;
        updateImages();
    }
}, 4000);

/* ----------------------------------------------------
   BUILDING PAGE – MAIN IMAGE SWITCH
---------------------------------------------------- */

function setMainImage(src) {
    const main = document.getElementById("mainImage");
    if (main) main.src = src;
}

/* ----------------------------------------------------
   GLOBAL LIGHTBOX (WORKS ON ALL PAGES)
---------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("lightbox")) {
        const lb = document.createElement("div");
        lb.id = "lightbox";
        lb.classList.add("lightbox");

        const img = document.createElement("img");
        img.id = "lightboxImage";

        const closeBtn = document.createElement("div");
        closeBtn.classList.add("lightbox-close");
        closeBtn.innerHTML = "✕";
        closeBtn.onclick = closeLightbox;

        lb.appendChild(img);
        lb.appendChild(closeBtn);

        lb.onclick = (e) => {
            if (e.target === lb) closeLightbox();
        };

        document.body.appendChild(lb);
    }
});

function openLightbox(src) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightboxImage");
    if (!lb || !img) return;

    img.src = src;
    lb.style.display = "flex";
}

function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (lb) lb.style.display = "none";
}
