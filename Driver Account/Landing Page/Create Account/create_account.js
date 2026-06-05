/**
 * Safiri by Citrus - Create Account Page JavaScript
 * 
 * This script handles the account creation process including:
 * - Multi-step form navigation
 * - Form validation
 * - Password strength meter
 * - School association verification
 * - Account creation and success handling
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initFormNavigation();
    initPasswordToggle();
    initPasswordStrength();
    handleFormSubmission();
});

/**
 * Initialize step navigation and progress bar
 */
function initFormNavigation() {
    // DOM elements
    const progressBar = document.getElementById('progress-bar');
    const steps = document.querySelectorAll('.step');
    const formSteps = document.querySelectorAll('.form-step');

    // Next button event listeners
    document.getElementById('verify-credentials').addEventListener('click', function() {
        validateContactInfo();
    });

    document.getElementById('confirm-association').addEventListener('click', function() {
        goToStep(3);
    });

    document.getElementById('complete-registration').addEventListener('click', function() {
        validateAccountSetup();
    });

    // Back button event listeners
    document.getElementById('back-to-contact').addEventListener('click', function() {
        goToStep(1);
    });

    document.getElementById('back-to-school').addEventListener('click', function() {
        goToStep(2);
    });

    // Function to navigate between steps
    function goToStep(stepNumber) {
        // Update steps sidebar
        steps.forEach((step, index) => {
            if (index + 1 < stepNumber) {
                step.classList.add('completed');
                step.classList.remove('active');
            } else if (index + 1 === stepNumber) {
                step.classList.add('active');
                step.classList.remove('completed');
            } else {
                step.classList.remove('active', 'completed');
            }
        });

        // Update form content
        formSteps.forEach((formStep, index) => {
            formStep.classList.remove('active');
            if (index + 1 === stepNumber) {
                formStep.classList.add('active');
            }
        });

        // Update progress bar
        const progress = ((stepNumber - 1) / (steps.length - 1)) * 100;
        progressBar.style.width = `${progress}%`;

        // Scroll to top of form
        window.scrollTo({
            top: document.querySelector('.account-creation-container').offsetTop - 20,
            behavior: 'smooth'
        });
    }

    /**
     * Validate contact information form
     */
    function validateContactInfo() {
        const mobileNumber = document.getElementById('mobile-number').value;
        const email = document.getElementById('email').value;
        const schoolId = document.getElementById('school-id').value;
        const jobId = document.getElementById('job-id').value;
        const errorElement = document.getElementById('validation-error');

        // Clear previous error
        errorElement.textContent = '';
        errorElement.classList.remove('visible');

        // Simple validation
        if (!mobileNumber || !email || !schoolId || !jobId) {
            errorElement.textContent = 'Please fill in all required fields.';
            errorElement.classList.add('visible');
            return;
        }

        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errorElement.textContent = 'Please enter a valid email address.';
            errorElement.classList.add('visible');
            return;
        }

        // In a real application, this would make an API call to verify credentials
        // For this demo, we'll simulate a successful verification
        fetchSchoolInfo(schoolId, jobId);
    }

    /**
     * Fetch school information based on school ID and job ID
     * In a real application, this would be an API call
     */
    function fetchSchoolInfo(schoolId, jobId) {
        // Simulate API call delay
        setTimeout(() => {
            // Simulated school data
            const schoolData = {
                name: "Greenfield International School",
                logo: "https://via.placeholder.com/150",
                contact: "+254 20 123 4567",
                address: "123 Education Lane, Nairobi, Kenya",
                id: schoolId
            };

            // Update the school information display
            document.getElementById('school-name').textContent = schoolData.name;
            document.getElementById('school-logo-img').src = schoolData.logo;
            document.getElementById('school-contact').querySelector('span').textContent = schoolData.contact;
            document.getElementById('school-address').querySelector('span').textContent = schoolData.address;
            document.getElementById('school-id-display').querySelector('span').textContent = schoolData.id;

            // Proceed to the next step
            goToStep(2);
        }, 1000);
    }

    /**
     * Validate account setup form
     */
    function validateAccountSetup() {
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const acceptTerms = document.getElementById('accept-terms').checked;
        const passwordError = document.getElementById('password-match-error');
        const termsError = document.getElementById('terms-error');

        // Clear previous errors
        passwordError.textContent = '';
        termsError.textContent = '';
        
        let isValid = true;

        // Check password match
        if (password !== confirmPassword) {
            passwordError.textContent = 'Passwords do not match.';
            isValid = false;
        }

        // Check terms acceptance
        if (!acceptTerms) {
            termsError.textContent = 'You must accept the Terms & Conditions to proceed.';
            isValid = false;
        }

        // Check password requirements
        const lengthValid = password.length >= 8;
        const uppercaseValid = /[A-Z]/.test(password);
        const numberValid = /[0-9]/.test(password);
        const specialValid = /[^A-Za-z0-9]/.test(password);

        if (!(lengthValid && uppercaseValid && numberValid && specialValid)) {
            passwordError.textContent = 'Please meet all password requirements.';
            isValid = false;
        }

        if (isValid) {
            // Complete registration
            completeRegistration();
        }
    }

    /**
     * Complete the registration process
     */
    function completeRegistration() {
        // Get the entered information
        const mobileNumber = document.getElementById('mobile-number').value;
        const email = document.getElementById('email').value;
        const schoolName = document.getElementById('school-name').textContent;

        // Display in the success screen
        document.getElementById('display-mobile').textContent = mobileNumber;
        document.getElementById('display-email').textContent = email;
        document.getElementById('display-school').textContent = schoolName;

        // Move to final step
        goToStep(4);
    }
}

