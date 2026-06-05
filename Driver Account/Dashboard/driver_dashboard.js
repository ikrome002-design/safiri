/**
 * Safiri by Citrus - Driver Dashboard JavaScript
 * Provides interactivity for the driver dashboard functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize date and time display
    updateDateTime();
    
    // Set interval to update date and time every minute
    setInterval(updateDateTime, 60000);
    
    // User Profile Popup Toggle
    const userProfileBtn = document.getElementById('userProfileBtn');
    const profilePopup = document.getElementById('profilePopup');
    
    userProfileBtn.addEventListener('click', function(event) {
        event.stopPropagation();
        profilePopup.classList.toggle('active');
        // Close notifications popup if open
        if (notificationsPopup.classList.contains('active')) {
            notificationsPopup.classList.remove('active');
        }
    });
    
    // Notifications Popup Toggle
    const notificationsBtn = document.getElementById('notificationsBtn');
    const notificationsPopup = document.getElementById('notificationsPopup');
    
    notificationsBtn.addEventListener('click', function(event) {
        event.stopPropagation();
        notificationsPopup.classList.toggle('active');
        // Close profile popup if open
        if (profilePopup.classList.contains('active')) {
            profilePopup.classList.remove('active');
        }
    });
    
    // Close popups when clicking outside
    document.addEventListener('click', function(event) {
        if (!profilePopup.contains(event.target) && !userProfileBtn.contains(event.target)) {
            profilePopup.classList.remove('active');
        }
        
        if (!notificationsPopup.contains(event.target) && !notificationsBtn.contains(event.target)) {
            notificationsPopup.classList.remove('active');
        }
    });
    
    // Mobile menu toggle
    const toggleMenu = document.querySelector('.toggle-menu');
    const sidebar = document.querySelector('.sidebar');
    
    if (toggleMenu) {
        toggleMenu.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
    
    // Trip actions
    const startTripBtn = document.querySelector('.start-trip-btn');
    const navigateBtn = document.querySelector('.navigate-btn');
    
    if (startTripBtn) {
        startTripBtn.addEventListener('click', function() {
            alert('Starting trip. Please ensure all safety checks are complete before proceeding.');
            this.innerHTML = '<i class="fas fa-stop-circle"></i> End Trip';
            this.style.backgroundColor = '#F44336';
        });
    }
    
    if (navigateBtn) {
        navigateBtn.addEventListener('click', function() {
            alert('Opening navigation. Please ensure your device is mounted securely before driving.');
        });
    }
    
    // Student verification buttons
    const qrScanBtns = document.querySelectorAll('.qr-scan-btn');
    const pinEntryBtns = document.querySelectorAll('.pin-entry-btn');
    
    qrScanBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const studentName = this.closest('.student-item').querySelector('.student-info h4').textContent;
            alert(`Opening QR scanner for ${studentName}. Please scan the student's QR code.`);
        });
    });
    
    pinEntryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const studentName = this.closest('.student-item').querySelector('.student-info h4').textContent;
            const pin = prompt(`Enter PIN for ${studentName}:`);
            
            if (pin) {
                alert(`Verifying PIN for ${studentName}...`);
                // Simulate PIN verification (in a real app, this would call an API)
                setTimeout(() => {
                    alert(`${studentName} verified successfully!`);
                    this.closest('.student-item').style.opacity = '0.6';
                    this.closest('.verification-buttons').innerHTML = '<span style="color: #4CAF50;"><i class="fas fa-check-circle"></i> Verified</span>';
                }, 1000);
            }
        });
    });
    
    // Message reply buttons
    const replyBtns = document.querySelectorAll('.reply-btn');
    
    replyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const senderName = this.closest('.message-item').querySelector('.sender-info h4').textContent;
            alert(`Opening chat with ${senderName}`);
        });
    });
    
    // Vehicle management buttons
    const reportIssueBtn = document.querySelector('.report-issue-btn');
    const logRefuelBtn = document.querySelector('.log-refuel-btn');
    const scheduleBtn = document.querySelector('.schedule-btn');
    
    if (reportIssueBtn) {
        reportIssueBtn.addEventListener('click', function() {
            const issue = prompt('Please describe the vehicle issue:');
            if (issue) {
                alert('Issue reported successfully. A maintenance request has been created.');
            }
        });
    }
    
    if (logRefuelBtn) {
        logRefuelBtn.addEventListener('click', function() {
            const amount = prompt('Enter fuel amount (in liters):');
            if (amount) {
                const cost = prompt('Enter total cost:');
                if (cost) {
                    alert(`Refueling logged successfully: ${amount} liters at KES ${cost}`);
                    
                    // Update the fuel level indicator (in a real app, this would come from an API)
                    const fuelProgress = document.querySelector('.status-item:first-child .progress');
                    if (fuelProgress) {
                        fuelProgress.style.width = '100%';
                    }
                }
            }
        });
    }
    
    if (scheduleBtn) {
        scheduleBtn.addEventListener('click', function() {
            alert('Redirecting to maintenance scheduling page...');
        });
    }
    
    // SOS Emergency button
    const sosButton = document.querySelector('.sos-button');
    
    if (sosButton) {
        sosButton.addEventListener('click', function() {
            if (confirm('This will alert emergency services and your designated contacts. Continue?')) {
                alert('Emergency signal sent. Stay calm. Help is on the way.');
                
                // Animation to show the SOS is active
                this.classList.add('sos-active');
                this.innerHTML = '<i class="fas fa-exclamation-circle fa-spin"></i> SOS ACTIVE';
                
                // In a real app, this would trigger an API call to emergency services
            }
        });
    }
    
    // Simulate real-time updates (for demo purposes)
    simulateRealTimeUpdates();
});

/**
 * Updates the current date and time display
 */
