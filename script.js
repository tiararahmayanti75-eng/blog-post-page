// 1. Ambil elemen DOM yang dibutuhkan
const progressBar = document.getElementById('progress-bar');
const backToTopBtn = document.getElementById('back-to-top');

// 2. Fungsi untuk mendeteksi scroll layar
window.onscroll = function() {
    handleProgressBar();
    handleBackToTopButton();
};

function handleProgressBar() {
    // Menghitung seberapa jauh user sudah melakukan scroll
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    
    // Menghitung total tinggi dokumen yang bisa di-scroll
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    // Mengubahnya menjadi persentase (0% - 100%)
    const scrolled = (winScroll / height) * 100;
    
    // Pasang persentase ke lebar progress bar di CSS
    progressBar.style.width = scrolled + "%";
}

function handleBackToTopButton() {
    // Tombol muncul jika user scroll lebih dari 300 pixel dari atas
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backToTopBtn.style.display = "block";
    } else {
        backToTopBtn.style.display = "none";
    }
}

// 3. Logika ketika tombol Back to Top di-klik
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth' // Efek scroll halus ke atas
    });
});