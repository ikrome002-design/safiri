/**
 * Initializes file upload functionality
 */
function initializeFileUploads() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        input.addEventListener('change', () => {
            const fileNameSpan = input.nextElementSibling.nextElementSibling;
            
            if (input.files.length > 0) {
                fileNameSpan.textContent = input.files[0].name;
            } else {
                fileNameSpan.textContent = 'No file chosen';
            }
        });
    });
}

/**
 * Initializes form submissions
 */
function initializeFormSubmissions() {
    // Add student form
    const addStudentForm = document.getElementById('addStudentForm');
    if (addStudentForm) {
        addStudentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // In a real application, this would submit the data to a server
            showNotification('Student added successfully!', 'success');
            
            // Reset form
            addStudentForm.reset();
            
            // Go back to step 1
            const firstStep = document.getElementById('personal-step');
            const activeStep = document.querySelector('.form-step.active');
            activeStep.classList.remove('active');
            firstStep.classList.add('active');
            
            // Update progress steps
            const progressSteps = document.querySelectorAll('.progress-step');
            progressSteps.forEach(step => {
                step.classList.remove('active');
                step.classList.remove('completed');
            });
            progressSteps[0].classList.add('active');
            
            // Navigate back to student list
            setTimeout(() => {
                const studentListTab = document.querySelector('.tab[data-tab="student-list"]');
                if (studentListTab) {
                    studentListTab.click();
                }
            }, 1500);
        });
    }
    
    // Link student form
    const linkStudentForm = document.getElementById('linkStudentForm');
    if (linkStudentForm) {
        linkStudentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            showNotification('Linking request submitted successfully!', 'success');
            
            // Reset form
            linkStudentForm.reset();
        });
    }
    
    // Mark absent form
    const markAbsentForm = document.getElementById('markAbsentForm');
    if (markAbsentForm) {
        markAbsentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            showNotification('Student marked absent successfully!', 'success');
            
            // Reset form
            markAbsentForm.reset();
        });
    }
    
    // Transport preferences form
    const transportPreferencesForm = document.getElementById('transportPreferencesForm');
    if (transportPreferencesForm) {
        transportPreferencesForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            showNotification('Transport preferences updated successfully!', 'success');
            
            // Hide form and show schedule
            const preferencesForm = document.getElementById('preferencesForm');
            const scheduleView = document.getElementById('scheduleView');
            
            preferencesForm.style.display = 'none';
            scheduleView.style.display = 'block';
        });
    }
    
    // Guardian form
    const guardianForm = document.getElementById('guardianForm');
    if (guardianForm) {
        guardianForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            showNotification('Guardian saved successfully!', 'success');
            
            // Close modal
            const guardianModal = document.getElementById('guardianModal');
            guardianModal.classList.remove('show');
            
            // Reset form
            guardianForm.reset();
        });
    }
}

/**
 * Initializes modals
 */
function initializeModals() {
    // Guardian modal
    const addGuardianBtn = document.querySelector('.add-guardian-btn');
    const guardianModal = document.getElementById('guardianModal');
    const closeGuardianModal = document.getElementById('closeGuardianModal');
    
    if (addGuardianBtn && guardianModal) {
        addGuardianBtn.addEventListener('click', () => {
            guardianModal.classList.add('show');
            document.getElementById('guardianModalTitle').textContent = 'Add New Guardian';
            document.getElementById('guardianForm').reset();
        });
    }
    
    if (closeGuardianModal && guardianModal) {
        closeGuardianModal.addEventListener('click', () => {
            guardianModal.classList.remove('show');
        });
    }
    
    // Edit guardian buttons
    const editGuardianBtns = document.querySelectorAll('.edit-guardian');
    editGuardianBtns.forEach(button => {
        button.addEventListener('click', () => {
            const guardianId = button.getAttribute('data-id');
            
            // In a real application, this would load the guardian data
            guardianModal.classList.add('show');
            document.getElementById('guardianModalTitle').textContent = 'Edit Guardian';
            
            // Simulate filling the form with data
            document.getElementById('guardianName').value = guardianId === '1' ? 'Sarah Johnson' : 'David Wanjiku';
            document.getElementById('guardianRelation').value = guardianId === '1' ? 'Aunt' : 'Grandfather';
            document.getElementById('guardianPhone').value = guardianId === '1' ? '+254 756 789 012' : '+254 767 890 123';
            document.getElementById('guardianEmail').value = guardianId === '1' ? 'sarah.j@example.com' : 'david.w@example.com';
        });
    });
    
    // Remove guardian buttons
    const removeGuardianBtns = document.querySelectorAll('.remove-guardian');
    removeGuardianBtns.forEach(button => {
        button.addEventListener('click', () => {
            const guardianId = button.getAttribute('data-id');
            const guardianCard = button.closest('.guardian-card');
            
            if (confirm('Are you sure you want to remove this guardian?')) {
                guardianCard.remove();
                showNotification('Guardian removed successfully', 'success');
            }
        });
    });
}

