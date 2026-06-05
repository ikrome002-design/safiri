/**
 * Safiri by Citrus - Master Admin Dashboard JavaScript
 * This file handles all the dynamic functionality of the admin dashboard
 */

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // ===== Initialize Dashboard Charts =====
    initializeCharts();
    
    // ===== Toggle Notifications Popup =====
    const notificationsBtn = document.getElementById('notificationsBtn');
    const notificationsPopup = document.getElementById('notificationsPopup');
    const closeNotificationsBtn = document.getElementById('closeNotificationsBtn');
    
    notificationsBtn.addEventListener('click', function() {
        togglePopup(notificationsPopup);
    });
    
    closeNotificationsBtn.addEventListener('click', function() {
        closePopup(notificationsPopup);
    });
    
    // ===== Toggle User Profile Popup =====
    const userProfileBtn = document.getElementById('userProfileBtn');
    const userProfilePopup = document.getElementById('userProfilePopup');
    const closeProfileBtn = document.getElementById('closeProfileBtn');
    
    userProfileBtn.addEventListener('click', function() {
        togglePopup(userProfilePopup);
    });
    
    closeProfileBtn.addEventListener('click', function() {
        closePopup(userProfilePopup);
    });
    
    // ===== Overlay click to close popups =====
    const overlay = document.getElementById('overlay');
    
    overlay.addEventListener('click', function() {
        closeAllPopups();
    });
    
    // ===== Notification Read/Unread Toggle =====
    const markReadBtns = document.querySelectorAll('.mark-read-btn');
    
    markReadBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const notificationItem = this.closest('.notification-item');
            notificationItem.classList.toggle('unread');
            updateNotificationBadge();
        });
    });
    
    // ===== Mark All Notifications as Read =====
    const markAllReadBtn = document.querySelector('.mark-all-read-btn');
    
    markAllReadBtn.addEventListener('click', function() {
        const unreadNotifications = document.querySelectorAll('.notification-item.unread');
        unreadNotifications.forEach(function(notification) {
            notification.classList.remove('unread');
        });
        updateNotificationBadge();
    });
    
    // ===== Approval Actions =====
    const approvalBtns = document.querySelectorAll('.approve-btn, .reject-btn, .details-btn');
    
    approvalBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const action = this.classList.contains('approve-btn') ? 'approve' : 
                           this.classList.contains('reject-btn') ? 'reject' : 'view details';
            const schoolName = this.closest('.approval-item').querySelector('h4').textContent;
            
            // For demo purposes, we're just showing an alert
            alert(`Action: ${action} for ${schoolName}`);
            
            if (action !== 'view details') {
                // Remove the approval item from the list (in a real app, this would update the database)
                this.closest('.approval-item').remove();
            }
        });
    });
});

/**
 * Toggle popup visibility
 * @param {HTMLElement} popup - The popup element to toggle
 */
function togglePopup(popup) {
    // Close all other popups first
    closeAllPopups();
    
    // Toggle the current popup
    popup.style.display = popup.style.display === 'block' ? 'none' : 'block';
    document.getElementById('overlay').style.display = popup.style.display === 'block' ? 'block' : 'none';
}

/**
 * Close a specific popup
 * @param {HTMLElement} popup - The popup element to close
 */
function closePopup(popup) {
    popup.style.display = 'none';
    document.getElementById('overlay').style.display = 'none';
}

/**
 * Close all popups
 */
function closeAllPopups() {
    document.getElementById('notificationsPopup').style.display = 'none';
    document.getElementById('userProfilePopup').style.display = 'none';
    document.getElementById('overlay').style.display = 'none';
}

/**
 * Update the notification badge count
 */
function updateNotificationBadge() {
    const unreadCount = document.querySelectorAll('.notification-item.unread').length;
    const badge = document.querySelector('.notification-badge');
    
    badge.textContent = unreadCount;
    badge.style.display = unreadCount > 0 ? 'flex' : 'none';
}

/**
 * Initialize dashboard charts using Chart.js
 */
