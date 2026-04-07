document.addEventListener('DOMContentLoaded', () => {

    // 1. Smooth Staggered Scroll Animation using IntersectionObserver
    const fadeItems = document.querySelectorAll('.fade-item');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Determine the index of the element relative to its siblings
                const siblings = Array.from(entry.target.parentElement.children);
                const index = siblings.indexOf(entry.target);
                
                // Add staggered delay
                entry.target.style.transitionDelay = `${index * 0.15}s`;
                entry.target.classList.add('visible');
                
                // Stop observing after it's shown
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeItems.forEach(item => {
        observer.observe(item);
    });

    // 2. Active Menu Navigation Highlighting
    const sections = document.querySelectorAll('.menu-section');
    const navLinks = document.querySelectorAll('.liquid-nav a');

    // Smooth scroll offset handle
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

});