/**
 * Initializes transport schedule functionality
 */
function initializeTransportSchedule() {
    const editPreferencesBtn = document.querySelector('.edit-preferences-btn');
    const cancelPreferencesBtn = document.querySelector('.cancel-preferences-btn');
    const preferencesForm = document.getElementById('preferencesForm');
    const scheduleView = document.getElementById('scheduleView');
    
    if (editPreferencesBtn && preferencesForm && scheduleView) {
        editPreferencesBtn.addEventListener('click', () => {
            scheduleView.style.display = 'none';
            preferencesForm.style.display = 'block';
        });
    }
    
    if (cancelPreferencesBtn && preferencesForm && scheduleView) {
        cancelPreferencesBtn.addEventListener('click', () => {
            preferencesForm.style.display = 'none';
            scheduleView.style.display = 'block';
        });
    }
    
    // Request schedule change button
    const requestChangeBtn = document.querySelector('.request-change-btn');
    if (requestChangeBtn) {
        requestChangeBtn.addEventListener('click', () => {
            showNotification('Schedule change request functionality would be implemented here', 'info');
        });
    }
    
    // Student selector for transport schedule
    const transportStudent = document.getElementById('transportStudent');
    if (transportStudent) {
        transportStudent.addEventListener('change', () => {
            showNotification('Schedule for selected student would be loaded here', 'info');
        });
    }
    
    // Security features
    const generateQrBtn = document.querySelector('.generate-qr-btn');
    if (generateQrBtn) {
        generateQrBtn.addEventListener('click', () => {
            showNotification('New QR code generated successfully', 'success');
        });
    }
    
    const resetPinBtn = document.querySelector('.reset-pin-btn');
    if (resetPinBtn) {
        resetPinBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to reset the PIN?')) {
                showNotification('PIN reset successfully', 'success');
            }
        });
    }
    
    const viewAllLogsBtn = document.querySelector('.view-all-logs-btn');
    if (viewAllLogsBtn) {
        viewAllLogsBtn.addEventListener('click', () => {
            showNotification('View all logs functionality would be implemented here', 'info');
        });
    }
}

