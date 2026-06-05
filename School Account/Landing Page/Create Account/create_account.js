/**
 * Safiri by Citrus School Account Registration
 * This script manages the multi-step registration process for creating a School Account,
 * including form validation, CAPTCHA generation, and Edge by Citrus integration.
 */

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements - Navigation Elements
    const progressBar = document.getElementById('registration-progress');
    const steps = document.querySelectorAll('.step');
    
    // DOM Elements - Form Steps
    const stepSchoolDetails = document.getElementById('step-school-details');
    const stepContactInfo = document.getElementById('step-contact-info');
    const stepSecurity = document.getElementById('step-security');
    const stepEdgeIntegration = document.getElementById('step-edge-integration');
    const registrationSuccess = document.getElementById('registration-success');
    
    // DOM Elements - Navigation Buttons
    const backToLandingBtn = document.getElementById('back-to-landing');
    const toContactInfoBtn = document.getElementById('to-contact-info');
    const backToSchoolDetailsBtn = document.getElementById('back-to-school-details');
    const toSecurityBtn = document.getElementById('to-security');
    const backToContactInfoBtn = document.getElementById('back-to-contact-info');
    const toEdgeIntegrationBtn = document.getElementById('to-edge-integration');
    const backToSecurityBtn = document.getElementById('back-to-security');
    const submitRegistrationBtn = document.getElementById('submit-registration');
    
    // DOM Elements - School Details Form
    const schoolNameInput = document.getElementById('school-name');
    const schoolAddressInput = document.getElementById('school-address');
    const poBoxInput = document.getElementById('po-box');
    const cityInput = document.getElementById('city');
    const countyInput = document.getElementById('county');
    const accreditationInput = document.getElementById('accreditation');
    
    // DOM Elements - Contact Info Form
    const contactNameInput = document.getElementById('contact-name');
    const positionInput = document.getElementById('position');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    
    // DOM Elements - Security Form
    const captchaChallenge = document.getElementById('captcha-challenge');
    const refreshCaptchaBtn = document.getElementById('refresh-captcha');
    const captchaInput = document.getElementById('captcha-input');
    const termsCheckbox = document.getElementById('terms');
    
    // DOM Elements - Edge Integration
    const loadingVerification = document.getElementById('loading-verification');
    const salesPersonInfo = document.getElementById('sales-person-info');
    const noCredentials = document.getElementById('no-credentials');
    const salesRepName = document.getElementById('sales-rep-name');
    const salesRepEmail = document.getElementById('sales-rep-email');
    const salesRepPhone = document.getElementById('sales-rep-phone');
    const confirmSalesRepCheckbox = document.getElementById('confirm-sales-rep');
    
    // DOM Elements - Success and Onboarding
    const skipOnboardingBtn = document.getElementById('skip-onboarding');
    const scheduleOnboardingBtn = document.getElementById('schedule-onboarding');
    
    // DOM Elements - Modals
    const termsModal = document.getElementById('terms-modal');
    const supportModal = document.getElementById('support-modal');
    const onboardingModal = document.getElementById('onboarding-modal');
    const openTermsLink = document.getElementById('open-terms');
    const closeTermsBtn = document.getElementById('close-terms');
    const acceptTermsBtn = document.getElementById('accept-terms');
    const supportLink = document.getElementById('support-link');
    const closeSupport = document.getElementById('close-support');
    const closeOnboardingBtn = document.getElementById('close-onboarding');
    const onboardingDateInput = document.getElementById('onboarding-date');
    const confirmOnboardingBtn = document.getElementById('confirm-onboarding');
    
    // Variables
    let currentStep = 1;
    let captchaText = '';
    
    /**
     * Initialize the registration form
     */
    function init() {
        // Set minimum date for onboarding (tomorrow)
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        onboardingDateInput.min = tomorrow.toISOString().split('T')[0];
        
        // Generate initial CAPTCHA
        generateCaptcha();
        
        // Add event listeners
        addEventListeners();
    }
    
    /**
     * Add all event listeners
     */
    function addEventListeners() {
        // Navigation Buttons
        backToLandingBtn.addEventListener('click', navigateToLanding);
        toContactInfoBtn.addEventListener('click', () => validateAndProceed(1));
        backToSchoolDetailsBtn.addEventListener('click', () => goToStep(1));
        toSecurityBtn.addEventListener('click', () => validateAndProceed(2));
        backToContactInfoBtn.addEventListener('click', () => goToStep(2));
        toEdgeIntegrationBtn.addEventListener('click', () => validateAndProceed(3));
        backToSecurityBtn.addEventListener('click', () => goToStep(3));
        submitRegistrationBtn.addEventListener('click', submitRegistration);
        
        // CAPTCHA
        refreshCaptchaBtn.addEventListener('click', generateCaptcha);
        
        // Terms Modal
        openTermsLink.addEventListener('click', openTermsModal);
        closeTermsBtn.addEventListener('click', closeTermsModal);
        acceptTermsBtn.addEventListener('click', acceptTerms);
        
        // Support Modal
        supportLink.addEventListener('click', openSupportModal);
        closeSupport.addEventListener('click', closeSupportModal);
        
        // Onboarding Options
        skipOnboardingBtn.addEventListener('click', completeRegistration);
        scheduleOnboardingBtn.addEventListener('click', openOnboardingModal);
        closeOnboardingBtn.addEventListener('click', closeOnboardingModal);
        confirmOnboardingBtn.addEventListener('click', scheduleOnboardingSession);
        
        // Edge Integration - Sales Rep Confirmation
        confirmSalesRepCheckbox.addEventListener('change', function() {
            submitRegistrationBtn.disabled = !this.checked;
        });
        
        // Input validations
        phoneInput.addEventListener('input', formatPhoneNumber);
    }
    
    /**
     * Navigate to landing page
     */
    function navigateToLanding() {
        window.location.href = "C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Safiri by Citrus Account Users\\School Account\\Landing Page\\landing_page.html";
    }
    
    /**
     * Go to specified step
     * @param {number} step - The step number to navigate to
     */
    function goToStep(step) {
        currentStep = step;
        updateUI();
    }
    
    /**
     * Validate the current step and proceed if valid
     * @param {number} currentStepNum - The current step number
     */
    function validateAndProceed(currentStepNum) {
        switch (currentStepNum) {
            case 1:
                if (validateSchoolDetails()) {
                    currentStep = 2;
                    updateUI();
                }
                break;
            case 2:
                if (validateContactInfo()) {
                    currentStep = 3;
                    updateUI();
                }
                break;
            case 3:
                if (validateSecurity()) {
                    currentStep = 4;
                    updateUI();
                    // Start Edge integration verification
                    verifyEdgeCredentials();
                }
                break;
        }
    }
    
    /**
     * Update the UI based on the current step
     */
    function updateUI() {
        // Hide all steps
        stepSchoolDetails.style.display = 'none';
        stepContactInfo.style.display = 'none';
        stepSecurity.style.display = 'none';
        stepEdgeIntegration.style.display = 'none';
        
        // Show current step
        switch (currentStep) {
            case 1:
                stepSchoolDetails.style.display = 'block';
                break;
            case 2:
                stepContactInfo.style.display = 'block';
                break;
            case 3:
                stepSecurity.style.display = 'block';
                break;
            case 4:
                stepEdgeIntegration.style.display = 'block';
                break;
        }
        
        // Update progress bar
        progressBar.style.width = `${currentStep * 25}%`;
        
        // Update step indicators
        steps.forEach((step, index) => {
            if (index + 1 < currentStep) {
                step.classList.remove('active');
                step.classList.add('completed');
            } else if (index + 1 === currentStep) {
                step.classList.add('active');
                step.classList.remove('completed');
            } else {
                step.classList.remove('active');
                step.classList.remove('completed');
            }
        });
    }
    
    /**
     * Validate school details form
     * @return {boolean} - Whether the form is valid
     */
    function validateSchoolDetails() {
        let isValid = true;
        
        // Clear previous errors
        clearError('school-name');
        clearError('school-address');
        clearError('po-box');
        clearError('city');
        clearError('county');
        
        // Validate required fields
        if (!schoolNameInput.value.trim()) {
            showError('school-name', 'School name is required');
            isValid = false;
        }
        
        if (!schoolAddressInput.value.trim()) {
            showError('school-address', 'School address is required');
            isValid = false;
        }
        
        if (!cityInput.value.trim()) {
            showError('city', 'City is required');
            isValid = false;
        }
        
        if (!countyInput.value.trim()) {
            showError('county', 'County is required');
            isValid = false;
        }
        
        return isValid;
    }
    
    /**
     * Validate contact information form
     * @return {boolean} - Whether the form is valid
     */
    function validateContactInfo() {
        let isValid = true;
        
        // Clear previous errors
        clearError('contact-name');
        clearError('position');
        clearError('phone');
        clearError('email');
        
        // Validate required fields
        if (!contactNameInput.value.trim()) {
            showError('contact-name', 'Contact name is required');
            isValid = false;
        }
        
        if (!positionInput.value.trim()) {
            showError('position', 'Position is required');
            isValid = false;
        }
        
        // Validate phone
        const phoneRegex = /^[\d\s\(\)\-\+]{10,15}$/;
        if (!phoneInput.value.trim()) {
            showError('phone', 'Phone number is required');
            isValid = false;
        } else if (!phoneRegex.test(phoneInput.value.trim())) {
            showError('phone', 'Please enter a valid phone number');
            isValid = false;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim()) {
            showError('email', 'Email address is required');
            isValid = false;
        } else if (!emailRegex.test(emailInput.value.trim())) {
            showError('email', 'Please enter a valid email address');
            isValid = false;
        }
        
        return isValid;
    }
    
    /**
     * Validate security and compliance form
     * @return {boolean} - Whether the form is valid
     */
    function validateSecurity() {
        let isValid = true;
        
        // Clear previous errors
        clearError('captcha');
        clearError('terms');
        
        // Validate CAPTCHA
        if (!captchaInput.value.trim()) {
            showError('captcha', 'Please enter the CAPTCHA characters');
            isValid = false;
        } else if (captchaInput.value.trim() !== captchaText) {
            showError('captcha', 'CAPTCHA verification failed');
            generateCaptcha(); // Generate new CAPTCHA
            captchaInput.value = '';
            isValid = false;
        }
        
        // Validate terms agreement
        if (!termsCheckbox.checked) {
            showError('terms', 'You must agree to the Terms & Conditions');
            isValid = false;
        }
        
        return isValid;
    }
    
    /**
     * Generate a random CAPTCHA
     */
    function generateCaptcha() {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
        captchaText = '';
        
        for (let i = 0; i < 6; i++) {
            captchaText += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        
        captchaChallenge.textContent = captchaText;
    }
    
    /**
     * Format phone number while typing
     */
    function formatPhoneNumber() {
        // Remove non-digits
        let input = this.value.replace(/\D/g, '');
        
        // Format with parentheses and hyphens
        if (input.length > 0) {
            if (input.length <= 3) {
                input = '(' + input;
            } else if (input.length <= 6) {
                input = '(' + input.substring(0, 3) + ') ' + input.substring(3);
            } else {
                input = '(' + input.substring(0, 3) + ') ' + input.substring(3, 6) + '-' + input.substring(6, 10);
            }
        }
        
        this.value = input;
    }
    
    /**
     * Show an error message
     * @param {string} fieldId - The ID of the field with error
     * @param {string} message - The error message
     */
    function showError(fieldId, message) {
        const errorElement = document.getElementById(`${fieldId}-error`);
        if (errorElement) {
            errorElement.textContent = message;
        }
    }
    
    /**
     * Clear an error message
     * @param {string} fieldId - The ID of the field to clear error for
     */
    function clearError(fieldId) {
        const errorElement = document.getElementById(`${fieldId}-error`);
        if (errorElement) {
            errorElement.textContent = '';
        }
    }
    
    /**
     * Verify Edge by Citrus credentials
     * In a real application, this would involve API calls
     */
    function verifyEdgeCredentials() {
        // Hide all verification states initially
        loadingVerification.style.display = 'block';
        salesPersonInfo.style.display = 'none';
        noCredentials.style.display = 'none';
        
        // Simulate API call with 2-second delay
        setTimeout(() => {
            // For demo purposes, randomly show either sales rep found or not found
            // In production, this would be based on actual verification results
            const hasCredentials = Math.random() > 0.3; // 70% chance of having credentials
            
            if (hasCredentials) {
                // Mock sales rep data
                salesRepName.textContent = "Jane Smith";
                salesRepEmail.textContent = "jane.smith@citrus.com";
                salesRepPhone.textContent = "(555) 123-4567";
                
                loadingVerification.style.display = 'none';
                salesPersonInfo.style.display = 'block';
            } else {
                loadingVerification.style.display = 'none';
                noCredentials.style.display = 'block';
                submitRegistrationBtn.disabled = true;
            }
        }, 2000);
    }
    
    /**
     * Submit the registration form
     */
    function submitRegistration() {
        // Show loading state
        loadingVerification.style.display = 'block';
        salesPersonInfo.style.display = 'none';
        submitRegistrationBtn.disabled = true;
        
        // Simulate form submission with server processing time
        setTimeout(() => {
            // In a real application, this would send form data to the server
            // and handle the response accordingly
            
            // Hide the registration form
            stepEdgeIntegration.style.display = 'none';
            
            // Show success message
            registrationSuccess.style.display = 'block';
            
            // Additional backend processes would happen here:
            // - Secure data storage
            // - Admin role assignment
            // - Integration with other systems
            // - Sending confirmation email
        }, 2500);
    }
    
    /**
     * Complete registration without scheduling onboarding
     */
    function completeRegistration() {
        // Redirect to dashboard
        window.location.href = "C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Safiri by Citrus Account Users\\School Account\\Dashboard\\school_admin_dashboard.html";
    }
    
    /**
     * Schedule onboarding session
     */
    function scheduleOnboardingSession() {
        const date = onboardingDateInput.value;
        const time = document.getElementById('onboarding-time').value;
        const notes = document.getElementById('onboarding-notes').value;
        
        // Validate inputs
        if (!date || !time) {
            alert('Please select both a date and time for your onboarding session.');
            return;
        }
        
        // In a real application, this would send the scheduling information to the server
        // and potentially set up calendar invites
        
        // Close modal
        closeOnboardingModal();
        
        // Redirect to dashboard
        window.location.href = "C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Safiri by Citrus Account Users\\School Account\\Dashboard\\school_admin_dashboard.html";
    }
    
    /**
     * Modal Functions
     */
    function openTermsModal(e) {
        e.preventDefault();
        termsModal.style.display = 'block';
    }
    
    function closeTermsModal() {
        termsModal.style.display = 'none';
    }
    
    function acceptTerms() {
        termsCheckbox.checked = true;
        closeTermsModal();
    }
    
    function openSupportModal(e) {
        e.preventDefault();
        supportModal.style.display = 'block';
    }
    
    function closeSupportModal() {
        supportModal.style.display = 'none';
    }
    
    function openOnboardingModal() {
        onboardingModal.style.display = 'block';
    }
    
    function closeOnboardingModal() {
        onboardingModal.style.display = 'none';
    }
    
    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === termsModal) {
            closeTermsModal();
        } else if (e.target === supportModal) {
            closeSupportModal();
        } else if (e.target === onboardingModal) {
            closeOnboardingModal();
        }
    });
    
    // Initialize the form
    init();
});