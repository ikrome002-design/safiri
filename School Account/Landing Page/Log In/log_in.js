/**
 * Safiri by Citrus School Account Login
 * This script manages the login flow for the School Account system,
 * including email validation, verification code handling, and role-based redirection.
 */

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const emailForm = document.getElementById('email-form');
    const emailInput = document.getElementById('email-input');
    const emailError = document.getElementById('email-error');
    const verificationForm = document.getElementById('verification-form');
    const verificationInput = document.getElementById('verification-input');
    const verificationError = document.getElementById('verification-error');
    const resendCodeBtn = document.getElementById('resend-code');
    const supportLink = document.getElementById('support-link');
    const supportModal = document.getElementById('support-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    
    // Login Steps
    const stepEmail = document.getElementById('step-email');
    const stepVerification = document.getElementById('step-verification');
    const stepLoading = document.getElementById('step-loading');
    
    // Dashboard paths based on role
    const dashboardPaths = {
        primaryAdmin: 'C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Safiri by Citrus Account Users\\School Account\\Dashboard\\school_admin_dashboard.html',
        financeAdmin: 'C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Safiri by Citrus Account Users\\School Account\\Dashboard\\finance_management_dashboard.html',
        transportAdmin: 'C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Safiri by Citrus Account Users\\School Account\\Dashboard\\transport_management_dashboard.html',
        subAdmin: 'C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Safiri by Citrus Account Users\\School Account\\Dashboard\\limited_access_dashboard.html'
    };
    
    /**
     * Validate email format
     * @param {string} email - The email to validate
     * @return {boolean} - Whether the email is valid
     */
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    /**
     * Check if the email belongs to a school domain
     * @param {string} email - The email to check
     * @return {boolean} - Whether the email is from a school domain
     */
    function isSchoolEmail(email) {
        // This is a simplified check. In production, you might have a specific list of domains
        // or an API call to verify the domain.
        const schoolDomains = ['.edu', '.ac.', 'school.', 'academy.', 'college.'];
        return schoolDomains.some(domain => email.includes(domain));
    }
    
    /**
     * Show an error message
     * @param {HTMLElement} element - The error element to update
     * @param {string} message - The error message to display
     */
    function showError(element, message) {
        element.textContent = message;
        element.classList.add('visible');
    }
    
    /**
     * Clear an error message
     * @param {HTMLElement} element - The error element to clear
     */
    function clearError(element) {
        element.textContent = '';
        element.classList.remove('visible');
    }
    
    /**
     * Switch between login steps
     * @param {string} step - The step to show ('email', 'verification', 'loading')
     */
    function showStep(step) {
        // Hide all steps
        stepEmail.style.display = 'none';
        stepVerification.style.display = 'none';
        stepLoading.style.display = 'none';
        
        // Show the requested step
        switch(step) {
            case 'email':
                stepEmail.style.display = 'block';
                break;
            case 'verification':
                stepVerification.style.display = 'block';
                break;
            case 'loading':
                stepLoading.style.display = 'block';
                break;
        }
    }
    
    /**
     * Simulate sending verification code
     * @param {string} email - The email to send code to
     * @return {Promise} - Resolves when code is sent
     */
    function sendVerificationCode(email) {
        return new Promise((resolve, reject) => {
            // In a real application, this would make an API call to the backend
            setTimeout(() => {
                // Simulate a 90% success rate
                if (Math.random() > 0.1) {
                    resolve();
                } else {
                    reject(new Error('Network error occurred. Please try again.'));
                }
            }, 1500);
        });
    }
    
    /**
     * Verify the code entered by the user
     * @param {string} code - The verification code
     * @return {Promise} - Resolves with user role if verification successful
     */
    function verifyCode(code) {
        return new Promise((resolve, reject) => {
            // In a real application, this would validate the code with the backend
            setTimeout(() => {
                // For demo, consider any 6-digit code as valid
                if (code.length === 6 && /^\d+$/.test(code)) {
                    // Simulate different admin roles
                    const roles = ['primaryAdmin', 'financeAdmin', 'transportAdmin', 'subAdmin'];
                    const userRole = roles[Math.floor(Math.random() * roles.length)];
                    resolve(userRole);
                } else {
                    reject(new Error('Invalid verification code. Please try again.'));
                }
            }, 2000);
        });
    }
    
    /**
     * Handle email form submission
     * @param {Event} e - The form submission event
     */
    emailForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        
        // Validate email
        if (!email) {
            showError(emailError, 'Email is required');
            return;
        }
        
        if (!isValidEmail(email)) {
            showError(emailError, 'Please enter a valid email address');
            return;
        }
        
        if (!isSchoolEmail(email)) {
            showError(emailError, 'Please use your school email address');
            return;
        }
        
        clearError(emailError);
        showStep('loading');
        
        // Send verification code
        sendVerificationCode(email)
            .then(() => {
                showStep('verification');
            })
            .catch((error) => {
                showStep('email');
                showError(emailError, error.message);
            });
    });
    
    /**
     * Handle verification form submission
     * @param {Event} e - The form submission event
     */
    verificationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const code = verificationInput.value.trim();
        
        // Validate code
        if (!code) {
            showError(verificationError, 'Verification code is required');
            return;
        }
        
        clearError(verificationError);
        showStep('loading');
        
        // Verify code
        verifyCode(code)
            .then((userRole) => {
                // Redirect to the appropriate dashboard based on role
                window.location.href = dashboardPaths[userRole] || dashboardPaths.primaryAdmin;
            })
            .catch((error) => {
                showStep('verification');
                showError(verificationError, error.message);
            });
    });
    
    /**
     * Handle resend code button click
     */
    resendCodeBtn.addEventListener('click', function() {
        clearError(verificationError);
        showStep('loading');
        
        // Resend verification code
        sendVerificationCode(emailInput.value.trim())
            .then(() => {
                showStep('verification');
                // Show temporary success message
                showError(verificationError, 'New code sent successfully!');
                verificationError.style.color = '#4CAF50';
                
                // Clear success message after 3 seconds
                setTimeout(() => {
                    clearError(verificationError);
                }, 3000);
            })
            .catch((error) => {
                showStep('verification');
                showError(verificationError, error.message);
            });
    });
    
    /**
     * Handle verification code input validation
     * Only allow digits and limit to 6 characters
     */
    verificationInput.addEventListener('input', function() {
        // Remove non-digits
        this.value = this.value.replace(/\D/g, '');
        
        // Limit to 6 digits
        if (this.value.length > 6) {
            this.value = this.value.substring(0, 6);
        }
    });
    
    /**
     * Support modal functionality
     */
    supportLink.addEventListener('click', function(e) {
        e.preventDefault();
        supportModal.style.display = 'block';
    });
    
    closeModalBtn.addEventListener('click', function() {
        supportModal.style.display = 'none';
    });
    
    window.addEventListener('click', function(e) {
        if (e.target === supportModal) {
            supportModal.style.display = 'none';
        }
    });
    
    // Initialize the login flow
    showStep('email');
});