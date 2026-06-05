/**
 * Parent Dashboard JavaScript
 * Safiri by Citrus
 */

// DOM Elements
const userProfileIcon = document.getElementById('userProfileIcon');
const profilePopup = document.getElementById('profilePopup');
const notificationIcon = document.getElementById('notificationIcon');
const notificationsPopup = document.getElementById('notificationsPopup');
const currentDateTimeEl = document.getElementById('currentDateTime');

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

/**
 * Initialize all dashboard functionality
 */
function initializeDashboard() {
    setupUserProfilePopup();
    setupNotificationsPopup();
    updateDateTime();
    initializeCharts();
    simulateTransportUpdates();
    setupEventListeners();
}

/**
 * Set up user profile popup toggle
 */
function setupUserProfilePopup() {
    if (userProfileIcon && profilePopup) {
        userProfileIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            togglePopup(profilePopup);
            
            // Close notifications popup if open
            if (notificationsPopup && notificationsPopup.classList.contains('show')) {
                notificationsPopup.classList.remove('show');
            }
        });
    }
}

/**
 * Set up notifications popup toggle
 */
function setupNotificationsPopup() {
    if (notificationIcon && notificationsPopup) {
        notificationIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            togglePopup(notificationsPopup);
            
            // Close profile popup if open
            if (profilePopup && profilePopup.classList.contains('show')) {
                profilePopup.classList.remove('show');
            }
        });
    }
}

/**
 * Toggle popup visibility
 * @param {HTMLElement} popupElement - The popup element to toggle
 */
function togglePopup(popupElement) {
    popupElement.classList.toggle('show');
}

/**
 * Close all popups when clicking outside
 */
document.addEventListener('click', function(e) {
    if (profilePopup && profilePopup.classList.contains('show') && 
        !profilePopup.contains(e.target) && !userProfileIcon.contains(e.target)) {
        profilePopup.classList.remove('show');
    }
    
    if (notificationsPopup && notificationsPopup.classList.contains('show') && 
        !notificationsPopup.contains(e.target) && !notificationIcon.contains(e.target)) {
        notificationsPopup.classList.remove('show');
    }
});

/**
 * Update date and time display
 */
function updateDateTime() {
    if (currentDateTimeEl) {
        const updateTime = () => {
            const now = new Date();
            const options = { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            };
            currentDateTimeEl.textContent = now.toLocaleString('en-US', options);
        };
        
        // Update immediately and then every minute
        updateTime();
        setInterval(updateTime, 60000);
    }
}

/**
 * Initialize any charts or data visualizations
 * This function can be expanded as needed for displaying analytics
 */
function initializeCharts() {
    // This is a placeholder for future chart implementations
    // Example: If using a charting library like Chart.js, you would initialize charts here
}

/**
 * Simulate real-time transport tracking updates
 * This is a placeholder for actual tracking integration
 */
function simulateTransportUpdates() {
    // This could be replaced with actual WebSocket or polling logic
    // for real-time transport tracking updates
    
    const etaElements = document.querySelectorAll('.transport-status .value:nth-child(2)');
    if (etaElements.length > 0) {
        // Simulate ETA updates
        setInterval(() => {
            const now = new Date();
            const minutesFromNow = Math.floor(Math.random() * 30) + 5;
            const eta = new Date(now.getTime() + minutesFromNow * 60000);
            const etaText = `${eta.getHours().toString().padStart(2, '0')}:${eta.getMinutes().toString().padStart(2, '0')} (${minutesFromNow} min)`;
            
            etaElements[0].textContent = etaText;
        }, 30000); // Update every 30 seconds
    }
}

/**
 * Setup additional event listeners for dashboard functionality
 */
function setupEventListeners() {
    // Setup notification item click handlers
    const notificationItems = document.querySelectorAll('.notification-item');
    notificationItems.forEach(item => {
        item.addEventListener('click', function() {
            this.classList.remove('unread');
            
            // Update notification count
            updateNotificationCount();
        });
    });
    
    // Setup action buttons
    setupActionButtons();
}

/**
 * Setup action buttons throughout the dashboard
 */
function setupActionButtons() {
    // Attendance management buttons
    const markAbsentBtns = document.querySelectorAll('.action-card[href*="attendance_management"]');
    markAbsentBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // In a real app, this would open the attendance page
            // For demo purposes, we could show a quick modal
            e.preventDefault();
            showQuickAbsenceModal();
        });
    });
    
    // Track now buttons
    const trackBtns = document.querySelectorAll('.btn[href*="transport_tracking"]');
    trackBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // For demo purposes, we could show a loading state
            this.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Loading...';
            
            // Reset after 2 seconds
            setTimeout(() => {
                this.innerHTML = 'Track Now';
                // In a real app, this would navigate to the tracking page
                window.location.href = this.getAttribute('href');
            }, 2000);
        });
    });
}

/**
 * Show a quick modal for marking a student absent
 */
