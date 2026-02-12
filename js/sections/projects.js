// ============================================
// PROJECTS SECTION
// ============================================

class ProjectsSection {
    constructor() {
        this.projectsGrid = document.getElementById('projects-grid');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.projects = this.getProjects();

        this.init();
    }

    init() {
        // Render projects
        this.renderProjects();

        // Set up filters
        this.setupFilters();
    }

    getProjects() {
        return [
            {
                id: 1,
                title: 'AI Video Generator',
                category: 'ai',
                description: 'Advanced AI-powered video creation tool that generates stunning visual content using machine learning.',
                tags: ['AI', 'Video', 'Machine Learning'],
                image: 'assets/images/project-ai-video.jpg'
            },
            {
                id: 2,
                title: 'Custom Font Designer',
                category: 'creative',
                description: 'Innovative font design application for creating unique and beautiful typography.',
                tags: ['Design', 'Typography', 'Creative'],
                image: 'assets/images/project-font-designer.jpg'
            },
            {
                id: 3,
                title: 'Language Learning App',
                category: 'ai',
                description: 'AI-powered language learning platform with personalized lessons and interactive exercises.',
                tags: ['AI', 'Education', 'Mobile'],
                image: 'assets/images/project-language-app.jpg'
            },
            {
                id: 4,
                title: 'Science Experiment Tracker',
                category: 'science',
                description: 'Digital lab notebook for documenting and analyzing science experiments and research.',
                tags: ['Science', 'Research', 'Data'],
                image: 'assets/images/project-science-tracker.jpg'
            },
            {
                id: 5,
                title: 'AI Image Enhancer',
                category: 'ai',
                description: 'Machine learning tool for enhancing and restoring images with intelligent algorithms.',
                tags: ['AI', 'Image Processing', 'ML'],
                image: 'assets/images/project-image-enhancer.jpg'
            },
            {
                id: 6,
                title: 'Creative Animation Studio',
                category: 'creative',
                description: 'Interactive animation creation platform for bringing ideas to life.',
                tags: ['Animation', 'Creative', 'Design'],
                image: 'assets/images/project-animation.jpg'
            },
            {
                id: 7,
                title: 'Chemistry Simulator',
                category: 'science',
                description: 'Virtual chemistry lab for safe experimentation and learning chemical reactions.',
                tags: ['Science', 'Education', 'Simulation'],
                image: 'assets/images/project-chemistry.jpg'
            },
            {
                id: 8,
                title: 'AI Assistant Bot',
                category: 'ai',
                description: 'Intelligent chatbot powered by advanced AI for answering questions and providing assistance.',
                tags: ['AI', 'NLP', 'Chatbot'],
                image: 'assets/images/project-chatbot.jpg'
            },
            {
                id: 9,
                title: 'Digital Art Portfolio',
                category: 'creative',
                description: 'Showcase of digital artworks and creative experiments.',
                tags: ['Art', 'Design', 'Portfolio'],
                image: 'assets/images/project-art.jpg'
            }
        ];
    }

    renderProjects() {
        this.projectsGrid.innerHTML = '';

        this.projects.forEach((project, index) => {
            const projectCard = this.createProjectCard(project);
            projectCard.style.animationDelay = `${index * 0.1}s`;
            this.projectsGrid.appendChild(projectCard);
        });
    }

    createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card glass-card animate-fade-in-up opacity-0';
        card.dataset.category = project.category;

        card.innerHTML = `
      <img src="${project.image}" alt="${project.title}" class="project-image" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%22%231a1f3a%22 width=%22400%22 height=%22300%22/%3E%3Ctext fill=%22%236366f1%22 font-family=%22Arial%22 font-size=%2224%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22%3E${project.title}%3C/text%3E%3C/svg%3E'">
      <div class="project-overlay">
        <div class="project-info">
          <span class="project-category">${this.getCategoryName(project.category)}</span>
          <h3>${project.title}</h3>
          <p class="project-description">${project.description}</p>
          <div class="project-tags">
            ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
          </div>
        </div>
      </div>
    `;

        card.addEventListener('click', () => this.openProjectModal(project));

        return card;
    }

    getCategoryName(category) {
        const names = {
            'ai': 'AI Tools',
            'creative': 'Creative',
            'science': 'Science'
        };
        return names[category] || category;
    }

    setupFilters() {
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button
                this.filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter projects
                const filter = btn.dataset.filter;
                this.filterProjects(filter);
            });
        });
    }

    filterProjects(filter) {
        const cards = this.projectsGrid.querySelectorAll('.project-card');

        this.projectsGrid.classList.add('filtering');

        setTimeout(() => {
            cards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hidden');
                    card.style.display = 'block';
                } else {
                    card.classList.add('hidden');
                    card.style.display = 'none';
                }
            });

            this.projectsGrid.classList.remove('filtering');
        }, 300);
    }

    openProjectModal(project) {
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'project-modal';
        modal.innerHTML = `
      <div class="modal-content">
        <button class="modal-close" aria-label="Close modal">×</button>
        <img src="${project.image}" alt="${project.title}" class="modal-image" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22800%22 height=%22400%22%3E%3Crect fill=%22%231a1f3a%22 width=%22800%22 height=%22400%22/%3E%3Ctext fill=%22%236366f1%22 font-family=%22Arial%22 font-size=%2236%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22%3E${project.title}%3C/text%3E%3C/svg%3E'">
        <span class="project-category">${this.getCategoryName(project.category)}</span>
        <h2 class="modal-title">${project.title}</h2>
        <p class="modal-description">${project.description}</p>
        <div class="project-tags">
          ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
        </div>
        <div class="modal-links">
          <a href="#" class="btn btn-primary">View Project</a>
          <a href="#" class="btn btn-outline">Learn More</a>
        </div>
      </div>
    `;

        document.body.appendChild(modal);

        // Show modal with animation
        setTimeout(() => modal.classList.add('active'), 10);

        // Close modal handlers
        const closeBtn = modal.querySelector('.modal-close');
        closeBtn.addEventListener('click', () => this.closeModal(modal));

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modal);
            }
        });

        // Close on escape key
        const escHandler = (e) => {
            if (e.key === 'Escape') {
                this.closeModal(modal);
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);
    }

    closeModal(modal) {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
    }
}

// Initialize projects section
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new ProjectsSection();
    });
} else {
    new ProjectsSection();
}
