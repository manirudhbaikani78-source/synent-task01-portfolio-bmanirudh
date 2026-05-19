// script.js

document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Menu Toggle
    const navLinks = document.querySelector('.nav-links');
    const navbar = document.querySelector('.navbar');
    
    // Create mobile menu button dynamically
    const mobileBtn = document.createElement('div');
    mobileBtn.classList.add('mobile-menu-btn');
    mobileBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    mobileBtn.style.cursor = 'pointer';
    mobileBtn.style.fontSize = '1.5rem';
    mobileBtn.style.color = 'var(--text-primary)';
    mobileBtn.style.display = 'none'; // Default hidden on desktop
    
    // Insert after logo
    const logo = document.querySelector('.logo');
    navbar.insertBefore(mobileBtn, navLinks);

    // Toggle menu functionality
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        if (navLinks.classList.contains('active')) {
            mobileBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
            // Apply mobile styles dynamically
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(21, 9, 33, 0.98)';
            navLinks.style.padding = '2rem 0';
            navLinks.style.borderBottom = '1px solid rgba(255, 255, 255, 0.05)';
            navLinks.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
        } else {
            mobileBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
            navLinks.style.display = 'none';
        }
    });

    // Handle resize events to ensure layout doesn't break
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            mobileBtn.style.display = 'none';
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'row';
            navLinks.style.position = 'static';
            navLinks.style.background = 'transparent';
            navLinks.style.padding = '0';
            navLinks.style.borderBottom = 'none';
            navLinks.style.boxShadow = 'none';
            navLinks.classList.remove('active');
            mobileBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        } else {
            mobileBtn.style.display = 'block';
            if (!navLinks.classList.contains('active')) {
                navLinks.style.display = 'none';
            }
        }
    });

    // Initial check for mobile view on page load
    if (window.innerWidth <= 768) {
        mobileBtn.style.display = 'block';
        navLinks.style.display = 'none';
    }

    // 2. Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Close mobile menu if it is open
            if (window.innerWidth <= 768 && navLinks.classList.contains('active')) {
                mobileBtn.click();
            }

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.skill-card, .contact-card, .about-content p');
    
    // Setup initial styles for elements to be revealed
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
    });

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100; // Trigger point

        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - elementVisible) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    // Listen for scroll events
    window.addEventListener('scroll', revealOnScroll);
    
    // Trigger once on load to show elements that are already in view
    revealOnScroll();
});
