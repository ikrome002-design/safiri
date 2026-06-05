/**
 * Safiri by Citrus - Benefits Page JavaScript
 * Created: March 2025
 */

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle functionality
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
    }
    
    // Benefits tab navigation
    const navTabs = document.querySelectorAll('.nav-tab');
    const benefitsSections = document.querySelectorAll('.user-benefits-section');
    
    if (navTabs.length && benefitsSections.length) {
        navTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Remove active class from all tabs and sections
                navTabs.forEach(t => t.classList.remove('active'));
                benefitsSections.forEach(s => s.classList.remove('active'));
                
                // Add active class to clicked tab
                tab.classList.add('active');
                
                // Show corresponding section
                const targetId = tab.getAttribute('data-target');
                const targetSection = document.getElementById(`${targetId}-benefits`);
                if (targetSection) {
                    targetSection.classList.add('active');
                }
            });
        });
    }
    
    // Handle hash links in URL
    function handleHashChange() {
        const hash = window.location.hash;
        if (hash) {
            // Check if hash corresponds to a user type tab
            const userTypes = ['schools', 'parents', 'drivers'];
            const userType = hash.replace('#', '');
            
            if (userTypes.includes(userType)) {
                // Activate corresponding tab
                const tab = document.querySelector(`.nav-tab[data-target="${userType}"]`);
                if (tab) {
                    tab.click();
                }
            }
        }
    }
    
    // Handle hash on page load
    handleHashChange();
    
    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    // Demo request button
    const demoBtn = document.querySelector('.demo-btn');
    
    if (demoBtn) {
        demoBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // In a real implementation, this would open a modal or navigate to a contact form
            // For this example, we'll use a simple alert
            alert('Thank you for your interest in a demo! A member of our team will contact you shortly.');
        });
    }
    
    // Animate benefit cards on scroll
    const benefitCards = document.querySelectorAll('.benefit-card, .technical-card, .value-card');
    
    if (benefitCards.length && 'IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            threshold: 0.1,
            rootMargin: '0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    // Once animated, no need to observe anymore
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        benefitCards.forEach(card => {
            observer.observe(card);
        });
    }
    
    // Back to top button functionality
    const backToTopBtn = document.getElementById('back-to-top');
    
    if (backToTopBtn) {
        // Show/hide back to top button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
        
        // Smooth scroll to top when clicked
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Close mobile menu if open
                if (mainNav && mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                    document.body.classList.remove('menu-open');
                }
                
                // Calculate position accounting for fixed header
                const headerHeight = document.querySelector('.site-header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Sticky header shadow on scroll
    const header = document.querySelector('.site-header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 10) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
    
    // Add animation classes to benefits cards
    document.querySelectorAll('.benefit-card').forEach((card, index) => {
        card.classList.add('animate-delay');
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Add hover effects to category headers
    document.querySelectorAll('.category-header').forEach(header => {
        header.addEventListener('mouseenter', function() {
            this.querySelector('.category-icon').classList.add('pulse');
        });
        
        header.addEventListener('mouseleave', function() {
            this.querySelector('.category-icon').classList.remove('pulse');
        });
    });
    
    // Add CSS animations for better interactivity
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
        
        .pulse {
            animation: pulse 0.5s ease-in-out;
        }
        
        .animate {
            animation: fadeInUp 0.6s ease-out forwards;
        }
        
        .animate-delay {
            opacity: 0;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
});