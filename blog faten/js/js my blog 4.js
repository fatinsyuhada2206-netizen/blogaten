document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('sliderTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // Kita anggap nak slide 1 gambar pada satu masa
    // Atau slide satu 'set'. Di sini saya buat slide 1 gambar.
    let currentIndex = 0;
    
    // Dapatkan jumlah gambar
    const images = track.children;
    const totalImages = images.length;

    // Fungsi update posisi
    function updateSlider() {
        // Kira peratusan slide. 
        // Kalau paparan desktop 3 gambar (33.33%), slide 1 unit = 33.33%
        // Kalau mobile 1 gambar (100%), slide 1 unit = 100%
        
        const imageWidth = images[0].clientWidth;
        track.style.transform = `translateX(-${currentIndex * imageWidth}px)`;
    }

    nextBtn.addEventListener('click', () => {
        // Logic untuk loop (kalau dah hujung, patah balik depan)
        // Nota: Kita tolak 3 sebab desktop tunjuk 3 gambar sekali gus
        // Kalau nak simple infinite scroll, boleh guna logic lain.
        // Ini logic basic supaya tak 'kosong' bila tekan next.
        
        if (window.innerWidth > 768) {
             // Desktop view (3 gambar visible)
             if (currentIndex < totalImages - 3) {
                 currentIndex++;
             } else {
                 currentIndex = 0; // Pusing balik awal
             }
        } else {
            // Mobile view (1 gambar visible)
            if (currentIndex < totalImages - 1) {
                currentIndex++;
            } else {
                currentIndex = 0;
            }
        }
        updateSlider();
    });

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            // Pusing ke belakang
            if (window.innerWidth > 768) {
                currentIndex = totalImages - 3; 
            } else {
                currentIndex = totalImages - 1;
            }
        }
        updateSlider();
    });

    // Update bila resize window supaya saiz tepat
    window.addEventListener('resize', updateSlider);
});