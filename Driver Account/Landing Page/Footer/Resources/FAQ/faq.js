/**
 * FAQ - Safiri by Citrus
 * JavaScript Functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburgerMenu.classList.toggle('active');
        });
    }
    
    // FAQ Toggle
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            
            // Close other FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                }
            });
            
            // Toggle current FAQ item
            faqItem.classList.toggle('active');
            
            // Update sidebar active link
            if (faqItem.classList.contains('active')) {
                const faqId = faqItem.id;
                setActiveTocLink(faqId);
            }
        });
    });
    
    // Show first FAQ item by default
    const firstFaqItem = document.querySelector('.faq-item');
    if (firstFaqItem) {
        firstFaqItem.classList.add('active');
    }
    
    // Smooth scroll for FAQ navigation links
    const faqNavLinks = document.querySelectorAll('.faq-nav-link');
    
    faqNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            faqNavLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Scroll to the target FAQ item
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
                
                // Close all FAQ items
                document.querySelectorAll('.faq-item').forEach(item => {
                    item.classList.remove('active');
                });
                
                // Open the target FAQ item
                targetElement.classList.add('active');
            }
        });
    });
    
    // Set active link in TOC
    function setActiveTocLink(faqId) {
        faqNavLinks.forEach(link => {
            const href = link.getAttribute('href').substring(1);
            if (href === faqId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    // Category Filtering
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterFaqByCategory(category);
            
            // Scroll to FAQ content
            const faqContent = document.querySelector('.faq-content');
            if (faqContent) {
                window.scrollTo({
                    top: faqContent.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    function filterFaqByCategory(category) {
        const faqItems = document.querySelectorAll('.faq-item');
        
        if (category === 'all') {
            // Show all FAQ items
            faqItems.forEach(item => {
                item.style.display = 'block';
            });
        } else {
            // Filter FAQ items by category
            faqItems.forEach(item => {
                const itemCategories = item.getAttribute('data-categories');
                
                if (itemCategories && itemCategories.includes(category)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        }
        
        // Open the first visible FAQ item
        const firstVisibleItem = document.querySelector('.faq-item[style="display: block"]');
        if (firstVisibleItem) {
            // Close all FAQ items
            faqItems.forEach(item => {
                item.classList.remove('active');
            });
            
            // Open the first visible FAQ item
            firstVisibleItem.classList.add('active');
            
            // Update sidebar active link
            const faqId = firstVisibleItem.id;
            setActiveTocLink(faqId);
        }
    }
    
    // Search Functionality
    const searchInput = document.getElementById('faq-search');
    const searchBtn = document.getElementById('search-btn');
    
    function handleSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            // If search term is empty, show all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.style.display = 'block';
            });
            return;
        }
        
        // Filter FAQ items by search term
        document.querySelectorAll('.faq-item').forEach(item => {
            const questionText = item.querySelector('.faq-question h3').textContent.toLowerCase();
            const answerText = item.querySelector('.faq-answer').textContent.toLowerCase();
            
            if (questionText.includes(searchTerm) || answerText.includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
        
        // Open the first matching FAQ item
        const firstMatchingItem = document.querySelector('.faq-item[style="display: block"]');
        if (firstMatchingItem) {
            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Open the first matching FAQ item
            firstMatchingItem.classList.add('active');
            
            // Update sidebar active link
            const faqId = firstMatchingItem.id;
            setActiveTocLink(faqId);
            
            // Scroll to the first matching FAQ item
            window.scrollTo({
                top: firstMatchingItem.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }
    
    // Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Fix mobile navigation
    if (window.innerWidth <= 768) {
        // Make header navigation links close the mobile menu when clicked
        const navLinksItems = document.querySelectorAll('.nav-links li a');
        
        navLinksItems.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                hamburgerMenu.classList.remove('active');
            });
        });
    }
    
    // App download buttons
    const appDownloadBtns = document.querySelectorAll('.app-download-btn');
    
    appDownloadBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // In a real implementation, this would redirect to the app store
            alert('This would redirect you to the app store to download the Safiri by Citrus mobile app.');
        });
    });
});