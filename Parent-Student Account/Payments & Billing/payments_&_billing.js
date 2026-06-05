/**
 * Payments & Billing JavaScript
 * Safiri by Citrus
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize date display
    updateDateTime();
    
    // Header popup functionality
    initHeaderPopups();
    
    // Section visibility management
    initSectionVisibility();
    
    // Initialize modal functionality
    initModalFunctionality();
    
    // Initialize payment flow
    initPaymentFlow();
    
    // Initialize form behaviors
    initFormBehaviors();
});

/**
 * Update date and time in the dashboard header
 */
function updateDateTime() {
    const dateTimeElement = document.querySelector('.date-time');
    if (dateTimeElement) {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateTimeElement.textContent = now.toLocaleDateString('en-US', options);
    }
}

/**
 * Initialize header popups (notification and profile)
 */
function initHeaderPopups() {
    // Notification popup toggle
    const notificationTrigger = document.getElementById('notification-trigger');
    const notificationsPopup = document.getElementById('notifications-popup');
    
    if (notificationTrigger && notificationsPopup) {
        notificationTrigger.addEventListener('click', function(e) {
            e.stopPropagation();
            notificationsPopup.classList.toggle('show');
            
            // Close profile popup if open
            if (profilePopup.classList.contains('show')) {
                profilePopup.classList.remove('show');
            }
        });
    }
    
    // Profile popup toggle
    const profileTrigger = document.getElementById('profile-trigger');
    const profilePopup = document.getElementById('profile-popup');
    
    if (profileTrigger && profilePopup) {
        profileTrigger.addEventListener('click', function(e) {
            e.stopPropagation();
            profilePopup.classList.toggle('show');
            
            // Close notifications popup if open
            if (notificationsPopup.classList.contains('show')) {
                notificationsPopup.classList.remove('show');
            }
        });
    }
    
    // Close popups when clicking outside
    document.addEventListener('click', function(e) {
        if (
            notificationsPopup && 
            !notificationsPopup.contains(e.target) && 
            e.target !== notificationTrigger
        ) {
            notificationsPopup.classList.remove('show');
        }
        
        if (
            profilePopup && 
            !profilePopup.contains(e.target) && 
            e.target !== profileTrigger
        ) {
            profilePopup.classList.remove('show');
        }
    });
    
    // Prevent popup close when clicking inside the popup
    if (notificationsPopup) {
        notificationsPopup.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
    
    if (profilePopup) {
        profilePopup.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
}

/**
 * Initialize section visibility based on action clicks
 */
function initSectionVisibility() {
    // Hide all detail sections initially except for invoices
    const detailSections = [
        document.getElementById('transactionHistorySection'),
        document.getElementById('smsBillingSection'),
        document.getElementById('paymentMethodsSection'),
        document.getElementById('paymentSupportSection')
    ];
    
    detailSections.forEach(section => {
        if (section) section.style.display = 'none';
    });
    
    // Quick action buttons
    const actionButtons = {
        'makePaymentAction': showMakePaymentModal,
        'viewInvoicesAction': showSection.bind(null, 'viewInvoicesSection'),
        'transactionHistoryAction': showSection.bind(null, 'transactionHistorySection'),
        'paymentMethodsAction': showSection.bind(null, 'paymentMethodsSection')
    };
    
    // Add event listeners to action buttons
    Object.keys(actionButtons).forEach(id => {
        const button = document.getElementById(id);
        if (button) {
            button.addEventListener('click', actionButtons[id]);
        }
    });
    
    // Individual pay buttons
    const payNowButtons = document.querySelectorAll('.pay-now-btn');
    payNowButtons.forEach(button => {
        button.addEventListener('click', showMakePaymentModal);
    });
}

/**
 * Show a specific section and hide others
 * @param {string} sectionId - The ID of the section to show
 */
function showSection(sectionId) {
    const sections = [
        'viewInvoicesSection',
        'transactionHistorySection',
        'smsBillingSection',
        'paymentMethodsSection',
        'paymentSupportSection'
    ];
    
    sections.forEach(id => {
        const section = document.getElementById(id);
        if (section) {
            section.style.display = id === sectionId ? 'block' : 'none';
        }
    });
    
    // Scroll to the section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }
}

/**
 * Initialize modal functionality
 */
function initModalFunctionality() {
    // Get all modals
    const modals = document.querySelectorAll('.modal');
    
    // Get all close buttons
    const closeButtons = document.querySelectorAll('.close-modal');
    
    // Add click event to close buttons
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                closeModal(modal);
            }
        });
    });
    
    // Close modal when clicking outside of modal content
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this);
            }
        });
    });
    
    // Payment Methods Section - Add Payment Method
    const addPaymentMethodBtn = document.getElementById('addPaymentMethodBtn');
    if (addPaymentMethodBtn) {
        addPaymentMethodBtn.addEventListener('click', function() {
            openModal('addPaymentMethodModal');
        });
    }
    
    // Add Payment Method Modal - Method Selection
    const methodOptions = document.querySelectorAll('.method-option[data-add-method]');
    methodOptions.forEach(option => {
        option.addEventListener('click', function() {
            const method = this.getAttribute('data-add-method');
            closeModal(document.getElementById('addPaymentMethodModal'));
            
            if (method === 'mpesa') {
                openModal('addMpesaModal');
            } else if (method === 'card') {
                openModal('addCardModal');
            }
        });
    });
}

