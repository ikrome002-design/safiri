/**
 * Safiri by Citrus - Communication Center JavaScript
 * 
 * This file contains all the JavaScript functionality for the
 * communication center features including message management,
 * notifications, user profile, and analytics.
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeSidebar();
    initializeNotifications();
    initializeUserProfile();
    initializeTabSwitching();
    initializeMessagingModals();
    initializeChartData();
});

/**
 * Sidebar Toggle Functionality
 */
function initializeSidebar() {
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const sidebar = document.getElementById('sidebar');
    const content = document.getElementById('content');

    if (hamburgerMenu && sidebar && content) {
        hamburgerMenu.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
            content.classList.toggle('expanded');
        });

        // Adjust sidebar for smaller screens
        function checkScreenSize() {
            if (window.innerWidth <= 768) {
                sidebar.classList.add('collapsed');
                content.classList.add('expanded');
            }
        }

        // Initial check and event listener for resize
        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
    }
}

/**
 * Notification System
 */
function initializeNotifications() {
    const notificationIcon = document.getElementById('notification-icon');
    const notificationsPopup = document.getElementById('notifications-popup');
    const closeNotifications = document.getElementById('close-notifications');
    const overlay = document.getElementById('overlay');
    const markReadButtons = document.querySelectorAll('.mark-read');

    if (notificationIcon && notificationsPopup && closeNotifications && overlay) {
        notificationIcon.addEventListener('click', function() {
            notificationsPopup.style.display = 'block';
            overlay.style.display = 'block';
        });

        closeNotifications.addEventListener('click', function() {
            notificationsPopup.style.display = 'none';
            overlay.style.display = 'none';
        });

        overlay.addEventListener('click', function() {
            notificationsPopup.style.display = 'none';
            document.getElementById('user-profile-popup').style.display = 'none';
            document.getElementById('my-profile-section').style.display = 'none';
            document.getElementById('settings-section').style.display = 'none';
            document.getElementById('activity-section').style.display = 'none';
            document.getElementById('subscriptions-section').style.display = 'none';
            overlay.style.display = 'none';
        });

        // Mark notification as read
        markReadButtons.forEach(button => {
            button.addEventListener('click', function() {
                const notificationItem = button.closest('.notification-item');
                notificationItem.classList.remove('unread');
            });
        });
    }
}

/**
 * User Profile Management
 */
function initializeUserProfile() {
    const userProfileIcon = document.getElementById('user-profile');
    const userProfilePopup = document.getElementById('user-profile-popup');
    const closeProfile = document.getElementById('close-profile');
    const overlay = document.getElementById('overlay');

    // My Profile Section
    const showMyProfile = document.getElementById('show-my-profile');
    const myProfileSection = document.getElementById('my-profile-section');
    const closeMyProfile = document.getElementById('close-my-profile');
    const cancelProfile = document.getElementById('cancel-profile');

    // Settings Section
    const showSettings = document.getElementById('show-settings');
    const settingsSection = document.getElementById('settings-section');
    const closeSettings = document.getElementById('close-settings');
    const cancelSettings = document.getElementById('cancel-settings');

    // Activity History Section
    const showActivity = document.getElementById('show-activity');
    const activitySection = document.getElementById('activity-section');
    const closeActivity = document.getElementById('close-activity');

    // Subscriptions Section
    const showSubscriptions = document.getElementById('show-subscriptions');
    const subscriptionsSection = document.getElementById('subscriptions-section');
    const closeSubscriptions = document.getElementById('close-subscriptions');

    if (userProfileIcon && userProfilePopup && closeProfile && overlay) {
        userProfileIcon.addEventListener('click', function() {
            userProfilePopup.style.display = 'block';
            overlay.style.display = 'block';
        });

        closeProfile.addEventListener('click', function() {
            userProfilePopup.style.display = 'none';
            overlay.style.display = 'none';
        });

        // My Profile
        if (showMyProfile && myProfileSection && closeMyProfile && cancelProfile) {
            showMyProfile.addEventListener('click', function() {
                userProfilePopup.style.display = 'none';
                myProfileSection.style.display = 'block';
            });

            closeMyProfile.addEventListener('click', function() {
                myProfileSection.style.display = 'none';
                overlay.style.display = 'none';
            });

            cancelProfile.addEventListener('click', function() {
                myProfileSection.style.display = 'none';
                overlay.style.display = 'none';
            });
        }

        // Settings
        if (showSettings && settingsSection && closeSettings && cancelSettings) {
            showSettings.addEventListener('click', function() {
                userProfilePopup.style.display = 'none';
                settingsSection.style.display = 'block';
            });

            closeSettings.addEventListener('click', function() {
                settingsSection.style.display = 'none';
                overlay.style.display = 'none';
            });

            cancelSettings.addEventListener('click', function() {
                settingsSection.style.display = 'none';
                overlay.style.display = 'none';
            });
        }

        // Activity History
        if (showActivity && activitySection && closeActivity) {
            showActivity.addEventListener('click', function() {
                userProfilePopup.style.display = 'none';
                activitySection.style.display = 'block';
            });

            closeActivity.addEventListener('click', function() {
                activitySection.style.display = 'none';
                overlay.style.display = 'none';
            });
        }

        // Subscriptions
        if (showSubscriptions && subscriptionsSection && closeSubscriptions) {
            showSubscriptions.addEventListener('click', function() {
                userProfilePopup.style.display = 'none';
                subscriptionsSection.style.display = 'block';
            });

            closeSubscriptions.addEventListener('click', function() {
                subscriptionsSection.style.display = 'none';
                overlay.style.display = 'none';
            });
        }
    }
}

