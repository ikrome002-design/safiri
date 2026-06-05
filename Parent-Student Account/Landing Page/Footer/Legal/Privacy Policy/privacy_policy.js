/**
 * Privacy Policy JavaScript
 * Safiri by Citrus
 * Created: March 2025
 */

// Wait for DOM content to be fully loaded before executing
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle functionality
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            
            // Toggle animation for the menu icon
            const spans = this.querySelectorAll('span');
            spans.forEach(span => span.classList.toggle('active'));
            
            if (mainNav.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // Smooth scrolling for navigation links
    const policyNavItems = document.querySelectorAll('.policy-nav-item');
    
    policyNavItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            policyNavItems.forEach(navItem => {
                navItem.classList.remove('active');
            });
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Get the target section id from the href attribute
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Calculate the position to scroll to (accounting for fixed header)
                const headerOffset = 160; // Header + policy navigation height
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                // Smooth scroll to target section
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Highlight the current active section based on scroll position
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        
        // Get all policy sections
        const policySections = document.querySelectorAll('.policy-section');
        
        // Check which section is currently in view
        policySections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const headerOffset = 160; // Same as above
            
            if (
                scrollPosition >= sectionTop - headerOffset - 20 && 
                scrollPosition < sectionTop + sectionHeight - headerOffset
            ) {
                const sectionId = section.getAttribute('id');
                
                // Remove active class from all navigation items
                policyNavItems.forEach(item => {
                    item.classList.remove('active');
                });
                
                // Add active class to the corresponding navigation item
                const activeNavItem = document.querySelector(`.policy-nav-item[href="#${sectionId}"]`);
                if (activeNavItem) {
                    activeNavItem.classList.add('active');
                }
            }
        });
    });
    
    // Make policy navigation sticky after scrolling past hero section
    const policyNavigation = document.querySelector('.policy-navigation');
    const heroSection = document.querySelector('.hero-section');
    
    if (policyNavigation && heroSection) {
        window.addEventListener('scroll', function() {
            const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
            const scrollPosition = window.scrollY;
            
            if (scrollPosition > heroBottom - 80) {
                policyNavigation.classList.add('sticky');
            } else {
                policyNavigation.classList.remove('sticky');
            }
        });
    }
    
    // Initialize the page with the correct active section
    // This ensures the correct navigation item is highlighted on page load
    function initializeActiveSectionHighlight() {
        // Get the hash from the URL if present
        let hash = window.location.hash;
        
        // If there's no hash, default to the first section
        if (!hash) {
            const firstSection = document.querySelector('.policy-section');
            if (firstSection) {
                hash = `#${firstSection.id}`;
            }
        }
        
        // Activate the corresponding navigation item
        if (hash) {
            const navItem = document.querySelector(`.policy-nav-item[href="${hash}"]`);
            if (navItem) {
                navItem.click();
            }
        }
    }
    
    // Call the initialization function
    initializeActiveSectionHighlight();
});