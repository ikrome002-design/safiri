/**
 * Safiri by Citrus - Blog Page JavaScript
 * 
 * This script adds functionality to the blog page including:
 * - Featured posts carousel
 * - Mobile menu toggle
 * - Category and date filtering
 * - Search functionality
 * - Load more content
 * - Subscribe form handling
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initFeaturedCarousel();
    initFilters();
    initSearch();
    initLoadMore();
    initSubscribeForm();
});

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.style.display = mainNav.style.display === 'block' ? 'none' : 'block';
            mobileMenuToggle.classList.toggle('active');
        });
    }
    
    // Reset mobile menu on window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 576 && mainNav) {
            mainNav.style.display = '';
            if (mobileMenuToggle) {
                mobileMenuToggle.classList.remove('active');
            }
        }
    });
}

/**
 * Featured Posts Carousel
 */
function initFeaturedCarousel() {
    const track = document.getElementById('featured-carousel-track');
    const prevButton = document.getElementById('featured-prev');
    const nextButton = document.getElementById('featured-next');
    
    if (!track || !prevButton || !nextButton) return;
    
    let currentIndex = 0;
    const items = track.querySelectorAll('.carousel-item');
    const itemCount = items.length;
    
    // Determine how many items to show based on screen width
    function getItemsPerView() {
        if (window.innerWidth < 768) return 1;
        if (window.innerWidth < 992) return 2;
        return 3;
    }
    
    // Update carousel position
    function updateCarousel() {
        const itemsPerView = getItemsPerView();
        const itemWidth = 100 / itemsPerView;
        track.style.transform = `translateX(-${currentIndex * itemWidth}%)`;
        
        // Update item widths
        items.forEach(item => {
            item.style.flex = `0 0 ${itemWidth}%`;
        });
        
        // Update button states
        prevButton.disabled = currentIndex === 0;
        nextButton.disabled = currentIndex >= itemCount - itemsPerView;
        
        // Visual feedback for disabled buttons
        prevButton.style.opacity = prevButton.disabled ? '0.5' : '1';
        nextButton.style.opacity = nextButton.disabled ? '0.5' : '1';
    }
    
    // Initialize carousel
    updateCarousel();
    
    // Event listeners for navigation buttons
    prevButton.addEventListener('click', function() {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });
    
    nextButton.addEventListener('click', function() {
        const itemsPerView = getItemsPerView();
        if (currentIndex < itemCount - itemsPerView) {
            currentIndex++;
            updateCarousel();
        }
    });
    
    // Update carousel on window resize
    window.addEventListener('resize', updateCarousel);
}

/**
 * Category and Date Filters
 */
function initFilters() {
    // Category filter dropdown
    const categoryFilter = document.getElementById('category-filter');
    const categoryDropdown = document.getElementById('category-dropdown');
    const categoryLinks = categoryDropdown ? categoryDropdown.querySelectorAll('a') : [];
    
    // Date filter dropdown
    const dateFilter = document.getElementById('date-filter');
    const dateDropdown = document.getElementById('date-dropdown');
    const dateLinks = dateDropdown ? dateDropdown.querySelectorAll('a') : [];
    
    // Toggle dropdown visibility on button click
    function setupDropdown(button, dropdown) {
        if (!button || !dropdown) return;
        
        button.addEventListener('click', function(event) {
            event.stopPropagation();
            dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
        });
    }
    
    setupDropdown(categoryFilter, categoryDropdown);
    setupDropdown(dateFilter, dateDropdown);
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function() {
        if (categoryDropdown) categoryDropdown.style.display = 'none';
        if (dateDropdown) dateDropdown.style.display = 'none';
    });
    
    // Prevent clicks inside dropdown from closing it
    function preventClosing(dropdown) {
        if (!dropdown) return;
        
        dropdown.addEventListener('click', function(event) {
            event.stopPropagation();
        });
    }
    
    preventClosing(categoryDropdown);
    preventClosing(dateDropdown);
    
    // Handle category filter selection
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const category = this.getAttribute('data-category');
            
            // Update button text
            categoryFilter.innerHTML = this.textContent + ' <i class="fas fa-chevron-down"></i>';
            
            // Close dropdown
            categoryDropdown.style.display = 'none';
            
            // Filter articles
            filterArticles('category', category);
        });
    });
    
    // Handle date filter selection
    dateLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const date = this.getAttribute('data-date');
            
            // Update button text
            dateFilter.innerHTML = this.textContent + ' <i class="fas fa-chevron-down"></i>';
            
            // Close dropdown
            dateDropdown.style.display = 'none';
            
            // Filter articles
            filterArticles('date', date);
        });
    });
}

/**
 * Filter Articles by Category or Date
 * Note: In a real implementation, this would likely call the server or use data attributes
 */
function filterArticles(filterType, value) {
    console.log(`Filtering by ${filterType}: ${value}`);
    
    // This is a placeholder. In a real implementation, you would:
    // 1. Either make an AJAX call to get filtered results from the server
    // 2. Or use data attributes on the articles to filter them client-side
    
    // For demonstration, we'll just log the action and add a visual feedback
    const feedbackElement = document.createElement('div');
    feedbackElement.className = 'filter-feedback';
    feedbackElement.textContent = `Filtering articles by ${filterType}: ${value}`;
    feedbackElement.style.position = 'fixed';
    feedbackElement.style.top = '100px';
    feedbackElement.style.left = '50%';
    feedbackElement.style.transform = 'translateX(-50%)';
    feedbackElement.style.padding = '10px 20px';
    feedbackElement.style.backgroundColor = '#1A73E8';
    feedbackElement.style.color = 'white';
    feedbackElement.style.borderRadius = '4px';
    feedbackElement.style.zIndex = '1000';
    
    document.body.appendChild(feedbackElement);
    
    setTimeout(() => {
        feedbackElement.remove();
    }, 3000);
}

