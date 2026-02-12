// ============================================
// AI ASSISTANT WIDGET
// ============================================

class AIAssistant {
    constructor() {
        this.assistant = document.getElementById('ai-assistant');
        this.toggle = document.getElementById('ai-toggle');
        this.chat = document.getElementById('ai-chat');
        this.close = document.getElementById('ai-close');
        this.input = document.getElementById('ai-input');
        this.send = document.getElementById('ai-send');
        this.messages = document.getElementById('ai-messages');

        // Portfolio knowledge base
        this.knowledge = {
            about: "Tasnim Mahmud is a young AI explorer, scientist-in-training, and creative innovator. Founder of AIRCIMPCo.LTD, passionate about AI, technology, and creative projects.",
            projects: "Tasnim works on AI tools, creative works like custom fonts and videos, language learning apps, and various science projects.",
            skills: "Expertise in AI exploration, machine learning, programming, video production, design, typography, problem solving, and creative thinking.",
            contact: "You can connect with Tasnim through the contact form on this website or via social media links provided."
        };

        this.init();
    }

    init() {
        // Toggle chat
        this.toggle.addEventListener('click', () => this.toggleChat());
        this.close.addEventListener('click', () => this.closeChat());

        // Send message
        this.send.addEventListener('click', () => this.sendMessage());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
    }

    toggleChat() {
        this.chat.classList.toggle('active');
    }

    closeChat() {
        this.chat.classList.remove('active');
    }

    sendMessage() {
        const message = this.input.value.trim();
        if (!message) return;

        // Add user message
        this.addMessage(message, 'user');
        this.input.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Simulate AI response
        setTimeout(() => {
            this.removeTypingIndicator();
            const response = this.generateResponse(message);
            this.addMessage(response, 'bot');
        }, 1000 + Math.random() * 1000);
    }

    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `ai-message ${sender}`;
        messageDiv.innerHTML = `<p>${text}</p>`;

        this.messages.appendChild(messageDiv);
        this.messages.scrollTop = this.messages.scrollHeight;
    }

    showTypingIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'ai-message bot typing-indicator';
        indicator.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
        indicator.id = 'typing-indicator';

        this.messages.appendChild(indicator);
        this.messages.scrollTop = this.messages.scrollHeight;
    }

    removeTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    }

    generateResponse(message) {
        const lowerMessage = message.toLowerCase();

        // Simple keyword-based responses
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
            return "Hello! I'm here to help you learn more about Tasnim's work and projects. What would you like to know?";
        }

        if (lowerMessage.includes('about') || lowerMessage.includes('who')) {
            return this.knowledge.about;
        }

        if (lowerMessage.includes('project') || lowerMessage.includes('work')) {
            return this.knowledge.projects + " Which area interests you most?";
        }

        if (lowerMessage.includes('skill') || lowerMessage.includes('expertise')) {
            return this.knowledge.skills;
        }

        if (lowerMessage.includes('contact') || lowerMessage.includes('reach')) {
            return this.knowledge.contact;
        }

        if (lowerMessage.includes('ai')) {
            return "Tasnim is passionate about AI and machine learning! From creating AI-powered video generators to developing language learning apps, AI is at the core of many projects. Would you like to know more about specific AI projects?";
        }

        if (lowerMessage.includes('creative') || lowerMessage.includes('design')) {
            return "Tasnim combines technology with creativity! Projects include custom font design, animation creation, video production, and UI/UX design. Creativity and innovation go hand in hand!";
        }

        if (lowerMessage.includes('science')) {
            return "As a scientist-in-training, Tasnim works on various science projects including chemistry simulations, experiment tracking, and educational tools. Science and technology together create amazing possibilities!";
        }

        // Default response
        return "That's an interesting question! You can explore the portfolio sections to learn more about Tasnim's projects, skills, and achievements. Feel free to use the contact form to reach out directly!";
    }
}

// Initialize AI assistant
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new AIAssistant();
    });
} else {
    new AIAssistant();
}
