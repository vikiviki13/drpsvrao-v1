// PSVRAO Premium High-Fidelity JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all premium components
    initPremiumNavigation();
    initPremiumScrollAnimations();
    initPremiumCounters();
    initPremiumTestimonials();
    initPremiumFormValidation();
    initPremiumSmoothScroll();
    initPremiumParallax();
    initPremiumMegaMenu();
    initPremiumVideoPlayers();
    initPremiumMicroInteractions();
    initPremiumPerformance();
});

// Premium Navigation System
function initPremiumNavigation() {
    const header = document.querySelector('.nav-premium');
    const navLinks = document.querySelectorAll('.nav-link');
    let lastScroll = 0;
    
    // Header scroll effects with premium transitions
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Active navigation highlighting with smooth transitions
    const sections = document.querySelectorAll('section[id]');
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentSection = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentSection}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

// Premium Mega Menu System
function initPremiumMegaMenu() {
    // Add mega menu functionality for desktop
    const navItems = document.querySelectorAll('.nav-menu > li');
    
    navItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        
        if (link && link.textContent.includes('Services') || link.textContent.includes('Technologies')) {
            // Create mega menu
            const megaMenu = createMegaMenu(link.textContent);
            item.appendChild(megaMenu);
            
            // Show/hide mega menu
            item.addEventListener('mouseenter', () => {
                megaMenu.classList.add('active');
            });
            
            item.addEventListener('mouseleave', () => {
                megaMenu.classList.remove('active');
            });
        }
    });
}

function createMegaMenu(title) {
    const menu = document.createElement('div');
    menu.className = 'mega-menu';
    menu.innerHTML = `
        <div class="mega-menu-grid">
            <div class="mega-menu-section">
                <h4>Surgical Services</h4>
                <a href="#" class="mega-menu-item">Laparoscopic Surgery</a>
                <a href="#" class="mega-menu-item">Bariatric Procedures</a>
                <a href="#" class="mega-menu-item">Hernia Repair</a>
                <a href="#" class="mega-menu-item">GI Surgery</a>
            </div>
            <div class="mega-menu-section">
                <h4>Technologies</h4>
                <a href="#" class="mega-menu-item">Robotic Surgery</a>
                <a href="#" class="mega-menu-item">3D Planning</a>
                <a href="#" class="mega-menu-item">AI Diagnostics</a>
                <a href="#" class="mega-menu-item">Minimally Invasive</a>
            </div>
            <div class="mega-menu-section">
                <h4>Patient Care</h4>
                <a href="#" class="mega-menu-item">Pre-Op Consultation</a>
                <a href="#" class="mega-menu-item">Post-Op Care</a>
                <a href="#" class="mega-menu-item">Emergency Services</a>
                <a href="#" class="mega-menu-item">International Patients</a>
            </div>
        </div>
    `;
    return menu;
}

// Premium Scroll Animations
function initPremiumScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-fadeInUp, .animate-fadeInLeft, .animate-fadeInRight, .animate-scaleIn');
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const delay = element.style.animationDelay || '0s';
                
                // Reset animation
                element.style.animation = 'none';
                element.offsetHeight; // Trigger reflow
                
                // Start animation with delay
                setTimeout(() => {
                    element.style.animation = '';
                }, parseFloat(delay) * 1000);
                
                animationObserver.unobserve(element);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        animationObserver.observe(element);
    });
}

// Premium Counter Animation
function initPremiumCounters() {
    const counters = document.querySelectorAll('.expertise-number');
    const speed = 200;
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const increment = target / speed;
                let current = 0;
                
                counter.classList.add('animated');
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.ceil(current).toLocaleString();
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target.toLocaleString();
                    }
                };
                
                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    }, {
        threshold: 0.5
    });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Premium Testimonials Carousel
