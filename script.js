/**
 * UniSync Modern Frontend Scripts
 * Optimized for performance and smooth micro-interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initMobileMenu();
    initScrollEffects();
    initIntersectionObserver();
    initThemeToggle();
});

// ==================== THEME TOGGLE ====================
function initThemeToggle() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById('theme-toggle');

    if (!toggleBtn) return;

    // Default to dark mode if no scheme is stored
    const storedTheme = localStorage.getItem('color-scheme') || 'dark';
    root.setAttribute('data-color-scheme', storedTheme);
    toggleBtn.textContent = storedTheme === 'dark' ? '☀️' : '🌙';

    toggleBtn.addEventListener('click', () => {
        const current = root.getAttribute('data-color-scheme');
        const next = current === 'dark' ? 'light' : 'dark';

        root.setAttribute('data-color-scheme', next);
        localStorage.setItem('color-scheme', next);
        toggleBtn.textContent = next === 'dark' ? '☀️' : '🌙';
    });
}

// ==================== NAVIGATION ====================
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Smooth scroll for anchor links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    const navHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    closeMobileMenu();
                }
            }
        });
    });

    // Mock notification for dead links
    const buttons = document.querySelectorAll('a.btn-primary, a.btn-secondary, a.btn-text');
    buttons.forEach(btn => {
        if (btn.getAttribute('href') === '#') {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                showNotification('Feature coming soon!', 'info');
            });
        }
    });
}

// ==================== MOBILE MENU ====================
function initMobileMenu() {
    const burger = document.querySelector('.burger');
    if (burger) {
        burger.addEventListener('click', () => {
            toggleMobileMenu();
        });
    }

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMobileMenu();
    });
}

function toggleMobileMenu() {
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');
    
    if (burger) burger.classList.toggle('active');
    if (navLinks) navLinks.classList.toggle('active');
}

function closeMobileMenu() {
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');
    
    if (burger && burger.classList.contains('active')) {
        burger.classList.remove('active');
    }
    if (navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
    }
}

// ==================== SCROLL EFFECTS (THROTTLED/RAF) ====================
function initScrollEffects() {
    const navbar = document.querySelector('.navbar');
    let isTicking = false;

    window.addEventListener('scroll', () => {
        if (!isTicking) {
            window.requestAnimationFrame(() => {
                const scrollTop = window.scrollY;
                if (scrollTop > 20) {
                    navbar.style.boxShadow = '0 10px 30px -10px rgba(0, 0, 0, 0.2)';
                    navbar.style.padding = '0';
                } else {
                    navbar.style.boxShadow = 'none';
                    navbar.style.padding = '0.5rem 0';
                }
                isTicking = false;
            });
            isTicking = true;
        }
    });

    // Trigger once on load
    window.dispatchEvent(new Event('scroll'));
}

// ==================== INTERSECTION OBSERVER (REVEALS) ====================
function initIntersectionObserver() {
    const revealElements = document.querySelectorAll('.reveal');
    
    // Fallback for missing elements
    if (!revealElements.length) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
}

// ==================== NOTIFICATIONS ====================
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) existingNotification.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Dynamic styling based on theme variables handled via JS for exact colors
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        padding: 1rem 1.5rem;
        background: var(--color-surface);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        color: var(--color-text);
        border: 1px solid var(--color-brand-cyan);
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0, 229, 255, 0.2);
        z-index: 10000;
        font-weight: 500;
        max-width: 400px;
        transform: translateY(100px);
        opacity: 0;
        transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.4s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Slide in
    requestAnimationFrame(() => {
        notification.style.transform = 'translateY(0)';
        notification.style.opacity = '1';
    });
    
    // Slide out
    setTimeout(() => {
        notification.style.transform = 'translateY(100px)';
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 400); // Wait for transition
    }, 3000);
}

console.log('UniSync Modern initialized successfully!');