/**
 * Initialize password visibility toggle
 */
function initPasswordToggle() {
    const toggleButtons = document.querySelectorAll('.toggle-password');

    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const icon = this.querySelector('i');

            // Toggle password visibility
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
}

/**
 * Initialize password strength meter
 */
function initPasswordStrength() {
    const password = document.getElementById('password');
    const strengthBar = document.getElementById('strength-bar');
    const strengthText = document.getElementById('strength-text');
    
    // Password requirement elements
    const lengthCheck = document.getElementById('length-check');
    const uppercaseCheck = document.getElementById('uppercase-check');
    const numberCheck = document.getElementById('number-check');
    const specialCheck = document.getElementById('special-check');

    password.addEventListener('input', function() {
        const value = this.value;
        
        // Update requirement checks
        lengthCheck.classList.toggle('valid', value.length >= 8);
        uppercaseCheck.classList.toggle('valid', /[A-Z]/.test(value));
        numberCheck.classList.toggle('valid', /[0-9]/.test(value));
        specialCheck.classList.toggle('valid', /[^A-Za-z0-9]/.test(value));
        
        // Calculate strength score (0-4)
        let strength = 0;
        
        if (value.length >= 8) strength++;
        if (/[A-Z]/.test(value)) strength++;
        if (/[0-9]/.test(value)) strength++;
        if (/[^A-Za-z0-9]/.test(value)) strength++;
        
        // Update strength bar
        const percentage = (strength / 4) * 100;
        strengthBar.style.width = `${percentage}%`;
        
        // Update color and text based on strength
        if (strength === 0) {
            strengthBar.style.backgroundColor = '#e53935'; // Red
            strengthText.textContent = 'Password strength: Very weak';
        } else if (strength === 1) {
            strengthBar.style.backgroundColor = '#FF9800'; // Orange
            strengthText.textContent = 'Password strength: Weak';
        } else if (strength === 2) {
            strengthBar.style.backgroundColor = '#FFC107'; // Yellow
            strengthText.textContent = 'Password strength: Medium';
        } else if (strength === 3) {
            strengthBar.style.backgroundColor = '#8BC34A'; // Light green
            strengthText.textContent = 'Password strength: Strong';
        } else {
            strengthBar.style.backgroundColor = '#4CAF50'; // Green
            strengthText.textContent = 'Password strength: Very strong';
        }
    });
}

/**
 * Handle form submission
 */
function handleFormSubmission() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            // Prevent actual form submission
            event.preventDefault();
        });
    });
}