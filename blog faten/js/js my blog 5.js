document.addEventListener('DOMContentLoaded', () => {
    
    // Fungsi untuk setup slider
    function setupSlider(sliderId) {
        const slider = document.getElementById(sliderId);
        const slides = slider.querySelectorAll('.slide');
        const prevBtn = slider.querySelector('.prev');
        const nextBtn = slider.querySelector('.next');
        
        let currentIndex = 0;

        function showSlide(index) {
            // Logic pusing balik (Loop)
            if (index >= slides.length) currentIndex = 0;
            else if (index < 0) currentIndex = slides.length - 1;
            else currentIndex = index;

            // Hide semua
            slides.forEach(slide => slide.classList.remove('active'));
            // Show current
            slides[currentIndex].classList.add('active');
        }

        // Event Listeners
        nextBtn.addEventListener('click', () => {
            showSlide(currentIndex + 1);
        });

        prevBtn.addEventListener('click', () => {
            showSlide(currentIndex - 1);
        });
    }

    // Jalankan setup untuk kedua-dua slider
    setupSlider('slider1'); // Slider Kiri Atas
    setupSlider('slider2'); // Slider Kanan Bawah
});