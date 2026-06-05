/**
 * Ride Verification JavaScript
 * Safiri by Citrus
 */

document.addEventListener('DOMContentLoaded', function() {
    // Current Date & Time Display
    updateCurrentDateTime();
    setInterval(updateCurrentDateTime, 60000); // Update every minute
    
    // Setup Header Dropdowns
    setupHeaderDropdowns();
    
    // Setup Tab Navigation
    setupTabNavigation();
    
    // Setup QR Code Type Selection
    setupQRCodeTypeSelection();
    
    // Setup Copy PIN Button
    setupCopyPINButton();
    
    // Setup Form Actions
    setupFormActions();
    
    // Setup Student Selection
    setupStudentSelection();
});

/**
 * Update the current date and time display
 */
function updateCurrentDateTime() {
    const dateTimeElement = document.getElementById('currentDateTime');
    if (dateTimeElement) {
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
}

/**
 * Setup header dropdowns (notifications and user profile)
 */
function setupHeaderDropdowns() {
    // Notification Dropdown
    const notificationIcon = document.getElementById('notificationIcon');
    const notificationsPopup = document.getElementById('notificationsPopup');
    const profilePopup = document.getElementById('profilePopup');
    
    if (notificationIcon && notificationsPopup) {
        notificationIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            notificationsPopup.classList.toggle('show');
            if (profilePopup && profilePopup.classList.contains('show')) {
                profilePopup.classList.remove('show');
            }
        });
    }
    
    // Profile Dropdown
    const userProfile = document.getElementById('userProfile');
    
    if (userProfile && profilePopup) {
        userProfile.addEventListener('click', function(e) {
            e.stopPropagation();
            profilePopup.classList.toggle('show');
            if (notificationsPopup && notificationsPopup.classList.contains('show')) {
                notificationsPopup.classList.remove('show');
            }
        });
    }
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function() {
        if (notificationsPopup && notificationsPopup.classList.contains('show')) {
            notificationsPopup.classList.remove('show');
        }
        if (profilePopup && profilePopup.classList.contains('show')) {
            profilePopup.classList.remove('show');
        }
    });
    
    // Prevent closing when clicking inside the dropdown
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
 * Setup tab navigation
 */
function setupTabNavigation() {
    // Get all tab header elements
    const tabHeaders = document.querySelectorAll('.tab-header');
    
    // Add click event to each tab header
    tabHeaders.forEach(header => {
        header.addEventListener('click', function() {
            // Get tab container (parent of all tab headers)
            const tabContainer = this.closest('.verification-tabs, .incident-tabs');
            
            // Get all tab headers in this container
            const headers = tabContainer.querySelectorAll('.tab-header');
            
            // Get all tab contents in this container
            const tabContents = tabContainer.querySelectorAll('.tab-content');
            
            // Remove active class from all headers and contents
            headers.forEach(h => h.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked header
            this.classList.add('active');
            
            // Get tab ID
            const tabId = this.getAttribute('data-tab');
            
            // Find corresponding tab content and make it active
            const tabContent = tabContainer.querySelector(`#${tabId}`);
            if (tabContent) {
                tabContent.classList.add('active');
            }
        });
    });
}

/**
 * Setup QR Code type selection
 */
function setupQRCodeTypeSelection() {
    const qrTypeButtons = document.querySelectorAll('.qr-type-btn');
    
    qrTypeButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            qrTypeButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get QR code type
            const qrType = this.getAttribute('data-type');
            
            // Update QR code image and validity based on type
            updateQRCodeDisplay(qrType);
        });
    });
    
    // Setup regenerate QR code button
    const regenerateButton = document.getElementById('regenerateQR');
    if (regenerateButton) {
        regenerateButton.addEventListener('click', function() {
            const activeButton = document.querySelector('.qr-type-btn.active');
            const qrType = activeButton ? activeButton.getAttribute('data-type') : 'daily';
            
            // Show loading state
            this.disabled = true;
            this.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';
            
            // Simulate regenerating QR code
            setTimeout(() => {
                updateQRCodeDisplay(qrType, true);
                
                // Reset button
                this.disabled = false;
                this.innerHTML = '<i class="fa-solid fa-rotate"></i> Regenerate';
                
                // Show success message
                showNotification('QR Code regenerated successfully', 'success');
            }, 1500);
        });
    }
    
    // Setup download QR button
    const downloadButton = document.getElementById('downloadQR');
    if (downloadButton) {
        downloadButton.addEventListener('click', function() {
            showNotification('QR Code downloaded', 'success');
        });
    }
    
    // Setup share QR button
    const shareButton = document.getElementById('shareQR');
    if (shareButton) {
        shareButton.addEventListener('click', function() {
            // Show share options
            const studentName = document.getElementById('qrStudentName').textContent;
            showShareOptions(`QR Code for ${studentName}`);
        });
    }
}

