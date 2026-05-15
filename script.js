// 1. Fungsi Hamburger Menu untuk Mobile
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.getElementById('navLinks');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 2. Menutup menu saat link diklik (untuk mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// 3. Efek Muncul saat Scroll (Reveal Animation)
const revealSections = () => {
    const sections = document.querySelectorAll('.section, .hero-section');
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const triggerPoint = 150;
        
        if (sectionTop < window.innerHeight - triggerPoint) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }
    });
};

// Setting awal untuk animasi
document.querySelectorAll('.section').forEach(s => {
    s.style.opacity = "0";
    s.style.transform = "translateY(20px)";
    s.style.transition = "all 0.8s ease-out";
});

window.addEventListener('scroll', revealSections);
window.addEventListener('load', revealSections);

// 4. Penanganan Gambar Error (Fallback)
document.querySelectorAll('img').forEach(img => {
    img.onerror = function() {
        this.src = 'https://via.placeholder.com/150?text=Gambar+Error';
        this.style.backgroundColor = '#ddd';
    };
});