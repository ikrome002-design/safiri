/**
 * Safiri by Citrus - Partnered Schools Page JavaScript
 * This file handles all interactive elements on the Partnered Schools page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all the page functionality
    initializeNavigation();
    initializeSearchAndFilters();
    initializeMobileMenu();
    animateOnScroll();
});

/**
 * Handles the sticky navigation and active section highlighting
 */
/**
 * Handles the sticky navigation and active section highlighting
 */
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    
    // Make the navigation sticky on scroll
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        
        // Set active navigation item based on scroll position
        sections.forEach((section, index) => {
            const sectionTop = section.offsetTop - 200; // Adjust for sticky header
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                // Remove active class from all nav items
                navItems.forEach(item => item.classList.remove('active'));
                
                // Add active class to current nav item
                navItems[index].classList.add('active');
            }
        });
    });
    
    // Smooth scroll to section when navigation item is clicked
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 150,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Initializes the search functionality and filter controls
 */
function initializeSearchAndFilters() {
    const searchInput = document.getElementById('school-search');
    const searchButton = document.getElementById('search-button');
    const locationFilter = document.getElementById('location-filter');
    const schoolTypeFilter = document.getElementById('school-type-filter');
    const resetButton = document.getElementById('reset-filters');
    
    // Search functionality
    if (searchButton && searchInput) {
        searchButton.addEventListener('click', function() {
            performSearch(searchInput.value);
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(searchInput.value);
            }
        });
    }
    
    // Filter functionality
    if (locationFilter) {
        locationFilter.addEventListener('change', function() {
            applyFilters();
        });
    }
    
    if (schoolTypeFilter) {
        schoolTypeFilter.addEventListener('change', function() {
            applyFilters();
        });
    }
    
    // Reset filters
    if (resetButton) {
        resetButton.addEventListener('click', function() {
            if (searchInput) searchInput.value = '';
            if (locationFilter) locationFilter.value = '';
            if (schoolTypeFilter) schoolTypeFilter.value = '';
            applyFilters();
        });
    }
}

/**
 * Performs search operation (placeholder for actual implementation)
 * @param {string} query - The search query
 */
function performSearch(query) {
    console.log('Searching for:', query);
    // This would typically connect to a backend API to search schools
    // For now, we'll just show an alert
    if (query.trim() !== '') {
        alert(`Searching for schools matching: "${query}"\n\nIn a real implementation, this would connect to a backend API.`);
    }
}

/**
 * Applies selected filters (placeholder for actual implementation)
 */
function applyFilters() {
    const location = document.getElementById('location-filter')?.value || '';
    const schoolType = document.getElementById('school-type-filter')?.value || '';
    
    console.log('Applying filters:', { location, schoolType });
    // This would typically filter the displayed schools based on selection
    // For now, we'll just show what filters were applied
    if (location || schoolType) {
        let message = 'Filters applied:';
        if (location) message += `\nLocation: ${location}`;
        if (schoolType) message += `\nSchool Type: ${schoolType}`;
        
        // In a real implementation, this would filter the displayed results
        console.log(message);
    }
}

/**
 * Initializes the mobile menu functionality
 */
function initializeMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (menuToggle && navList) {
        menuToggle.addEventListener('click', function() {
            // Toggle active class on menu button
            menuToggle.classList.toggle('active');
            
            // Toggle mobile nav visibility
            if (navList.style.display === 'flex') {
                navList.style.display = 'none';
            } else {
                navList.style.display = 'flex';
                navList.style.flexDirection = 'column';
                navList.style.position = 'absolute';
                navList.style.top = '80px';
                navList.style.right = '20px';
                navList.style.backgroundColor = '#fff';
                navList.style.padding = '20px';
                navList.style.borderRadius = '10px';
                navList.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
                navList.style.zIndex = '1000';
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInside = menuToggle.contains(event.target) || navList.contains(event.target);
            
            if (!isClickInside && navList.style.display === 'flex') {
                navList.style.display = 'none';
                menuToggle.classList.remove('active');
            }
        });
        
        // Close menu when window is resized to desktop size
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                navList.style.display = '';
                navList.style.flexDirection = '';
                navList.style.position = '';
                navList.style.top = '';
                navList.style.right = '';
                navList.style.backgroundColor = '';
                navList.style.padding = '';
                navList.style.borderRadius = '';
                navList.style.boxShadow = '';
                navList.style.zIndex = '';
                
                menuToggle.classList.remove('active');
            }
        });
    }
}

/**
 * Animates elements as they come into view during scrolling
 */
function animateOnScroll() {
    // Get all elements that should be animated
    const elements = document.querySelectorAll('.feature-card, .profile-card, .service-card, .featured-school-card');
    
    // Create an Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If element is visible
            if (entry.isIntersecting) {
                // Add the animation class
                entry.target.classList.add('fade-in');
                // Stop observing the element
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null, // viewport
        threshold: 0.1, // trigger when 10% of the element is visible
        rootMargin: '0px 0px -50px 0px' // adjust trigger point
    });
    
    // Observe each element
    elements.forEach(element => {
        observer.observe(element);
    });
}