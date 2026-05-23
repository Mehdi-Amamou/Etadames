document.addEventListener('DOMContentLoaded', function () {

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Navbar background change on scroll
    window.addEventListener('scroll', function () {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.padding = '1rem 5%';
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.padding = '1.5rem 5%';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
    });

    // Modal functionality for artwork zoom
    const artworks = document.querySelectorAll('.artwork');
    const modal = document.querySelector('.modal');
    const modalImg = document.querySelector('.modal-content img');
    const modalCaption = document.querySelector('.modal-caption');
    const modalClose = document.querySelector('.modal-close');

    artworks.forEach(artwork => {
        artwork.addEventListener('click', () => {
            const img = artwork.querySelector('img');
            if (img) {
                modalImg.src = img.src;
                modalCaption.textContent = `${artwork.dataset.title} (${artwork.dataset.year})`;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Reveal animations on scroll
    const revealElements = document.querySelectorAll('.section-title, .artwork, .about-img, .about-content, .contact-form');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    revealElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Run once on load

    // Shadow effect for artwork hover
    artworks.forEach(artwork => {
        artwork.addEventListener('mousemove', (e) => {
            const { left, top, width, height } = artwork.getBoundingClientRect();
            const x = e.clientX - left;
            const y = e.clientY - top;
            const xPercent = Math.floor((x / width) * 100);
            const yPercent = Math.floor((y / height) * 100);
            const hue = (xPercent * 3.6) % 360;

            artwork.style.boxShadow = `
                ${(xPercent - 50) / 5}px 
                ${(yPercent - 50) / 5}px 
                30px rgba(${hue < 120 ? 237 : 78}, ${hue > 120 && hue < 240 ? 237 : 78}, ${hue > 240 ? 237 : 78}, 0.2),
                0 10px 30px rgba(0, 0, 0, 0.1)
            `;
        });

        artwork.addEventListener('mouseleave', () => {
            artwork.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        });

        artwork.addEventListener('mouseenter', () => {
            artwork.style.boxShadow = '0 0 0 3px #ED4E6E, 0 0 0 6px #4E54ED, 0 0 0 9px #EDBE4E, 0 10px 30px rgba(0, 0, 0, 0.2)';
        });
    });

    // Filtering artworks
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryGrid = document.querySelector('.gallery-grid');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');
            galleryGrid.classList.remove('horizontal-mode');

            artworks.forEach(artwork => {
                if (filterValue === 'all' || artwork.getAttribute('data-orientation') === filterValue) {
                    artwork.classList.remove('hidden');
                } else {
                    artwork.classList.add('hidden');
                }
            });

            if (filterValue === 'horizontal') {
                galleryGrid.classList.add('horizontal-mode');
                setTimeout(() => {
                    window.dispatchEvent(new Event('scroll'));
                    const visibleArtworks = document.querySelectorAll('.artwork:not(.hidden) img');
                    visibleArtworks.forEach(img => {
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                        }
                    });
                }, 10);
            }
        });
    });

    // Responsive nav menu toggle
    const toggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (toggle && navLinks) {
        toggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

});