/**
 * Update QR code display based on type
 * @param {string} type - QR code type (daily/weekly)
 * @param {boolean} isRegenerated - Whether the QR code is being regenerated
 */
function updateQRCodeDisplay(type, isRegenerated = false) {
    const qrValidUntil = document.getElementById('qrValidUntil');
    const today = new Date();
    
    if (type === 'daily') {
        // Set expiry date to end of today
        today.setHours(23, 59, 59);
        qrValidUntil.textContent = formatDate(today);
    } else if (type === 'weekly') {
        // Set expiry date to 7 days from now
        today.setDate(today.getDate() + 7);
        today.setHours(23, 59, 59);
        qrValidUntil.textContent = formatDate(today);
    }
    
    // If QR code is being regenerated, simulate new QR code by changing image
    if (isRegenerated) {
        const qrImage = document.getElementById('qrCodeImage');
        if (qrImage) {
            // Add random parameter to force image refresh
            qrImage.src = `/api/placeholder/250/250?rand=${Math.random()}`;
        }
    }
}

/**
 * Format date to readable string
 * @param {Date} date - Date to format
 * @returns {string} Formatted date string
 */
function formatDate(date) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('en-US', options);
}

/**
 * Setup Copy PIN Button
 */
function setupCopyPINButton() {
    const copyPinButton = document.getElementById('copyPin');
    const currentPin = document.getElementById('currentPin');
    
    if (copyPinButton && currentPin) {
        copyPinButton.addEventListener('click', function() {
            // Copy PIN to clipboard
            navigator.clipboard.writeText(currentPin.textContent.trim())
                .then(() => {
                    // Show success message
                    showNotification('PIN copied to clipboard', 'success');
                })
                .catch(err => {
                    console.error('Error copying PIN: ', err);
                    showNotification('Failed to copy PIN', 'error');
                });
        });
    }
    
    // Setup generate new PIN button
    const generateNewPinButton = document.getElementById('generateNewPin');
    if (generateNewPinButton) {
        generateNewPinButton.addEventListener('click', function() {
            // Show loading state
            this.disabled = true;
            this.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';
            
            // Simulate generating new PIN
            setTimeout(() => {
                // Generate random 4-digit PIN
                const newPin = Math.floor(1000 + Math.random() * 9000);
                currentPin.textContent = newPin;
                
                // Update expiry date
                const today = new Date();
                today.setHours(23, 59, 59);
                document.getElementById('pinExpiry').textContent = formatDate(today);
                
                // Reset button
                this.disabled = false;
                this.innerHTML = '<i class="fa-solid fa-rotate"></i> Generate New PIN';
                
                // Show success message
                showNotification('New PIN generated successfully', 'success');
            }, 1500);
        });
    }
}

/**
 * Show notification message
 * @param {string} message - Message to display
 * @param {string} type - Type of notification (success/error/info/warning)
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Add icon based on type
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'times-circle';
    if (type === 'warning') icon = 'exclamation-triangle';
    
    notification.innerHTML = `
        <i class="fa-solid fa-${icon}"></i>
        <span>${message}</span>
        <button class="close-notification"><i class="fa-solid fa-times"></i></button>
    `;
    
    // Add notification to body
    document.body.appendChild(notification);
    
    // Show notification with animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Setup close button
    const closeButton = notification.querySelector('.close-notification');
    closeButton.addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
    
    // Auto-hide after 5 seconds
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

/**
 * Show share options
 * @param {string} title - Title of the content being shared
 */