/**
 * Open a modal by ID
 * @param {string} modalId - The ID of the modal to open
 */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
}

/**
 * Close a modal element
 * @param {Element} modal - The modal element to close
 */
function closeModal(modal) {
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = ''; // Re-enable scrolling
    }
}

/**
 * Initialize payment flow buttons and interactions
 */
function initPaymentFlow() {
    // Make Payment Modal Buttons
    const makePaymentBtn = document.getElementById('makePaymentAction');
    if (makePaymentBtn) {
        makePaymentBtn.addEventListener('click', showMakePaymentModal);
    }
    
    // Pay All Button
    const payAllBtn = document.getElementById('payAllBtn');
    if (payAllBtn) {
        payAllBtn.addEventListener('click', showPaymentMethodModal);
    }
    
    // Individual Pay Buttons
    const individualPayBtns = document.querySelectorAll('.individual-pay-btn');
    individualPayBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Get the amount from data attribute
            const amount = this.getAttribute('data-amount');
            const invoice = this.getAttribute('data-invoice');
            
            // Update the payment amount in the payment method modal
            const paymentAmountEl = document.getElementById('paymentAmount');
            if (paymentAmountEl) {
                paymentAmountEl.textContent = `KES ${Number(amount).toLocaleString()}`;
            }
            
            // Close the current modal and open the payment method modal
            closeModal(document.getElementById('makePaymentModal'));
            openModal('paymentMethodModal');
        });
    });
    
    // Cancel Payment Button
    const cancelPaymentBtn = document.getElementById('cancelPaymentBtn');
    if (cancelPaymentBtn) {
        cancelPaymentBtn.addEventListener('click', function() {
            closeModal(document.getElementById('makePaymentModal'));
        });
    }
    
    // Continue Payment Button
    const continuePaymentBtn = document.getElementById('continuePaymentBtn');
    if (continuePaymentBtn) {
        continuePaymentBtn.addEventListener('click', function() {
            // Get selected payment method
            const selectedMethod = document.querySelector('.method-option.selected');
            if (selectedMethod) {
                const method = selectedMethod.getAttribute('data-method');
                
                // Close current modal
                closeModal(document.getElementById('paymentMethodModal'));
                
                // Open appropriate modal based on method
                if (method === 'mpesa') {
                    openModal('mpesaModal');
                } else if (method === 'card') {
                    openModal('cardModal');
                }
            } else {
                alert('Please select a payment method to continue.');
            }
        });
    }
    
    // Back to Invoices Button
    const backToInvoicesBtn = document.getElementById('backToInvoicesBtn');
    if (backToInvoicesBtn) {
        backToInvoicesBtn.addEventListener('click', function() {
            closeModal(document.getElementById('paymentMethodModal'));
            openModal('makePaymentModal');
        });
    }
    
    // Method Selection
    const methodOptions = document.querySelectorAll('.method-option[data-method]');
    methodOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove selected class from all options
            methodOptions.forEach(opt => opt.classList.remove('selected'));
            
            // Add selected class to clicked option
            this.classList.add('selected');
        });
    });
    
    // M-Pesa Process Payment Button
    const proceedMpesaBtn = document.getElementById('proceedMpesaBtn');
    if (proceedMpesaBtn) {
        proceedMpesaBtn.addEventListener('click', function() {
            // Get the payment amount
            const paymentAmount = document.getElementById('paymentAmount').textContent;
            
            // Set the amount in the confirmation modal
            const mpesaAmountPaid = document.getElementById('mpesaAmountPaid');
            if (mpesaAmountPaid) {
                mpesaAmountPaid.textContent = paymentAmount;
            }
            
            // Get the phone number used
            let phoneUsed = '+254 712 345 678'; // Default
            const altOption = document.querySelector('input[name="mpesaOption"][value="alternative"]');
            if (altOption && altOption.checked) {
                const altPhone = document.getElementById('altPhone').value;
                if (altPhone) {
                    // Format phone number
                    phoneUsed = formatPhoneNumber(altPhone);
                }
            }
            
            // Set the phone in the confirmation modal
            const mpesaPhoneUsed = document.getElementById('mpesaPhoneUsed');
            if (mpesaPhoneUsed) {
                mpesaPhoneUsed.textContent = phoneUsed;
            }
            
            // Close M-Pesa modal and open confirmation modal
            closeModal(document.getElementById('mpesaModal'));
            openModal('mpesaConfirmationModal');
        });
    }
    
    // Back to Methods Button (M-Pesa)
    const backToMethodsBtn = document.getElementById('backToMethodsBtn');
    if (backToMethodsBtn) {
        backToMethodsBtn.addEventListener('click', function() {
            closeModal(document.getElementById('mpesaModal'));
            openModal('paymentMethodModal');
        });
    }
    
    // Card Process Payment Button
    const processCardBtn = document.getElementById('processCardBtn');
    if (processCardBtn) {
        processCardBtn.addEventListener('click', function() {
            // Get the payment amount
            const paymentAmount = document.getElementById('paymentAmount').textContent;
            
            // Set the amount in the confirmation modal
            const cardAmountPaid = document.getElementById('cardAmountPaid');
            if (cardAmountPaid) {
                cardAmountPaid.textContent = paymentAmount;
            }
            
            // Close card modal and open confirmation modal
            closeModal(document.getElementById('cardModal'));
            openModal('cardConfirmationModal');
        });
    }
    
    // Back to Methods Button (Card)
    const backToCardMethodsBtn = document.getElementById('backToCardMethodsBtn');
    if (backToCardMethodsBtn) {
        backToCardMethodsBtn.addEventListener('click', function() {
            closeModal(document.getElementById('cardModal'));
            openModal('paymentMethodModal');
        });
    }
    
    // M-Pesa Done Button
    const mpesaDoneBtn = document.getElementById('mpesaDoneBtn');
    if (mpesaDoneBtn) {
        mpesaDoneBtn.addEventListener('click', function() {
            closeModal(document.getElementById('mpesaConfirmationModal'));
            // Refresh the page to show updated payment status
            window.location.reload();
        });
    }
    
    // Card Done Button
    const cardDoneBtn = document.getElementById('cardDoneBtn');
    if (cardDoneBtn) {
        cardDoneBtn.addEventListener('click', function() {
            closeModal(document.getElementById('cardConfirmationModal'));
            // Refresh the page to show updated payment status
            window.location.reload();
        });
    }
    
    // Make Another Payment Button
    const makeAnotherPaymentBtn = document.getElementById('makeAnotherPaymentBtn');
    if (makeAnotherPaymentBtn) {
        makeAnotherPaymentBtn.addEventListener('click', function() {
            closeModal(document.getElementById('mpesaConfirmationModal'));
            openModal('makePaymentModal');
        });
    }
    
    // Save Card Details Button
    const saveCardDetailsBtn = document.getElementById('saveCardDetailsBtn');
    if (saveCardDetailsBtn) {
        saveCardDetailsBtn.addEventListener('click', function() {
            alert('Your card details have been saved for future payments.');
            closeModal(document.getElementById('cardConfirmationModal'));
        });
    }
    
    // Save M-Pesa Button
    const saveMpesaBtn = document.getElementById('saveMpesaBtn');
    if (saveMpesaBtn) {
        saveMpesaBtn.addEventListener('click', function() {
            const phone = document.getElementById('mpesaPhone').value;
            const name = document.getElementById('mpesaName').value;
            
            if (!phone || !name) {
                alert('Please fill in all required fields.');
                return;
            }
            
            alert('Your M-Pesa details have been saved successfully.');
            closeModal(document.getElementById('addMpesaModal'));
            // Reload to show the new payment method
            window.location.reload();
        });
    }
    
    // Cancel Add M-Pesa Button
    const cancelAddMpesaBtn = document.getElementById('cancelAddMpesaBtn');
    if (cancelAddMpesaBtn) {
        cancelAddMpesaBtn.addEventListener('click', function() {
            closeModal(document.getElementById('addMpesaModal'));
        });
    }
    
    // Save Card Button
    const saveCardBtn = document.getElementById('saveCardBtn');
    if (saveCardBtn) {
        saveCardBtn.addEventListener('click', function() {
            const cardholderName = document.getElementById('newCardholderName').value;
            const cardNumber = document.getElementById('newCardNumber').value;
            const expiryDate = document.getElementById('newExpiryDate').value;
            const cvv = document.getElementById('newCvv').value;
            
            if (!cardholderName || !cardNumber || !expiryDate || !cvv) {
                alert('Please fill in all required fields.');
                return;
            }
            
            alert('Your card details have been saved successfully.');
            closeModal(document.getElementById('addCardModal'));
            // Reload to show the new payment method
            window.location.reload();
        });
    }
    
    // Cancel Add Card Button
    const cancelAddCardBtn = document.getElementById('cancelAddCardBtn');
    if (cancelAddCardBtn) {
        cancelAddCardBtn.addEventListener('click', function() {
            closeModal(document.getElementById('addCardModal'));
        });
    }
    
    // Download and Email Receipt Buttons
    const downloadButtons = [
        document.getElementById('downloadMpesaReceipt'),
        document.getElementById('downloadCardReceipt')
    ];
    
    downloadButtons.forEach(button => {
        if (button) {
            button.addEventListener('click', function() {
                alert('Receipt downloaded successfully.');
            });
        }
    });
    
    const emailButtons = [
        document.getElementById('emailMpesaReceipt'),
        document.getElementById('emailCardReceipt')
    ];
    
    emailButtons.forEach(button => {
        if (button) {
            button.addEventListener('click', function() {
                alert('Receipt has been sent to your email.');
            });
        }
    });
    
    // Export Buttons
    const exportPDF = document.getElementById('exportPDF');
    if (exportPDF) {
        exportPDF.addEventListener('click', function() {
            alert('Transactions exported to PDF successfully.');
        });
    }
    
    const exportCSV = document.getElementById('exportCSV');
    if (exportCSV) {
        exportCSV.addEventListener('click', function() {
            alert('Transactions exported to CSV successfully.');
        });
    }
}

