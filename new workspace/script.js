document.addEventListener('DOMContentLoaded', () => {

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal only once for cleaner look
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // --- Mobile Navigation ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    if (hamburger) {
        // Toggle Menu
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            hamburger.classList.toggle('toggle');
        });

        // Close menu when clicking a link
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('nav-active');
                hamburger.classList.remove('toggle');
            });
        });
    }

    // --- Lightbox / Zoom Functionality ---
    // 1. Create Layout dynamically
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.className = 'lightbox';

    // Close Button
    const lightboxClose = document.createElement('div');
    lightboxClose.className = 'lightbox-close';
    lightboxClose.innerHTML = '&times;';
    lightbox.appendChild(lightboxClose);

    // Image Container
    const lightboxImg = document.createElement('img');
    lightboxImg.className = 'lightbox-content';
    lightbox.appendChild(lightboxImg);

    document.body.appendChild(lightbox);

    // 2. Open Lightbox
    const galleryItems = document.querySelectorAll('.gallery-item .image-container');

    galleryItems.forEach(container => {
        container.addEventListener('click', (e) => {
            // Prevent if clicking the button (let the button navigate)
            if (e.target.classList.contains('btn-gallery')) return;

            const img = container.querySelector('img');
            if (img) {
                const src = img.getAttribute('src');
                lightboxImg.src = src;

                // Show
                lightbox.style.display = 'flex';
                // Trigger reflow/timeout for transition
                setTimeout(() => {
                    lightbox.classList.add('active');
                }, 10);
            }
        });
    });

    // 3. Close Logic
    const closeLightbox = () => {
        lightbox.classList.remove('active');
        setTimeout(() => {
            lightbox.style.display = 'none';
            lightboxImg.src = ''; // Clear src
        }, 400);
    };

    lightboxClose.addEventListener('click', closeLightbox);

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
});
