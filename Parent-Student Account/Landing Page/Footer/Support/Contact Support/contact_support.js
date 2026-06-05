/**
 * Safiri by Citrus - Contact Support Page JavaScript
 * This file handles all interactive elements on the Contact Support page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all the page functionality
    initializeContactForm();
    initializeFAQAccordion();
    initializeModals();
    initializeMobileMenu();
});

/**
 * Initializes the contact form functionality
 */
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');
    const sendAnother = document.getElementById('send-another');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate form submission with a delay
            const submitButton = contactForm.querySelector('.submit-btn');
            submitButton.disabled = true;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            
            setTimeout(function() {
                contactForm.style.display = 'none';
                formSuccess.classList.remove('hidden');
                
                // Reset the form
                contactForm.reset();
                submitButton.disabled = false;
                submitButton.innerHTML = '<span>Submit Message</span><i class="fas fa-paper-plane"></i>';
            }, 1500);
        });
    }
    
    if (sendAnother) {
        sendAnother.addEventListener('click', function() {
            formSuccess.classList.add('hidden');
            contactForm.style.display = 'flex';
        });
    }
}

/**
 * Initializes the FAQ accordion functionality
 */
function initializeFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (question && answer) {
            question.addEventListener('click', function() {
                // Toggle active class
                const isActive = item.classList.contains('active');
                
                // Close all items
                faqItems.forEach(faq => {
                    faq.classList.remove('active');
                    const icon = faq.querySelector('.toggle-icon i');
                    if (icon) {
                        icon.className = 'fas fa-plus';
                    }
                });
                
                // If clicked item wasn't active, open it
                if (!isActive) {
                    item.classList.add('active');
                    const icon = item.querySelector('.toggle-icon i');
                    if (icon) {
                        icon.className = 'fas fa-times';
                    }
                }
            });
        }
    });
}

/**
 * Initializes all modal functionality
 */
function initializeModals() {
    // Callback Modal
    initializeModalToggle('callback-btn', 'callback-modal');
    
    // New Ticket Modal
    initializeModalToggle('new-ticket-btn', 'new-ticket-modal');
    
    // Track Ticket Modal
    initializeModalToggle('track-ticket-btn', 'track-ticket-modal');
    
    // Suggestion Modal
    initializeModalToggle('suggestion-btn', 'suggestion-modal');
    
    // Feedback Modal (placeholder)
    document.querySelectorAll('.feedback-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Feedback form would open here in the production version.');
        });
    });
    
    // Feature Request Modal (placeholder)
    document.querySelectorAll('.feature-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Feature request form would open here in the production version.');
        });
    });
    
    // Initialize close buttons for all modals
    document.querySelectorAll('.close-modal').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                closeModal(modal);
            }
        });
    });
    
    // Close modal when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this);
            }
        });
    });
    
    // Initialize form submissions in modals
    initializeModalForms();
}

/**
 * Initializes a modal toggle button
 * @param {string} buttonClass - The class of the button that opens the modal
 * @param {string} modalId - The ID of the modal to toggle
 */
function initializeModalToggle(buttonClass, modalId) {
    const buttons = document.querySelectorAll('.' + buttonClass);
    const modal = document.getElementById(modalId);
    
    if (buttons.length && modal) {
        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                openModal(modal);
            });
        });
    }
}

/**
 * Opens a modal
 * @param {HTMLElement} modal - The modal element to open
 */
function openModal(modal) {
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

/**
 * Closes a modal
 * @param {HTMLElement} modal - The modal element to close
 */
function closeModal(modal) {
    modal.classList.remove('show');
    document.body.style.overflow = '';
}

/**
 * Initializes forms inside modals
 */
function initializeModalForms() {
    // Callback Form
    const callbackForm = document.getElementById('callback-form');
    if (callbackForm) {
        callbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Your callback request has been submitted. Our team will contact you soon.');
            this.reset();
            closeModal(document.getElementById('callback-modal'));
        });
    }
    
    // Ticket Form
    const ticketForm = document.getElementById('ticket-form');
    if (ticketForm) {
        ticketForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Your support ticket has been created. You will receive a confirmation email shortly.');
            this.reset();
            closeModal(document.getElementById('new-ticket-modal'));
        });
    }
    
    // Track Ticket Form
    const trackForm = document.getElementById('track-form');
    const ticketStatus = document.getElementById('ticket-status');
    if (trackForm && ticketStatus) {
        trackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate ticket lookup
            ticketStatus.classList.remove('hidden');
            
            // Generate some dummy timeline items
            const timelineContainer = document.getElementById('timeline-container');
            if (timelineContainer) {
                timelineContainer.innerHTML = generateDummyTimeline();
            }
            
            // Update status badge (randomly for demo)
            const statusBadge = document.getElementById('status-badge');
            if (statusBadge) {
                const statuses = ['open', 'pending', 'in-progress', 'resolved'];
                const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
                
                // Remove all status classes
                statusBadge.classList.remove('open', 'pending', 'in-progress', 'resolved');
                
                // Add the new status class
                statusBadge.classList.add(randomStatus);
                
                // Update the text
                statusBadge.textContent = randomStatus.charAt(0).toUpperCase() + randomStatus.slice(1).replace('-', ' ');
            }
        });
    }
    
    // Suggestion Form
    const suggestionForm = document.getElementById('suggestion-form');
    if (suggestionForm) {
        suggestionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your suggestion! We appreciate your feedback and will consider it for future updates.');
            this.reset();
            closeModal(document.getElementById('suggestion-modal'));
        });
    }
}

/**
 * Generates dummy timeline entries for ticket status demo
 * @returns {string} HTML for timeline entries
 */
function generateDummyTimeline() {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    const formatDate = (date) => {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };
    
    return `
        <div class="timeline-item">
            <div class="timeline-date">${formatDate(today)}</div>
            <div class="timeline-content">
                <h5>Support Agent Review</h5>
                <p>Your ticket has been assigned to a support agent who is now reviewing your issue.</p>
            </div>
        </div>
        <div class="timeline-item">
            <div class="timeline-date">${formatDate(yesterday)}</div>
            <div class="timeline-content">
                <h5>Ticket Created</h5>
                <p>Your support ticket has been successfully created and is awaiting review.</p>
            </div>
        </div>
    `;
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