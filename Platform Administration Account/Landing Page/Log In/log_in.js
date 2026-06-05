// DOM Elements
const emailStep = document.getElementById('email-step');
const verificationStep = document.getElementById('verification-step');
const emailInput = document.getElementById('email');
const verificationCodeInput = document.getElementById('verification-code');
const requestCodeBtn = document.getElementById('request-code-btn');
const verifyCodeBtn = document.getElementById('verify-code-btn');
const changeEmailBtn = document.getElementById('change-email-btn');
const resendCodeBtn = document.getElementById('resend-code');
const displayEmail = document.getElementById('display-email');
const emailError = document.getElementById('email-error');
const codeError = document.getElementById('code-error');
const countdownEl = document.getElementById('countdown');
const contactSupportBtn = document.getElementById('contact-support');
const loadingOverlay = document.getElementById('loading-overlay');
const loadingMessage = document.getElementById('loading-message');

// Dashboard links for different admin roles
const dashboardLinks = {
    'superadmin': 'C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Safiri by Citrus Account Users\\Driver Account\\Dashboard\\driver_dashboard.html',
    'financeadmin': 'C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Safiri by Citrus Account Users\\Driver Account\\Dashboard\\driver_dashboard.html',
    'supportadmin': 'C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Safiri by Citrus Account Users\\Driver Account\\Dashboard\\driver_dashboard.html',
    'marketingadmin': 'C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Safiri by Citrus Account Users\\Driver Account\\Dashboard\\driver_dashboard.html'
};

// Countdown timer variables
let countdownInterval;
let remainingSeconds = 0;

// Initialize the application
document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
    // Add event listeners
    requestCodeBtn.addEventListener('click', handleRequestCode);
    verifyCodeBtn.addEventListener('click', handleVerifyCode);
    changeEmailBtn.addEventListener('click', goBackToEmailStep);
    resendCodeBtn.addEventListener('click', handleResendCode);
    contactSupportBtn.addEventListener('click', openSupportContact);
    
    // Input validation events
    emailInput.addEventListener('input', () => {
        emailError.textContent = '';
        validateEmail();
    });
    
    verificationCodeInput.addEventListener('input', () => {
        codeError.textContent = '';
        validateVerificationCode();
    });
    
    // Only allow numbers in verification code input
    verificationCodeInput.addEventListener('keypress', function(e) {
        if (!/^\d$/.test(e.key)) {
            e.preventDefault();
        }
    });
    
    // Check for session data
    checkSessionData();
}

// Validate email format
function validateEmail() {
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
        emailError.textContent = 'Email is required';
        requestCodeBtn.disabled = true;
        return false;
    } else if (!emailRegex.test(email)) {
        emailError.textContent = 'Please enter a valid email address';
        requestCodeBtn.disabled = true;
        return false;
    } else if (!email.includes('@safiri.citrus.com')) {
        emailError.textContent = 'Please use your Safiri by Citrus work email';
        requestCodeBtn.disabled = true;
        return false;
    }
    
    requestCodeBtn.disabled = false;
    return true;
}

// Validate verification code
function validateVerificationCode() {
    const code = verificationCodeInput.value.trim();
    
    if (!code) {
        codeError.textContent = 'Verification code is required';
        verifyCodeBtn.disabled = true;
        return false;
    } else if (code.length !== 6) {
        codeError.textContent = 'Verification code must be 6 digits';
        verifyCodeBtn.disabled = true;
        return false;
    }
    
    verifyCodeBtn.disabled = false;
    return true;
}

// Handle request code button click
function handleRequestCode() {
    if (!validateEmail()) return;
    
    showLoading('Sending verification code...');
    
    // Simulate API call to request verification code
    setTimeout(() => {
        const email = emailInput.value.trim();
        displayEmail.textContent = email;
        
        // Store email in session storage
        sessionStorage.setItem('adminEmail', email);
        
        // Move to verification step
        emailStep.classList.remove('active');
        verificationStep.classList.add('active');
        
        // Focus on verification code input
        verificationCodeInput.focus();
        
        // Start countdown for resend code
        startResendCountdown(60);
        
        hideLoading();
    }, 1500);
}

// Handle verify code button click
function handleVerifyCode() {
    if (!validateVerificationCode()) return;
    
    showLoading('Verifying code...');
    
    // Simulate API call to verify code
    setTimeout(() => {
        const code = verificationCodeInput.value.trim();
        
        // For demo purposes, any 6-digit code starting with '1' will fail
        if (code.startsWith('1')) {
            codeError.textContent = 'Invalid verification code. Please try again.';
            verifyCodeBtn.disabled = true;
            hideLoading();
            
            // Track and handle failed attempts
            incrementFailedAttempts();
            return;
        }
        
        // Reset failed attempts on successful login
        sessionStorage.removeItem('failedAttempts');
        
        // Determine admin role based on email (in a real app, this would come from the backend)
        const email = sessionStorage.getItem('adminEmail');
        let adminRole = 'superadmin'; // Default role
        
        if (email.includes('finance')) {
            adminRole = 'financeadmin';
        } else if (email.includes('support')) {
            adminRole = 'supportadmin';
        } else if (email.includes('marketing')) {
            adminRole = 'marketingadmin';
        }
        
        // Store admin role in session storage
        sessionStorage.setItem('adminRole', adminRole);
        
        // Log successful login (in a real app, this would be sent to the server)
        console.log(`Admin login successful: ${email} (${adminRole})`);
        
        // Redirect to appropriate dashboard
        loadingMessage.textContent = 'Login successful! Redirecting to dashboard...';
        setTimeout(() => {
            window.location.href = dashboardLinks[adminRole];
        }, 1000);
    }, 2000);
}