/**
 * Tab Switching Functionality
 */
function initializeTabSwitching() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabContainer = this.closest('.conversation-tabs, .tabs');
            const tabContentContainer = tabContainer.nextElementSibling;
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs
            tabContainer.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Hide all tab content
            if (tabContentContainer.classList.contains('conversation-content')) {
                tabContentContainer.querySelectorAll('.tab-content').forEach(content => {
                    content.classList.remove('active');
                });
                
                // Show target tab content
                document.getElementById(`${targetTab}-tab`).classList.add('active');
            } else {
                tabContentContainer.querySelectorAll('.tab-content').forEach(content => {
                    content.style.display = 'none';
                });
                
                // Show target tab content
                document.getElementById(`${targetTab}-tab`).style.display = 'block';
            }
        });
    });
}

/**
 * Initialize Messaging Modals
 */
function initializeMessagingModals() {
    // Parent Message Modal
    const newParentMessage = document.getElementById('new-parent-message');
    const parentMessageModal = document.getElementById('parent-message-modal');
    const closeModalButtons = document.querySelectorAll('.close-modal, .cancel-btn');
    
    if (newParentMessage && parentMessageModal) {
        newParentMessage.addEventListener('click', function() {
            parentMessageModal.style.display = 'block';
        });
        
        closeModalButtons.forEach(button => {
            button.addEventListener('click', function() {
                const modal = button.closest('.message-modal');
                if (modal) {
                    modal.style.display = 'none';
                }
            });
        });
    }
    
    // New Driver Message
    const newDriverMessage = document.getElementById('new-driver-message');
    if (newDriverMessage) {
        newDriverMessage.addEventListener('click', function() {
            alert('Driver messaging interface would open here.');
        });
    }
    
    // Create Group Chat
    const createGroup = document.getElementById('create-group');
    if (createGroup) {
        createGroup.addEventListener('click', function() {
            alert('Group chat creation interface would open here.');
        });
    }
    
    // Send Route Update
    const sendRouteUpdate = document.getElementById('send-route-update');
    if (sendRouteUpdate) {
        sendRouteUpdate.addEventListener('click', function() {
            alert('Route update interface would open here.');
        });
    }
    
    // View Analytics
    const viewAnalytics = document.getElementById('view-analytics');
    if (viewAnalytics) {
        viewAnalytics.addEventListener('click', function() {
            alert('Communication analytics dashboard would open here.');
        });
    }
    
    // Schedule Message Toggle
    const scheduleMessage = document.getElementById('schedule-message');
    const scheduleOptions = document.querySelector('.schedule-options');
    
    if (scheduleMessage && scheduleOptions) {
        scheduleMessage.addEventListener('change', function() {
            if (this.checked) {
                scheduleOptions.style.display = 'block';
            } else {
                scheduleOptions.style.display = 'none';
            }
        });
    }
    
    // New Template Form Toggle
    const newTemplateBtn = document.querySelector('.new-template-btn');
    const newTemplateForm = document.querySelector('.new-template-form');
    
    if (newTemplateBtn && newTemplateForm) {
        newTemplateBtn.addEventListener('click', function() {
            newTemplateForm.style.display = 'block';
            this.style.display = 'none';
        });
    }
    
    // Character Counter for SMS
    const bulkMessage = document.getElementById('bulk-message');
    const charCount = document.querySelector('.message-char-count');
    
    if (bulkMessage && charCount) {
        bulkMessage.addEventListener('input', function() {
            const length = this.value.length;
            const smsCount = Math.ceil(length / 160);
            charCount.textContent = `${length}/160 characters (${smsCount} SMS)`;
        });
    }
}

