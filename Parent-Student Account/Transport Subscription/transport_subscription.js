/**
 * Transport Subscription JavaScript
 * Safiri by Citrus
 */

document.addEventListener('DOMContentLoaded', function() {
    // Update current date and time
    updateDateTime();
    
    // Initialize header popups
    initHeaderPopups();
    
    // Initialize tabbed content
    initTabbedContent();
    
    // Initialize subscription plan selectors
    initSubscriptionPlans();
    
    // Initialize payment methods
    initPaymentMethods();
    
    // Initialize form handlers
    initFormHandlers();
});

/**
 * Updates the current date and time display
 */
function updateDateTime() {
    const dateTimeElement = document.getElementById('currentDateTime');
    if (!dateTimeElement) return;
    
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit'
    };
    
    dateTimeElement.textContent = now.toLocaleDateString('en-US', options);
}

/**
 * Initializes header popup functionality
 */
function initHeaderPopups() {
    // Profile popup toggle
    const userProfile = document.getElementById('userProfile');
    const profilePopup = document.getElementById('profilePopup');
    
    if (userProfile && profilePopup) {
        userProfile.addEventListener('click', function() {
            profilePopup.classList.toggle('show');
            
            // Close notifications popup if open
            const notificationsPopup = document.getElementById('notificationsPopup');
            if (notificationsPopup && notificationsPopup.classList.contains('show')) {
                notificationsPopup.classList.remove('show');
            }
        });
    }
    
    // Notifications popup toggle
    const notificationIcon = document.getElementById('notificationIcon');
    const notificationsPopup = document.getElementById('notificationsPopup');
    
    if (notificationIcon && notificationsPopup) {
        notificationIcon.addEventListener('click', function() {
            notificationsPopup.classList.toggle('show');
            
            // Close profile popup if open
            if (profilePopup && profilePopup.classList.contains('show')) {
                profilePopup.classList.remove('show');
            }
        });
    }
    
    // Close popups when clicking outside
    document.addEventListener('click', function(event) {
        if (profilePopup && !userProfile.contains(event.target) && !profilePopup.contains(event.target)) {
            profilePopup.classList.remove('show');
        }
        
        if (notificationsPopup && !notificationIcon.contains(event.target) && !notificationsPopup.contains(event.target)) {
            notificationsPopup.classList.remove('show');
        }
    });
}

/**
 * Initializes tabbed content functionality
 */
function initTabbedContent() {
    // Quick action cards as tab triggers
    const viewFeeStructure = document.getElementById('viewFeeStructure');
    const subscriptionPlans = document.getElementById('subscriptionPlans');
    const viewServiceDetails = document.getElementById('viewServiceDetails');
    const subscriptionManagement = document.getElementById('subscriptionManagement');
    
    // Tab content sections
    const feeStructureContent = document.getElementById('feeStructureContent');
    const subscriptionPlansContent = document.getElementById('subscriptionPlansContent');
    const serviceDetailsContent = document.getElementById('serviceDetailsContent');
    const subscriptionManagementContent = document.getElementById('subscriptionManagementContent');
    
    // Hide all tab content initially
    hideAllTabContent();
    
    // Setup tab click handlers
    if (viewFeeStructure && feeStructureContent) {
        viewFeeStructure.addEventListener('click', function() {
            hideAllTabContent();
            feeStructureContent.classList.add('active');
            scrollToTabContent();
        });
    }
    
    if (subscriptionPlans && subscriptionPlansContent) {
        subscriptionPlans.addEventListener('click', function() {
            hideAllTabContent();
            subscriptionPlansContent.classList.add('active');
            scrollToTabContent();
        });
    }
    
    if (viewServiceDetails && serviceDetailsContent) {
        viewServiceDetails.addEventListener('click', function() {
            hideAllTabContent();
            serviceDetailsContent.classList.add('active');
            scrollToTabContent();
        });
    }
    
    if (subscriptionManagement && subscriptionManagementContent) {
        subscriptionManagement.addEventListener('click', function() {
            hideAllTabContent();
            subscriptionManagementContent.classList.add('active');
            scrollToTabContent();
        });
    }
}

/**
 * Hides all tab content
 */
function hideAllTabContent() {
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(function(content) {
        content.classList.remove('active');
    });
}

/**
 * Scrolls to the tab content container
 */