// Handle resend code button click
function handleResendCode(e) {
    e.preventDefault();
    
    if (remainingSeconds > 0) return;
    
    showLoading('Resending verification code...');
    
    // Simulate API call to resend verification code
    setTimeout(() => {
        // Start countdown for resend code
        startResendCountdown(60);
        
        // Clear previous verification code
        verificationCodeInput.value = '';
        codeError.textContent = '';
        verifyCodeBtn.disabled = true;
        
        hideLoading();
    }, 1500);
}

// Go back to email step
function goBackToEmailStep() {
    verificationStep.classList.remove('active');
    emailStep.classList.add('active');
    
    // Clear verification code
    verificationCodeInput.value = '';
    codeError.textContent = '';
    
    // Stop countdown
    clearInterval(countdownInterval);
    countdownEl.textContent = '';
    
    // Focus on email input
    emailInput.focus();
}

// Start countdown for resend code button
function startResendCountdown(seconds) {
    // Clear any existing countdown
    clearInterval(countdownInterval);
    
    remainingSeconds = seconds;
    updateCountdownDisplay();
    
    // Disable resend button during countdown
    resendCodeBtn.classList.add('disabled');
    
    countdownInterval = setInterval(() => {
        remainingSeconds--;
        
        updateCountdownDisplay();
        
        if (remainingSeconds <= 0) {
            clearInterval(countdownInterval);
            resendCodeBtn.classList.remove('disabled');
        }
    }, 1000);
}

// Update countdown display
function updateCountdownDisplay() {
    if (remainingSeconds > 0) {
        countdownEl.textContent = `You can request a new code in ${remainingSeconds} seconds`;
    } else {
        countdownEl.textContent = '';
    }
}

// Track and handle failed attempts
function incrementFailedAttempts() {
    let failedAttempts = parseInt(sessionStorage.getItem('failedAttempts') || '0');
    failedAttempts++;
    
    sessionStorage.setItem('failedAttempts', failedAttempts.toString());
    
    if (failedAttempts >= 5) {
        // Lock account after 5 failed attempts
        codeError.textContent = 'Too many failed attempts. Please try again later or contact support.';
        verificationCodeInput.disabled = true;
        verifyCodeBtn.disabled = true;
        resendCodeBtn.disabled = true;
        
        // Simulate security alert
        console.log('SECURITY ALERT: Multiple failed login attempts detected');
    }
}

// Check for existing session data
function checkSessionData() {
    const email = sessionStorage.getItem('adminEmail');
    
    if (email) {
        emailInput.value = email;
        validateEmail();
    }
    
    // Check for locked account due to too many failed attempts
    const failedAttempts = parseInt(sessionStorage.getItem('failedAttempts') || '0');
    if (failedAttempts >= 5) {
        emailError.textContent = 'Account is temporarily locked due to too many failed attempts. Please try again later or contact support.';
        emailInput.disabled = true;
        requestCodeBtn.disabled = true;
    }
}

// Open support contact (placeholder function)
function openSupportContact(e) {
    e.preventDefault();
    alert('Support contact: support@safiri.citrus.com or call +254 700 000 000');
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

// Set up session timeout (5 minutes of inactivity)
function setupSessionTimeout() {
    const timeoutDuration = 5 * 60 * 1000; // 5 minutes
    let timeoutId;
    
    function resetTimeout() {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(sessionTimeout, timeoutDuration);
    }
    
    function sessionTimeout() {
        alert('Your session has expired due to inactivity. Please log in again.');
        sessionStorage.clear();
        window.location.reload();
    }
    
    // Events that reset the timeout
    document.addEventListener('click', resetTimeout);
    document.addEventListener('keypress', resetTimeout);
    document.addEventListener('mousemove', resetTimeout);
    document.addEventListener('scroll', resetTimeout);
    
    // Initial timeout setup
    resetTimeout();
}

// Check if user is trying to access via allowed IP (in a real app this would be more sophisticated)
function checkIPRestriction() {
    // This is a placeholder function
    // In a real application, this would be handled server-side
    console.log('IP restriction check would happen here in a real application');
    return true;
}

// Call IP restriction check 
checkIPRestriction();

// Set up session timeout after successful login
if (sessionStorage.getItem('adminRole')) {
    setupSessionTimeout();
}