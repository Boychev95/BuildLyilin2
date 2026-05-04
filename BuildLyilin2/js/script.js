/* МЕНЮ */
function toggleMenu() {
    const menu = document.getElementById("sideMenu");
    if (!menu) return;
    menu.classList.toggle("open");
}

/* ---------------------- */
/*      ГАЛЕРИЯ JS        */
/* ---------------------- */

/* Списък със снимките */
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

/* Клик върху малка снимка */
function showImage(src) {
    const idx = galleryImages.indexOf(src);
    currentIndex = idx >= 0 ? idx : 0;

    const big = document.getElementById("bigImage");
    if (big) big.src = galleryImages[currentIndex];

    openLightbox(galleryImages[currentIndex]);
}

/* LIGHTBOX – отваряне */
function openLightbox(src) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightboxImage");
    if (!lb || !img) return;

    img.src = src;
    lb.style.display = "flex";
}

/* LIGHTBOX – затваряне */
function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.style.display = "none";
}

/* LIGHTBOX – следваща снимка */
function nextImage(event) {
    if (event) event.stopPropagation();
    currentIndex = (currentIndex + 1) % galleryImages.length;
    updateImages();
}

/* LIGHTBOX – предишна снимка */
function prevImage(event) {
    if (event) event.stopPropagation();
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    updateImages();
}

/* Обновяване на голямата снимка + lightbox */
function updateImages() {
    const src = galleryImages[currentIndex];
    const big = document.getElementById("bigImage");
    const lbImg = document.getElementById("lightboxImage");

    if (big) big.src = src;
    if (lbImg) lbImg.src = src;
}

/* AUTOPLAY – сменя голямата снимка */
setInterval(() => {
    const lb = document.getElementById("lightbox");

    // ако lightbox е отворен → сменя вътре
    if (lb && lb.style.display === "flex") {
        nextImage(null);
    } 
    // ако е затворен → сменя голямата снимка
    else {
        currentIndex = (currentIndex + 1) % galleryImages.length;
        updateImages();
    }
}, 4000);

/* INIT */
document.addEventListener("DOMContentLoaded", () => {
    updateImages();
});