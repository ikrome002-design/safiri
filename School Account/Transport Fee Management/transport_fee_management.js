/**
 * Safiri by Citrus - Transport Fee Management JavaScript
 * 
 * This file contains the scripts specific to the Transport Fee Management page.
 */

document.addEventListener('DOMContentLoaded', function() {
    // ========== SIDEBAR TOGGLE ==========
    const toggleSidebar = document.getElementById('toggleSidebar');
    const sidebar = document.getElementById('sidebar');
    const content = document.getElementById('content');
    
    if (toggleSidebar) {
        toggleSidebar.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
            content.classList.toggle('expanded');
        });
    }
    
    // Check window width and collapse sidebar if small screen
    function checkWindowSize() {
        if (window.innerWidth <= 768) {
            sidebar.classList.add('collapsed');
            content.classList.add('expanded');
        } else if (window.innerWidth <= 1200 && window.innerWidth > 768) {
            sidebar.classList.add('collapsed');
            content.classList.add('expanded');
        } else {
            sidebar.classList.remove('collapsed');
            content.classList.remove('expanded');
        }
    }
    
    // Run on page load
    checkWindowSize();
    
    // Run on window resize
    window.addEventListener('resize', checkWindowSize);
    
    // ========== FEE STRUCTURE TABS ==========
    const feeTabs = document.querySelectorAll('.fee-tab');
    const feeContents = document.querySelectorAll('.fee-content');
    
    feeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and contents
            feeTabs.forEach(t => t.classList.remove('active'));
            feeContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Show corresponding content
            const tabId = tab.getAttribute('data-tab');
            document.getElementById(`${tabId}-pricing`).classList.add('active');
        });
    });
    
    // ========== NOTIFICATIONS POPUP ==========
    const notificationIcon = document.getElementById('notificationIcon');
    const notificationsPopup = document.getElementById('notificationsPopup');
    const closeNotifications = document.getElementById('closeNotifications');
    const overlay = document.getElementById('overlay');
    
    if (notificationIcon && notificationsPopup && closeNotifications) {
        notificationIcon.addEventListener('click', function() {
            notificationsPopup.style.display = 'block';
            overlay.style.display = 'block';
            // Close other popups
            userProfilePopup.style.display = 'none';
            myProfileSection.style.display = 'none';
            settingsSection.style.display = 'none';
            activityHistorySection.style.display = 'none';
            subscriptionsSection.style.display = 'none';
        });
        
        closeNotifications.addEventListener('click', function() {
            notificationsPopup.style.display = 'none';
            overlay.style.display = 'none';
        });
        
        // Mark notification as read
        const markReadButtons = document.querySelectorAll('.mark-read');
        markReadButtons.forEach(button => {
            button.addEventListener('click', function() {
                const notificationItem = this.closest('.notification-item');
                notificationItem.classList.remove('unread');
                
                // Decrement notification count if there are no more unread notifications
                const unreadNotifications = document.querySelectorAll('.notification-item.unread');
                const notificationBadge = document.querySelector('.notification-badge');
                
                if (notificationBadge) {
                    notificationBadge.textContent = unreadNotifications.length;
                    
                    if (unreadNotifications.length === 0) {
                        notificationBadge.style.display = 'none';
                    }
                }
            });
        });
    }
    
    // ========== USER PROFILE POPUP ==========
    const userProfileIcon = document.getElementById('userProfileIcon');
    const userProfilePopup = document.getElementById('userProfilePopup');
    const closeUserProfile = document.getElementById('closeUserProfile');
    
    if (userProfileIcon && userProfilePopup && closeUserProfile) {
        userProfileIcon.addEventListener('click', function() {
            userProfilePopup.style.display = 'block';
            overlay.style.display = 'block';
            // Close other popups
            notificationsPopup.style.display = 'none';
            myProfileSection.style.display = 'none';
            settingsSection.style.display = 'none';
            activityHistorySection.style.display = 'none';
            subscriptionsSection.style.display = 'none';
        });
        
        closeUserProfile.addEventListener('click', function() {
            userProfilePopup.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // ========== MY PROFILE SECTION ==========
    const myProfileLink = document.getElementById('myProfileLink');
    const myProfileSection = document.getElementById('myProfileSection');
    const closeMyProfile = document.getElementById('closeMyProfile');
    
    if (myProfileLink && myProfileSection && closeMyProfile) {
        myProfileLink.addEventListener('click', function(e) {
            e.preventDefault();
            myProfileSection.style.display = 'block';
            userProfilePopup.style.display = 'none';
        });
        
        closeMyProfile.addEventListener('click', function() {
            myProfileSection.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // ========== SETTINGS SECTION ==========
    const settingsLink = document.getElementById('settingsLink');
    const settingsSection = document.getElementById('settingsSection');
    const closeSettings = document.getElementById('closeSettings');
    
    if (settingsLink && settingsSection && closeSettings) {
        settingsLink.addEventListener('click', function(e) {
            e.preventDefault();
            settingsSection.style.display = 'block';
            userProfilePopup.style.display = 'none';
        });
        
        closeSettings.addEventListener('click', function() {
            settingsSection.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // ========== ACTIVITY HISTORY SECTION ==========
    const activityHistoryLink = document.getElementById('activityHistoryLink');
    const activityHistorySection = document.getElementById('activityHistorySection');
    const closeActivityHistory = document.getElementById('closeActivityHistory');
    
    if (activityHistoryLink && activityHistorySection && closeActivityHistory) {
        activityHistoryLink.addEventListener('click', function(e) {
            e.preventDefault();
            activityHistorySection.style.display = 'block';
            userProfilePopup.style.display = 'none';
        });
        
        closeActivityHistory.addEventListener('click', function() {
            activityHistorySection.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // ========== SUBSCRIPTIONS SECTION ==========
    const subscriptionsLink = document.getElementById('subscriptionsLink');
    const subscriptionsSection = document.getElementById('subscriptionsSection');
    const closeSubscriptions = document.getElementById('closeSubscriptions');
    
    if (subscriptionsLink && subscriptionsSection && closeSubscriptions) {
        subscriptionsLink.addEventListener('click', function(e) {
            e.preventDefault();
            subscriptionsSection.style.display = 'block';
            userProfilePopup.style.display = 'none';
        });
        
        closeSubscriptions.addEventListener('click', function() {
            subscriptionsSection.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // Close popups when clicking outside
    if (overlay) {
        overlay.addEventListener('click', function() {
            notificationsPopup.style.display = 'none';
            userProfilePopup.style.display = 'none';
            myProfileSection.style.display = 'none';
            settingsSection.style.display = 'none';
            activityHistorySection.style.display = 'none';
            subscriptionsSection.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // ========== TEMPLATE SELECTOR ==========
    const templateSelect = document.getElementById('templateSelect');
    const templateContent = document.querySelector('.template-content');
    
    if (templateSelect && templateContent) {
        templateSelect.addEventListener('change', function() {
            const selectedTemplate = this.value;
            let templateText = '';
            
            switch(selectedTemplate) {
                case 'before':
                    templateText = `<p>Dear [Parent Name],</p>
                    <p>This is a friendly reminder that your child's transport fee payment of [Amount] is due on [Due Date]. Please make the payment before the due date to ensure uninterrupted transport service.</p>
                    <p>You can pay through M-Pesa or Card payment through our platform or through the school's account.</p>
                    <p>Thank you for your cooperation.</p>
                    <p>Best regards,<br>[School Name]</p>`;
                    break;
                case 'onDue':
                    templateText = `<p>Dear [Parent Name],</p>
                    <p>This is to remind you that your child's transport fee payment of [Amount] is due today. Please make the payment to ensure uninterrupted transport service.</p>
                    <p>You can pay through M-Pesa or Card payment through our platform or through the school's account.</p>
                    <p>Thank you for your cooperation.</p>
                    <p>Best regards,<br>[School Name]</p>`;
                    break;
                case 'afterDue':
                    templateText = `<p>Dear [Parent Name],</p>
                    <p>This is to remind you that your child's transport fee payment of [Amount] was due on [Due Date]. Please make the payment as soon as possible to avoid any interruption in transport service.</p>
                    <p>You can pay through M-Pesa or Card payment through our platform or through the school's account.</p>
                    <p>Thank you for your cooperation.</p>
                    <p>Best regards,<br>[School Name]</p>`;
                    break;
                case 'overdue':
                    templateText = `<p>Dear [Parent Name],</p>
                    <p>This is an urgent reminder that your child's transport fee payment of [Amount] is now overdue by [Days] days. Please make the payment immediately to avoid service interruption.</p>
                    <p>You can pay through M-Pesa or Card payment through our platform or through the school's account.</p>
                    <p>If you're facing any difficulties with the payment, please contact our finance office to discuss payment options.</p>
                    <p>Thank you for your prompt attention to this matter.</p>
                    <p>Best regards,<br>[School Name]</p>`;
                    break;
            }
            
            templateContent.innerHTML = templateText;
        });
    }
    
    // ========== QUICK ACTIONS ==========
    const generateInvoices = document.getElementById('generateInvoices');
    const recordPayment = document.getElementById('recordPayment');
    const sendReminders = document.getElementById('sendReminders');
    const viewTransactions = document.getElementById('viewTransactions');
    
    // Example function for demonstration purposes
    function showAlert(message) {
        alert(message);
    }
    
    if (generateInvoices) {
        generateInvoices.addEventListener('click', function() {
            showAlert('Generate Invoices functionality would open here.');
        });
    }
    
    if (recordPayment) {
        recordPayment.addEventListener('click', function() {
            showAlert('Record Payment functionality would open here.');
        });
    }
    
    if (sendReminders) {
        sendReminders.addEventListener('click', function() {
            showAlert('Send Reminders functionality would open here.');
        });
    }
    
    if (viewTransactions) {
        viewTransactions.addEventListener('click', function() {
            showAlert('View Transactions functionality would open here.');
        });
    }
    
    // ========== FEE STRUCTURE EDITOR ==========
    const editFeeStructure = document.getElementById('editFeeStructure');
    
    if (editFeeStructure) {
        editFeeStructure.addEventListener('click', function(e) {
            e.preventDefault();
            showAlert('Fee Structure Editor would open here.');
        });
    }
    
    // ========== TABLE ACTION BUTTONS ==========
    // View Invoice/Transaction
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const row = this.closest('tr');
            const id = row.cells[0].textContent;
            showAlert(`Viewing details for ${id}`);
        });
    });
    
    // Download Invoice/Receipt
    const downloadButtons = document.querySelectorAll('.download-btn, .receipt-btn');
    downloadButtons.forEach(button => {
        button.addEventListener('click', function() {
            const row = this.closest('tr');
            const id = row.cells[0].textContent;
            showAlert(`Downloading document for ${id}`);
        });
    });
    
    // Send Reminder
    const sendButtons = document.querySelectorAll('.send-btn');
    sendButtons.forEach(button => {
        button.addEventListener('click', function() {
            const row = this.closest('tr');
            const id = row.cells[0].textContent;
            const student = row.cells[1].querySelector('span').textContent;
            showAlert(`Sending payment reminder to ${student} for invoice ${id}`);
        });
    });
    
    // Edit Invoice
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const row = this.closest('tr');
            const id = row.cells[0].textContent;
            showAlert(`Editing invoice ${id}`);
        });
    });
    
    // Verify Payment
    const verifyButtons = document.querySelectorAll('.verify-btn');
    verifyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const row = this.closest('tr');
            const id = row.cells[0].textContent;
            showAlert(`Verifying payment for transaction ${id}`);
        });
    });
    
    // Retry Payment
    const retryButtons = document.querySelectorAll('.retry-btn');
    retryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const row = this.closest('tr');
            const id = row.cells[0].textContent;
            showAlert(`Retrying payment for transaction ${id}`);
        });
    });
    
    // ========== REMINDER TEMPLATES ==========
    const editTemplateBtn = document.querySelector('.edit-template-btn');
    const saveTemplateBtn = document.querySelector('.save-template-btn');
    const testTemplateBtn = document.querySelector('.test-template-btn');
    
    if (editTemplateBtn) {
        editTemplateBtn.addEventListener('click', function() {
            // In a real application, this would open a template editor
            showAlert('Template editor would open here.');
        });
    }
    
    if (saveTemplateBtn) {
        saveTemplateBtn.addEventListener('click', function() {
            showAlert('Template saved successfully!');
        });
    }
    
    if (testTemplateBtn) {
        testTemplateBtn.addEventListener('click', function() {
            showAlert('Test reminder sent to your email!');
        });
    }
    
    // ========== PAYMENT METHODS ==========
    const settingsButtons = document.querySelectorAll('.settings-btn');
    
    settingsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const methodCard = this.closest('.payment-method-card');
            const methodName = methodCard.querySelector('h3').textContent;
            showAlert(`Settings for ${methodName} payment method would open here.`);
        });
    });
    
    // ========== FORM BUTTONS ==========
    const cancelButtons = document.querySelectorAll('.cancel-btn');
    const saveButtons = document.querySelectorAll('.save-btn');
    
    cancelButtons.forEach(button => {
        button.addEventListener('click', function() {
            const section = this.closest('.profile-section');
            section.style.display = 'none';
            overlay.style.display = 'none';
        });
    });
    
    saveButtons.forEach(button => {
        button.addEventListener('click', function() {
            showAlert('Changes saved successfully!');
            const section = this.closest('.profile-section');
            section.style.display = 'none';
            overlay.style.display = 'none';
        });
    });
    
    // ========== PAGINATION BUTTONS ==========
    const prevButton = document.querySelector('.pagination-btn.prev');
    const nextButton = document.querySelector('.pagination-btn.next');
    
    if (prevButton && nextButton) {
        prevButton.addEventListener('click', function() {
            if (!this.disabled) {
                showAlert('Loading previous page...');
            }
        });
        
        nextButton.addEventListener('click', function() {
            if (!this.disabled) {
                showAlert('Loading next page...');
            }
        });
    }
});