function showShareOptions(title) {
    // Create share modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Share ${title}</h3>
                <button class="close-modal"><i class="fa-solid fa-times"></i></button>
            </div>
            <div class="modal-body">
                <div class="share-options">
                    <button class="share-option" data-type="email">
                        <i class="fa-solid fa-envelope"></i>
                        <span>Email</span>
                    </button>
                    <button class="share-option" data-type="whatsapp">
                        <i class="fa-brands fa-whatsapp"></i>
                        <span>WhatsApp</span>
                    </button>
                    <button class="share-option" data-type="telegram">
                        <i class="fa-brands fa-telegram"></i>
                        <span>Telegram</span>
                    </button>
                    <button class="share-option" data-type="copy">
                        <i class="fa-solid fa-copy"></i>
                        <span>Copy Link</span>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Setup close button
    const closeButton = modal.querySelector('.close-modal');
    closeButton.addEventListener('click', () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    });
    
    // Setup share options
    const shareOptions = modal.querySelectorAll('.share-option');
    shareOptions.forEach(option => {
        option.addEventListener('click', function() {
            const type = this.getAttribute('data-type');
            
            // Handle different share types
            if (type === 'copy') {
                navigator.clipboard.writeText('https://example.com/qr-code/123456')
                    .then(() => {
                        showNotification('Link copied to clipboard', 'success');
                    })
                    .catch(err => {
                        console.error('Error copying link: ', err);
                        showNotification('Failed to copy link', 'error');
                    });
            } else {
                // For other share types, just show notification
                showNotification(`Shared via ${type}`, 'success');
            }
            
            // Close modal
            modal.classList.remove('show');
            setTimeout(() => {
                modal.remove();
            }, 300);
        });
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('show');
            setTimeout(() => {
                this.remove();
            }, 300);
        }
    });
}

/**
 * Setup form actions
 */
function setupFormActions() {
    // Incident form submission
    const submitIncidentButton = document.getElementById('submitIncident');
    if (submitIncidentButton) {
        submitIncidentButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Show loading state
            this.disabled = true;
            this.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';
            
            // Simulate form submission
            setTimeout(() => {
                // Reset button
                this.disabled = false;
                this.innerHTML = 'Submit Report';
                
                // Show success message
                showNotification('Incident report submitted successfully', 'success');
                
                // Reset form
                this.closest('form').reset();
                
                // Switch to incident tracking tab
                const incidentTrackingTab = document.querySelector('[data-tab="incident-tracking"]');
                if (incidentTrackingTab) {
                    incidentTrackingTab.click();
                }
            }, 2000);
        });
    }
    
    // Add guardian button
    const addGuardianButton = document.getElementById('addGuardian');
    if (addGuardianButton) {
        addGuardianButton.addEventListener('click', function() {
            // Show add guardian modal
            showAddGuardianModal();
        });
    }
}

/**
 * Show add guardian modal
 */
function showAddGuardianModal() {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Add Authorized Guardian</h3>
                <button class="close-modal"><i class="fa-solid fa-times"></i></button>
            </div>
            <div class="modal-body">
                <form id="addGuardianForm">
                    <div class="form-group">
                        <label for="guardianName">Guardian Name</label>
                        <input type="text" id="guardianName" required>
                    </div>
                    <div class="form-group">
                        <label for="guardianRelation">Relationship to Student</label>
                        <input type="text" id="guardianRelation" required>
                    </div>
                    <div class="form-group">
                        <label for="guardianPhone">Phone Number</label>
                        <input type="tel" id="guardianPhone" required>
                    </div>
                    <div class="form-group">
                        <label for="guardianEmail">Email Address</label>
                        <input type="email" id="guardianEmail" required>
                    </div>
                    <div class="form-group">
                        <label>Verification Methods</label>
                        <div class="checkbox-group">
                            <label>
                                <input type="checkbox" checked> QR Code
                            </label>
                            <label>
                                <input type="checkbox" checked> PIN
                            </label>
                        </div>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn btn-outline" id="cancelGuardian">Cancel</button>
                        <button type="submit" class="btn btn-primary">Add Guardian</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Setup close button
    const closeButton = modal.querySelector('.close-modal');
    closeButton.addEventListener('click', () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    });
    
    // Setup cancel button
    const cancelButton = modal.querySelector('#cancelGuardian');
    cancelButton.addEventListener('click', () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    });
    
    // Setup form submission
    const form = modal.querySelector('#addGuardianForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show success message
        showNotification('Guardian added successfully', 'success');
        
        // Close modal
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('show');
            setTimeout(() => {
                this.remove();
            }, 300);
        }
    });
}

