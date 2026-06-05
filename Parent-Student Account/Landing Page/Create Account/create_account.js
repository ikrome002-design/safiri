/**
 * Safiri by Citrus - Administrator Account Creation
 * JavaScript functionality for the multi-step form
 */

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const steps = document.querySelectorAll('.step');
    const formSections = document.querySelectorAll('.form-section');
    const radioOptions = document.querySelectorAll('.radio-option input[type="radio"]');
    
    // Form Data Storage
    const formData = {
        accountType: 'parent',
        parent: {
            name: '',
            mobile: '',
            email: ''
        },
        student: {
            name: '',
            admissionNumber: '',
            schoolId: '',
            grade: ''
        },
        school: {
            name: '',
            phone: '',
            email: '',
            logoUrl: ''
        },
        verification: {
            emailCode: '',
            smsCode: ''
        },
        password: ''
    };
    
    // Navigation Buttons
    const nextToInformation = document.getElementById('next-to-information');
    const backToAccountType = document.getElementById('back-to-account-type');
    const backToAccountTypeFromStudent = document.getElementById('back-to-account-type-from-student');
    const nextToStudentDetails = document.getElementById('next-to-student-details');
    const backToParentInformation = document.getElementById('back-to-parent-information');
    const validateCredentials = document.getElementById('validate-credentials');
    const validateStudentCredentials = document.getElementById('validate-student-credentials');
    const backToStudentDetails = document.getElementById('back-to-student-details');
    const confirmAssociation = document.getElementById('confirm-association');
    const backToSchoolInformation = document.getElementById('back-to-school-information');
    const nextToAccountSetup = document.getElementById('next-to-account-setup');
    const backToVerification = document.getElementById('back-to-verification');
    const completeRegistration = document.getElementById('complete-registration');
    
    // Form Inputs
    const parentNameInput = document.getElementById('parent-name');
    const parentMobileInput = document.getElementById('parent-mobile');
    const parentEmailInput = document.getElementById('parent-email');
    const studentNameInput = document.getElementById('student-name');
    const admissionNumberInput = document.getElementById('admission-number');
    const schoolIdInput = document.getElementById('school-id');
    const gradeInput = document.getElementById('grade');
    const studentDetailsNameInput = document.getElementById('student-details-name');
    const studentAdmissionNumberInput = document.getElementById('student-admission-number');
    const studentSchoolIdInput = document.getElementById('student-school-id');
    const studentGradeInput = document.getElementById('student-grade');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const acceptTermsCheckbox = document.getElementById('accept-terms');
    
    // Real-time form validation event listeners
    parentNameInput.addEventListener('input', function() {
        validateInput(this, 'parent-name-error', 'Please enter your full name', value => value.trim().length > 0);
    });
    
    parentMobileInput.addEventListener('input', function() {
        validateInput(this, 'parent-mobile-error', 'Please enter a valid mobile number', validatePhone);
    });
    
    parentEmailInput.addEventListener('input', function() {
        validateInput(this, 'parent-email-error', 'Please enter a valid email address', validateEmail);
    });
    
    studentNameInput.addEventListener('input', function() {
        validateInput(this, 'student-name-error', 'Please enter your full name', value => value.trim().length > 0);
    });
    
    admissionNumberInput.addEventListener('input', function() {
        validateInput(this, 'admission-number-error', 'Please enter a valid admission number', value => value.trim().length > 0);
    });
    
    schoolIdInput.addEventListener('input', function() {
        validateInput(this, 'school-id-error', 'Please enter a valid school ID', value => value.trim().length > 0);
    });
    
    gradeInput.addEventListener('input', function() {
        validateInput(this, 'grade-error', 'Please enter a valid grade/class', value => value.trim().length > 0);
    });
    
    studentDetailsNameInput.addEventListener('input', function() {
        validateInput(this, 'student-details-name-error', 'Please enter student\'s full name', value => value.trim().length > 0);
    });
    
    studentAdmissionNumberInput.addEventListener('input', function() {
        validateInput(this, 'student-admission-number-error', 'Please enter a valid admission number', value => value.trim().length > 0);
    });
    
    studentSchoolIdInput.addEventListener('input', function() {
        validateInput(this, 'student-school-id-error', 'Please enter a valid school ID', value => value.trim().length > 0);
    });
    
    studentGradeInput.addEventListener('input', function() {
        validateInput(this, 'student-grade-error', 'Please enter a valid grade/class', value => value.trim().length > 0);
    });
    
    passwordInput.addEventListener('input', function() {
        validateInput(this, 'password-error', 'Password must be at least 8 characters with letters, numbers and special characters', validatePassword);
        
        // Also validate confirm password field when password changes
        if (confirmPasswordInput.value) {
            validateInput(
                confirmPasswordInput, 
                'confirm-password-error', 
                'Passwords do not match', 
                value => value === passwordInput.value
            );
        }
    });
    
    confirmPasswordInput.addEventListener('input', function() {
        validateInput(
            this, 
            'confirm-password-error', 
            'Passwords do not match', 
            value => value === passwordInput.value
        );
    });
    
    acceptTermsCheckbox.addEventListener('change', function() {
        if (this.checked) {
            document.getElementById('terms-error').classList.remove('visible');
        }
    });
    
    // Navigation Functions
    function goToStep(stepIndex) {
        // Update steps indicator
        steps.forEach((step, index) => {
            if (index < stepIndex) {
                step.classList.add('completed');
                step.classList.remove('active');
            } else if (index === stepIndex) {
                step.classList.add('active');
                step.classList.remove('completed');
            } else {
                step.classList.remove('active', 'completed');
            }
        });
        
        // Hide all form sections
        formSections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Determine which section to show based on step index and account type
        let activeSection;
        const accountType = document.querySelector('input[name="accountType"]:checked').value;
        
        switch(stepIndex) {
            case 0: // Account Type
                activeSection = document.getElementById('account-type');
                break;
            case 1: // Information
                activeSection = accountType === 'parent' 
                    ? document.getElementById('parent-information') 
                    : document.getElementById('student-information');
                break;
            case 2: // Student Details or School Info
                activeSection = accountType === 'parent' 
                    ? document.getElementById('student-details') 
                    : document.getElementById('school-information');
                break;
            case 3: // School Info or Verification
                activeSection = accountType === 'parent' 
                    ? document.getElementById('school-information') 
                    : document.getElementById('verification');
                break;
            case 4: // Verification or Account Setup
                activeSection = accountType === 'parent' 
                    ? document.getElementById('verification') 
                    : document.getElementById('account-setup');
                break;
            case 5: // Account Setup or Success
                activeSection = accountType === 'parent' 
                    ? document.getElementById('account-setup') 
                    : document.getElementById('account-created');
                break;
            case 6: // Success
                activeSection = document.getElementById('account-created');
                break;
            default:
                activeSection = document.getElementById('account-type');
        }
        
        // Show the active section
        activeSection.classList.add('active');
        
        // Scroll to top of form
        window.scrollTo({
            top: document.querySelector('.create-account').offsetTop - 100,
            behavior: 'smooth'
        });
    }
    
    // Validation Functions
    function validateEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
    
    function validatePhone(phone) {
        const re = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
        return re.test(String(phone));
    }
    
    function validatePassword(password) {
        // At least 8 characters, one letter, one number, and one special character
        const re = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
        return re.test(String(password));
    }
    
    function validateInput(inputElement, errorId, errorMessage, validationFn) {
        const errorElement = document.getElementById(errorId);
        
        if (!validationFn(inputElement.value)) {
            inputElement.classList.add('error');
            errorElement.textContent = errorMessage;
            errorElement.classList.add('visible');
            return false;
        } else {
            inputElement.classList.remove('error');
            errorElement.classList.remove('visible');
            return true;
        }
    }
    
    function showError(inputElement, errorMessage) {
        inputElement.classList.add('error');
        const errorElement = document.getElementById(`${inputElement.id}-error`);
        if (errorElement) {
            errorElement.textContent = errorMessage;
            errorElement.classList.add('visible');
        }
    }
    
    function hideError(inputElement) {
        inputElement.classList.remove('error');
        const errorElement = document.getElementById(`${inputElement.id}-error`);
        if (errorElement) {
            errorElement.classList.remove('visible');
        }
    }
    
    function validateParentInformation() {
        let isValid = true;
        
        // Validate Parent Name
        if (!parentNameInput.value.trim()) {
            showError(parentNameInput, 'Please enter your full name');
            isValid = false;
        } else {
            hideError(parentNameInput);
            formData.parent.name = parentNameInput.value.trim();
        }
        
        // Validate Parent Mobile
        if (!validatePhone(parentMobileInput.value.trim())) {
            showError(parentMobileInput, 'Please enter a valid mobile number');
            isValid = false;
        } else {
            hideError(parentMobileInput);
            formData.parent.mobile = parentMobileInput.value.trim();
        }
        
        // Validate Parent Email
        if (!validateEmail(parentEmailInput.value.trim())) {
            showError(parentEmailInput, 'Please enter a valid email address');
            isValid = false;
        } else {
            hideError(parentEmailInput);
            formData.parent.email = parentEmailInput.value.trim();
        }
        
        return isValid;
    }
    
    function validateStudentInformation() {
        let isValid = true;
        
        // Validate Student Name
        if (!studentNameInput.value.trim()) {
            showError(studentNameInput, 'Please enter your full name');
            isValid = false;
        } else {
            hideError(studentNameInput);
            formData.student.name = studentNameInput.value.trim();
        }
        
        // Validate Admission Number
        if (!admissionNumberInput.value.trim()) {
            showError(admissionNumberInput, 'Please enter a valid admission number');
            isValid = false;
        } else {
            hideError(admissionNumberInput);
            formData.student.admissionNumber = admissionNumberInput.value.trim();
        }
        
        // Validate School ID
        if (!schoolIdInput.value.trim()) {
            showError(schoolIdInput, 'Please enter a valid school ID');
            isValid = false;
        } else {
            hideError(schoolIdInput);
            formData.student.schoolId = schoolIdInput.value.trim();
        }
        
        // Validate Grade
        if (!gradeInput.value.trim()) {
            showError(gradeInput, 'Please enter a valid grade/class');
            isValid = false;
        } else {
            hideError(gradeInput);
            formData.student.grade = gradeInput.value.trim();
        }
        
        return isValid;
    }
    
    function validateStudentDetails() {
        let isValid = true;
        
        // Validate Student Name
        if (!studentDetailsNameInput.value.trim()) {
            showError(studentDetailsNameInput, 'Please enter student\'s full name');
            isValid = false;
        } else {
            hideError(studentDetailsNameInput);
            formData.student.name = studentDetailsNameInput.value.trim();
        }
        
        // Validate Admission Number
        if (!studentAdmissionNumberInput.value.trim()) {
            showError(studentAdmissionNumberInput, 'Please enter a valid admission number');
            isValid = false;
        } else {
            hideError(studentAdmissionNumberInput);
            formData.student.admissionNumber = studentAdmissionNumberInput.value.trim();
        }
        
        // Validate School ID
        if (!studentSchoolIdInput.value.trim()) {
            showError(studentSchoolIdInput, 'Please enter a valid school ID');
            isValid = false;
        } else {
            hideError(studentSchoolIdInput);
            formData.student.schoolId = studentSchoolIdInput.value.trim();
        }
        
        // Validate Grade
        if (!studentGradeInput.value.trim()) {
            showError(studentGradeInput, 'Please enter a valid grade/class');
            isValid = false;
        } else {
            hideError(studentGradeInput);
            formData.student.grade = studentGradeInput.value.trim();
        }
        
        return isValid;
    }
    
    function validateVerificationCodes() {
        let isValid = true;
        
        // Validate Email Verification Code
        const emailVerificationInputs = document.querySelectorAll('input[data-verification="email"]');
        let emailCode = '';
        emailVerificationInputs.forEach(input => {
            emailCode += input.value;
        });
        
        if (emailCode.length !== 6 || isNaN(emailCode)) {
            document.getElementById('email-verification-error').classList.add('visible');
            isValid = false;
        } else {
            document.getElementById('email-verification-error').classList.remove('visible');
            formData.verification.emailCode = emailCode;
        }
        
        // Validate SMS Verification Code
        const smsVerificationInputs = document.querySelectorAll('input[data-verification="sms"]');
        let smsCode = '';
        smsVerificationInputs.forEach(input => {
            smsCode += input.value;
        });
        
        if (smsCode.length !== 6 || isNaN(smsCode)) {
            document.getElementById('sms-verification-error').classList.add('visible');
            isValid = false;
        } else {
            document.getElementById('sms-verification-error').classList.remove('visible');
            formData.verification.smsCode = smsCode;
        }
        
        return isValid;
    }
    
    function validateAccountSetup() {
        let isValid = true;
        
        // Validate Password
        if (!validatePassword(passwordInput.value)) {
            showError(passwordInput, 'Password must be at least 8 characters with letters, numbers and special characters');
            isValid = false;
        } else {
            hideError(passwordInput);
            formData.password = passwordInput.value;
        }
        
        // Validate Confirm Password
        if (passwordInput.value !== confirmPasswordInput.value) {
            showError(confirmPasswordInput, 'Passwords do not match');
            isValid = false;
        } else {
            hideError(confirmPasswordInput);
        }
        
        // Validate Terms Acceptance
        if (!acceptTermsCheckbox.checked) {
            document.getElementById('terms-error').classList.add('visible');
            isValid = false;
        } else {
            document.getElementById('terms-error').classList.remove('visible');
        }
        
        return isValid;
    }
    
    // Handle Account Type Selection
    radioOptions.forEach(radio => {
        radio.addEventListener('change', function() {
            formData.accountType = this.value;
            
            // Pre-select the proper path when account type changes
            if (document.querySelector('.form-section.active').id === 'account-type') {
                // Do nothing, we're still on the first step
            } else {
                // Reset to step 1 (Information) if we change account type later
                goToStep(1);
            }
        });
    });
    
    // Verification Code Input Enhancement
    const verificationInputs = document.querySelectorAll('.verification-input');
    
    // Handle automatic focus for verification code inputs
    verificationInputs.forEach((input) => {
        // Auto-focus next input when a digit is entered
        input.addEventListener('input', function(e) {
            if (this.value.length === 1) {
                const nextIndex = parseInt(this.getAttribute('data-index')) + 1;
                const nextInput = document.querySelector(`input[data-verification="${this.getAttribute('data-verification')}"][data-index="${nextIndex}"]`);
                if (nextInput) {
                    nextInput.focus();
                }
            }
        });
        
        // Handle backspace navigation
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && this.value.length === 0) {
                const prevIndex = parseInt(this.getAttribute('data-index')) - 1;
                const prevInput = document.querySelector(`input[data-verification="${this.getAttribute('data-verification')}"][data-index="${prevIndex}"]`);
                if (prevInput) {
                    prevInput.focus();
                    // Optional: Clear the previous input's value and position cursor
                    setTimeout(() => {
                        prevInput.value = '';
                    }, 0);
                }
            }
        });
        
        // Allow only numbers
        input.addEventListener('keypress', function(e) {
            if (!/[0-9]/.test(e.key)) {
                e.preventDefault();
            }
        });
        
        // Handle paste event for the entire verification code
        input.addEventListener('paste', function(e) {
            e.preventDefault();
            const pastedText = (e.clipboardData || window.clipboardData).getData('text');
            
            // Check if pasted content is a numeric code
            if (/^\d+$/.test(pastedText)) {
                const verificationGroup = this.getAttribute('data-verification');
                const inputs = document.querySelectorAll(`input[data-verification="${verificationGroup}"]`);
                
                // Fill each input with the corresponding digit
                inputs.forEach((input, index) => {
                    if (index < pastedText.length) {
                        input.value = pastedText[index];
                    }
                });
                
                // Focus the last input or the next empty one
                const lastFilledIndex = Math.min(pastedText.length - 1, inputs.length - 1);
                inputs[lastFilledIndex].focus();
            }
        });
    });
    
    // Navigation Event Listeners
    nextToInformation.addEventListener('click', function() {
        formData.accountType = document.querySelector('input[name="accountType"]:checked').value;
        goToStep(1);
    });
    
    backToAccountType.addEventListener('click', function() {
        goToStep(0);
    });
    
    backToAccountTypeFromStudent.addEventListener('click', function() {
        goToStep(0);
    });
    
    nextToStudentDetails.addEventListener('click', function() {
        if (validateParentInformation()) {
            // Pre-populate student details if we're going back to a step we've visited
            if (formData.student.name) {
                studentDetailsNameInput.value = formData.student.name;
                studentAdmissionNumberInput.value = formData.student.admissionNumber;
                studentSchoolIdInput.value = formData.student.schoolId;
                studentGradeInput.value = formData.student.grade;
            }
            goToStep(2);
        }
    });
    
    backToParentInformation.addEventListener('click', function() {
        goToStep(1);
    });
    
    validateCredentials.addEventListener('click', function() {
        if (validateStudentDetails()) {
            // Show loading indicator
            validateCredentials.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Validating...';
            validateCredentials.disabled = true;
            
            // Simulate API call to validate student credentials
            setTimeout(() => {
                // Reset button
                validateCredentials.innerHTML = 'Continue';
                validateCredentials.disabled = false;
                
                // Mock school information (in a real app, this would come from the API)
                formData.school = {
                    name: 'St. Mary\'s High School',
                    phone: '+254 726 789 012',
                    email: 'info@stmarys.edu.ke',
                    logoUrl: '/placeholder-school-logo.png'
                };
                
                // Update school information display
                document.getElementById('school-name-display').textContent = formData.school.name;
                document.getElementById('school-phone').textContent = formData.school.phone;
                document.getElementById('school-email').textContent = formData.school.email;
                document.getElementById('school-logo-img').src = formData.school.logoUrl;
                
                // Move to next step
                goToStep(3);
            }, 1500);
        }
    });
    
    validateStudentCredentials.addEventListener('click', function() {
        if (validateStudentInformation()) {
            // Show loading indicator
            validateStudentCredentials.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Validating...';
            validateStudentCredentials.disabled = true;
            
            // Simulate API call to validate student credentials
            setTimeout(() => {
                // Reset button
                validateStudentCredentials.innerHTML = 'Continue';
                validateStudentCredentials.disabled = false;
                
                // Mock school information (in a real app, this would come from the API)
                formData.school = {
                    name: 'St. Mary\'s High School',
                    phone: '+254 726 789 012',
                    email: 'info@stmarys.edu.ke',
                    logoUrl: '/placeholder-school-logo.png'
                };
                
                // Update school information display
                document.getElementById('school-name-display').textContent = formData.school.name;
                document.getElementById('school-phone').textContent = formData.school.phone;
                document.getElementById('school-email').textContent = formData.school.email;
                document.getElementById('school-logo-img').src = formData.school.logoUrl;
                
                // Move to next step
                goToStep(3);
            }, 1500);
        }
    });
    
    backToStudentDetails.addEventListener('click', function() {
        goToStep(2);
    });
    
    confirmAssociation.addEventListener('click', function() {
        // Show loading indicator
        confirmAssociation.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        confirmAssociation.disabled = true;
        
        // Simulate sending verification codes
        setTimeout(() => {
            // Reset button
            confirmAssociation.innerHTML = 'Confirm and Proceed';
            confirmAssociation.disabled = false;
            
            // Update verification displays with real data
            if (formData.accountType === 'parent') {
                document.getElementById('email-display').textContent = formData.parent.email;
                document.getElementById('phone-display').textContent = formData.parent.mobile;
            } else {
                // In a real application, these would come from the API or student profile
                document.getElementById('email-display').textContent = 'student.' + formData.student.admissionNumber + '@stmarys.edu.ke';
                document.getElementById('phone-display').textContent = formData.parent?.mobile || '+254 7XX XXX XXX';
            }
            
            // Move to next step
            goToStep(4);
        }, 1000);
    });
    
    backToSchoolInformation.addEventListener('click', function() {
        goToStep(3);
    });
    
    nextToAccountSetup.addEventListener('click', function() {
        if (validateVerificationCodes()) {
            // Show loading indicator
            nextToAccountSetup.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verifying...';
            nextToAccountSetup.disabled = true;
            
            // Simulate verification process
            setTimeout(() => {
                // Reset button
                nextToAccountSetup.innerHTML = 'Continue';
                nextToAccountSetup.disabled = false;
                
                // Move to next step
                goToStep(5);
            }, 1500);
        }
    });
    
    backToVerification.addEventListener('click', function() {
        goToStep(4);
    });
    
    completeRegistration.addEventListener('click', function() {
        if (validateAccountSetup()) {
            // Show loading indicator
            completeRegistration.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
            completeRegistration.disabled = true;
            
            // Simulate account creation process
            setTimeout(() => {
                // Here you would typically send the formData to your backend API
                console.log('Account created with the following information:', formData);
                
                // Reset button (though it won't be visible after navigation)
                completeRegistration.innerHTML = 'Complete Registration';
                completeRegistration.disabled = false;
                
                // Move to success step
                goToStep(6);
            }, 2000);
        }
    });
    
    // Resend Code Handlers
    document.getElementById('resend-email').addEventListener('click', function(e) {
        e.preventDefault();
        const button = this;
        
        // Disable button and show countdown
        button.style.pointerEvents = 'none';
        button.style.opacity = '0.6';
        let countdown = 30;
        button.textContent = `Resending... (${countdown}s)`;
        
        // Simulate code resending
        setTimeout(() => {
            // Start countdown
            const timer = setInterval(() => {
                countdown--;
                button.textContent = `Resend code (${countdown}s)`;
                
                if (countdown <= 0) {
                    clearInterval(timer);
                    button.textContent = 'Resend code';
                    button.style.pointerEvents = 'auto';
                    button.style.opacity = '1';
                }
            }, 1000);
            
            // Show success message
            const message = document.createElement('div');
            message.textContent = 'Verification code resent to your email!';
            message.style.color = 'var(--success-color)';
            message.style.fontSize = '0.85rem';
            message.style.marginTop = '0.5rem';
            message.style.fontWeight = '500';
            
            // Insert after the resend link
            this.parentNode.insertBefore(message, this.nextSibling);
            
            // Remove message after 5 seconds
            setTimeout(() => {
                message.style.opacity = '0';
                message.style.transition = 'opacity 0.5s';
                setTimeout(() => {
                    message.remove();
                }, 500);
            }, 5000);
        }, 1000);
    });
    
    document.getElementById('resend-sms').addEventListener('click', function(e) {
        e.preventDefault();
        const button = this;
        
        // Disable button and show countdown
        button.style.pointerEvents = 'none';
        button.style.opacity = '0.6';
        let countdown = 30;
        button.textContent = `Resending... (${countdown}s)`;
        
        // Simulate code resending
        setTimeout(() => {
            // Start countdown
            const timer = setInterval(() => {
                countdown--;
                button.textContent = `Resend code (${countdown}s)`;
                
                if (countdown <= 0) {
                    clearInterval(timer);
                    button.textContent = 'Resend code';
                    button.style.pointerEvents = 'auto';
                    button.style.opacity = '1';
                }
            }, 1000);
            
            // Show success message
            const message = document.createElement('div');
            message.textContent = 'Verification code resent to your phone!';
            message.style.color = 'var(--success-color)';
            message.style.fontSize = '0.85rem';
            message.style.marginTop = '0.5rem';
            message.style.fontWeight = '500';
            
            // Insert after the resend link
            this.parentNode.insertBefore(message, this.nextSibling);
            
            // Remove message after 5 seconds
            setTimeout(() => {
                message.style.opacity = '0';
                message.style.transition = 'opacity 0.5s';
                setTimeout(() => {
                    message.remove();
                }, 500);
            }, 5000);
        }, 1000);
    });
    
    // Initialize the form
    goToStep(0);
    
    // Add form data persistence to localStorage (optional enhancement)
    window.addEventListener('beforeunload', function() {
        // Save form data to localStorage to preserve state if user refreshes
        localStorage.setItem('safiriFormData', JSON.stringify(formData));
    });
    
    // Check if we have saved data to restore
    const savedData = localStorage.getItem('safiriFormData');
    if (savedData) {
        try {
            const parsedData = JSON.parse(savedData);
            
            // Ask user if they want to restore
            const restorePrompt = confirm('We found your previously entered information. Would you like to restore it?');
            
                            if (restorePrompt) {
                // Restore form data
                Object.assign(formData, parsedData);
                
                // Set form fields based on saved data
                if (formData.accountType) {
                    document.querySelector(`input[name="accountType"][value="${formData.accountType}"]`).checked = true;
                }
                
                if (formData.parent) {
                    parentNameInput.value = formData.parent.name || '';
                    parentMobileInput.value = formData.parent.mobile || '';
                    parentEmailInput.value = formData.parent.email || '';
                }
                
                if (formData.student) {
                    studentNameInput.value = formData.student.name || '';
                    admissionNumberInput.value = formData.student.admissionNumber || '';
                    schoolIdInput.value = formData.student.schoolId || '';
                    gradeInput.value = formData.student.grade || '';
                    
                    studentDetailsNameInput.value = formData.student.name || '';
                    studentAdmissionNumberInput.value = formData.student.admissionNumber || '';
                    studentSchoolIdInput.value = formData.student.schoolId || '';
                    studentGradeInput.value = formData.student.grade || '';
                }
            } else {
                // Clear saved data if user declines
                localStorage.removeItem('safiriFormData');
            }
        } catch (e) {
            console.error('Error restoring form data:', e);
            localStorage.removeItem('safiriFormData');
        }
    }
});