function scrollToTabContent() {
    const tabContentContainer = document.getElementById('tabContentContainer');
    if (tabContentContainer) {
        setTimeout(function() {
            tabContentContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
}

/**
 * Initializes subscription plan selectors
 */
function initSubscriptionPlans() {
    const planSelectButtons = document.querySelectorAll('.plan-select-btn');
    const fullTermDetails = document.getElementById('fullTermDetails');
    const monthlyDetails = document.getElementById('monthlyDetails');
    
    if (planSelectButtons.length > 0) {
        planSelectButtons.forEach(function(button) {
            button.addEventListener('click', function() {
                const plan = this.getAttribute('data-plan');
                
                // Hide all plan details
                if (fullTermDetails) fullTermDetails.classList.remove('active');
                if (monthlyDetails) monthlyDetails.classList.remove('active');
                
                // Show selected plan details
                if (plan === 'full-term' && fullTermDetails) {
                    fullTermDetails.classList.add('active');
                } else if (plan === 'monthly' && monthlyDetails) {
                    monthlyDetails.classList.add('active');
                }
                
                // Scroll to plan details
                const planDetails = document.getElementById('planDetails');
                if (planDetails) {
                    setTimeout(function() {
                        planDetails.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 100);
                }
                
                // Update button styles
                planSelectButtons.forEach(function(btn) {
                    if (btn.getAttribute('data-plan') === plan) {
                        btn.classList.remove('btn-outline');
                        btn.classList.add('btn-primary');
                    } else {
                        btn.classList.remove('btn-primary');
                        btn.classList.add('btn-outline');
                    }
                });
            });
        });
    }
}

/**
 * Initializes payment method selectors
 */
function initPaymentMethods() {
    const paymentMethodRadios = document.querySelectorAll('input[name="paymentMethod"]');
    
    if (paymentMethodRadios.length > 0) {
        paymentMethodRadios.forEach(function(radio) {
            radio.addEventListener('change', function() {
                // Reset all payment method details
                const methodDetails = document.querySelectorAll('.method-details');
                methodDetails.forEach(function(detail) {
                    detail.style.display = 'none';
                });
                
                // Show selected payment method details
                const selectedMethod = document.querySelector(`#${this.id} ~ .method-details`);
                if (selectedMethod) {
                    selectedMethod.style.display = 'block';
                }
            });
        });
        
        // Initialize with first method selected
        const firstMethodDetails = document.querySelector('input[name="paymentMethod"]:checked ~ .method-details');
        if (firstMethodDetails) {
            firstMethodDetails.style.display = 'block';
        }
    }
}

/**
 * Initializes form handlers
 */
function initFormHandlers() {
    // Student select change handler
    const studentSelect = document.getElementById('studentSelect');
    if (studentSelect) {
        studentSelect.addEventListener('change', function() {
            updateSubscriptionDetails(this.value);
        });
    }
    
    // Cancel subscription student select
    const cancelStudentSelect = document.getElementById('cancelStudentSelect');
    if (cancelStudentSelect) {
        cancelStudentSelect.addEventListener('change', function() {
            updateCancellationDetails(this.value);
        });
    }
    
    // Plan change options
    const changeTerm = document.getElementById('changeTerm');
    const changeMonthly = document.getElementById('changeMonthly');
    
    if (changeTerm && changeMonthly) {
        changeTerm.addEventListener('change', updatePlanChangeSummary);
        changeMonthly.addEventListener('change', updatePlanChangeSummary);
    }
}

/**
 * Updates subscription details based on selected student
 * @param {string} studentValue - The selected student value
 */
function updateSubscriptionDetails(studentValue) {
    // In a real application, this would fetch the student's subscription details
    // For this demo, we'll just show different data based on the selection
    
    const summaryValue = document.querySelector('.summary-item:nth-child(1) .summary-value');
    const effectiveDate = document.querySelector('.summary-item:nth-child(3) .summary-value');
    
    if (summaryValue && effectiveDate) {
        if (studentValue === 'john') {
            summaryValue.textContent = 'Full Term';
            effectiveDate.textContent = 'April 16, 2025';
        } else if (studentValue === 'sarah') {
            summaryValue.textContent = 'Monthly';
            effectiveDate.textContent = 'March 19, 2025';
        }
    }
    
    updatePlanChangeSummary();
}

/**
 * Updates cancellation details based on selected student
 * @param {string} studentValue - The selected student value
 */
function updateCancellationDetails(studentValue) {
    // In a real application, this would update the cancellation form with the student's details
    // For this demo, we'll just clear the form
    
    const cancellationDetails = document.getElementById('cancellationDetails');
    if (cancellationDetails) {
        cancellationDetails.value = '';
    }
    
    // Uncheck all reason options
    const reasonOptions = document.querySelectorAll('input[name="cancellationReason"]');
    reasonOptions.forEach(function(option) {
        option.checked = false;
    });
}

/**
 * Updates the plan change summary based on selected plan
 */
function updatePlanChangeSummary() {
    const changeTerm = document.getElementById('changeTerm');
    const newPlanValue = document.querySelector('.summary-item:nth-child(2) .summary-value');
    const proratedAmount = document.querySelector('.summary-item:nth-child(4) .summary-value');
    
    if (newPlanValue && proratedAmount) {
        if (changeTerm && changeTerm.checked) {
            newPlanValue.textContent = 'Full Term';
            proratedAmount.textContent = 'KES 0';
        } else {
            newPlanValue.textContent = 'Monthly';
            proratedAmount.textContent = 'KES -8,000';
        }
    }
}