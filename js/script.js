// ============================================
// MAIN SCRIPT - GLOBAL FUNCTIONALITY
// ============================================

class PortfolioSite {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.navToggle = document.getElementById('nav-toggle');
        this.navMenu = document.getElementById('nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.contactForm = document.getElementById('contact-form');

        this.init();
    }

    init() {
        // Navigation
        this.setupNavigation();

        // Smooth scroll
        this.setupSmoothScroll();

        // Scroll animations
        this.setupScrollAnimations();

        // Contact form
        this.setupContactForm();

        // Add animations to elements on load
        this.showInitialAnimations();
    }

    setupNavigation() {
        // Sticky navbar on scroll
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
        });

        // Mobile menu toggle
        this.navToggle.addEventListener('click', () => {
            this.navMenu.classList.toggle('active');
            this.navToggle.classList.toggle('active');
        });

        // Close mobile menu when link is clicked
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.navMenu.classList.remove('active');
                this.navToggle.classList.remove('active');
            });
        });
    }

    setupSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80; // Account for navbar height

                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Smooth scroll for all internal links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href === '#') return;

                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    setupScrollAnimations() {
        // Observe all elements with opacity-0 class
        const animatedElements = document.querySelectorAll('.opacity-0');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(el => observer.observe(el));
    }

    setupContactForm() {
        if (!this.contactForm) return;

        this.contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form data
            const formData = new FormData(this.contactForm);
            const data = Object.fromEntries(formData);

            // Show success message
            this.showNotification('Thank you for your message! I\'ll get back to you soon.', 'success');

            // Reset form
            this.contactForm.reset();

            // In a real application, you would send this data to a server
            console.log('Form submitted:', data);
        });
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 2rem;
      background: linear-gradient(135deg, var(--accent-purple), var(--accent-cyan));
      color: white;
      padding: 1rem 2rem;
      border-radius: 10px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      z-index: 10000;
      animation: fade-in-right 0.5s ease;
    `;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'fade-in-left 0.5s ease reverse';
            setTimeout(() => notification.remove(), 500);
        }, 3000);
    }

    showInitialAnimations() {
        // Trigger animations for initially visible elements
        setTimeout(() => {
            const heroAnimations = document.querySelectorAll('.hero-section .opacity-0');
            heroAnimations.forEach(el => {
                el.style.opacity = '1';
            });
        }, 100);
    }

    // Parallax effect for sections
    addParallaxToSection(sectionId, speed = 0.5) {
        const section = document.getElementById(sectionId);
        if (!section) return;

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrolled > sectionTop - window.innerHeight && scrolled < sectionTop + sectionHeight) {
                const parallax = (scrolled - sectionTop) * speed;
                section.style.transform = `translateY(${parallax}px)`;
            }
        });
    }
}

// Initialize portfolio site
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new PortfolioSite();
    });
} else {
    new PortfolioSite();
}

// Add loading screen fade out
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