/**
 * Initialize form behaviors
 */
function initFormBehaviors() {
    // M-Pesa Options
    const mpesaOptions = document.querySelectorAll('input[name="mpesaOption"]');
    const alternativeNumberSection = document.getElementById('alternativeNumberSection');
    
    if (mpesaOptions.length && alternativeNumberSection) {
        mpesaOptions.forEach(option => {
            option.addEventListener('change', function() {
                if (this.value === 'alternative' && this.checked) {
                    alternativeNumberSection.style.display = 'block';
                } else {
                    alternativeNumberSection.style.display = 'none';
                }
            });
        });
    }
    
    // Card Options
    const cardOptions = document.querySelectorAll('input[name="cardOption"]');
    const newCardSection = document.getElementById('newCardSection');
    
    if (cardOptions.length && newCardSection) {
        cardOptions.forEach(option => {
            option.addEventListener('change', function() {
                if (this.value === 'new' && this.checked) {
                    newCardSection.style.display = 'block';
                } else {
                    newCardSection.style.display = 'none';
                }
            });
        });
    }
    
    // Format Card Number
    const cardNumberInputs = [
        document.getElementById('cardNumber'),
        document.getElementById('newCardNumber')
    ];
    
    cardNumberInputs.forEach(input => {
        if (input) {
            input.addEventListener('input', function(e) {
                let value = this.value.replace(/\D/g, '');
                if (value.length > 16) {
                    value = value.slice(0, 16);
                }
                
                // Format with spaces every 4 digits
                let formattedValue = '';
                for (let i = 0; i < value.length; i++) {
                    if (i > 0 && i % 4 === 0) {
                        formattedValue += ' ';
                    }
                    formattedValue += value[i];
                }
                
                this.value = formattedValue;
            });
        }
    });
    
    // Format Expiry Date
    const expiryDateInputs = [
        document.getElementById('expiryDate'),
        document.getElementById('newExpiryDate')
    ];
    
    expiryDateInputs.forEach(input => {
        if (input) {
            input.addEventListener('input', function(e) {
                let value = this.value.replace(/\D/g, '');
                if (value.length > 4) {
                    value = value.slice(0, 4);
                }
                
                // Format as MM/YY
                if (value.length > 2) {
                    this.value = value.slice(0, 2) + '/' + value.slice(2);
                } else {
                    this.value = value;
                }
            });
        }
    });
    
    // Format CVV
    const cvvInputs = [
        document.getElementById('cvv'),
        document.getElementById('newCvv')
    ];
    
    cvvInputs.forEach(input => {
        if (input) {
            input.addEventListener('input', function(e) {
                let value = this.value.replace(/\D/g, '');
                if (value.length > 3) {
                    value = value.slice(0, 3);
                }
                this.value = value;
            });
        }
    });
    
    // Format Phone Number
    const phoneInputs = [
        document.getElementById('altPhone'),
        document.getElementById('mpesaPhone')
    ];
    
    phoneInputs.forEach(input => {
        if (input) {
            input.addEventListener('input', function(e) {
                let value = this.value.replace(/\D/g, '');
                if (value.length > 10) {
                    value = value.slice(0, 10);
                }
                this.value = value;
            });
        }
    });
    
    // Apply Filters Button
    const applyFiltersBtn = document.getElementById('applyFilters');
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', function() {
            alert('Filters applied successfully.');
        });
    }
    
    // Toggle Switches
    const toggleSwitches = document.querySelectorAll('.toggle-switch input');
    toggleSwitches.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const label = this.closest('.preference-item').querySelector('.preference-label').textContent;
            const status = this.checked ? 'enabled' : 'disabled';
            console.log(`${label} is now ${status}`);
        });
    });
}

/**
 * Show the make payment modal
 */
function showMakePaymentModal() {
    openModal('makePaymentModal');
}

/**
 * Show the payment method modal
 */
function showPaymentMethodModal() {
    closeModal(document.getElementById('makePaymentModal'));
    openModal('paymentMethodModal');
}

/**
 * Format a phone number to display format
 * @param {string} phone - The phone number to format
 * @returns {string} - The formatted phone number
 */
function formatPhoneNumber(phone) {
    if (!phone) return '';
    
    // Remove non-numeric characters
    let cleaned = phone.replace(/\D/g, '');
    
    // Check if the phone starts with a country code
    if (cleaned.startsWith('254')) {
        return `+${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6, 9)} ${cleaned.slice(9)}`;
    } else if (cleaned.startsWith('0')) {
        // For formats starting with 0 (e.g., 0712345678)
        return `+254 ${cleaned.slice(1, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
    } else {
        // For formats without prefix (e.g., 712345678)
        return `+254 ${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
    }
}