/**
 * Setup student selection
 */
function setupStudentSelection() {
    const studentSelector = document.getElementById('studentSelector');
    const viewStudentDetails = document.getElementById('viewStudentDetails');
    
    if (studentSelector && viewStudentDetails) {
        // Update QR code and PIN details when student changes
        studentSelector.addEventListener('change', function() {
            const studentId = this.value;
            const studentName = this.options[this.selectedIndex].text;
            
            if (studentId) {
                // Update student name in QR code section
                const qrStudentName = document.getElementById('qrStudentName');
                if (qrStudentName) {
                    qrStudentName.textContent = studentName.split('(')[0].trim();
                }
                
                // Simulate loading new QR code
                const qrImage = document.getElementById('qrCodeImage');
                if (qrImage) {
                    // Add random parameter to force image refresh
                    qrImage.src = `/api/placeholder/250/250?id=${studentId}&rand=${Math.random()}`;
                }
                
                // Update QR validity based on selected type
                const activeQRButton = document.querySelector('.qr-type-btn.active');
                const qrType = activeQRButton ? activeQRButton.getAttribute('data-type') : 'daily';
                updateQRCodeDisplay(qrType);
                
                // Update PIN for selected student
                const pinNumber = document.getElementById('currentPin');
                if (pinNumber) {
                    // Generate random 4-digit PIN
                    pinNumber.textContent = Math.floor(1000 + Math.random() * 9000).toString();
                }
                
                // Show success message
                showNotification(`Verification details loaded for ${studentName.split('(')[0].trim()}`, 'success');
            }
        });
        
        // View student details button
        viewStudentDetails.addEventListener('click', function() {
            const studentSelector = document.getElementById('studentSelector');
            if (studentSelector.value) {
                const studentName = studentSelector.options[studentSelector.selectedIndex].text;
                showStudentDetailsModal(studentName);
            } else {
                showNotification('Please select a student first', 'warning');
            }
        });
    }
    
    // Initialize history export button
    const exportHistoryButton = document.getElementById('exportHistory');
    if (exportHistoryButton) {
        exportHistoryButton.addEventListener('click', function() {
            showNotification('Verification history exported successfully', 'success');
        });
    }
}

/**
 * Show student details modal
 * @param {string} studentName - Name of the student
 */
function showStudentDetailsModal(studentName) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Student Details</h3>
                <button class="close-modal"><i class="fa-solid fa-times"></i></button>
            </div>
            <div class="modal-body">
                <div class="student-profile">
                    <div class="student-profile-image">
                        <img src="/api/placeholder/120/120" alt="${studentName}">
                    </div>
                    <div class="student-profile-info">
                        <h4>${studentName}</h4>
                        <p><strong>Student ID:</strong> ST-202503-${Math.floor(1000 + Math.random() * 9000)}</p>
                        <p><strong>School:</strong> Greenway Academy</p>
                        <p><strong>Transport Route:</strong> Route 107</p>
                    </div>
                </div>
                <div class="student-detail-section">
                    <h4>Transport Schedule</h4>
                    <div class="schedule-times">
                        <div class="schedule-time">
                            <div class="time-label">Morning Pickup</div>
                            <div class="time-value">7:30 AM</div>
                        </div>
                        <div class="schedule-time">
                            <div class="time-label">Afternoon Dropoff</div>
                            <div class="time-value">3:15 PM</div>
                        </div>
                    </div>
                </div>
                <div class="student-detail-section">
                    <h4>Emergency Contacts</h4>
                    <div class="contact-list">
                        <div class="contact-item">
                            <div class="contact-name">Sarah Johnson (Mother)</div>
                            <div class="contact-details">
                                <p><i class="fa-solid fa-phone"></i> +254 712 345 678</p>
                                <p><i class="fa-solid fa-envelope"></i> sarah.johnson@example.com</p>
                            </div>
                        </div>
                        <div class="contact-item">
                            <div class="contact-name">Michael Johnson (Father)</div>
                            <div class="contact-details">
                                <p><i class="fa-solid fa-phone"></i> +254 723 456 789</p>
                                <p><i class="fa-solid fa-envelope"></i> michael.johnson@example.com</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-outline">Edit Student</button>
                <button class="btn btn-primary" id="closeStudentDetails">Close</button>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Setup close button
    const closeButton = modal.querySelector('.close-modal');
    closeButton.addEventListener('click', () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    });
    
    // Setup close button in footer
    const closeStudentDetailsButton = modal.querySelector('#closeStudentDetails');
    closeStudentDetailsButton.addEventListener('click', () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('show');
            setTimeout(() => {
                this.remove();
            }, 300);
        }
    });
}

