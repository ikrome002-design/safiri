/**
 * Privacy Policy - Safiri by Citrus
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
    
    // Table of Contents Active Link
    const sections = document.querySelectorAll('.policy-section');
    const tocLinks = document.querySelectorAll('.toc-link');
    
    // Intersection Observer for policy sections
    const observerOptions = {
        root: null,
        rootMargin: '-100px 0px -80% 0px',
        threshold: 0
    };
    
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.id;
                setActiveTocLink(activeId);
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    function setActiveTocLink(activeId) {
        tocLinks.forEach(link => {
            const href = link.getAttribute('href').substring(1);
            if (href === activeId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    // Smooth Scroll for TOC links
    tocLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 90,
                    behavior: 'smooth'
                });
            }
        });
    });
    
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
    
    // Modal Functionality
    const dataAccessRequest = document.getElementById('data-access-request');
    const dataDeletionRequest = document.getElementById('data-deletion-request');
    const cookiePreferencesBtn = document.getElementById('cookie-preferences');
    
    const dataRequestModal = document.getElementById('data-request-modal');
    const cookieModal = document.getElementById('cookie-modal');
    
    const dataAccessForm = document.getElementById('data-access-form');
    const dataDeletionForm = document.getElementById('data-deletion-form');
    
    const closeModalButtons = document.querySelectorAll('.close-modal');
    
    // Show Data Access Request Form
    if (dataAccessRequest) {
        dataAccessRequest.addEventListener('click', function(e) {
            e.preventDefault();
            
            showRequestForm('data-access-form');
            dataRequestModal.style.display = 'flex';
        });
    }
    
    // Show Data Deletion Request Form
    if (dataDeletionRequest) {
        dataDeletionRequest.addEventListener('click', function(e) {
            e.preventDefault();
            
            showRequestForm('data-deletion-form');
            dataRequestModal.style.display = 'flex';
        });
    }
    
    // Show Cookie Preferences Modal
    if (cookiePreferencesBtn) {
        cookiePreferencesBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            cookieModal.style.display = 'flex';
        });
    }
    
    // Show specific request form and hide others
    function showRequestForm(formId) {
        const forms = document.querySelectorAll('.request-form');
        
        forms.forEach(form => {
            if (form.id === formId) {
                form.classList.add('active');
            } else {
                form.classList.remove('active');
            }
        });
    }
    
    // Close Modal Functionality
    closeModalButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = button.closest('.modal');
            modal.style.display = 'none';
        });
    });
    
    // Close modals when clicking outside the modal content
    window.addEventListener('click', function(event) {
        if (event.target === dataRequestModal) {
            dataRequestModal.style.display = 'none';
        }
        
        if (event.target === cookieModal) {
            cookieModal.style.display = 'none';
        }
    });
    
    // Download Privacy Policy as PDF
    const downloadPolicyBtn = document.getElementById('download-policy');
    
    if (downloadPolicyBtn) {
        downloadPolicyBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // In a real implementation, this would generate and download a PDF
            alert('Your download is starting. The Privacy Policy will be downloaded as a PDF file.');
        });
    }
    
    // Form Submission Handling
    const accessForm = document.getElementById('access-form');
    const deletionForm = document.getElementById('deletion-form');
    
    if (accessForm) {
        accessForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(accessForm)) {
                // In a real implementation, this would send data to a server
                alert('Your data access request has been submitted. We will process your request and contact you within 30 days.');
                accessForm.reset();
                dataRequestModal.style.display = 'none';
            }
        });
    }
    
    if (deletionForm) {
        deletionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(deletionForm)) {
                // In a real implementation, this would send data to a server
                alert('Your data deletion request has been submitted. We will process your request and contact you within 30 days.');
                deletionForm.reset();
                dataRequestModal.style.display = 'none';
            }
        });
    }
    
    // Show/hide "Other reason" field in deletion form
    const deletionReason = document.getElementById('deletion-reason');
    const otherReasonGroup = document.getElementById('other-reason-group');
    
    if (deletionReason && otherReasonGroup) {
        deletionReason.addEventListener('change', function() {
            if (this.value === 'other') {
                otherReasonGroup.style.display = 'block';
            } else {
                otherReasonGroup.style.display = 'none';
            }
        });
    }
    
    // Cookie Preferences
    const acceptAllCookiesBtn = document.getElementById('accept-all-cookies');
    const saveCookiePreferencesBtn = document.getElementById('save-cookie-preferences');
    
    if (acceptAllCookiesBtn) {
        acceptAllCookiesBtn.addEventListener('click', function() {
            // Enable all cookie checkboxes
            document.getElementById('performance-cookies').checked = true;
            document.getElementById('functional-cookies').checked = true;
            document.getElementById('targeting-cookies').checked = true;
            
            // Save preferences and close modal
            saveCookiePreferences();
            cookieModal.style.display = 'none';
        });
    }
    
    if (saveCookiePreferencesBtn) {
        saveCookiePreferencesBtn.addEventListener('click', function() {
            saveCookiePreferences();
            cookieModal.style.display = 'none';
        });
    }
    
    function saveCookiePreferences() {
        // Get cookie preferences
        const performanceCookies = document.getElementById('performance-cookies').checked;
        const functionalCookies = document.getElementById('functional-cookies').checked;
        const targetingCookies = document.getElementById('targeting-cookies').checked;
        
        // In a real implementation, this would save preferences to cookies/storage
        console.log('Cookie preferences saved:');
        console.log('Performance cookies:', performanceCookies);
        console.log('Functional cookies:', functionalCookies);
        console.log('Targeting cookies:', targetingCookies);
        
        alert('Your cookie preferences have been saved.');
    }
    
    // Form validation
    function validateForm(form) {
        let isValid = true;
        const requiredInputs = form.querySelectorAll('[required]');
        
        // Reset previous error messages
        const errorMessages = form.querySelectorAll('.error-message');
        errorMessages.forEach(message => {
            message.remove();
        });
        
        // Check each required field
        requiredInputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                showError(input, 'This field is required');
            } else if (input.type === 'email' && !validateEmail(input.value)) {
                isValid = false;
                showError(input, 'Please enter a valid email address');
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
});