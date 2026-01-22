document.addEventListener('DOMContentLoaded', () => {

    // Fungsi setup slider yang boleh diguna semula
    function initSlider(sliderID) {
        const slider = document.getElementById(sliderID);
        const slides = slider.querySelectorAll('.slide');
        const prevBtn = slider.querySelector('.prev');
        const nextBtn = slider.querySelector('.next');
        
        let currentIdx = 0;

        function showSlide(index) {
            // Loop logic
            if (index >= slides.length) currentIdx = 0;
            else if (index < 0) currentIdx = slides.length - 1;
            else currentIdx = index;

            // Update UI
            slides.forEach(s => s.classList.remove('active'));
            slides[currentIdx].classList.add('active');
        }

        nextBtn.addEventListener('click', () => showSlide(currentIdx + 1));
        prevBtn.addEventListener('click', () => showSlide(currentIdx - 1));
    }

    // Jalankan untuk kedua-dua slider
    initSlider('slider1'); // Slider Kiri (Portrait)
    initSlider('slider2'); // Slider Kanan (Landscape)
});