/**
 * Displays a notification to the user
 * @param {string} message - The message to display
 * @param {string} type - The type of notification (success, error, info, warning)
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Set icon based on type
    let icon = '';
    switch (type) {
        case 'success':
            icon = '<i class="fas fa-check-circle"></i>';
            break;
        case 'error':
            icon = '<i class="fas fa-times-circle"></i>';
            break;
        case 'warning':
            icon = '<i class="fas fa-exclamation-triangle"></i>';
            break;
        default:
            icon = '<i class="fas fa-info-circle"></i>';
    }
    
    // Add content
    notification.innerHTML = `
        <div class="notification-content">
            ${icon}
            <span>${message}</span>
        </div>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Add show class after a small delay (for animation)
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Add close button functionality
    const closeButton = notification.querySelector('.notification-close');
    if (closeButton) {
        closeButton.addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        });
    }
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.classList.remove('show');
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Add notification styling dynamically
(function addNotificationStyles() {
    const style = document.createElement('style');
    style.innerHTML = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            background-color: white;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
            border-radius: 4px;
            z-index: 1100;
            display: flex;
            align-items: center;
            justify-content: space-between;
            max-width: 350px;
            transform: translateY(-20px);
            opacity: 0;
            transition: transform 0.3s ease, opacity 0.3s ease;
            border-left: 4px solid #ccc;
        }
        
        .notification.show {
            transform: translateY(0);
            opacity: 1;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .notification-success {
            border-left-color: #4CAF50;
        }
        
        .notification-error {
            border-left-color: #F44336;
        }
        
        .notification-warning {
            border-left-color: #FFC107;
        }
        
        .notification-info {
            border-left-color: #2196F3;
        }
        
        .notification-success i {
            color: #4CAF50;
        }
        
        .notification-error i {
            color: #F44336;
        }
        
        .notification-warning i {
            color: #FFC107;
        }
        
        .notification-info i {
            color: #2196F3;
        }
        
        .notification-close {
            background: none;
            border: none;
            cursor: pointer;
            font-size: 14px;
            color: #666;
            padding: 5px;
        }
        
        .notification-close:hover {
            color: #333;
        }
        
        .invalid {
            border-color: #F44336 !important;
        }
    `;
    document.head.appendChild(style);
})();/*
 * Student Management JavaScript
 * Safiri by Citrus
 */

document.addEventListener('DOMContentLoaded', function() {
    // Update current date and time
    updateDateTime();
    
    // Initialize tabs
    initializeTabs();
    
    // Initialize popups
    initializePopups();
    
    // Initialize student list functionality
    initializeStudentList();
    
    // Initialize form steps
    initializeFormSteps();
    
    // Initialize file uploads
    initializeFileUploads();
    
    // Initialize form submissions
    initializeFormSubmissions();
    
    // Initialize modals
    initializeModals();
    
    // Initialize transport schedule
    initializeTransportSchedule();
});

/**
 * Updates the current date and time display
 */
function updateDateTime() {
    const dateTimeElement = document.getElementById('currentDateTime');
    if (dateTimeElement) {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit'
        };
        dateTimeElement.textContent = now.toLocaleDateString('en-US', options);
        
        // Update every minute
        setTimeout(updateDateTime, 60000);
    }
}

/**
 * Initializes the tab functionality
 */
function initializeTabs() {
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Hide all tab contents
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Show the corresponding tab content
            const tabId = tab.getAttribute('data-tab');
            const activeContent = document.getElementById(`${tabId}-section`);
            
            if (activeContent) {
                activeContent.classList.add('active');
            }
        });
    });
}

/**
 * Initializes the popup functionality
 */
function initializePopups() {
    // Notification popup
    const notificationIcon = document.getElementById('notificationIcon');
    const notificationsPopup = document.getElementById('notificationsPopup');
    
    if (notificationIcon && notificationsPopup) {
        notificationIcon.addEventListener('click', (e) => {
            e.stopPropagation();
            notificationsPopup.classList.toggle('show');
            
            // Close profile popup if open
            const profilePopup = document.getElementById('profilePopup');
            if (profilePopup && profilePopup.classList.contains('show')) {
                profilePopup.classList.remove('show');
            }
        });
    }
    
    // Profile popup
    const userProfile = document.getElementById('userProfile');
    const profilePopup = document.getElementById('profilePopup');
    
    if (userProfile && profilePopup) {
        userProfile.addEventListener('click', (e) => {
            e.stopPropagation();
            profilePopup.classList.toggle('show');
            
            // Close notifications popup if open
            if (notificationsPopup && notificationsPopup.classList.contains('show')) {
                notificationsPopup.classList.remove('show');
            }
        });
    }
    
    // Close popups when clicking outside
    document.addEventListener('click', (e) => {
        if (notificationsPopup && !notificationsPopup.contains(e.target) && !notificationIcon.contains(e.target)) {
            notificationsPopup.classList.remove('show');
        }
        
        if (profilePopup && !profilePopup.contains(e.target) && !userProfile.contains(e.target)) {
            profilePopup.classList.remove('show');
        }
    });
}