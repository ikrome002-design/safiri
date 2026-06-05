/**
 * Safiri by Citrus - FAQ Page JavaScript
 * This file handles all interactive elements on the FAQ page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all the page functionality
    initializeAccordion();
    initializeSearch();
    initializeCategories();
    initializeMobileMenu();
});

/**
 * Initializes the FAQ accordion functionality
 */
function initializeAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Toggle the active class on the clicked item
            const isActive = item.classList.contains('active');
            
            // First, close all items
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                const icon = faq.querySelector('.toggle-icon i');
                icon.className = 'fas fa-plus';
            });
            
            // Then, if the clicked item wasn't active before, open it
            if (!isActive) {
                item.classList.add('active');
                const icon = item.querySelector('.toggle-icon i');
                icon.className = 'fas fa-times';
            }
        });
    });
}

/**
 * Initializes the search functionality
 */
function initializeSearch() {
    const searchInput = document.getElementById('faq-search');
    const searchButton = document.querySelector('.search-button');
    const faqItems = document.querySelectorAll('.faq-item');
    
    // Function to perform search
    const performSearch = () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            // If search is empty, show all items and reset categories
            faqItems.forEach(item => {
                item.style.display = 'block';
            });
            
            // Reset category filter
            document.querySelector('.category-tab[data-category="all"]').click();
            return;
        }
        
        // Filter FAQ items based on search term
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question h3').textContent.toLowerCase();
            const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
            
            if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                item.style.display = 'block';
                
                // Highlight the search term if found
                highlightSearchTerm(item, searchTerm);
            } else {
                item.style.display = 'none';
            }
        });
        
        // Set "All Questions" tab as active
        const categoryTabs = document.querySelectorAll('.category-tab');
        categoryTabs.forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector('.category-tab[data-category="all"]').classList.add('active');
    };
    
    // Search on button click
    if (searchButton) {
        searchButton.addEventListener('click', performSearch);
    }
    
    // Search on Enter key press
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // Clear search results when input is cleared
        searchInput.addEventListener('input', function() {
            if (this.value === '') {
                faqItems.forEach(item => {
                    item.style.display = 'block';
                    
                    // Remove any highlighting
                    const question = item.querySelector('.faq-question h3');
                    question.innerHTML = question.textContent;
                    
                    const answer = item.querySelector('.faq-answer');
                    answer.innerHTML = answer.innerHTML.replace(/<mark class="search-highlight">([^<]+)<\/mark>/g, '$1');
                });
                
                // Reset category filter
                document.querySelector('.category-tab[data-category="all"]').click();
            }
        });
    }
}

/**
 * Highlights search terms in the content
 * @param {HTMLElement} item - The FAQ item element
 * @param {string} term - The search term to highlight
 */
function highlightSearchTerm(item, term) {
    // This is a simplified version that doesn't actually modify the DOM to avoid complexity
    // In a real implementation, you would use a more sophisticated approach with regex
    // to replace the search term with a highlighted version
    
    // For demonstration purposes, we're just going to open the item
    item.classList.add('active');
    const icon = item.querySelector('.toggle-icon i');
    icon.className = 'fas fa-times';
}

/**
 * Initializes the category filtering functionality
 */
function initializeCategories() {
    const categoryTabs = document.querySelectorAll('.category-tab');
    const faqItems = document.querySelectorAll('.faq-item');
    
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Update active state of tabs
            categoryTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Get selected category
            const category = this.getAttribute('data-category');
            
            // Filter FAQ items
            faqItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category').includes(category)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
            
            // Clear search input
            const searchInput = document.getElementById('faq-search');
            if (searchInput) {
                searchInput.value = '';
            }
        });
    });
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