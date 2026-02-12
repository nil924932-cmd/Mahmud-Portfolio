// ============================================
// HERO SECTION FUNCTIONALITY
// ============================================

class HeroSection {
    constructor() {
        this.typewriter = document.getElementById('typewriter');
        this.texts = [
            'AI Explorer',
            'Future Scientist',
            'Creative Innovator',
            'Technology Enthusiast',
            'Problem Solver'
        ];
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.typingSpeed = 100;

        this.init();
    }

    init() {
        // Start typewriter animation
        this.typeText();

        // Animate 3D cube
        this.animate3DCube();

        // Add parallax effect to hero
        this.addParallaxEffect();
    }

    typeText() {
        const currentText = this.texts[this.textIndex];

        if (this.isDeleting) {
            this.typewriter.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.typewriter.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let speed = this.typingSpeed;

        if (this.isDeleting) {
            speed = this.typingSpeed / 2;
        }

        if (!this.isDeleting && this.charIndex === currentText.length) {
            speed = 2000; // Pause at end
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            speed = 500; // Pause before next word
        }

        setTimeout(() => this.typeText(), speed);
    }

    animate3DCube() {
        const cube = document.querySelector('.floating-cube');
        if (!cube) return;

        let mouseX = 0;
        let mouseY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            mouseY = (e.clientY / window.innerHeight) * 2 - 1;
        });

        const animate = () => {
            const rotateX = mouseY * 20;
            const rotateY = mouseX * 20;

            cube.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

            requestAnimationFrame(animate);
        };

        animate();
    }

    addParallaxEffect() {
        const heroContent = document.querySelector('.hero-content');
        if (!heroContent) return;

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.5;

            heroContent.style.transform = `translateY(${parallax}px)`;
            heroContent.style.opacity = 1 - (scrolled / 700);
        });
    }
}

// Initialize hero section
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new HeroSection();
    });
} else {
    new HeroSection();
}
