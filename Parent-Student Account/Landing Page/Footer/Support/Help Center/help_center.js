/**
 * Safiri by Citrus - Help Center Page JavaScript
 * This file handles all interactive elements on the Help Center page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all the page functionality
    initializeCategoryTabs();
    initializeSearch();
    initializeVideoPreview();
    initializeMobileMenu();
    storeRecentSearches();
});

/**
 * Initializes the category tab functionality
 */
function initializeCategoryTabs() {
    const categoryTabs = document.querySelectorAll('.category-tab');
    const helpCategories = document.querySelectorAll('.help-category');
    
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Get the selected category
            const category = this.getAttribute('data-category');
            
            // Update active state of tabs
            categoryTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show/hide the relevant categories
            if (category === 'all') {
                // Show all categories
                helpCategories.forEach(cat => {
                    cat.style.display = 'block';
                    cat.classList.add('fade-in');
                });
            } else {
                // Show only the selected category
                helpCategories.forEach(cat => {
                    if (cat.id === category || cat.id === category + '-management' || 
                        cat.id === category + '-billing' || cat.id === category + '-services' || 
                        cat.id === category + '-tools' || cat.id === category + '-security' || 
                        cat.id === category + '-tutorials') {
                        cat.style.display = 'block';
                        cat.classList.add('fade-in');
                    } else {
                        cat.style.display = 'none';
                        cat.classList.remove('fade-in');
                    }
                });
            }
            
            // Scroll to the category navigation
            const categoryNav = document.querySelector('.category-navigation');
            if (categoryNav) {
                window.scrollTo({
                    top: categoryNav.offsetTop - 90,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Initializes the search functionality
 */
function initializeSearch() {
    const searchInput = document.getElementById('help-search');
    const searchButton = document.querySelector('.search-button');
    const articleCards = document.querySelectorAll('.article-card');
    const videoCards = document.querySelectorAll('.video-card');
    const allCards = [...articleCards, ...videoCards];
    
    // Function to perform search
    const performSearch = () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            // If search is empty, show all cards
            allCards.forEach(card => {
                card.parentElement.style.display = 'grid';
                card.style.display = 'block';
            });
            
            // Reset category tabs
            document.querySelector('.category-tab[data-category="all"]').click();
            return;
        }
        
        // Add to recent searches
        addToRecentSearches(searchTerm);
        
        // Show all categories for search
        document.querySelectorAll('.help-category').forEach(cat => {
            cat.style.display = 'block';
        });
        
        // Filter cards based on search term
        let hasResults = false;
        
        allCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = 'block';
                hasResults = true;
            } else {
                card.style.display = 'none';
            }
        });
        
        // Check if each category has visible cards
        document.querySelectorAll('.help-category').forEach(category => {
            const visibleCards = Array.from(category.querySelectorAll('.article-card, .video-card')).filter(card => 
                card.style.display !== 'none'
            );
            
            if (visibleCards.length === 0) {
                category.style.display = 'none';
            }
        });
        
        // Show no results message if needed
        const noResultsMessage = document.getElementById('no-results');
        if (noResultsMessage) {
            if (!hasResults) {
                noResultsMessage.style.display = 'block';
            } else {
                noResultsMessage.style.display = 'none';
            }
        }
        
        // Update category tabs
        document.querySelectorAll('.category-tab').forEach(tab => {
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
    }
}

/**
 * Adds a search term to the recent searches list
 * @param {string} term - The search term to add
 */
function addToRecentSearches(term) {
    // Get existing recent searches from localStorage
    let recentSearches = JSON.parse(localStorage.getItem('recentSearches')) || [];
    
    // Check if the term already exists
    const index = recentSearches.indexOf(term);
    if (index !== -1) {
        // Remove it so we can add it at the beginning (most recent)
        recentSearches.splice(index, 1);
    }
    
    // Add the new term at the beginning
    recentSearches.unshift(term);
    
    // Keep only the 5 most recent searches
    recentSearches = recentSearches.slice(0, 5);
    
    // Save to localStorage
    localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
    
    // Update the recent searches list in the UI
    updateRecentSearchesUI(recentSearches);
}

/**
 * Updates the recent searches list in the UI
 * @param {Array} searches - Array of recent search terms
 */
function updateRecentSearchesUI(searches) {
    const recentSearchesList = document.getElementById('recent-searches');
    
    if (recentSearchesList) {
        // Clear existing items
        recentSearchesList.innerHTML = '';
        
        // Add each search term
        searches.forEach(term => {
            const listItem = document.createElement('li');
            const link = document.createElement('a');
            link.href = '#';
            link.className = 'search-term';
            link.textContent = term;
            
            // Add click event to perform search when clicked
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const searchInput = document.getElementById('help-search');
                if (searchInput) {
                    searchInput.value = term;
                    document.querySelector('.search-button').click();
                }
            });
            
            listItem.appendChild(link);
            recentSearchesList.appendChild(listItem);
        });
    }
}

/**
 * Loads recent searches from localStorage and updates the UI
 */
function storeRecentSearches() {
    const recentSearches = JSON.parse(localStorage.getItem('recentSearches')) || [];
    updateRecentSearchesUI(recentSearches);
}

/**
 * Initializes video preview functionality
 */
function initializeVideoPreview() {
    const videoThumbnails = document.querySelectorAll('.video-thumbnail');
    
    videoThumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            // This is a placeholder - in a real implementation, this would open a modal with the video
            const videoTitle = this.parentElement.querySelector('h3').textContent;
            alert(`Video Preview: ${videoTitle}\n\nIn a real implementation, this would open a modal with the video.`);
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