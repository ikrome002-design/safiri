/**
 * Safiri by Citrus - FAQ Page JavaScript
 * 
 * This script handles the interactive elements of the FAQ page:
 * - FAQ accordion functionality
 * - Category filtering
 * - Search functionality
 * - Mobile menu toggle
 */

document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const faqItems = document.querySelectorAll('.faq-item');
    const categoryTabs = document.querySelectorAll('.category-tab');
    const searchInput = document.getElementById('faq-search');
    const popularTags = document.querySelectorAll('.tag-btn');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    // Toggle FAQ items
    faqItems.forEach(item => {
        const questionEl = item.querySelector('.faq-question');
        
        questionEl.addEventListener('click', () => {
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
    
    // Category filtering
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            categoryTabs.forEach(otherTab => {
                otherTab.classList.remove('active');
            });
            tab.classList.add('active');
            
            const category = tab.getAttribute('data-category');
            
            // Filter FAQ items
            faqItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // Search functionality
    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            // If search is empty, show all based on current category filter
            const activeCategory = document.querySelector('.category-tab.active').getAttribute('data-category');
            
            faqItems.forEach(item => {
                if (activeCategory === 'all' || item.getAttribute('data-category') === activeCategory) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
            
            return;
        }
        
        // Filter based on search term
        faqItems.forEach(item => {
            const questionText = item.querySelector('h3').textContent.toLowerCase();
            const answerText = item.querySelector('.faq-answer').textContent.toLowerCase();
            
            if (questionText.includes(searchTerm) || answerText.includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
        
        // If search is active, set category to 'all'
        categoryTabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('data-category') === 'all') {
                tab.classList.add('active');
            }
        });
    });
    
    // Popular tags filtering
    popularTags.forEach(tag => {
        tag.addEventListener('click', () => {
            const tagName = tag.getAttribute('data-tag');
            
            // Set the appropriate category tab as active
            categoryTabs.forEach(tab => {
                tab.classList.remove('active');
                if (tab.getAttribute('data-category') === tagName) {
                    tab.classList.add('active');
                }
            });
            
            // Filter FAQ items
            faqItems.forEach(item => {
                if (item.getAttribute('data-category') === tagName) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
            
            // Clear search input
            searchInput.value = '';
        });
    });
    
    // Mobile menu toggle
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenuToggle.classList.toggle('active');
            mainNav.classList.toggle('active');
            
            // Toggle accessibility attributes
            const isExpanded = mainNav.classList.contains('active');
            mobileMenuToggle.setAttribute('aria-expanded', isExpanded);
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (event) => {
        if (mainNav && mainNav.classList.contains('active') && 
            !event.target.closest('.mobile-menu-toggle') && 
            !event.target.closest('.main-nav')) {
            mainNav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', false);
        }
    });
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Show all FAQ items on page load
    faqItems.forEach(item => {
        item.style.display = 'block';
    });
    
    // Expand FAQ item if URL hash matches
    if (window.location.hash) {
        const targetItem = document.querySelector(window.location.hash);
        if (targetItem && targetItem.classList.contains('faq-item')) {
            targetItem.classList.add('active');
            
            // Scroll to the item
            setTimeout(() => {
                targetItem.scrollIntoView({
                    behavior: 'smooth'
                });
            }, 500);
        }
    }
});