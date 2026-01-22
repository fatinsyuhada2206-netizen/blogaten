// Mula dengan slide pertama
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
    // Jika index lebih besar dari jumlah gambar, balik ke awal
    if (index >= slides.length) {
        currentSlideIndex = 0;
    } 
    // Jika index kurang dari 0, pergi ke gambar terakhir
    else if (index < 0) {
        currentSlideIndex = slides.length - 1;
    } else {
        currentSlideIndex = index;
    }

    // Sembunyikan semua gambar
    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    // Tunjukkan gambar yang betul
    slides[currentSlideIndex].classList.add('active');
}

function changeSlide(n) {
    showSlide(currentSlideIndex + n);
}

// Inisialisasi slide pertama (pilihan tambahan untuk safety)
document.addEventListener('DOMContentLoaded', () => {
    showSlide(0);
});