// ============================================
// TIMELINE ANIMATION
// ============================================

class TimelineAnimation {
    constructor() {
        this.timeline = document.getElementById('timeline');
        this.timelineItems = document.querySelectorAll('.timeline-item');
        this.init();
    }

    init() {
        // Set up intersection observer
        this.observeTimelineItems();
    }

    observeTimelineItems() {
        const options = {
            threshold: 0.3,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');

                    // Add stagger effect
                    const index = Array.from(this.timelineItems).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.2}s`;
                }
            });
        }, options);

        this.timelineItems.forEach(item => {
            observer.observe(item);
        });
    }
}

// Initialize timeline animation
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new TimelineAnimation();
    });
} else {
    new TimelineAnimation();
}
