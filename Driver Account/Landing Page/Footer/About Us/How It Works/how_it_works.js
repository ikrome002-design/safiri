/**
 * Safiri by Citrus - How It Works Page JavaScript
 * 
 * This script adds functionality to the How It Works page including:
 * - Process navigation highlighting
 * - Smooth scrolling for navigation
 * - Mobile menu toggle
 * - Interactive demo modal
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initProcessNavigation();
    initMobileMenu();
    initDemoModal();
    initSmoothScroll();
});

/**
 * Process Navigation
 * Highlights the current section in the navigation as the user scrolls
 */
function initProcessNavigation() {
    const processNavItems = document.querySelectorAll('.process-nav-item');
    const processSections = document.querySelectorAll('.process-section');
    
    if (!processNavItems.length || !processSections.length) return;
    
    // Highlight active section on scroll
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY + 200; // Adding offset for better UX
        
        processSections.forEach((section, index) => {
            if (
                section.offsetTop <= scrollPosition &&
                section.offsetTop + section.offsetHeight > scrollPosition
            ) {
                // Remove active class from all navigation items
                processNavItems.forEach(item => item.classList.remove('active'));
                
                // Add active class to current section's navigation item
                processNavItems[index].classList.add('active');
            }
        });
    });
    
    // Trigger scroll event on page load to set initial active item
    window.dispatchEvent(new Event('scroll'));
}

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
 * Interactive Demo Modal
 */
function initDemoModal() {
    const demoButton = document.querySelector('.view-demo-btn');
    
    if (demoButton) {
        demoButton.addEventListener('click', function() {
            // Create modal element
            const modal = document.createElement('div');
            modal.className = 'demo-modal';
            modal.innerHTML = `
                <div class="demo-modal-content">
                    <span class="close-modal">&times;</span>
                    <h2>Interactive Demo</h2>
                    <div class="demo-video">
                        <img src="https://via.placeholder.com/800x450" alt="Demo Video Placeholder">
                        <p>This is a placeholder for the interactive demo. In a real implementation, this would be a video or interactive tour of the app.</p>
                    </div>
                    <div class="demo-controls">
                        <button class="btn-secondary">Close Demo</button>
                    </div>
                </div>
            `;
            
            // Add modal styles
            const modalStyles = document.createElement('style');
            modalStyles.textContent = `
                .demo-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-color: rgba(0, 0, 0, 0.8);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 1100;
                }
                
                .demo-modal-content {
                    background-color: #fff;
                    border-radius: 8px;
                    max-width: 80%;
                    width: 800px;
                    padding: 30px;
                    position: relative;
                }
                
                .close-modal {
                    position: absolute;
                    top: 15px;
                    right: 20px;
                    font-size: 28px;
                    font-weight: 600;
                    cursor: pointer;
                }
                
                .demo-video {
                    margin: 20px 0;
                    text-align: center;
                }
                
                .demo-video img {
                    max-width: 100%;
                    border-radius: 8px;
                }
                
                .demo-controls {
                    text-align: center;
                    margin-top: 20px;
                }
                
                @media (max-width: 768px) {
                    .demo-modal-content {
                        max-width: 95%;
                        padding: 20px;
                    }
                }
            `;
            
            // Add modal and styles to the document
            document.body.appendChild(modal);
            document.head.appendChild(modalStyles);
            
            // Prevent body scrolling when modal is open
            document.body.style.overflow = 'hidden';
            
            // Close modal function
            const closeModal = function() {
                modal.remove();
                modalStyles.remove();
                document.body.style.overflow = '';
            };
            
            // Add event listeners for closing the modal
            modal.querySelector('.close-modal').addEventListener('click', closeModal);
            modal.querySelector('.btn-secondary').addEventListener('click', closeModal);
            
            // Close modal when clicking outside the content
            modal.addEventListener('click', function(event) {
                if (event.target === modal) {
                    closeModal();
                }
            });
        });
    }
}

/**
 * Smooth Scrolling for Anchor Links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Only process if it's an anchor link
            if (targetId.startsWith('#') && targetId.length > 1) {
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    
                    // Calculate offset based on header and process navigation height
                    const headerHeight = document.querySelector('.site-header').offsetHeight;
                    const processNavHeight = document.querySelector('.process-navigation').offsetHeight;
                    const offset = headerHeight + processNavHeight;
                    
                    window.scrollTo({
                        top: targetElement.offsetTop - offset,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}