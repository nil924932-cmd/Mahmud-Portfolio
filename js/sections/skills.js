// ============================================
// SKILLS SECTION ANIMATIONS
// ============================================

class SkillsSection {
    constructor() {
        this.skillBars = document.querySelectorAll('.skill-bar');
        this.init();
    }

    init() {
        this.observeSkillBars();
    }

    observeSkillBars() {
        const options = {
            threshold: 0.5,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    this.animateSkillBar(entry.target);
                }
            });
        }, options);

        this.skillBars.forEach(bar => {
            observer.observe(bar);
        });
    }

    animateSkillBar(skillBar) {
        const progressBar = skillBar.querySelector('.skill-progress-bar');
        const progress = progressBar.dataset.progress;

        setTimeout(() => {
            progressBar.style.width = `${progress}%`;
        }, 100);
    }
}

// Initialize skills section
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new SkillsSection();
    });
} else {
    new SkillsSection();
}
