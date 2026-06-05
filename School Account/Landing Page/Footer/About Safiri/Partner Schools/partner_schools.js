/**
 * partner_schools.js
 * JavaScript for Safiri by Citrus Partner Schools Page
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
    
    // ===== Smooth Scrolling for Anchor Links =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Only process if the target exists and is not just '#'
            if (targetId !== '#' && document.querySelector(targetId)) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.site-header').offsetHeight;
                const targetPosition = document.querySelector(targetId).getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== School Directory Search & Filters =====
    const schoolSearch = document.getElementById('school-search');
    const locationFilter = document.getElementById('location-filter');
    const typeFilter = document.getElementById('type-filter');
    const searchButton = document.getElementById('search-button');
    const schoolRows = document.querySelectorAll('.school-row');
    
    const filterSchools = () => {
        const searchValue = schoolSearch.value.toLowerCase();
        const locationValue = locationFilter.value;
        const typeValue = typeFilter.value;
        
        let visibleCount = 0;
        
        schoolRows.forEach(row => {
            const schoolName = row.querySelector('.school-name h4').textContent.toLowerCase();
            const schoolLocation = row.getAttribute('data-location');
            const schoolType = row.getAttribute('data-type');
            
            const matchesSearch = searchValue === '' || schoolName.includes(searchValue);
            const matchesLocation = locationValue === 'all' || schoolLocation === locationValue;
            const matchesType = typeValue === 'all' || schoolType === typeValue;
            
            const shouldShow = matchesSearch && matchesLocation && matchesType;
            
            row.style.display = shouldShow ? 'grid' : 'none';
            
            if (shouldShow) {
                visibleCount++;
            }
        });
        
        // Update pagination
        updatePagination(visibleCount);
    };
    
    if (searchButton) {
        searchButton.addEventListener('click', filterSchools);
    }
    
    if (schoolSearch) {
        schoolSearch.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                filterSchools();
            }
        });
    }
    
    if (locationFilter) {
        locationFilter.addEventListener('change', filterSchools);
    }
    
    if (typeFilter) {
        typeFilter.addEventListener('change', filterSchools);
    }
    
    // ===== Pagination =====
    const prevPageBtn = document.getElementById('prev-page');
    const nextPageBtn = document.getElementById('next-page');
    const currentPageElem = document.getElementById('current-page');
    const totalPagesElem = document.getElementById('total-pages');
    
    let currentPage = 1;
    const itemsPerPage = 5;
    
    const updatePagination = (totalItems) => {
        const totalPages = Math.ceil(totalItems / itemsPerPage);
        
        if (totalPagesElem) {
            totalPagesElem.textContent = totalPages;
        }
        
        if (currentPage > totalPages) {
            currentPage = 1;
            if (currentPageElem) {
                currentPageElem.textContent = currentPage;
            }
        }
        
        if (prevPageBtn) {
            prevPageBtn.disabled = currentPage === 1;
        }
        
        if (nextPageBtn) {
            nextPageBtn.disabled = currentPage === totalPages || totalPages === 0;
        }
        
        // Show/hide rows based on current page
        let visibleRows = Array.from(schoolRows).filter(row => row.style.display !== 'none');
        
        visibleRows.forEach((row, index) => {
            const shouldShowOnPage = index >= (currentPage - 1) * itemsPerPage && index < currentPage * itemsPerPage;
            row.style.display = shouldShowOnPage ? 'grid' : 'none';
        });
    };
    
    if (prevPageBtn) {
        prevPageBtn.addEventListener('click', function() {
            if (currentPage > 1) {
                currentPage--;
                if (currentPageElem) {
                    currentPageElem.textContent = currentPage;
                }
                filterSchools();
            }
        });
    }
    
    if (nextPageBtn) {
        nextPageBtn.addEventListener('click', function() {
            currentPage++;
            if (currentPageElem) {
                currentPageElem.textContent = currentPage;
            }
            filterSchools();
        });
    }
    
    // Initial pagination setup
    if (schoolRows.length > 0) {
        updatePagination(schoolRows.length);
    }
    
    // ===== School Details Modal =====
    const modal = document.getElementById('school-details-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const viewDetailsButtons = document.querySelectorAll('.btn-view-details');
    
    if (viewDetailsButtons.length > 0 && modal) {
        viewDetailsButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
                
                // In a real implementation, we would fetch school details here
                // For now, we're using the static data already in the modal
            });
        });
    }
    
    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = ''; // Re-enable scrolling
        });
        
        // Close modal when clicking outside of modal content
        window.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = '';
            }
        });
    }
    
    // ===== Testimonial Carousel =====
    const slides = document.querySelectorAll('.testimonial-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    let currentSlide = 0;
    
    const showSlide = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        
        currentSlide = index;
    };
    
    if (indicators.length > 0) {
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => showSlide(index));
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            let newIndex = currentSlide - 1;
            if (newIndex < 0) {
                newIndex = slides.length - 1;
            }
            showSlide(newIndex);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            let newIndex = currentSlide + 1;
            if (newIndex >= slides.length) {
                newIndex = 0;
            }
            showSlide(newIndex);
        });
    }
    
    // Auto-rotate carousel
    if (slides.length > 1) {
        setInterval(() => {
            let newIndex = currentSlide + 1;
            if (newIndex >= slides.length) {
                newIndex = 0;
            }
            showSlide(newIndex);
        }, 5000); // Change slide every 5 seconds
    }
    
    // ===== FAQ Tabs & Accordion =====
    const faqTabs = document.querySelectorAll('.faq-tab');
    const faqPanels = document.querySelectorAll('.faq-panel');
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    if (faqTabs.length > 0) {
        faqTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const targetId = this.getAttribute('data-target');
                
                // Update active tab
                faqTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Update active panel
                faqPanels.forEach(panel => panel.classList.remove('active'));
                document.getElementById(targetId).classList.add('active');
            });
        });
    }
    
    if (accordionItems.length > 0) {
        accordionItems.forEach(item => {
            const header = item.querySelector('.accordion-header');
            const content = item.querySelector('.accordion-content');
            
            header.addEventListener('click', function() {
                // Toggle the active class
                item.classList.toggle('active');
                
                // Update the icon
                const icon = this.querySelector('.accordion-icon i');
                if (item.classList.contains('active')) {
                    icon.className = 'fas fa-minus';
                } else {
                    icon.className = 'fas fa-plus';
                }
            });
        });
    }
    
    // ===== Scroll animation for sections =====
    const animateOnScroll = () => {
        const sections = document.querySelectorAll('.overview-section, .directory-section, .join-section, .testimonials-section, .faq-section, .cta-section');
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            // If section is in viewport
            if (sectionTop < windowHeight * 0.75) {
                section.classList.add('animated');
            }
        });
    };
    
    // Add animation class to CSS
    const style = document.createElement('style');
    style.innerHTML = `
        .overview-section, .directory-section, .join-section, 
        .testimonials-section, .faq-section, .cta-section {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .animated {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
    
    // Run on page load and scroll
    animateOnScroll();
    window.addEventListener('scroll', animateOnScroll);
});