// Add CSS for notifications and modals
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
/* Notification Styles */
.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    display: flex;
    align-items: center;
    gap: 10px;
    transform: translateX(120%);
    transition: transform 0.3s ease;
    z-index: 9999;
    max-width: 350px;
}

.notification.show {
    transform: translateX(0);
}

.notification-success i {
    color: var(--success-color);
}

.notification-error i {
    color: var(--danger-color);
}

.notification-warning i {
    color: var(--warning-color);
}

.notification-info i {
    color: var(--info-color);
}

.close-notification {
    background: none;
    border: none;
    cursor: pointer;
    margin-left: auto;
    color: var(--text-medium);
}

/* Modal Styles */
.modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.3s ease, visibility 0.3s;
}

.modal.show {
    opacity: 1;
    visibility: visible;
}

.modal-content {
    background-color: white;
    border-radius: 12px;
    width: 90%;
    max-width: 600px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    transform: translateY(-20px);
    transition: transform 0.3s ease;
}

.modal.show .modal-content {
    transform: translateY(0);
}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 20px;
    border-bottom: 1px solid var(--neutral-color);
}

.modal-header h3 {
    margin: 0;
    color: var(--primary-color);
}

.close-modal {
    background: none;
    border: none;
    cursor: pointer;
    color: var(--text-medium);
    font-size: 18px;
}

.modal-body {
    padding: 20px;
    max-height: 70vh;
    overflow-y: auto;
}

.modal-footer {
    padding: 15px 20px;
    border-top: 1px solid var(--neutral-color);
    display: flex;
    justify-content: flex-end;
    gap: 10px;
}

/* Share Options */
.share-options {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 15px;
}

.share-option {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    padding: 15px;
    background-color: var(--neutral-color);
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s ease;
}

.share-option:hover {
    background-color: var(--light-primary);
}

.share-option i {
    font-size: 24px;
    color: var(--primary-color);
}

/* Student Details Modal */
.student-profile {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
}

.student-profile-image img {
    width: 120px;
    height: 120px;
    border-radius: 60px;
    object-fit: cover;
}

.student-profile-info {
    flex: 1;
}

.student-profile-info h4 {
    margin-bottom: 10px;
    font-size: 20px;
}

.student-profile-info p {
    margin-bottom: 5px;
}

.student-detail-section {
    margin-bottom: 20px;
}

.student-detail-section h4 {
    margin-bottom: 10px;
    padding-bottom: 5px;
    border-bottom: 1px solid var(--neutral-color);
}

.schedule-times {
    display: flex;
    gap: 20px;
}

.schedule-time {
    background-color: var(--neutral-color);
    padding: 10px;
    border-radius: 8px;
    flex: 1;
}

.time-label {
    font-size: 14px;
    color: var(--text-medium);
    margin-bottom: 5px;
}

.time-value {
    font-weight: 600;
    font-size: 18px;
    color: var(--primary-color);
}

.contact-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.contact-item {
    background-color: var(--neutral-color);
    padding: 10px;
    border-radius: 8px;
}

.contact-name {
    font-weight: 600;
    margin-bottom: 5px;
}

.contact-details p {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 5px;
    font-size: 14px;
}

/* Form Styles for Modal */
.checkbox-group {
    display: flex;
    gap: 20px;
}

.checkbox-group label {
    display: flex;
    align-items: center;
    gap: 5px;
    cursor: pointer;
}
`;

document.head.appendChild(dynamicStyles);