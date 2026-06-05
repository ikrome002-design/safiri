/**
 * Safety Guidelines Page JavaScript
 * Handles interactivity for the Safiri by Citrus Driver Account Safety Guidelines page
 */

// Wait for DOM to fully load
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle functionality
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate the hamburger menu bars
            const bars = document.querySelectorAll('.bar');
            bars.forEach(function(bar) {
                bar.classList.toggle('active');
            });
        });
    }
    
    // Back to top button functionality
    const backToTopButton = document.getElementById('backToTop');
    
    if (backToTopButton) {
        // Show button when user scrolls down 300px from the top
        window.onscroll = function() {
            if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
                backToTopButton.style.display = 'block';
            } else {
                backToTopButton.style.display = 'none';
            }
        };
        
        // Scroll to top when button is clicked
        backToTopButton.addEventListener('click', function() {
            // For Safari
            document.body.scrollTop = 0;
            // For Chrome, Firefox, IE and Opera
            document.documentElement.scrollTop = 0;
        });
    }
    
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            // Only process links that point to elements on this page
            const targetId = this.getAttribute('href');
            
            if (targetId !== '#' && document.querySelector(targetId)) {
                e.preventDefault();
                
                const targetElement = document.querySelector(targetId);
                const headerOffset = 80; // Account for fixed header
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Highlight the current section in the table of contents
    const guideSections = document.querySelectorAll('.guideline-section');
    const tocLinks = document.querySelectorAll('.toc a');
    
    // Add active class to TOC links when section is in viewport
    window.addEventListener('scroll', function() {
        let current = '';
        
        guideSections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });
        
        tocLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
    
    // Add style for active TOC links
    const styleSheet = document.styleSheets[0];
    styleSheet.insertRule('.toc a.active { color: var(--accent-color); font-weight: bold; padding-left: 5px; }', styleSheet.cssRules.length);
    
    // Section hover animation refinement
    const guidelineSections = document.querySelectorAll('.guideline-section');
    
    guidelineSections.forEach(function(section) {
        section.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 16px rgba(26, 115, 232, 0.1)';
        });
        
        section.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.05)';
        });
    });
});