function showQuickAbsenceModal() {
    // Create modal element
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Mark Student Absent</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <form id="absenceForm">
                    <div class="form-group">
                        <label for="student">Student</label>
                        <select id="student" required>
                            <option value="1">Sophia Doe</option>
                            <option value="2">Michael Doe</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="absenceDate">Date</label>
                        <input type="date" id="absenceDate" required>
                    </div>
                    <div class="form-group">
                        <label for="reason">Reason</label>
                        <select id="reason">
                            <option value="sick">Sick</option>
                            <option value="appointment">Medical Appointment</option>
                            <option value="family">Family Emergency</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="notes">Notes (Optional)</label>
                        <textarea id="notes"></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Submit</button>
                </form>
            </div>
        </div>
    `;
    
    // Append to body
    document.body.appendChild(modal);
    
    // Show modal
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Close button functionality
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            closeModal(modal);
        });
    }
    
    // Close modal when clicking outside content
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
    
    // Set default date to today
    const dateInput = modal.querySelector('#absenceDate');
    if (dateInput) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        dateInput.value = `${year}-${month}-${day}`;
    }
    
    // Form submission
    const form = modal.querySelector('#absenceForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const studentId = this.elements['student'].value;
            const date = this.elements['absenceDate'].value;
            const reason = this.elements['reason'].value;
            
            markStudentAbsent(studentId, date, reason);
            closeModal(modal);
            
            // Show success notification
            showNotification('Student marked as absent successfully', 'success');
        });
    }
}

/**
 * Close and remove modal
 * @param {HTMLElement} modal - The modal element to close
 */
function closeModal(modal) {
    modal.classList.remove('show');
    
    // Remove from DOM after animation
    setTimeout(() => {
        if (modal.parentElement) {
            modal.parentElement.removeChild(modal);
        }
    }, 300);
}

/**
 * Handle mark absent functionality
 * @param {string} studentId - The ID of the student to mark as absent
 * @param {string} date - The date for the absence
 * @param {string} reason - The reason for absence
 */
function markStudentAbsent(studentId, date, reason) {
    // This would be an API call in a real application
    console.log(`Marking student ${studentId} absent for ${date} due to ${reason}`);
    
    // Update UI to reflect the absence if needed
    updateAbsenceUI(studentId);
}

/**
 * Update UI to reflect a student's absence
 * @param {string} studentId - The ID of the absent student
 */
function updateAbsenceUI(studentId) {
    // This would update any relevant UI elements to show the student is absent
    const studentCards = document.querySelectorAll('.student-card');
    
    studentCards.forEach((card, index) => {
        if (index === (parseInt(studentId) - 1)) {
            // Add an absence indicator to the student card
            const indicator = document.createElement('div');
            indicator.className = 'absence-indicator';
            indicator.innerHTML = '<i class="fa-solid fa-calendar-xmark"></i> Absent Today';
            
            // Check if we already have an indicator
            if (!card.querySelector('.absence-indicator')) {
                card.appendChild(indicator);
            }
        }
    });
}

/**
 * Display notification toast
 * @param {string} message - The notification message
 * @param {string} type - The type of notification (success, error, warning, info)
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">${message}</div>
        <button class="notification-close">&times;</button>
    `;
    
    // Append to body
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        hideNotification(notification);
    }, 5000);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            hideNotification(notification);
        });
    }
}

/**
 * Hide and remove notification
 * @param {HTMLElement} notification - The notification element to hide
 */
function hideNotification(notification) {
    notification.classList.remove('show');
    
    // Remove from DOM after animation
    setTimeout(() => {
        if (notification.parentElement) {
            notification.parentElement.removeChild(notification);
        }
    }, 300);
}

/**
 * Handle QR code generation for ride verification
 * This is a placeholder for actual QR code implementation
 */
function generateRideVerificationQR() {
    // This would be replaced with actual QR code generation logic
    console.log('Generating QR code for ride verification');
}

/**
 * Update notification count badge
 */
function updateNotificationCount() {
    const badge = document.querySelector('.notification-badge');
    const unreadItems = document.querySelectorAll('.notification-item.unread');
    
    if (badge) {
        const count = unreadItems.length;
        badge.textContent = count;
        
        // Hide badge if no unread notifications
        if (count === 0) {
            badge.style.display = 'none';
        } else {
            badge.style.display = 'flex';
        }
    }
}

/**
 * Add a new notification to the notifications list
 * @param {string} message - The notification message
 * @param {string} icon - The icon class for the notification
 */
function addNewNotification(message, icon = 'fa-bell') {
    const notificationsList = document.querySelector('.notifications-list');
    
    if (notificationsList) {
        // Create new notification item
        const item = document.createElement('li');
        item.className = 'notification-item unread';
        
        // Current time
        const now = new Date();
        const timeString = 'Just now';
        
        // Set content
        item.innerHTML = `
            <div class="notification-icon"><i class="fa-solid ${icon}"></i></div>
            <div class="notification-content">
                <p>${message}</p>
                <span class="notification-time">${timeString}</span>
            </div>
        `;
        
        // Add to beginning of list
        notificationsList.insertBefore(item, notificationsList.firstChild);
        
        // Update notification count
        updateNotificationCount();
        
        // Add click handler
        item.addEventListener('click', function() {
            this.classList.remove('unread');
            updateNotificationCount();
        });
        
        // Show notification toast
        showNotification(message, 'info');
    }
}

// Simulate occasional new notifications for demo purposes
function simulateNewNotifications() {
    const notifications = [
        { message: "Bus #123 is approaching your stop", icon: "fa-bus" },
        { message: "Sophia has boarded the bus", icon: "fa-child" },
        { message: "Your invoice for April is ready to view", icon: "fa-file-invoice" },
        { message: "Driver James has sent you a message", icon: "fa-message" }
    ];
    
    // Add a random notification every 45-90 seconds
    setInterval(() => {
        const randomIndex = Math.floor(Math.random() * notifications.length);
        const notification = notifications[randomIndex];
        
        addNewNotification(notification.message, notification.icon);
    }, Math.random() * 45000 + 45000);
}

// Start simulating notifications after a delay
setTimeout(simulateNewNotifications, 10000);