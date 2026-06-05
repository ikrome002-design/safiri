// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    // Form steps
    const formSteps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    
    // Step 1 - Administrator Details
    const fullNameInput = document.getElementById('full-name');
    const positionInput = document.getElementById('position');
    const jobIdInput = document.getElementById('job-id');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const step1NextBtn = document.getElementById('step1-next-btn');
    const step1CancelBtn = document.getElementById('step1-cancel-btn');
    
    // Step 2 - Organization Details
    const orgNameInput = document.getElementById('org-name');
    const addressInput = document.getElementById('address');
    const poBoxInput = document.getElementById('po-box');
    const cityInput = document.getElementById('city');
    const countyInput = document.getElementById('county');
    const accreditationInput = document.getElementById('accreditation');
    const step2NextBtn = document.getElementById('step2-next-btn');
    const step2BackBtn = document.getElementById('step2-back-btn');
    
    // Step 3 - Security Credentials
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const securityQ1Input = document.getElementById('security-q1');
    const securityA1Input = document.getElementById('security-a1');
    const securityQ2Input = document.getElementById('security-q2');
    const securityA2Input = document.getElementById('security-a2');
    const passwordRequirements = document.querySelectorAll('.password-requirements li');
    const strengthBar = document.querySelector('.strength-bar');
    const togglePasswordBtns = document.querySelectorAll('.toggle-password');
    const step3NextBtn = document.getElementById('step3-next-btn');
    const step3BackBtn = document.getElementById('step3-back-btn');
    
    // Step 4 - Review & Submit
    const termsCheckbox = document.getElementById('terms-check');
    const onboardingCheckbox = document.getElementById('onboarding-check');
    const editButtons = document.querySelectorAll('.edit-button');
    const submitBtn = document.getElementById('submit-btn');
    const step4BackBtn = document.getElementById('step4-back-btn');
    const termsLink = document.getElementById('terms-link');
    const privacyLink = document.getElementById('privacy-link');
    
    // Review Values
    const reviewFullName = document.getElementById('review-full-name');
    const reviewPosition = document.getElementById('review-position');
    const reviewJobId = document.getElementById('review-job-id');
    const reviewEmail = document.getElementById('review-email');
    const reviewPhone = document.getElementById('review-phone');
    const reviewOrgName = document.getElementById('review-org-name');
    const reviewAddress = document.getElementById('review-address');
    const reviewPoBox = document.getElementById('review-po-box');
    const reviewCity = document.getElementById('review-city');
    const reviewCounty = document.getElementById('review-county');
    const reviewAccreditation = document.getElementById('review-accreditation');
    
    // Success Message
    const successMessage = document.getElementById('success-message');
    const confirmationEmail = document.getElementById('confirmation-email');
    const onboardingMessage = document.getElementById('onboarding-message');
    
    // Loading Overlay
    const loadingOverlay = document.getElementById('loading-overlay');
    const loadingMessage = document.getElementById('loading-message');
    
    // Registration Form
    const registrationForm = document.getElementById('registration-form');
    
    // Current active step
    let currentStep = 1;
    
    // Initialize the form
    init();
    
    function init() {
        // Set initial active step
        setActiveStep(currentStep);
        
        // Navigation buttons
        step1NextBtn.addEventListener('click', validateAndProceedToStep2);
        step1CancelBtn.addEventListener('click', confirmCancel);
        step2NextBtn.addEventListener('click', validateAndProceedToStep3);
        step2BackBtn.addEventListener('click', () => goToStep(1));
        step3NextBtn.addEventListener('click', validateAndProceedToStep4);
        step3BackBtn.addEventListener('click', () => goToStep(2));
        step4BackBtn.addEventListener('click', () => goToStep(3));
        
        // Edit buttons
        editButtons.forEach(button => {
            button.addEventListener('click', function() {
                const step = parseInt(this.getAttribute('data-step'));
                goToStep(step);
            });
        });
        
        // Password validation
        passwordInput.addEventListener('input', validatePassword);
        confirmPasswordInput.addEventListener('input', validatePasswordMatch);
        
        // Toggle password visibility
        togglePasswordBtns.forEach(btn => {
            btn.addEventListener('click', togglePasswordVisibility);
        });
        
        // Terms & Privacy links
        termsLink.addEventListener('click', showTerms);
        privacyLink.addEventListener('click', showPrivacyPolicy);
        
        // Form submission
        registrationForm.addEventListener('submit', handleFormSubmit);
        
        // Real-time validation for all fields
        const allInputs = document.querySelectorAll('input, select');
        allInputs.forEach(input => {
            input.addEventListener('input', () => {
                validateField(input);
            });
        });
        
        // Prevent duplicate security questions
        securityQ1Input.addEventListener('change', () => {
            updateSecurityQuestions(securityQ1Input, securityQ2Input);
        });
        
        securityQ2Input.addEventListener('change', () => {
            updateSecurityQuestions(securityQ2Input, securityQ1Input);
        });
    }
    
    // Set active step
    function setActiveStep(step) {
        // Update form steps visibility
        formSteps.forEach((formStep, index) => {
            if (index + 1 === step) {
                formStep.classList.add('active');
            } else {
                formStep.classList.remove('active');
            }
        });
        
        // Update progress steps
        progressSteps.forEach((progressStep, index) => {
            if (index + 1 === step) {
                progressStep.classList.add('active');
                progressStep.classList.remove('completed');
            } else if (index + 1 < step) {
                progressStep.classList.remove('active');
                progressStep.classList.add('completed');
            } else {
                progressStep.classList.remove('active');
                progressStep.classList.remove('completed');
            }
        });
        
        currentStep = step;
        
        // Scroll to top of form
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // Go to specific step
    function goToStep(step) {
        setActiveStep(step);
    }
    
    // Validate and proceed to step 2
    function validateAndProceedToStep2() {
        const isValid = validateStep1Fields();
        
        if (isValid) {
            setActiveStep(2);
        }
    }
    
    // Validate and proceed to step 3
    function validateAndProceedToStep3() {
        const isValid = validateStep2Fields();
        
        if (isValid) {
            setActiveStep(3);
        }
    }
    
    // Validate and proceed to step 4
    function validateAndProceedToStep4() {
        const isValid = validateStep3Fields();
        
        if (isValid) {
            // Populate review fields
            populateReviewFields();
            setActiveStep(4);
        }
    }
    
    // Populate review fields
    function populateReviewFields() {
        reviewFullName.textContent = fullNameInput.value;
        reviewPosition.textContent = positionInput.value;
        reviewJobId.textContent = jobIdInput.value;
        reviewEmail.textContent = emailInput.value;
        reviewPhone.textContent = phoneInput.value;
        reviewOrgName.textContent = orgNameInput.value;
        reviewAddress.textContent = addressInput.value;
        reviewPoBox.textContent = poBoxInput.value || 'Not provided';
        reviewCity.textContent = cityInput.value;
        reviewCounty.textContent = countyInput.value;
        reviewAccreditation.textContent = accreditationInput.value;
    }
    
    // Validate step 1 fields
    function validateStep1Fields() {
        let isValid = true;
        
        isValid = validateField(fullNameInput) && isValid;
        isValid = validateField(positionInput) && isValid;
        isValid = validateField(jobIdInput) && isValid;
        isValid = validateEmail() && isValid;
        isValid = validatePhone() && isValid;
        
        return isValid;
    }
    
    // Validate step 2 fields
    function validateStep2Fields() {
        let isValid = true;
        
        isValid = validateField(orgNameInput) && isValid;
        isValid = validateField(addressInput) && isValid;
        // P.O. Box is optional
        isValid = validateField(cityInput) && isValid;
        isValid = validateField(countyInput) && isValid;
        isValid = validateField(accreditationInput) && isValid;
        
        return isValid;
    }
    
    // Validate step 3 fields
    function validateStep3Fields() {
        let isValid = true;
        
        isValid = validatePassword() && isValid;
        isValid = validatePasswordMatch() && isValid;
        isValid = validateField(securityQ1Input) && isValid;
        isValid = validateField(securityA1Input) && isValid;
        isValid = validateField(securityQ2Input) && isValid;
        isValid = validateField(securityA2Input) && isValid;
        
        return isValid;
    }
    
    // Validate field
    function validateField(field) {
        const errorElement = document.getElementById(`${field.id}-error`);
        
        if (field.required && !field.value.trim()) {
            errorElement.textContent = 'This field is required';
            return false;
        } else {
            errorElement.textContent = '';
            return true;
        }
    }
    
    // Validate email
    function validateEmail() {
        const email = emailInput.value.trim();
        const errorElement = document.getElementById('email-error');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            errorElement.textContent = 'Email is required';
            return false;
        } else if (!emailRegex.test(email)) {
            errorElement.textContent = 'Please enter a valid email address';
            return false;
        } else {
            errorElement.textContent = '';
            return true;
        }
    }
    
    // Validate phone
    function validatePhone() {
        const phone = phoneInput.value.trim();
        const errorElement = document.getElementById('phone-error');
        // Basic phone validation - can be adjusted for specific formats
        const phoneRegex = /^\+?[\d\s\(\)-]{10,20}$/;
        
        if (!phone) {
            errorElement.textContent = 'Phone number is required';
            return false;
        } else if (!phoneRegex.test(phone)) {
            errorElement.textContent = 'Please enter a valid phone number';
            return false;
        } else {
            errorElement.textContent = '';
            return true;
        }
    }
    
    // Validate password
    function validatePassword() {
        const password = passwordInput.value;
        const errorElement = document.getElementById('password-error');
        
        // Password requirements
        const requirements = {
            length: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /[0-9]/.test(password),
            special: /[^A-Za-z0-9]/.test(password)
        };
        
        // Update requirement indicators
        document.getElementById('length-req').classList.toggle('met', requirements.length);
        document.getElementById('uppercase-req').classList.toggle('met', requirements.uppercase);
        document.getElementById('lowercase-req').classList.toggle('met', requirements.lowercase);
        document.getElementById('number-req').classList.toggle('met', requirements.number);
        document.getElementById('special-req').classList.toggle('met', requirements.special);
        
        // Calculate password strength
        let strength = 0;
        Object.values(requirements).forEach(met => {
            if (met) strength++;
        });
        
        // Update strength bar
        strengthBar.className = 'strength-bar';
        if (password.length > 0) {
            if (strength === 1) strengthBar.classList.add('weak');
            else if (strength === 2) strengthBar.classList.add('medium');
            else if (strength === 3 || strength === 4) strengthBar.classList.add('strong');
            else if (strength === 5) strengthBar.classList.add('very-strong');
        }
        
        // Validate password
        if (!password) {
            errorElement.textContent = 'Password is required';
            return false;
        } else if (strength < 3) {
            errorElement.textContent = 'Password is too weak';
            return false;
        } else {
            errorElement.textContent = '';
            return true;
        }
    }
    
    // Validate password match
    function validatePasswordMatch() {
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        const errorElement = document.getElementById('confirm-password-error');
        
        if (!confirmPassword) {
            errorElement.textContent = 'Please confirm your password';
            return false;
        } else if (password !== confirmPassword) {
            errorElement.textContent = 'Passwords do not match';
            return false;
        } else {
            errorElement.textContent = '';
            return true;
        }
    }
    
    // Toggle password visibility
    function togglePasswordVisibility() {
        const targetId = this.getAttribute('data-target');
        const passwordField = document.getElementById(targetId);
        
        if (passwordField.type === 'password') {
            passwordField.type = 'text';
            this.querySelector('.show-icon').textContent = '👁️‍🗨️';
        } else {
            passwordField.type = 'password';
            this.querySelector('.show-icon').textContent = '👁️';
        }
    }
    
    // Update security questions to prevent duplicates
    function updateSecurityQuestions(changedSelect, otherSelect) {
        const selectedValue = changedSelect.value;
        
        // Enable all options in the other select first
        Array.from(otherSelect.options).forEach(option => {
            option.disabled = false;
        });
        
        // Disable the selected option in the other select
        if (selectedValue) {
            const optionToDisable = otherSelect.querySelector(`option[value="${selectedValue}"]`);
            if (optionToDisable) {
                optionToDisable.disabled = true;
            }
        }
        
        validateField(changedSelect);
    }
    
    // Show terms and conditions
    function showTerms(e) {
        e.preventDefault();
        alert('Terms & Conditions would be displayed here.');
    }
    
    // Show privacy policy
    function showPrivacyPolicy(e) {
        e.preventDefault();
        alert('Privacy Policy would be displayed here.');
    }
    
    // Confirm cancel registration
    function confirmCancel() {
        if (confirm('Are you sure you want to cancel your registration? All entered data will be lost.')) {
            window.location.href = 'C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Safiri by Citrus Account Users\\Platform Administration Account\\Landing Page\\landing_page.html';
        }
    }
    
    // Show loading overlay
    function showLoading(message = 'Processing...') {
        loadingMessage.textContent = message;
        loadingOverlay.classList.add('active');
    }
    
    // Hide loading overlay
    function hideLoading() {
        loadingOverlay.classList.remove('active');
    }
    
    // Handle form submission
    function handleFormSubmit(e) {
        e.preventDefault();
        
        // Validate terms agreement
        const termsError = document.getElementById('terms-check-error');
        if (!termsCheckbox.checked) {
            termsError.textContent = 'You must agree to the Terms & Conditions and Privacy Policy';
            return;
        } else {
            termsError.textContent = '';
        }
        
        // Show loading overlay
        showLoading('Submitting your application...');
        
        // Simulate form submission (would be an API call in a real application)
        setTimeout(() => {
            // Update confirmation email in success message
            confirmationEmail.textContent = emailInput.value;
            
            // Show/hide onboarding message based on checkbox
            if (onboardingCheckbox.checked) {
                onboardingMessage.style.display = 'block';
            } else {
                onboardingMessage.style.display = 'none';
            }
            
            // Hide form and show success message
            document.querySelector('.progress-tracker').style.display = 'none';
            document.getElementById('registration-form').style.display = 'none';
            document.querySelector('h2').style.display = 'none';
            document.querySelector('.registration-description').style.display = 'none';
            successMessage.classList.add('active');
            
            // Hide loading overlay
            hideLoading();
            
            // Log registration data (in a real app, this would be sent to a server)
            console.log('Registration submitted:', {
                administratorDetails: {
                    fullName: fullNameInput.value,
                    position: positionInput.value,
                    jobId: jobIdInput.value,
                    email: emailInput.value,
                    phone: phoneInput.value
                },
                organizationDetails: {
                    name: orgNameInput.value,
                    address: addressInput.value,
                    poBox: poBoxInput.value,
                    city: cityInput.value,
                    county: countyInput.value,
                    accreditation: accreditationInput.value
                },
                securityCredentials: {
                    hasPassword: !!passwordInput.value,
                    securityQuestions: {
                        q1: securityQ1Input.options[securityQ1Input.selectedIndex].text,
                        q2: securityQ2Input.options[securityQ2Input.selectedIndex].text
                    }
                },
                requestOnboarding: onboardingCheckbox.checked
            });
        }, 2000);
    }
});