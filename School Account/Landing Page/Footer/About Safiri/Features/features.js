/**
 * features.js
 * JavaScript for Safiri by Citrus Features Page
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
    
    // ===== Features Navigation Scroll =====
    const featureNavItems = document.querySelectorAll('.features-nav-item');
    
    featureNavItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            featureNavItems.forEach(navItem => {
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
                const navHeight = document.querySelector('.features-navigation').offsetHeight;
                const totalOffset = headerHeight + navHeight + 20; // Adding 20px for spacing
                
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - totalOffset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== User Tabs Switching =====
    const userTabs = document.querySelectorAll('.user-tab');
    const userFeatureContents = document.querySelectorAll('.user-features-content');
    
    userTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            userTabs.forEach(t => {
                t.classList.remove('active');
            });
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Hide all content
            userFeatureContents.forEach(content => {
                content.classList.remove('active');
            });
            
            // Show the matching content
            const targetId = this.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });
    
    // ===== Active Menu Based on Scroll Position =====
    const featuresSection = document.querySelectorAll('.features-section');
    
    // A function to determine which section is in view
    function getCurrentSection() {
        const headerHeight = document.querySelector('.site-header').offsetHeight;
        const navHeight = document.querySelector('.features-navigation').offsetHeight;
        const scrollPosition = window.scrollY + headerHeight + navHeight + 50;
        
        let currentSection = null;
        
        featuresSection.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.id;
            }
        });
        
        return currentSection;
    }
    
    // Update active nav item based on scroll position
    function updateActiveNavItem() {
        const currentSection = getCurrentSection();
        
        if (currentSection) {
            featureNavItems.forEach(item => {
                item.classList.remove('active');
                
                if (item.getAttribute('href') === `#${currentSection}`) {
                    item.classList.add('active');
                }
            });
        }
    }
    
    // Listen for scroll events
    window.addEventListener('scroll', updateActiveNavItem);
    
    // ===== Initialize On Page Load =====
    // Set the first tab as active (if none is active)
    if (!document.querySelector('.user-tab.active')) {
        const firstTab = document.querySelector('.user-tab');
        if (firstTab) firstTab.click();
    }
    
    // Update active nav item on load
    updateActiveNavItem();
    
    // ===== Smooth Scrolling for Anchor Links =====
    document.querySelectorAll('a[href^="#"]:not(.features-nav-item)').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Only process if the target exists and is not just '#'
            if (targetId !== '#' && document.querySelector(targetId)) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.site-header').offsetHeight;
                const navHeight = document.querySelector('.features-navigation').offsetHeight;
                const totalOffset = headerHeight + navHeight + 20;
                
                const targetPosition = document.querySelector(targetId).getBoundingClientRect().top + window.pageYOffset - totalOffset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});