/**
 * Search Functionality
 */
function initSearch() {
    const searchInput = document.getElementById('blog-search');
    const searchBtn = document.querySelector('.search-btn');
    
    if (!searchInput || !searchBtn) return;
    
    // Handle search input
    searchBtn.addEventListener('click', function() {
        performSearch(searchInput.value.trim());
    });
    
    // Also search on Enter key
    searchInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            performSearch(this.value.trim());
        }
    });
}

/**
 * Perform search on articles
 * Note: In a real implementation, this would likely call the server
 */
function performSearch(query) {
    if (!query) return;
    
    console.log(`Searching for: ${query}`);
    
    // This is a placeholder. In a real implementation, you would:
    // 1. Either make an AJAX call to get search results from the server
    // 2. Or filter the articles client-side based on the query
    
    // For demonstration, we'll just log the action and add a visual feedback
    const feedbackElement = document.createElement('div');
    feedbackElement.className = 'search-feedback';
    feedbackElement.textContent = `Searching for: ${query}`;
    feedbackElement.style.position = 'fixed';
    feedbackElement.style.top = '100px';
    feedbackElement.style.left = '50%';
    feedbackElement.style.transform = 'translateX(-50%)';
    feedbackElement.style.padding = '10px 20px';
    feedbackElement.style.backgroundColor = '#1A73E8';
    feedbackElement.style.color = 'white';
    feedbackElement.style.borderRadius = '4px';
    feedbackElement.style.zIndex = '1000';
    
    document.body.appendChild(feedbackElement);
    
    setTimeout(() => {
        feedbackElement.remove();
    }, 3000);
}

/**
 * Load More Content
 */
function initLoadMore() {
    const loadMoreCategoriesBtn = document.getElementById('load-more-categories');
    const loadMorePostsBtn = document.getElementById('load-more-posts');
    
    // Load more categories
    if (loadMoreCategoriesBtn) {
        loadMoreCategoriesBtn.addEventListener('click', function() {
            loadMoreContent('categories');
            
            // Disable button after click (for demo purposes)
            this.disabled = true;
            this.textContent = 'All Categories Loaded';
        });
    }
    
    // Load more posts
    if (loadMorePostsBtn) {
        loadMorePostsBtn.addEventListener('click', function() {
            loadMoreContent('posts');
            
            // Disable button after click (for demo purposes)
            this.disabled = true;
            this.textContent = 'All Posts Loaded';
        });
    }
}

/**
 * Load more content (categories or posts)
 * Note: In a real implementation, this would likely call the server
 */
function loadMoreContent(contentType) {
    console.log(`Loading more ${contentType}`);
    
    // This is a placeholder. In a real implementation, you would:
    // 1. Make an AJAX call to get more content from the server
    // 2. Append the new content to the appropriate container
    
    // For demonstration, we'll just log the action and add a visual feedback
    const feedbackElement = document.createElement('div');
    feedbackElement.className = 'load-feedback';
    feedbackElement.textContent = `Loading more ${contentType}...`;
    feedbackElement.style.position = 'fixed';
    feedbackElement.style.top = '100px';
    feedbackElement.style.left = '50%';
    feedbackElement.style.transform = 'translateX(-50%)';
    feedbackElement.style.padding = '10px 20px';
    feedbackElement.style.backgroundColor = '#1A73E8';
    feedbackElement.style.color = 'white';
    feedbackElement.style.borderRadius = '4px';
    feedbackElement.style.zIndex = '1000';
    
    document.body.appendChild(feedbackElement);
    
    setTimeout(() => {
        feedbackElement.remove();
    }, 3000);
}

/**
 * Subscribe Form Handling
 */
function initSubscribeForm() {
    const subscribeForm = document.querySelector('.subscribe-form');
    
    if (!subscribeForm) return;
    
    subscribeForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        if (!emailInput) return;
        
        const email = emailInput.value.trim();
        if (!email) return;
        
        // Process subscription
        handleSubscription(email);
        
        // Reset form
        this.reset();
    });
}

/**
 * Process newsletter subscription
 * Note: In a real implementation, this would send the email to the server
 */
function handleSubscription(email) {
    console.log(`Subscribing email: ${email}`);
    
    // This is a placeholder. In a real implementation, you would:
    // 1. Make an AJAX call to submit the email to the server
    
    // For demonstration, we'll just log the action and add a visual feedback
    const feedbackElement = document.createElement('div');
    feedbackElement.className = 'subscribe-feedback';
    feedbackElement.textContent = `Thanks for subscribing with ${email}!`;
    feedbackElement.style.position = 'fixed';
    feedbackElement.style.top = '100px';
    feedbackElement.style.left = '50%';
    feedbackElement.style.transform = 'translateX(-50%)';
    feedbackElement.style.padding = '10px 20px';
    feedbackElement.style.backgroundColor = '#4CAF50';
    feedbackElement.style.color = 'white';
    feedbackElement.style.borderRadius = '4px';
    feedbackElement.style.zIndex = '1000';
    
    document.body.appendChild(feedbackElement);
    
    setTimeout(() => {
        feedbackElement.remove();
    }, 3000);
}

/**
 * Smooth Scroll for Navigation Links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            e.preventDefault();
            
            window.scrollTo({
                top: target.offsetTop - 100, // Offset for header
                behavior: 'smooth'
            });
        }
    });
});