function initPremiumTestimonials() {
    const testimonialCards = document.querySelectorAll('.testimonial-card-premium');
    const prevBtn = document.querySelector('.testimonial-btn:first-child');
    const nextBtn = document.querySelector('.testimonial-btn:last-child');
    let currentIndex = 0;
    let autoplayInterval;
    
    if (testimonialCards.length === 0) return;
    
    function showTestimonial(index) {
        testimonialCards.forEach((card, i) => {
            card.classList.remove('active');
            card.style.opacity = '0';
            card.style.transform = 'translateX(100px)';
        });
        
        testimonialCards[index].classList.add('active');
        testimonialCards[index].style.opacity = '1';
        testimonialCards[index].style.transform = 'translateX(0)';
    }
    
    function nextTestimonial() {
        currentIndex = (currentIndex + 1) % testimonialCards.length;
        showTestimonial(currentIndex);
    }
    
    function prevTestimonial() {
        currentIndex = (currentIndex - 1 + testimonialCards.length) % testimonialCards.length;
        showTestimonial(currentIndex);
    }
    
    function startAutoplay() {
        autoplayInterval = setInterval(nextTestimonial, 8000);
    }
    
    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }
    
    if (prevBtn) prevBtn.addEventListener('click', () => {
        prevTestimonial();
        stopAutoplay();
        startAutoplay();
    });
    
    if (nextBtn) nextBtn.addEventListener('click', () => {
        nextTestimonial();
        stopAutoplay();
        startAutoplay();
    });
    
    // Start autoplay
    startAutoplay();
    
    // Pause on hover
    const carousel = document.querySelector('.testimonials-carousel-premium');
    if (carousel) {
        carousel.addEventListener('mouseenter', stopAutoplay);
        carousel.addEventListener('mouseleave', startAutoplay);
    }
    
    // Initialize first testimonial
    showTestimonial(0);
}

// Premium Form Validation
function initPremiumFormValidation() {
    const form = document.querySelector('.consultation-form');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        let isValid = true;
        
        // Reset previous errors
        form.querySelectorAll('.form-input-premium').forEach(input => {
            input.classList.remove('error');
        });
        
        // Validate required fields
        const requiredFields = ['name', 'email', 'phone'];
        requiredFields.forEach(field => {
            const input = form.querySelector(`[name="${field}"]`);
            if (!input.value.trim()) {
                input.classList.add('error');
                isValid = false;
            }
        });
        
        // Validate email
        const emailInput = form.querySelector('[name="email"]');
        if (emailInput && !isValidEmail(emailInput.value)) {
            emailInput.classList.add('error');
            isValid = false;
        }
        
        // Validate phone
        const phoneInput = form.querySelector('[name="phone"]');
        if (phoneInput && !isValidPhone(phoneInput.value)) {
            phoneInput.classList.add('error');
            isValid = false;
        }
        
        if (isValid) {
            // Show success notification
            showPremiumNotification('Thank you for your consultation request. We will contact you soon!', 'success');
            form.reset();
            
            // In a real application, you would submit the form data here
            console.log('Form submitted:', data);
        } else {
            showPremiumNotification('Please fill in all required fields correctly.', 'error');
        }
    });
    
    // Real-time validation
    form.querySelectorAll('.form-input-premium').forEach(input => {
        input.addEventListener('blur', function() {
            validatePremiumField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validatePremiumField(this);
            }
        });
    });
}

