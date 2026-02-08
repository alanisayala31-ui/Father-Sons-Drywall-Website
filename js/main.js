/**
 * Father & Sons Drywall
 * Shared JavaScript
 */

// Scroll Reveal Animation (IntersectionObserver)
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // For gallery items
                if (entry.target.classList.contains('gallery-item')) {
                    entry.target.classList.add('show');
                }
            }
        });
    }, observerOptions);

    // Observe all reveal elements
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .slide-left, .slide-right').forEach(el => {
        observer.observe(el);
    });

    // Mobile menu overlay click to close
    const overlay = document.getElementById('overlay');
    const menuToggle = document.getElementById('mobile-menu-toggle');

    if (overlay && menuToggle) {
        overlay.addEventListener('click', () => {
            menuToggle.checked = false;
        });
    }
});