/**
 * Initialize Chart Data for Message Volume
 */
function initializeChartData() {
    const ctx = document.getElementById('messageVolumeChart');
    
    if (ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [
                    {
                        label: 'Parent Messages',
                        data: [120, 150, 180, 220, 190, 210, 250, 280, 320, 350, 380, 420],
                        borderColor: '#1A73E8',
                        backgroundColor: 'rgba(26, 115, 232, 0.1)',
                        tension: 0.3,
                        fill: true
                    },
                    {
                        label: 'Driver Messages',
                        data: [80, 90, 110, 130, 120, 140, 160, 180, 200, 220, 230, 250],
                        borderColor: '#4CAF50',
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                        tension: 0.3,
                        fill: true
                    },
                    {
                        label: 'System Notifications',
                        data: [40, 50, 60, 70, 65, 80, 90, 100, 110, 120, 130, 140],
                        borderColor: '#FFC107',
                        backgroundColor: 'rgba(255, 193, 7, 0.1)',
                        tension: 0.3,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Monthly Message Volume (2025)'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Messages'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Month'
                        }
                    }
                }
            }
        });
    }
}

/**
 * Handles message templates usage
 */
document.addEventListener('DOMContentLoaded', function() {
    const useTemplateButtons = document.querySelectorAll('.btn-use-template');
    
    useTemplateButtons.forEach(button => {
        button.addEventListener('click', function() {
            const templateItem = button.closest('.template-item');
            const templateText = templateItem.querySelector('.template-preview').textContent;
            
            // If we're in a modal, set the text to the appropriate textarea
            const modal = button.closest('.message-modal');
            if (modal) {
                const activeTab = modal.querySelector('.tab-content[style="display: block"]') || modal.querySelector('.tab-content.active');
                const textarea = activeTab.querySelector('textarea');
                if (textarea) {
                    textarea.value = templateText;
                    // Hide templates tab and show the message composition tab
                    const bulkTab = modal.querySelector('.tab-btn[data-tab="bulk"]');
                    if (bulkTab) bulkTab.click();
                }
            } else {
                // If we're using a template from the dashboard, open the parent message modal
                const parentMessageModal = document.getElementById('parent-message-modal');
                if (parentMessageModal) {
                    parentMessageModal.style.display = 'block';
                    const bulkMessage = document.getElementById('bulk-message');
                    if (bulkMessage) {
                        const bulkTab = parentMessageModal.querySelector('.tab-btn[data-tab="bulk"]');
                        if (bulkTab) bulkTab.click();
                        bulkMessage.value = templateText;
                    }
                }
            }
        });
    });
});

/**
 * Handles message sending functionality
 */
document.addEventListener('DOMContentLoaded', function() {
    const sendButtons = document.querySelectorAll('.send-btn');
    
    sendButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = button.closest('.message-modal');
            if (modal) {
                const activeTab = modal.querySelector('.tab-content[style="display: block"]') || modal.querySelector('.tab-content.active');
                const textarea = activeTab.querySelector('textarea');
                
                if (textarea && textarea.value.trim() !== '') {
                    // Simulate message sending
                    const loadingText = button.innerHTML;
                    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                    button.disabled = true;
                    
                    setTimeout(() => {
                        // Reset button and close modal
                        button.innerHTML = loadingText;
                        button.disabled = false;
                        modal.style.display = 'none';
                        
                        // Show success notification
                        showNotification('Message sent successfully!', 'success');
                    }, 1500);
                } else {
                    showNotification('Please enter a message before sending.', 'error');
                }
            }
        });
    });
});

