/**
 * pricing.js
 * JavaScript for Safiri by Citrus Pricing Page
 */

document.addEventListener('DOMContentLoaded', function() {
    // ===== Mobile Menu Toggle =====
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('show');
            mobileMenuToggle.classList.toggle('active');
        });
    }
    
    // ===== Pricing Navigation =====
    const pricingNavItems = document.querySelectorAll('.pricing-nav-item');
    
    pricingNavItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            pricingNavItems.forEach(navItem => {
                navItem.classList.remove('active');
            });
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Scroll to the section
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Get the height of the sticky header and navigation
                const headerHeight = document.querySelector('.site-header').offsetHeight;
                const navHeight = document.querySelector('.pricing-navigation').offsetHeight;
                const totalOffset = headerHeight + navHeight + 20; // Adding 20px for spacing
                
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - totalOffset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== Update active nav item based on scroll position =====
    const sections = document.querySelectorAll('.section');
    
    function getCurrentSection() {
        const headerHeight = document.querySelector('.site-header').offsetHeight;
        const navHeight = document.querySelector('.pricing-navigation').offsetHeight;
        const scrollPosition = window.scrollY + headerHeight + navHeight + 50;
        
        let currentSection = null;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.id;
            }
        });
        
        return currentSection;
    }
    
    function updateActiveNavItem() {
        const currentSection = getCurrentSection();
        
        if (currentSection) {
            pricingNavItems.forEach(item => {
                item.classList.remove('active');
                
                if (item.getAttribute('href') === `#${currentSection}`) {
                    item.classList.add('active');
                }
            });
        }
    }
    
    window.addEventListener('scroll', updateActiveNavItem);
    
    // ===== Tab Switching =====
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Get parent tab container
            const tabContainer = this.closest('.options-tabs, .plans-tabs, .invoicing-tabs');
            // Get related tab content container
            const tabContent = tabContainer.nextElementSibling;
            // Get target panel ID
            const targetId = this.getAttribute('data-target');
            
            // Remove active class from all buttons in this tab group
            tabContainer.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Hide all panels in this tab content
            tabContent.querySelectorAll('.tab-panel').forEach(panel => {
                panel.classList.remove('active');
            });
            
            // Show target panel
            document.getElementById(targetId).classList.add('active');
        });
    });
    
    // ===== FAQ Accordion =====
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');
        const icon = item.querySelector('.accordion-icon i');
        
        header.addEventListener('click', function() {
            // Check if current item is active
            const isActive = item.classList.contains('active');
            
            // Close all accordion items
            accordionItems.forEach(accItem => {
                accItem.classList.remove('active');
                accItem.querySelector('.accordion-icon i').className = 'fas fa-plus';
            });
            
            // If current item was not active, open it
            if (!isActive) {
                item.classList.add('active');
                icon.className = 'fas fa-minus';
            }
        });
    });
    
    // ===== Smooth Scrolling for Anchor Links =====
    document.querySelectorAll('a[href^="#"]:not(.pricing-nav-item)').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Only process if the target exists and is not just '#'
            if (targetId !== '#' && document.querySelector(targetId)) {
                e.preventDefault();
                
                // Get the height of the sticky header and navigation
                const headerHeight = document.querySelector('.site-header').offsetHeight;
                const navHeight = document.querySelector('.pricing-navigation').offsetHeight;
                const totalOffset = headerHeight + navHeight + 20;
                
                const targetPosition = document.querySelector(targetId).getBoundingClientRect().top + window.pageYOffset - totalOffset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== Animation on scroll =====
    function animateOnScroll() {
        const elementsToAnimate = document.querySelectorAll('.overview-card, .model-card, .option-card, .plan-card, .tier-card, .feature-card, .tool-card, .option-item, .accordion-item');
        
        elementsToAnimate.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight;
            
            if (elementPosition < screenPosition - 100) {
                element.classList.add('animate-in');
            }
        });
    }
    
    // Add animation class to CSS
    const style = document.createElement('style');
    style.innerHTML = `
        .overview-card, .model-card, .option-card, .plan-card, .tier-card, 
        .feature-card, .tool-card, .option-item, .accordion-item {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.5s ease, transform 0.5s ease;
        }
        
        .animate-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
    
    // Run on page load and scroll
    animateOnScroll();
    window.addEventListener('scroll', animateOnScroll);
});