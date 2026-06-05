/**
 * Terms of Service JavaScript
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
    const termsNavItems = document.querySelectorAll('.terms-nav-item');
    
    termsNavItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            termsNavItems.forEach(navItem => {
                navItem.classList.remove('active');
            });
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Get the target section id from the href attribute
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Calculate the position to scroll to (accounting for fixed header)
                const headerOffset = 160; // Header + terms navigation height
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
        
        // Get all terms sections
        const termsSections = document.querySelectorAll('.terms-section');
        
        // Check which section is currently in view
        termsSections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const headerOffset = 160; // Same as above
            
            if (
                scrollPosition >= sectionTop - headerOffset - 20 && 
                scrollPosition < sectionTop + sectionHeight - headerOffset
            ) {
                const sectionId = section.getAttribute('id');
                
                // Remove active class from all navigation items
                termsNavItems.forEach(item => {
                    item.classList.remove('active');
                });
                
                // Add active class to the corresponding navigation item
                const activeNavItem = document.querySelector(`.terms-nav-item[href="#${sectionId}"]`);
                if (activeNavItem) {
                    activeNavItem.classList.add('active');
                }
            }
        });
    });
    
    // Make terms navigation sticky after scrolling past hero section
    const termsNavigation = document.querySelector('.terms-navigation');
    const heroSection = document.querySelector('.hero-section');
    
    if (termsNavigation && heroSection) {
        window.addEventListener('scroll', function() {
            const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
            const scrollPosition = window.scrollY;
            
            if (scrollPosition > heroBottom - 80) {
                termsNavigation.classList.add('sticky');
            } else {
                termsNavigation.classList.remove('sticky');
            }
        });
    }
    
    // Animate the user journey steps when they come into view
    const userJourney = document.querySelector('.user-journey');
    const journeySteps = document.querySelectorAll('.journey-step');
    
    if (userJourney && journeySteps.length) {
        // Set initial opacity
        journeySteps.forEach((step, index) => {
            step.style.opacity = '0';
            step.style.transform = 'translateY(20px)';
            step.style.transition = `opacity 0.4s ease ${index * 0.2}s, transform 0.4s ease ${index * 0.2}s`;
        });
        
        // Check if element is in viewport
        function isInViewport(element) {
            const rect = element.getBoundingClientRect();
            return (
                rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8
            );
        }
        
        // Function to handle animation
        function handleAnimation() {
            if (isInViewport(userJourney)) {
                journeySteps.forEach(step => {
                    step.style.opacity = '1';
                    step.style.transform = 'translateY(0)';
                });
                // Remove event listener once animation is triggered
                window.removeEventListener('scroll', handleAnimation);
            }
        }
        
        // Add scroll event listener
        window.addEventListener('scroll', handleAnimation);
        
        // Check initially (in case already in viewport)
        handleAnimation();
    }
    
    // Add expand/collapse functionality to subsections for mobile view
    if (window.innerWidth < 768) {
        const subsections = document.querySelectorAll('.subsection');
        
        subsections.forEach(subsection => {
            const heading = subsection.querySelector('h3');
            const content = subsection.querySelector('p, .definitions-list, .bullet-list');
            
            if (heading && content) {
                // Initially hide content
                content.style.display = 'none';
                
                // Add toggle indicator
                heading.innerHTML += ' <span class="toggle-indicator">+</span>';
                heading.style.cursor = 'pointer';
                
                // Add click event
                heading.addEventListener('click', function() {
                    const indicator = this.querySelector('.toggle-indicator');
                    
                    if (content.style.display === 'none') {
                        content.style.display = 'block';
                        indicator.textContent = '-';
                    } else {
                        content.style.display = 'none';
                        indicator.textContent = '+';
                    }
                });
            }
        });
    }
    
    // Initialize the page with the correct active section
    function initializeActiveSectionHighlight() {
        // Get the hash from the URL if present
        let hash = window.location.hash;
        
        // If there's no hash, default to the first section
        if (!hash) {
            const firstSection = document.querySelector('.terms-section');
            if (firstSection) {
                hash = `#${firstSection.id}`;
            }
        }
        
        // Activate the corresponding navigation item
        if (hash) {
            const navItem = document.querySelector(`.terms-nav-item[href="${hash}"]`);
            if (navItem) {
                navItem.click();
            }
        }
    }
    
    // Call the initialization function
    initializeActiveSectionHighlight();
});