/**
 * Shows a notification toast
 * @param {string} message - The message to display
 * @param {string} type - The type of notification (success, error, warning)
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification-toast ${type}`;
    
    // Create icon based on type
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'exclamation-circle';
    if (type === 'warning') icon = 'exclamation-triangle';
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
        <button class="close-notification"><i class="fas fa-times"></i></button>
    `;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Show with animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
    
    // Close button functionality
    const closeButton = notification.querySelector('.close-notification');
    closeButton.addEventListener('click', function() {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    });
}

/**
 * Initializes conversation actions
 */
document.addEventListener('DOMContentLoaded', function() {
    const conversationItems = document.querySelectorAll('.conversation-item');
    
    conversationItems.forEach(item => {
        item.addEventListener('click', function() {
            // Get conversation details
            const name = this.querySelector('h3').textContent;
            const isGroup = this.querySelector('.group-avatar') !== null;
            const isDriver = this.querySelector('.badge-driver') !== null;
            
            // Determine which modal to open
            if (isGroup) {
                alert(`Group chat with ${name} would open here.`);
            } else if (isDriver) {
                alert(`Chat with driver ${name} would open here.`);
            } else {
                // Open parent message modal
                const parentMessageModal = document.getElementById('parent-message-modal');
                if (parentMessageModal) {
                    parentMessageModal.style.display = 'block';
                    
                    // Set the parent name in the search input
                    const searchInput = parentMessageModal.querySelector('.search-select input');
                    if (searchInput) {
                        searchInput.value = name;
                    }
                    
                    // Mark as read if unread
                    if (this.classList.contains('unread')) {
                        this.classList.remove('unread');
                    }
                }
            }
        });
    });
});

/**
 * Handles pagination in the activity history
 */
document.addEventListener('DOMContentLoaded', function() {
    const prevButton = document.querySelector('.pagination-btn.prev');
    const nextButton = document.querySelector('.pagination-btn.next');
    const paginationInfo = document.querySelector('.pagination-info');
    
    if (prevButton && nextButton && paginationInfo) {
        let currentPage = 1;
        const totalPages = 4;
        
        prevButton.addEventListener('click', function() {
            if (currentPage > 1) {
                currentPage--;
                updatePagination();
            }
        });
        
        nextButton.addEventListener('click', function() {
            if (currentPage < totalPages) {
                currentPage++;
                updatePagination();
            }
        });
        
        function updatePagination() {
            paginationInfo.textContent = `Page ${currentPage} of ${totalPages}`;
            prevButton.disabled = currentPage === 1;
            nextButton.disabled = currentPage === totalPages;
            
            // Here you would normally load new data for the activity history
            // For demo purposes, we're just updating the UI
        }
    }
});

/**
 * Initialize quick action button hover effects
 */
document.addEventListener('DOMContentLoaded', function() {
    const actionCards = document.querySelectorAll('.action-card');
    
    actionCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = 'var(--shadow-md)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'var(--shadow-sm)';
        });
    });
});

/**
 * Apply styles to notification toasts
 */
document.addEventListener('DOMContentLoaded', function() {
    // Add CSS for notification toasts
    const style = document.createElement('style');
    style.textContent = `
        .notification-toast {
            position: fixed;
            bottom: 20px;
            right: 20px;
            min-width: 300px;
            background-color: white;
            border-radius: var(--border-radius-md);
            box-shadow: var(--shadow-lg);
            padding: 1rem;
            display: flex;
            align-items: center;
            transform: translateY(100px);
            opacity: 0;
            transition: all 0.3s ease;
            z-index: 9999;
        }
        
        .notification-toast.show {
            transform: translateY(0);
            opacity: 1;
        }
        
        .notification-toast i:first-child {
            font-size: 1.25rem;
            margin-right: 0.75rem;
        }
        
        .notification-toast span {
            flex: 1;
        }
        
        .notification-toast .close-notification {
            background: none;
            border: none;
            color: var(--text-secondary);
            cursor: pointer;
            padding: 0.25rem;
        }
        
        .notification-toast.success i:first-child {
            color: var(--accent-color);
        }
        
        .notification-toast.error i:first-child {
            color: var(--danger-color);
        }
        
        .notification-toast.warning i:first-child {
            color: var(--secondary-color);
        }
        
        .notification-toast.info i:first-child {
            color: var(--primary-color);
        }
    `;
    document.head.appendChild(style);
});