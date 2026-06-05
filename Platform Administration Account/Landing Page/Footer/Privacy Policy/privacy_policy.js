/**
 * JavaScript for Safiri by Citrus Privacy Policy Page
 * Date: March 2025
 * Description: Handles interactivity for the Platform Administrator Account's Privacy Policy page
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile menu toggle functionality
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (mobileMenuToggle && navList) {
        mobileMenuToggle.addEventListener('click', function() {
            navList.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Policy navigation - highlight active section on scroll
    const policyNavItems = document.querySelectorAll('.policy-nav-item');
    const policySections = document.querySelectorAll('.policy-section');
    
    // Smooth scroll to sections when clicking on navigation items
    policyNavItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Calculate offset to account for sticky header and navigation
                const headerHeight = document.querySelector('.site-header').offsetHeight;
                const navHeight = document.querySelector('.policy-navigation').offsetHeight;
                const offset = headerHeight + navHeight + 20; // 20px extra padding
                
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Update active navigation item based on scroll position
    function updateActiveNavItem() {
        const scrollPosition = window.scrollY;
        
        // Get the current active section based on scroll position
        let activeSection = null;
        
        policySections.forEach(section => {
            const headerHeight = document.querySelector('.site-header').offsetHeight;
            const navHeight = document.querySelector('.policy-navigation').offsetHeight;
            const offset = headerHeight + navHeight + 100; // Add some buffer
            
            const sectionTop = section.offsetTop - offset;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                activeSection = section.id;
            }
        });
        
        // Update navigation item highlighting
        policyNavItems.forEach(item => {
            const targetId = item.getAttribute('href').substring(1);
            
            if (targetId === activeSection) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }
    
    // Initial call to set the active nav item based on page load position
    updateActiveNavItem();
    
    // Update active nav item when scrolling
    window.addEventListener('scroll', updateActiveNavItem);
    
    // Accordion functionality for data sharing section
    const sharingHeaders = document.querySelectorAll('.sharing-header');
    
    sharingHeaders.forEach(header => {
        header.addEventListener('click', function() {
            // Toggle active class on the header
            this.classList.toggle('active');
            
            // Toggle show class on the content
            const content = this.nextElementSibling;
            content.classList.toggle('show');
        });
    });
    
    // Card hover effects with enhanced animations
    const hoverElements = document.querySelectorAll('.definition-item, .legal-basis-item, .purpose-card, .right-card, .contact-card, .function-card, .responsibility-card');
    
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = 'var(--box-shadow-md)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'var(--box-shadow-sm)';
        });
    });
    
    // Scroll to top button functionality
    const createScrollToTopButton = () => {
        // Create the button element
        const scrollToTopBtn = document.createElement('button');
        scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        scrollToTopBtn.classList.add('scroll-to-top');
        scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
        scrollToTopBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background-color: var(--primary-color);
            color: white;
            border: none;
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.3s, visibility 0.3s;
            box-shadow: var(--box-shadow-md);
            z-index: 99;
        `;
        
        // Add to the document
        document.body.appendChild(scrollToTopBtn);
        
        // Show/hide the button based on scroll position
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.style.opacity = '1';
                scrollToTopBtn.style.visibility = 'visible';
            } else {
                scrollToTopBtn.style.opacity = '0';
                scrollToTopBtn.style.visibility = 'hidden';
            }
        });
        
        // Scroll to top when clicked
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    };
    
    // Initialize scroll to top button
    createScrollToTopButton();
    
    // Handle external links - open in new tab
    const externalLinks = document.querySelectorAll('a[href^="http"]');
    
    externalLinks.forEach(link => {
        if (!link.getAttribute('target')) {
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
        }
    });
    
    // Enhanced functionality for mobile navigation
    if (window.innerWidth <= 768) {
        // Make the navigation drawer close when a link is clicked
        const navLinks = document.querySelectorAll('.nav-list a');
        
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navList.classList.contains('active')) {
                    navList.classList.remove('active');
                    if (mobileMenuToggle) {
                        mobileMenuToggle.classList.remove('active');
                    }
                }
            });
        });
    }
    
    // Highlight the section cards on navigation
    function highlightSection(sectionId) {
        const allSections = document.querySelectorAll('.policy-section');
        allSections.forEach(section => {
            section.classList.remove('highlighted');
        });
        
        if (sectionId) {
            const currentSection = document.getElementById(sectionId);
            if (currentSection) {
                currentSection.classList.add('highlighted');
                
                // Add a small animation effect
                currentSection.style.transition = 'background-color 0.5s ease';
                currentSection.style.backgroundColor = 'rgba(26, 115, 232, 0.05)';
                
                // Remove the background color after a delay
                setTimeout(() => {
                    currentSection.style.backgroundColor = '';
                }, 1000);
            }
        }
    }
    
    // Bind the highlight function to nav clicks
    policyNavItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetId = this.getAttribute('href').substring(1);
            highlightSection(targetId);
        });
    });
    
    // Add keyboard navigation for accessibility
    document.addEventListener('keydown', function(e) {
        // If Tab key is pressed, handle focus styles
        if (e.key === 'Tab') {
            document.body.classList.add('using-keyboard');
        }
        
        // If Escape key is pressed, close mobile menu if open
        if (e.key === 'Escape' && navList && navList.classList.contains('active')) {
            navList.classList.remove('active');
            if (mobileMenuToggle) {
                mobileMenuToggle.classList.remove('active');
            }
        }
    });
    
    // Remove keyboard focus styles when mouse is used
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('using-keyboard');
    });
    
    // Add CSS for keyboard focus styles
    const styleElement = document.createElement('style');
    styleElement.textContent = `
        .using-keyboard a:focus,
        .using-keyboard button:focus {
            outline: 2px solid var(--primary-color);
            outline-offset: 2px;
        }
        
        a:focus,
        button:focus {
            outline: none;
        }
    `;
    document.head.appendChild(styleElement);
});