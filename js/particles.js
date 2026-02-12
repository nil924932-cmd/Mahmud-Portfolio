// ============================================
// PARTICLE SYSTEM
// ============================================

class ParticleSystem {
  constructor() {
    this.container = document.getElementById('particles-background');
    this.particles = [];
    this.particleCount = 50;
    this.init();
  }

  init() {
    // Create glow orbs
    this.createGlowOrbs();
    
    // Create stars
    this.createStars();
    
    // Create floating particles
    this.createParticles();
    
    // Create shooting stars periodically
    setInterval(() => this.createShootingStar(), 3000);
  }

  createGlowOrbs() {
    for (let i = 1; i <= 3; i++) {
      const orb = document.createElement('div');
      orb.className = `glow-orb glow-orb-${i}`;
      document.body.appendChild(orb);
    }
  }

  createStars() {
    const starsContainer = document.createElement('div');
    starsContainer.className = 'stars';
    
    for (let i = 0; i < 100; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.animationDelay = `${Math.random() * 3}s`;
      starsContainer.appendChild(star);
    }
    
    document.body.appendChild(starsContainer);
  }

  createParticles() {
    for (let i = 0; i < this.particleCount; i++) {
      setTimeout(() => {
        this.addParticle();
      }, i * 100);
    }
  }

  addParticle() {
    const particle = document.createElement('div');
    const types = ['particle-small', 'particle-medium', 'particle-large'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    particle.className = `particle ${type}`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    
    const tx = (Math.random() - 0.5) * 500;
    const ty = (Math.random() - 0.5) * 500;
    particle.style.setProperty('--tx', `${tx}px`);
    particle.style.setProperty('--ty', `${ty}px`);
    
    particle.style.animationDuration = `${10 + Math.random() * 20}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    
    this.container.appendChild(particle);
    this.particles.push(particle);
    
    // Remove and recreate particle after animation
    setTimeout(() => {
      particle.remove();
      this.addParticle();
    }, (10 + Math.random() * 20) * 1000);
  }

  createShootingStar() {
    const star = document.createElement('div');
    star.className = 'shooting-star';
    star.style.left = `${50 + Math.random() * 50}%`;
    star.style.top = `${Math.random() * 50}%`;
    
    document.body.appendChild(star);
    
    setTimeout(() => {
      star.remove();
    }, 3000);
  }
}

// Initialize particle system when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new ParticleSystem();
  });
} else {
  new ParticleSystem();
}