function validatePremiumField(field) {
    field.classList.remove('error');
    
    if (field.hasAttribute('required') && !field.value.trim()) {
        field.classList.add('error');
        return false;
    }
    
    if (field.type === 'email' && !isValidEmail(field.value)) {
        field.classList.add('error');
        return false;
    }
    
    if (field.name === 'phone' && !isValidPhone(field.value)) {
        field.classList.add('error');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// Premium Smooth Scroll
function initPremiumSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.nav-premium').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Premium Parallax Effects
function initPremiumParallax() {
    const parallaxElements = document.querySelectorAll('.hero-background, .clinic-background, .cta-background');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Premium Video Players
function initPremiumVideoPlayers() {
    const videoCards = document.querySelectorAll('.media-card, .tech-card-premium');
    
    videoCards.forEach(card => {
        const playButton = card.querySelector('.play-button-premium');
        
        if (playButton) {
            card.addEventListener('click', function() {
                // In a real application, this would open a video modal or navigate to video page
                showPremiumNotification('Video player would open here', 'info');
            });
        }
    });
}

// Premium Micro-interactions
function initPremiumMicroInteractions() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.card-premium, .tech-card-premium, .media-card, .publication-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Premium Performance Optimization
function initPremiumPerformance() {
    // Debounce scroll events
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        
        scrollTimeout = window.requestAnimationFrame(function() {
            // Scroll-based animations and updates
        });
    });
    
    // Lazy loading for images
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        img.classList.add('lazy');
        imageObserver.observe(img);
    });
    
    // Preload critical resources
    const criticalImages = document.querySelectorAll('.hero-background img, .clinic-background img');
    criticalImages.forEach(img => {
        if (img.dataset.src) {
            const preloadLink = document.createElement('link');
            preloadLink.rel = 'preload';
            preloadLink.as = 'image';
            preloadLink.href = img.dataset.src;
            document.head.appendChild(preloadLink);
        }
    });
}

// Premium Notification System
function showPremiumNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.premium-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `premium-notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-icon">${getNotificationIcon(type)}</div>
            <div class="notification-message">${message}</div>
            <button class="notification-close" aria-label="Close notification">×</button>
        </div>
    `;
    
    // Add premium styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #22c55e, #16a34a)' : 
                    type === 'error' ? 'linear-gradient(135deg, #ef4444, #dc2626)' : 
                    'linear-gradient(135deg, #3b82f6, #2563eb)'};
        color: white;
        padding: 20px 24px;
        border-radius: 16px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        max-width: 400px;
        transform: translateX(100%);
        transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.1);
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Add close functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        closeNotification(notification);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        closeNotification(notification);
    }, 5000);
}

function closeNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 400);
}

function getNotificationIcon(type) {
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ',
        warning: '⚠'
    };
    return icons[type] || icons.info;
}

// Premium Analytics and Tracking
function trackPremiumEvent(eventName, properties = {}) {
    // In a real implementation, this would send data to Google Analytics, Mixpanel, etc.
    console.log('Premium Event Tracked:', eventName, properties);
    
    // Add custom tracking for premium interactions
    if (properties.interaction === 'premium') {
        console.log('Premium user interaction detected');
    }
}

// Track premium interactions
document.addEventListener('click', function(e) {
    if (e.target.matches('.btn-primary, .btn-secondary, .btn-ghost')) {
        trackPremiumEvent('premium_button_click', {
            button_text: e.target.textContent.trim(),
            button_type: Array.from(e.target.classList).find(c => c.startsWith('btn-')),
            interaction: 'premium'
        });
    }
    
    if (e.target.matches('.nav-link')) {
        trackPremiumEvent('premium_navigation_click', {
            destination: e.target.getAttribute('href'),
            interaction: 'premium'
        });
    }
    
    if (e.target.closest('.card-premium, .tech-card-premium, .media-card')) {
        trackPremiumEvent('premium_card_click', {
            card_type: e.target.closest('[class*="card"]').className,
            interaction: 'premium'
        });
    }
});

// Premium Error Handling
window.addEventListener('error', function(e) {
    console.error('Premium JavaScript error:', e.error);
    // In production, you might want to send this to an error tracking service
});

// Premium Service Worker Registration (for PWA functionality)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/premium-sw.js')
            .then(function(registration) {
                console.log('Premium ServiceWorker registration successful');
            })
            .catch(function(error) {
                console.log('Premium ServiceWorker registration failed');
            });
    });
}

// Add CSS for ripple effect
const rippleStyles = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 12px;
    }
    
    .notification-icon {
        font-size: 20px;
        font-weight: bold;
    }
    
    .notification-message {
        flex: 1;
        font-size: 14px;
        font-weight: 500;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: background-color 0.2s ease;
    }
    
    .notification-close:hover {
        background-color: rgba(255, 255, 255, 0.2);
    }
    
    .form-input-premium.error {
        border-color: #ef4444 !important;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = rippleStyles;
document.head.appendChild(styleSheet);
