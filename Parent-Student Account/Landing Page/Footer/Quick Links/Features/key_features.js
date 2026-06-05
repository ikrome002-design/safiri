/**
 * Safiri by Citrus - Key Features JavaScript
 * Parent/Student Account
 *
 * This script provides dynamic functionality for the Key Features page,
 * including navigation, animations, and interactive elements.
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
    
    // Features navigation active state
    const featuresNavItems = document.querySelectorAll('.features-nav-item');
    const featureSections = document.querySelectorAll('.feature-section');
    
    // Set active nav item on scroll
    window.addEventListener('scroll', function() {
        let currentSection = '';
        
        featureSections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        featuresNavItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').substring(1) === currentSection) {
                item.classList.add('active');
            }
        });
    });
    
    // Smooth scroll for features navigation
    featuresNavItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Remove active class from all items and add to clicked item
                featuresNavItems.forEach(navItem => navItem.classList.remove('active'));
                this.classList.add('active');
                
                // Calculate position accounting for fixed header
                const headerHeight = document.querySelector('.site-header').offsetHeight;
                const navHeight = document.querySelector('.features-navigation').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - navHeight + 20;
                
                // Smooth scroll to target
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Payment solutions tab functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Set active tab button
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding tab content
            const tabId = this.getAttribute('data-tab');
            tabPanes.forEach(pane => pane.classList.remove('active'));
            document.getElementById(tabId + '-pane').classList.add('active');
        });
    });
    
    // Settings tab functionality
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Set active tab button
            tabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding tab content
            const tabId = this.getAttribute('data-tab');
            tabPanels.forEach(panel => panel.classList.remove('active'));
            document.getElementById(tabId + '-panel').classList.add('active');
        });
    });
    
    // Demo video popup functionality
    const demoBtn = document.querySelector('.demo-btn');
    
    if (demoBtn) {
        demoBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create modal container
            const modal = document.createElement('div');
            modal.className = 'demo-modal';
            
            // Video iframe (placeholder)
            modal.innerHTML = `
                <div class="modal-content">
                    <span class="close-modal">&times;</span>
                    <div class="video-container">
                        <div class="placeholder-video">
                            <div class="placeholder-message">
                                <i class="fas fa-film"></i>
                                <p>Live tracking demo video would play here in the production environment</p>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            // Add modal to page
            document.body.appendChild(modal);
            
            // Add modal styles
            const modalStyle = document.createElement('style');
            modalStyle.textContent = `
                .demo-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-color: rgba(0, 0, 0, 0.8);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 9999;
                }
                
                .modal-content {
                    background-color: #fff;
                    border-radius: 8px;
                    max-width: 800px;
                    width: 90%;
                    position: relative;
                }
                
                .close-modal {
                    position: absolute;
                    top: 10px;
                    right: 15px;
                    font-size: 30px;
                    cursor: pointer;
                    color: #333;
                    z-index: 10;
                }
                
                .video-container {
                    width: 100%;
                    padding-top: 56.25%; /* 16:9 aspect ratio */
                    position: relative;
                }
                
                .placeholder-video {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-color: #f2f2f2;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    border-radius: 0 0 8px 8px;
                }
                
                .placeholder-message {
                    text-align: center;
                    padding: 20px;
                }
                
                .placeholder-message i {
                    font-size: 48px;
                    color: #1A73E8;
                    margin-bottom: 15px;
                }
                
                .placeholder-message p {
                    margin: 0;
                }
            `;
            document.head.appendChild(modalStyle);
            
            // Close modal on X click
            const closeBtn = modal.querySelector('.close-modal');
            closeBtn.addEventListener('click', function() {
                document.body.removeChild(modal);
            });
            
            // Close modal on outside click
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    document.body.removeChild(modal);
                }
            });
        });
    }
    
    // Intersection Observer for fade-in animations
    const fadeElements = document.querySelectorAll('.feature-card, .comm-card, .safety-card, .dashboard-card, .support-card');
    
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
    const style = document.createElement('style');
    style.textContent = `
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
    document.head.appendChild(style);
    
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
        
        .nav-list li a.active {
            color: var(--primary-color);
        }
        
        .nav-list li a.active::after {
            width: 100%;
        }
    `;
    document.head.appendChild(headerStyle);
    
    // Highlight the current page in navigation
    const currentPage = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-list li a');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (currentPage.includes(linkPath.substring(linkPath.lastIndexOf('/') + 1))) {
            link.classList.add('active');
        }
    });
});