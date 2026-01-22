// Jdocument.addEventListener('DOMContentLoaded', () => {
    // Dapatkan semua link dalam navigasi
    const navLinks = document.querySelectorAll('nav ul li a');

    // Tambah event listener untuk setiap link
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Halang link daripada reload page (sebab ini demo)
            e.preventDefault();

            // Buang class 'active' dari semua link
            navLinks.forEach(nav => nav.classList.remove('active'));

            // Tambah class 'active' pada link yang diklik
            this.classList.add('active');
            
            // Logik tambahan: Anda boleh tukar warna teks 'active' di sini
            // jika perlu, tetapi CSS handle hover/active state lebih baik.
        });
    });

    // Fungsi carian mudah (sekadar hiasan interaktif)
    const searchIcon = document.querySelector('.search-icon i');
    searchIcon.addEventListener('click', () => {
        alert('Fungsi carian akan dibuka!');
    });
});avaScript Document