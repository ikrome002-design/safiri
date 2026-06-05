/**
 * Safiri by Citrus - Learn More JavaScript
 * Parent/Student Account
 *
 * This script provides dynamic functionality for the Learn More page,
 * including navigation, tabs, accordions and interactive elements.
 */

// Wait for DOM to fully load
document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile menu toggle functionality
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (mobileMenuToggle && navList) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navList.classList.toggle('active');
            
            // Animate hamburger to X
            const spans = this.querySelectorAll('span');
            if (this.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // Add mobile menu styles
    const mobileMenuStyle = document.createElement('style');
    mobileMenuStyle.textContent = `
        @media screen and (max-width: 768px) {
            .nav-list {
                position: absolute;
                top: 100%;
                left: 0;
                width: 100%;
                background-color: #fff;
                flex-direction: column;
                padding: 0;
                margin: 0;
                box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
                transform: translateY(-10px);
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
                z-index: 1000;
            }
            
            .nav-list.active {
                transform: translateY(0);
                opacity: 1;
                visibility: visible;
            }
            
            .nav-list li {
                width: 100%;
                text-align: center;
                border-bottom: 1px solid #eee;
            }
            
            .nav-list li a {
                display: block;
                padding: 1rem;
            }
            
            .nav-list li a.btn-primary {
                margin: 1rem;
            }
        }
    `;
    document.head.appendChild(mobileMenuStyle);
    
    // TOC section smooth scrolling
    const tocItems = document.querySelectorAll('.toc-item');
    
    tocItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Calculate position accounting for fixed header
                const headerHeight = document.querySelector('.site-header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                // Smooth scroll to target
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Parent/Student Features tabs functionality
    const featureTabBtns = document.querySelectorAll('.tabs-nav .tab-btn');
    const featureTabPanels = document.querySelectorAll('.tab-panel');
    
    featureTabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Set active tab button
            featureTabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding tab content
            const tabId = this.getAttribute('data-tab');
            featureTabPanels.forEach(panel => panel.classList.remove('active'));
            document.getElementById(tabId + '-panel').classList.add('active');
        });
    });
    
    // FAQ category tabs functionality
    const categoryTabs = document.querySelectorAll('.category-tab');
    const faqCategories = document.querySelectorAll('.faq-category');
    
    if (categoryTabs.length > 0 && faqCategories.length > 0) {
        categoryTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // Set active category tab
                categoryTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Show corresponding category content
                const categoryId = this.getAttribute('data-category');
                faqCategories.forEach(category => category.classList.remove('active'));
                document.getElementById(categoryId + '-faq').classList.add('active');
            });
        });
    }
    
    // FAQ accordion functionality
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    if (accordionItems.length > 0) {
        accordionItems.forEach(item => {
            const header = item.querySelector('.accordion-header');
            
            header.addEventListener('click', function() {
                // Toggle accordion item
                item.classList.toggle('active');
                
                // Close other accordion items (optional)
                // accordionItems.forEach(otherItem => {
                //     if (otherItem !== item) {
                //         otherItem.classList.remove('active');
                //     }
                // });
            });
        });
    }
    
    // Contact form tabs functionality
    const formTabs = document.querySelectorAll('.form-tab');
    const contactForms = document.querySelectorAll('.contact-form');
    
    if (formTabs.length > 0 && contactForms.length > 0) {
        formTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // Set active form tab
                formTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Show corresponding form
                const formId = this.getAttribute('data-form');
                contactForms.forEach(form => form.classList.remove('active'));
                document.getElementById(formId + '-form').classList.add('active');
            });
        });
    }
    
    // Intersection Observer for fade-in animations
    const fadeElements = document.querySelectorAll('.content-card, .benefit-card, .tech-card, .testimonial, .metric, .plan-card');
    
    const fadeOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const fadeObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, fadeOptions);
    
    fadeElements.forEach(element => {
        // Add initial invisible class
        element.classList.add('fade-element');
        fadeObserver.observe(element);
    });
    
    // Initialize CSS for fade elements
    const fadeStyle = document.createElement('style');
    fadeStyle.textContent = `
        .fade-element {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .fade-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(fadeStyle);
    
    // Initialize header state on scroll
    const header = document.querySelector('.site-header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Add header scroll style
    const headerStyle = document.createElement('style');
    headerStyle.textContent = `
        .site-header {
            transition: padding 0.3s ease, background-color 0.3s ease, box-shadow 0.3s ease;
        }
        
        .site-header.scrolled {
            padding: 8px 0;
            background-color: rgba(255, 255, 255, 0.95);
            box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
        }
    `;
    document.head.appendChild(headerStyle);
    
    // Active section highlighting on scroll
    const sections = document.querySelectorAll('.content-section');
    const tocLinks = document.querySelectorAll('.toc-item');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        tocLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
    
    // Add TOC item active style
    const tocStyle = document.createElement('style');
    tocStyle.textContent = `
        .toc-item.active {
            background-color: var(--neutral-color);
            transform: translateY(-5px);
        }
        
        .toc-item.active .item-icon {
            background-color: var(--primary-color);
        }
        
        .toc-item.active h3 {
            color: var(--primary-color);
        }
    `;
    document.head.appendChild(tocStyle);
    
    // Form validation
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const requiredFields = form.querySelectorAll('[required]');
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#F44336';
                } else {
                    field.style.borderColor = '';
                }
            });
            
            if (isValid) {
                // Show success message (in production, this would submit the form)
                const successMessage = document.createElement('div');
                successMessage.className = 'form-success';
                successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Form submitted successfully! We\'ll be in touch soon.';
                successMessage.style.cssText = `
                    background-color: #4CAF50;
                    color: white;
                    padding: 1rem;
                    border-radius: 8px;
                    margin-top: 1rem;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                `;
                
                // Remove any existing success message
                const existingMessage = form.querySelector('.form-success');
                if (existingMessage) {
                    form.removeChild(existingMessage);
                }
                
                form.appendChild(successMessage);
                form.reset();
                
                // Remove message after 5 seconds
                setTimeout(() => {
                    form.removeChild(successMessage);
                }, 5000);
            }
        });
    });
    
    // Initialize any sliders/carousels if needed
    // For a simple manual "slider" without a library:
    const testimonialSets = document.querySelectorAll('.testimonials-slider');
    
    testimonialSets.forEach(slider => {
        // Only apply if there are more than 2 testimonials
        const testimonials = slider.querySelectorAll('.testimonial');
        if (testimonials.length > 2) {
            // Create navigation arrows
            const prevBtn = document.createElement('button');
            const nextBtn = document.createElement('button');
            
            prevBtn.className = 'slider-nav prev-btn';
            nextBtn.className = 'slider-nav next-btn';
            
            prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
            nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
            
            slider.parentNode.style.position = 'relative';
            slider.parentNode.appendChild(prevBtn);
            slider.parentNode.appendChild(nextBtn);
            
            // Navigation button styles
            const navStyle = document.createElement('style');
            navStyle.textContent = `
                .slider-nav {
                    position: absolute;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 40px;
                    height: 40px;
                    background-color: var(--primary-color);
                    color: white;
                    border-radius: 50%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    cursor: pointer;
                    z-index: 10;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                }
                
                .prev-btn {
                    left: -20px;
                }
                
                .next-btn {
                    right: -20px;
                }
                
                @media (max-width: 768px) {
                    .slider-nav {
                        top: auto;
                        bottom: -60px;
                    }
                    
                    .prev-btn {
                        left: calc(50% - 50px);
                    }
                    
                    .next-btn {
                        right: calc(50% - 50px);
                    }
                    
                    .testimonials-slider {
                        margin-bottom: 70px;
                    }
                }
            `;
            document.head.appendChild(navStyle);
            
            // Add overflow style to slider
            slider.style.overflow = 'hidden';
            
            // Handle navigation
            let currentIndex = 0;
            const slideWidth = testimonials[0].offsetWidth + parseInt(window.getComputedStyle(testimonials[0]).marginRight);
            
            // Function to update slider position
            function updateSlider() {
                slider.style.transition = 'transform 0.3s ease';
                slider.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
            }
            
            prevBtn.addEventListener('click', function() {
                if (currentIndex > 0) {
                    currentIndex--;
                    updateSlider();
                }
            });
            
            nextBtn.addEventListener('click', function() {
                if (currentIndex < testimonials.length - 1) {
                    currentIndex++;
                    updateSlider();
                }
            });
        }
    });
});