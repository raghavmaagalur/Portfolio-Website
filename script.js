document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // Theme Toggle (Dark / Light Mode)
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const bodyElement = document.body;

    // Check for saved theme preference, otherwise use system preference (default dark)
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme) {
        bodyElement.className = savedTheme;
    } else {
        // Default to dark theme as planned
        bodyElement.className = 'dark-theme';
    }

    themeToggleBtn.addEventListener('click', () => {
        if (bodyElement.classList.contains('dark-theme')) {
            bodyElement.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('theme', 'light-theme');
        } else {
            bodyElement.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('theme', 'dark-theme');
        }
    });

    // ==========================================================================
    // Mobile Navigation Menu Toggle
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-link');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-active');
        const icon = mobileToggle.querySelector('i');
        if (navLinks.classList.contains('mobile-active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close menu when a navigation link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('mobile-active');
            mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    // ==========================================================================
    // Active Link Scroll Spy & Navbar Scroll Effects
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        // Navbar scrolled shadow effect
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }

        // Active link tracking
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Subtract navbar height (approx 72px) for accurate trigger
            if (window.scrollY >= (sectionTop - 120)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // Cover Letter Modal Control
    // ==========================================================================
    const viewCoverLetterBtn = document.getElementById('view-cover-letter-btn');
    const coverLetterModal = document.getElementById('cover-letter-modal');
    const modalClose = document.getElementById('modal-close');

    // Open Modal Function
    const openModal = () => {
        coverLetterModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Disable scroll on page behind
    };

    // Close Modal Function
    const closeModal = () => {
        coverLetterModal.classList.remove('active');
        document.body.style.overflow = ''; // Re-enable scroll
    };

    // Event Listeners
    viewCoverLetterBtn.addEventListener('click', openModal);
    modalClose.addEventListener('click', closeModal);

    // Close on clicking outside the modal content box
    coverLetterModal.addEventListener('click', (event) => {
        if (event.target === coverLetterModal) {
            closeModal();
        }
    });

    // Close on Escape key press
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && coverLetterModal.classList.contains('active')) {
            closeModal();
        }
    });
});
