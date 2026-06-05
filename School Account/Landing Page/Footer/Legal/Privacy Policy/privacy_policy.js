/**
 * Safiri by Citrus - Privacy Policy Page JavaScript
 * 
 * This file handles all the interactive functionality for the Privacy Policy page
 * including mobile navigation, smooth scrolling, back to top button, and active
 * navigation highlighting.
 */

document.addEventListener('DOMContentLoaded', function() {
    // References to DOM elements
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const backToTopButton = document.getElementById('backToTop');
    const policyNavLinks = document.querySelectorAll('.policy-nav-list a');
    const policyContentSections = document.querySelectorAll('.policy-section');

    // ==================== Mobile Menu Toggle ====================
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            mainNav.classList.toggle('active');
            
            // Toggle the display style of mainNav
            if (mainNav.classList.contains('active')) {
                mainNav.style.display = 'block';
            } else {
                setTimeout(() => {
                    mainNav.style.display = '';
                }, 300); // Match the transition duration
            }

            // Animate the hamburger menu
            const spans = this.querySelectorAll('span');
            if (this.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // ==================== Back to Top Button ====================
    if (backToTopButton) {
        // Show/hide back to top button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        });

        // Scroll to top when the button is clicked
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==================== Smooth Scrolling for Policy Navigation ====================
    policyNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the target section ID from the href
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Calculate offset based on header height
                const headerHeight = document.querySelector('.site-header').offsetHeight;
                const policyNavHeight = document.querySelector('.policy-navigation').offsetHeight;
                const offset = headerHeight + policyNavHeight + 20; // Added extra padding
                
                // Get the target section's position
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - offset;
                
                // Smooth scroll to the target section
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (mainNav.classList.contains('active')) {
                    mobileMenuToggle.click();
                }
            }
        });
    });

    // ==================== Highlight Active Section on Scroll ====================
    window.addEventListener('scroll', highlightActiveSection);

    function highlightActiveSection() {
        // Get current scroll position
        const scrollPosition = window.pageYOffset;
        
        // Get the position of each section and update the active nav item
        policyContentSections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const headerHeight = document.querySelector('.site-header').offsetHeight;
            const policyNavHeight = document.querySelector('.policy-navigation').offsetHeight;
            const offset = headerHeight + policyNavHeight;
            
            if (scrollPosition >= sectionTop - offset - 50 && 
                scrollPosition < sectionTop + sectionHeight - offset) {
                
                // Remove active class from all nav items
                policyNavLinks.forEach(link => {
                    link.classList.remove('active');
                });
                
                // Add active class to the corresponding nav item
                const correspondingNavItem = document.querySelector(`.policy-nav-list a[href="#${section.id}"]`);
                if (correspondingNavItem) {
                    correspondingNavItem.classList.add('active');
                }
            }
        });
    }

    // Initial call to set the active section
    highlightActiveSection();

    // ==================== Accordion Functionality for Mobile ====================
    if (window.innerWidth <= 768) {
        const sectionHeaders = document.querySelectorAll('.section-header');
        
        sectionHeaders.forEach(header => {
            header.addEventListener('click', function() {
                const content = this.nextElementSibling;
                
                // Toggle the content visibility
                if (content.style.maxHeight) {
                    content.style.maxHeight = null;
                    this.classList.remove('active');
                } else {
                    content.style.maxHeight = content.scrollHeight + 'px';
                    this.classList.add('active');
                }
            });
        });
    }
});