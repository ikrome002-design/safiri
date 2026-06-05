// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle functionality
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (mobileMenuToggle && navList) {
        mobileMenuToggle.addEventListener('click', function() {
            navList.classList.toggle('active');
        });
    }
    
    // FAQ accordion functionality
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const faqAnswer = this.nextElementSibling;
            
            // Toggle active class on question
            this.classList.toggle('active');
            
            // Toggle active class on answer
            faqAnswer.classList.toggle('active');
        });
    });
    
    // Features accordion functionality
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const accordionItem = this.parentElement;
            const accordionContent = this.nextElementSibling;
            
            // Toggle active class on header
            this.classList.toggle('active');
            
            // Toggle active class on content
            accordionContent.classList.toggle('active');
            
            // Update the toggle icon
            const toggleIcon = this.querySelector('.accordion-toggle i');
            if (this.classList.contains('active')) {
                toggleIcon.classList.remove('fa-plus');
                toggleIcon.classList.add('fa-minus');
            } else {
                toggleIcon.classList.remove('fa-minus');
                toggleIcon.classList.add('fa-plus');
            }
        });
    });
    
    // Category filtering functionality
    const categoryButtons = document.querySelectorAll('.category-button');
    const faqItems = document.querySelectorAll('.faq-item');
    const noResults = document.querySelector('.no-results');
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Remove active class from all buttons
            categoryButtons.forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter FAQ items
            let visibleItems = 0;
            
            faqItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                    visibleItems++;
                } else {
                    item.style.display = 'none';
                }
            });
            
            // Show or hide "No results" message
            if (visibleItems === 0) {
                noResults.style.display = 'block';
            } else {
                noResults.style.display = 'none';
            }
        });
    });
    
    // Search functionality
    const searchInput = document.getElementById('faqSearch');
    const resetSearchButton = document.querySelector('.reset-search');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            let visibleItems = 0;
            
            // Reset category filters
            categoryButtons.forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Set "All Questions" as active
            document.querySelector('[data-category="all"]').classList.add('active');
            
            // Filter FAQ items based on search term
            faqItems.forEach(item => {
                const questionText = item.querySelector('.faq-question h2').textContent.toLowerCase();
                const answerText = item.querySelector('.faq-answer').textContent.toLowerCase();
                
                if (questionText.includes(searchTerm) || answerText.includes(searchTerm)) {
                    item.style.display = 'block';
                    visibleItems++;
                } else {
                    item.style.display = 'none';
                }
            });
            
            // Show or hide "No results" message
            if (visibleItems === 0) {
                noResults.style.display = 'block';
            } else {
                noResults.style.display = 'none';
            }
        });
    }
    
    if (resetSearchButton) {
        resetSearchButton.addEventListener('click', function() {
            // Clear search input
            searchInput.value = '';
            
            // Show all FAQ items
            faqItems.forEach(item => {
                item.style.display = 'block';
            });
            
            // Reset category filters
            categoryButtons.forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Set "All Questions" as active
            document.querySelector('[data-category="all"]').classList.add('active');
            
            // Hide "No results" message
            noResults.style.display = 'none';
        });
    }
    
    // Auto-expand first FAQ item on page load
    if (faqQuestions.length > 0) {
        faqQuestions[0].click();
    }
    
    // Scroll to section if hash is present in URL
    if (window.location.hash) {
        const targetId = window.location.hash.substring(1);
        const targetFaqItem = document.getElementById(targetId);
        
        if (targetFaqItem) {
            // Smooth scroll to the target FAQ item
            setTimeout(() => {
                targetFaqItem.scrollIntoView({ behavior: 'smooth' });
                
                // Expand the FAQ item
                const targetQuestion = targetFaqItem.querySelector('.faq-question');
                if (targetQuestion && !targetQuestion.classList.contains('active')) {
                    targetQuestion.click();
                }
            }, 500);
        }
    }
    
    // Create a "Back to Top" button
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopButton.classList.add('back-to-top');
    backToTopButton.style.position = 'fixed';
    backToTopButton.style.bottom = '20px';
    backToTopButton.style.right = '20px';
    backToTopButton.style.width = '50px';
    backToTopButton.style.height = '50px';
    backToTopButton.style.borderRadius = '50%';
    backToTopButton.style.backgroundColor = '#ff6b00';
    backToTopButton.style.color = 'white';
    backToTopButton.style.border = 'none';
    backToTopButton.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
    backToTopButton.style.cursor = 'pointer';
    backToTopButton.style.zIndex = '999';
    backToTopButton.style.opacity = '0';
    backToTopButton.style.visibility = 'hidden';
    backToTopButton.style.transition = 'opacity 0.3s, visibility 0.3s, transform 0.3s';
    
    document.body.appendChild(backToTopButton);
    
    // Show or hide the "Back to Top" button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.style.opacity = '1';
            backToTopButton.style.visibility = 'visible';
        } else {
            backToTopButton.style.opacity = '0';
            backToTopButton.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top when the button is clicked
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Add hover effect
    backToTopButton.addEventListener('mouseover', function() {
        this.style.transform = 'translateY(-5px)';
    });
    
    backToTopButton.addEventListener('mouseout', function() {
        this.style.transform = 'translateY(0)';
    });
});