function initializeCharts() {
    // ===== Revenue Overview Chart =====
    const revenueChartCtx = document.getElementById('revenueChart').getContext('2d');
    const revenueChart = new Chart(revenueChartCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Platform Revenue (KSh)',
                data: [320000, 380000, 375000, 405000, 480000, 510000, 550000, 590000, 620000, 670000, 750000, 820000],
                borderColor: '#1A73E8',
                backgroundColor: 'rgba(26, 115, 232, 0.1)',
                borderWidth: 2,
                tension: 0.3,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            if (context.parsed.y !== null) {
                                label += new Intl.NumberFormat('en-KE', {
                                    style: 'currency',
                                    currency: 'KES',
                                    minimumFractionDigits: 0
                                }).format(context.parsed.y);
                            }
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'KSh ' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
    
    // ===== User Growth Chart =====
    const userGrowthChartCtx = document.getElementById('userGrowthChart').getContext('2d');
    const userGrowthChart = new Chart(userGrowthChartCtx, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'New Users',
                data: [520, 610, 750, 810, 860, 950, 1020, 1150, 1240, 1320, 1450, 1550],
                backgroundColor: 'rgba(76, 175, 80, 0.8)'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
    
    // ===== Trip Completion Chart =====
    const tripCompletionChartCtx = document.getElementById('tripCompletionChart').getContext('2d');
    const tripCompletionChart = new Chart(tripCompletionChartCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Trip Completion Rate (%)',
                data: [92.5, 93.1, 92.8, 93.5, 94.2, 95.0, 94.8, 95.3, 95.7, 96.1, 96.5, 96.8],
                borderColor: '#FFC107',
                backgroundColor: 'rgba(255, 193, 7, 0.1)',
                borderWidth: 2,
                tension: 0.2,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 90,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
    
    // ===== School Distribution Chart =====
    const schoolDistributionChartCtx = document.getElementById('schoolDistributionChart').getContext('2d');
    const schoolDistributionChart = new Chart(schoolDistributionChartCtx, {
        type: 'doughnut',
        data: {
            labels: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Other Counties'],
            datasets: [{
                data: [78, 32, 18, 14, 10],
                backgroundColor: [
                    '#1A73E8',
                    '#4CAF50',
                    '#FFC107',
                    '#F44336',
                    '#9E9E9E'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'right',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value} schools (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

/**
 * Add event listener for window resize to handle responsive adjustments
 */
window.addEventListener('resize', function() {
    // Adjust navigation for small screens
    const navList = document.querySelector('.nav-list');
    const header = document.querySelector('.main-header');
    
    if (window.innerWidth < 992) {
        navList.style.width = (header.offsetWidth - 40) + 'px'; // 40px for padding
    } else {
        navList.style.width = 'auto';
    }
});

/**
 * Simulate real-time updates (for demo purposes)
 * In a real application, this would be replaced with WebSocket connections
 * or periodic API calls to get updated data from the server
 */
setInterval(function() {
    // Randomly update one of the stat cards
    const statCards = document.querySelectorAll('.stat-card');
    const randomCard = statCards[Math.floor(Math.random() * statCards.length)];
    const statNumber = randomCard.querySelector('.stat-number');
    
    // Get current value
    let currentValue = statNumber.textContent;
    
    // For currency format (KSh X.XM)
    if (currentValue.includes('KSh')) {
        // Extract the number value
        const matches = currentValue.match(/KSh\s(\d+\.?\d*)M/);
        if (matches && matches[1]) {
            let value = parseFloat(matches[1]);
            // Add a small random change
            value += (Math.random() * 0.2 - 0.1).toFixed(1);
            value = Math.max(0, value).toFixed(1);
            statNumber.textContent = `KSh ${value}M`;
        }
    } 
    // For regular numbers
    else {
        // Remove commas and convert to number
        let value = parseInt(currentValue.replace(/,/g, ''));
        // Add a small random change (between -1% and +2%)
        const changePercent = (Math.random() * 3 - 1) / 100;
        value = Math.floor(value * (1 + changePercent));
        // Format with commas
        statNumber.textContent = value.toLocaleString();
    }
    
    // Flash effect to highlight the change
    randomCard.style.transition = 'background-color 0.3s ease';
    randomCard.style.backgroundColor = 'rgba(26, 115, 232, 0.05)';
    setTimeout(function() {
        randomCard.style.backgroundColor = 'var(--bg-light)';
    }, 500);
    
}, 10000); // Update every 10 seconds