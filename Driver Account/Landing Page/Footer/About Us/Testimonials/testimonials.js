/**
 * Safiri by Citrus - Driver Account Testimonials Page
 * JavaScript functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            mainNav.classList.toggle('active');
        });
    }
    
    // Back to top button functionality
    const backToTopButton = document.getElementById('back-to-top');
    
    if (backToTopButton) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        });
        
        // Smooth scroll to top when clicked
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Testimonial Filtering
    const ratingFilter = document.getElementById('rating-filter');
    const dateFilter = document.getElementById('date-filter');
    const regionFilter = document.getElementById('region-filter');
    const featureFilter = document.getElementById('feature-filter');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    // Apply filters function
    function applyFilters() {
        const ratingValue = ratingFilter ? ratingFilter.value : 'all';
        const dateValue = dateFilter ? dateFilter.value : 'newest';
        const regionValue = regionFilter ? regionFilter.value : 'all';
        const featureValue = featureFilter ? featureFilter.value : 'all';
        
        // Loop through all testimonial cards
        testimonialCards.forEach(card => {
            let showCard = true;
            
            // Filter by rating
            if (ratingValue !== 'all') {
                const cardRating = parseInt(card.dataset.rating);
                if (ratingValue === '5' && cardRating !== 5) {
                    showCard = false;
                } else if (ratingValue === '4' && cardRating < 4) {
                    showCard = false;
                } else if (ratingValue === '3' && cardRating < 3) {
                    showCard = false;
                }
            }
            
            // Filter by region
            if (regionValue !== 'all' && card.dataset.region !== regionValue) {
                showCard = false;
            }
            
            // Filter by feature
            if (featureValue !== 'all' && card.dataset.feature !== featureValue) {
                showCard = false;
            }
            
            // Show or hide card based on filters
            if (showCard) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
        
        // Sort by date after filtering
        sortByDate(dateValue);
    }
    
    // Sort by date function
    function sortByDate(order) {
        const testimonialGroups = document.querySelectorAll('.testimonial-group');
        
        testimonialGroups.forEach(group => {
            const grid = group.querySelector('.testimonials-grid');
            if (!grid) return;
            
            const cards = Array.from(grid.querySelectorAll('.testimonial-card:not([style*="display: none"])'));
            
            // Sort cards by date
            cards.sort((a, b) => {
                const dateA = new Date(a.dataset.date);
                const dateB = new Date(b.dataset.date);
                
                return order === 'newest' ? dateB - dateA : dateA - dateB;
            });
            
            // Reappend cards in the sorted order
            cards.forEach(card => {
                grid.appendChild(card);
            });
        });
    }
    
    // Add event listeners to filters
    if (ratingFilter) {
        ratingFilter.addEventListener('change', applyFilters);
    }
    
    if (dateFilter) {
        dateFilter.addEventListener('change', applyFilters);
    }
    
    if (regionFilter) {
        regionFilter.addEventListener('change', applyFilters);
    }
    
    if (featureFilter) {
        featureFilter.addEventListener('change', applyFilters);
    }
    
    // Initialize with default sorting (newest first) if filters exist
    if (testimonialCards.length > 0) {
        applyFilters();
    }
    
    // Animate testimonial cards on scroll
    const testimonialSections = document.querySelectorAll('.testimonial-section');
    
    // Set up Intersection Observer options
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // trigger when 10% of the element is visible
    };
    
    // Create observer for testimonial groups
    const sectionObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const groups = entry.target.querySelectorAll('.testimonial-group');
                
                // Stagger the animation of groups
                groups.forEach((group, index) => {
                    setTimeout(() => {
                        group.classList.add('fade-in');
                        
                        // Animate cards within the group with staggered delay
                        const cards = group.querySelectorAll('.testimonial-card');
                        cards.forEach((card, cardIndex) => {
                            setTimeout(() => {
                                card.classList.add('fade-in');
                            }, 100 * cardIndex);
                        });
                    }, 200 * index);
                });
                
                // Stop observing once animation is triggered
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Add initial styles and observe sections
    testimonialSections.forEach(section => {
        const groups = section.querySelectorAll('.testimonial-group');
        groups.forEach(group => {
            group.style.opacity = '0';
            
            const cards = group.querySelectorAll('.testimonial-card');
            cards.forEach(card => {
                card.style.opacity = '0';
            });
        });
        
        sectionObserver.observe(section);
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                const filterSection = document.querySelector('.filter-section');
                const filterHeight = filterSection?.offsetHeight || 0;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - filterHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (mainNav && mainNav.classList.contains('active')) {
                    menuToggle.classList.remove('active');
                    mainNav.classList.remove('active');
                }
            }
        });
    });
    
    // Get CSS variables from computed style
    const getComputedCSSVar = (varName) => {
        return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
    };
    
    // Add hover effects to testimonial cards
    testimonialCards.forEach(card => {
        // Store original box shadow
        const originalBoxShadow = card.style.boxShadow || '0 4px 6px rgba(0, 0, 0, 0.1)';
        
        card.addEventListener('mouseenter', function() {
            // Add a subtle glow effect to the card on hover
            this.style.boxShadow = '0 8px 20px rgba(26, 115, 232, 0.2)';
            
            // Make tags more prominent
            const tags = this.querySelectorAll('.tag');
            tags.forEach(tag => {
                tag.style.backgroundColor = 'rgba(26, 115, 232, 0.1)';
                tag.style.transform = 'scale(1.05)';
            });
        });
        
        card.addEventListener('mouseleave', function() {
            // Reset shadow to original
            this.style.boxShadow = originalBoxShadow;
            
            // Reset tags
            const tags = this.querySelectorAll('.tag');
            tags.forEach(tag => {
                tag.style.backgroundColor = ''; // Reset to CSS value
                tag.style.transform = 'scale(1)';
            });
        });
    });
    
    // Add active class to section navigation links based on scroll position
    function updateActiveSections() {
        const scrollPosition = window.scrollY;
        const sectionNavLinks = document.querySelectorAll('.section-nav a');
        
        if (sectionNavLinks.length === 0) return;
        
        testimonialSections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                sectionNavLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // Check for active sections on scroll
    window.addEventListener('scroll', function() {
        updateActiveSections();
    });
    
    // Enhance filter dropdowns with highlighting
    const filterSelects = document.querySelectorAll('.filter-select');
    
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            if (this.value !== 'all') {
                this.style.borderColor = getComputedCSSVar('--primary-color');
                this.style.color = getComputedCSSVar('--primary-color');
                this.style.fontWeight = '500';
            } else {
                this.style.borderColor = '#ddd';
                this.style.color = getComputedCSSVar('--dark-text');
                this.style.fontWeight = '400';
            }
        });
    });
    
    // Initialize with count of testimonials
    const totalTestimonials = testimonialCards.length;
    const filterContainer = document.querySelector('.filter-container');
    
    if (filterContainer) {
        const countElement = document.createElement('p');
        countElement.textContent = `Showing ${totalTestimonials} testimonials`;
        countElement.style.textAlign = 'center';
        countElement.style.marginTop = '15px';
        countElement.style.fontSize = '14px';
        countElement.style.color = getComputedCSSVar('--light-text');
        countElement.id = 'testimonial-count';
        filterContainer.appendChild(countElement);
    }
    
    // Update testimonial count when filters change
    function updateTestimonialCount() {
        const visibleTestimonials = document.querySelectorAll('.testimonial-card:not([style*="display: none"])').length;
        const countElement = document.getElementById('testimonial-count');
        
        if (countElement) {
            countElement.textContent = `Showing ${visibleTestimonials} of ${totalTestimonials} testimonials`;
        }
    }
    
    // Add updateTestimonialCount to filter event listeners
    [ratingFilter, regionFilter, featureFilter].forEach(filter => {
        if (filter) {
            filter.addEventListener('change', updateTestimonialCount);
        }
    });
    
    // Initial count update
    updateTestimonialCount();
});