function updateDateTime() {
    const currentDateTimeElement = document.getElementById('currentDateTime');
    if (currentDateTimeElement) {
        const now = new Date();
        
        // Format the date
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        
        const formattedDateTime = now.toLocaleDateString('en-US', options);
        currentDateTimeElement.textContent = formattedDateTime;
    }
}

/**
 * Simulates real-time updates for the dashboard
 * In a real application, this would be replaced with WebSocket connections
 * or API polling to get actual real-time data
 */
function simulateRealTimeUpdates() {
    // Simulate a new notification after 30 seconds
    setTimeout(() => {
        const notificationCount = document.querySelector('.notification-count');
        if (notificationCount) {
            const currentCount = parseInt(notificationCount.textContent);
            notificationCount.textContent = currentCount + 1;
            
            // Create a new notification element
            const newNotification = document.createElement('div');
            newNotification.className = 'notification-item unread';
            newNotification.innerHTML = `
                <div class="notification-icon"><i class="fas fa-comment"></i></div>
                <div class="notification-content">
                    <p>New message from School Admin</p>
                    <span class="notification-time">Just now</span>
                </div>
            `;
            
            // Add it to the list
            const notificationsList = document.querySelector('.notifications-list');
            if (notificationsList) {
                notificationsList.insertBefore(newNotification, notificationsList.firstChild);
            }
            
            // Show a browser notification if supported
            if (Notification && Notification.permission === "granted") {
                new Notification("Safiri by Citrus", {
                    body: "You have a new message from School Admin",
                    icon: "C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Technical Writings\\Images\\Random Logo\\logo.png"
                });
            }
        }
    }, 30000);
    
    // Simulate a student verification after 45 seconds
    setTimeout(() => {
        const studentItems = document.querySelectorAll('.student-item');
        if (studentItems.length > 0) {
            const randomStudent = studentItems[Math.floor(Math.random() * studentItems.length)];
            
            // Get the student name
            const studentName = randomStudent.querySelector('.student-info h4').textContent;
            
            // Create a toast notification
            const toast = document.createElement('div');
            toast.className = 'toast-notification';
            toast.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <span>${studentName} has been verified</span>
            `;
            
            document.body.appendChild(toast);
            
            // Show the toast
            setTimeout(() => {
                toast.classList.add('show');
            }, 100);
            
            // Hide the toast after 3 seconds
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => {
                    document.body.removeChild(toast);
                }, 300);
            }, 3000);
            
            // Update the student verification UI
            const verificationButtons = randomStudent.querySelector('.verification-buttons');
            if (verificationButtons) {
                verificationButtons.innerHTML = '<span style="color: #4CAF50;"><i class="fas fa-check-circle"></i> Verified</span>';
                randomStudent.style.opacity = '0.6';
            }
        }
    }, 45000);
    
    // Add CSS for toast notifications
    const style = document.createElement('style');
    style.textContent = `
        .toast-notification {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background-color: rgba(76, 175, 80, 0.9);
            color: white;
            padding: 12px 20px;
            border-radius: 5px;
            display: flex;
            align-items: center;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
            transform: translateY(100px);
            opacity: 0;
            transition: all 0.3s ease;
            z-index: 1000;
        }
        
        .toast-notification.show {
            transform: translateY(0);
            opacity: 1;
        }
        
        .toast-notification i {
            margin-right: 10px;
            font-size: 18px;
        }
        
        .sos-active {
            animation: sos-pulse 1s infinite alternate;
        }
        
        @keyframes sos-pulse {
            from {
                background-color: #F44336;
            }
            to {
                background-color: #D32F2F;
                transform: scale(1.05);
            }
        }
    `;
    
    document.head.appendChild(style);
    
    // Request notification permission (for browser notifications)
    if (Notification && Notification.permission !== "granted") {
        Notification.requestPermission();
    }
}

/**
 * Show a message in the chat area
 * @param {string} message - The message to display
 * @param {boolean} isOutgoing - Whether the message is from the current user
 */
function addChatMessage(message, isOutgoing = false) {
    const chat = document.querySelector('.chat-messages');
    if (!chat) return;
    
    const messageElement = document.createElement('div');
    messageElement.className = isOutgoing ? 'message outgoing' : 'message incoming';
    messageElement.textContent = message;
    
    chat.appendChild(messageElement);
    chat.scrollTop = chat.scrollHeight;
}

/**
 * Format a date object to a readable string
 * @param {Date} date - The date to format
 * @returns {string} A formatted date string
 */
function formatDate(date) {
    const options = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric'
    };
    
    return date.toLocaleDateString('en-US', options);
}

/**
 * Format a time string (HH:MM) to a 12-hour format with AM/PM
 * @param {string} timeString - Time in 24-hour format (HH:MM)
 * @returns {string} Time in 12-hour format with AM/PM
 */
function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    
    return `${hour12}:${minutes} ${ampm}`;
}