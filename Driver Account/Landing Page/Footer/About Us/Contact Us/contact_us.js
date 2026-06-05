/**
 * Contact Us Page - Safiri by Citrus
 * JavaScript Functionality
 */

// Form validation function
function validateForm(form) {
    let isValid = true;
    const requiredInputs = form.querySelectorAll('[required]');
    
    // Reset previous error messages
    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach(function(message) {
        message.remove();
    });
    
    // Check each required field
    requiredInputs.forEach(function(input) {
        if (!input.value.trim()) {
            isValid = false;
            showError(input, 'This field is required');
        } else if (input.type === 'email' && !validateEmail(input.value)) {
            isValid = false;
            showError(input, 'Please enter a valid email address');
        } else if (input.type === 'tel' && !validatePhone(input.value)) {
            isValid = false;
            showError(input, 'Please enter a valid phone number');
        }
    });
    
    return isValid;
}

// Show error message
function showError(input, message) {
    const parentElement = input.parentElement;
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.color = '#F44336';
    errorElement.style.fontSize = '0.85rem';
    errorElement.style.marginTop = '5px';
    parentElement.appendChild(errorElement);
    
    // Highlight the input
    input.style.borderColor = '#F44336';
    
    // Remove highlight when user types
    input.addEventListener('input', function() {
        input.style.borderColor = '';
        const error = parentElement.querySelector('.error-message');
        if (error) {
            error.remove();
        }
    });
}

// Email validation
function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email.toLowerCase());
}

// Phone validation (simple check)
function validatePhone(phone) {
    // Allow +, digits, spaces, parentheses, and hyphens
    const re = /^[0-9+\s()-]{8,15}$/;
    return re.test(phone);
}

// Generate ticket number
function generateTicketNumber() {
    const timestamp = new Date().getTime().toString().slice(-6);
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `SF${timestamp}${random}`;
}

// Scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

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
    
    // Contact Form Submission
    const contactForm = document.getElementById('driver-contact-form');
    const confirmationMessage = document.getElementById('confirmation-message');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Form validation
            if (validateForm(contactForm)) {
                // Get form data
                const formData = new FormData(contactForm);
                
                // In a real implementation, you would send this data to a server
                // For demonstration, we'll show the confirmation message
                
                // Generate a random ticket number
                const ticketNumber = generateTicketNumber();
                document.getElementById('ticket-number').textContent = `#${ticketNumber}`;
                
                // Display the user's email in the confirmation
                const userEmail = formData.get('email');
                document.getElementById('email-confirmation').textContent = userEmail;
                
                // Show confirmation message
                confirmationMessage.style.display = 'flex';
                
                // Reset form
                contactForm.reset();
            }
        });
    }
    
    // Close Confirmation Message
    const closeConfirmation = document.getElementById('close-confirmation');
    
    if (closeConfirmation) {
        closeConfirmation.addEventListener('click', function() {
            confirmationMessage.style.display = 'none';
        });
    }
    
    // Callback Request Modal
    const callbackBtn = document.querySelector('.callback-btn');
    const callbackModal = document.getElementById('callback-modal');
    const callbackForm = document.getElementById('callback-form');
    
    if (callbackBtn && callbackModal) {
        callbackBtn.addEventListener('click', function() {
            callbackModal.style.display = 'flex';
        });
    }
    
    // Suggestion Box Modal
    const suggestionBoxBtn = document.querySelector('.suggestion-box-btn');
    const suggestionModal = document.getElementById('suggestion-modal');
    const suggestionForm = document.getElementById('suggestion-form');
    
    if (suggestionBoxBtn && suggestionModal) {
        suggestionBoxBtn.addEventListener('click', function() {
            suggestionModal.style.display = 'flex';
        });
    }
    
    // Improvement Idea Modal
    const improvementBtn = document.querySelector('.improvement-btn');
    const improvementModal = document.getElementById('improvement-modal');
    const improvementForm = document.getElementById('improvement-form');
    
    if (improvementBtn && improvementModal) {
        improvementBtn.addEventListener('click', function() {
            improvementModal.style.display = 'flex';
        });
    }
    
    // Close Modal Functionality
    const closeModalButtons = document.querySelectorAll('.close-modal');
    
    closeModalButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const modal = button.closest('.modal');
            modal.style.display = 'none';
        });
    });
    
    // Close modals when clicking outside the modal content
    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal');
        
        modals.forEach(function(modal) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
    
    // Callback Form Submission
    if (callbackForm) {
        callbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(callbackForm)) {
                alert('Your callback request has been submitted. Our team will contact you at your preferred time.');
                callbackForm.reset();
                callbackModal.style.display = 'none';
            }
        });
    }
    
    // Suggestion Form Submission
    if (suggestionForm) {
        suggestionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(suggestionForm)) {
                alert('Thank you for your suggestion! We appreciate your input to improve our services.');
                suggestionForm.reset();
                suggestionModal.style.display = 'none';
            }
        });
    }
    
    // Improvement Form Submission
    if (improvementForm) {
        improvementForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(improvementForm)) {
                alert('Your improvement idea has been submitted. We value your input to enhance our platform!');
                improvementForm.reset();
                improvementModal.style.display = 'none';
            }
        });
    }
    
    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            if (targetId) {
                scrollToSection(targetId);
            }
        });
    });
    
    // FAQ toggling
    const faqLinks = document.querySelectorAll('.faq-link');
    
    faqLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.getAttribute('data-category');
            console.log(`Loading FAQs for category: ${category}`);
            // In a real implementation, this would load the specific FAQ section
            // For now, we'll redirect to the main FAQ page
            window.location.href = 'C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Safiri by Citrus Account Users\\Driver Account\\Landing Page\\Footer\\Resources\\FAQ\\faq.html';
        });
    });
    
    // Initialize file upload validation
    const attachmentInput = document.getElementById('attachment');
    
    if (attachmentInput) {
        attachmentInput.addEventListener('change', function() {
            if (this.files.length > 0) {
                const file = this.files[0];
                const fileSize = file.size / 1024 / 1024; // Convert to MB
                const fileType = file.type;
                
                // Check file type
                const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
                if (!allowedTypes.includes(fileType)) {
                    alert('Please upload only JPG, PNG, or PDF files.');
                    this.value = ''; // Clear the input
                    return;
                }
                
                // Check file size
                if (fileSize > 5) {
                    alert('File size exceeds 5MB. Please upload a smaller file.');
                    this.value = ''; // Clear the input
                    return;
                }
                
                // Show file name
                const fileName = file.name;
                const fileNote = this.parentElement.querySelector('.file-note');
                fileNote.textContent = `Selected file: ${fileName} (${fileSize.toFixed(2)} MB)`;
            }
        });
    }
});