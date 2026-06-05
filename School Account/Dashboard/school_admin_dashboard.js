/**
 * Safiri by Citrus - School Admin Dashboard JavaScript
 * 
 * This file contains all the interactive functionality for the school admin dashboard
 * including sidebar toggling, popup management, notifications, and user profile features.
 */

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const sidebar = document.querySelector('.sidebar');
    const content = document.querySelector('.content');
    const overlay = document.getElementById('overlay');
    
    // Notification Elements
    const notificationIcon = document.getElementById('notificationIcon');
    const notificationsPopup = document.getElementById('notificationsPopup');
    const closeNotifications = document.getElementById('closeNotifications');
    const markReadButtons = document.querySelectorAll('.mark-read');
    
    // User Profile Elements
    const userProfileIcon = document.getElementById('userProfileIcon');
    const userProfilePopup = document.getElementById('userProfilePopup');
    const closeUserProfile = document.getElementById('closeUserProfile');
    
    // Profile Section Elements
    const myProfileOption = document.getElementById('myProfileOption');
    const settingsOption = document.getElementById('settingsOption');
    const activityHistoryOption = document.getElementById('activityHistoryOption');
    const subscriptionsOption = document.getElementById('subscriptionsOption');
    
    const myProfileSection = document.getElementById('myProfileSection');
    const settingsSection = document.getElementById('settingsSection');
    const activityHistorySection = document.getElementById('activityHistorySection');
    const subscriptionsSection = document.getElementById('subscriptionsSection');
    
    const closeMyProfile = document.getElementById('closeMyProfile');
    const closeSettings = document.getElementById('closeSettings');
    const closeActivityHistory = document.getElementById('closeActivityHistory');
    const closeSubscriptions = document.getElementById('closeSubscriptions');
    
    // Track Vehicle Buttons
    const trackButtons = document.querySelectorAll('.track-button');
    
    // Cancel Buttons in forms
    const cancelButtons = document.querySelectorAll('.cancel-btn');
    
    // Current open popup reference
    let currentOpenPopup = null;
    
    // Function to toggle sidebar
    function toggleSidebar() {
        sidebar.classList.toggle('collapsed');
        sidebar.classList.toggle('expanded');
        content.classList.toggle('expanded');
    }
    
    // Function to show overlay
    function showOverlay() {
        overlay.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    // Function to hide overlay
    function hideOverlay() {
        overlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    // Function to close all popups
    function closeAllPopups() {
        // Hide all popups
        notificationsPopup.style.display = 'none';
        userProfilePopup.style.display = 'none';
        myProfileSection.style.display = 'none';
        settingsSection.style.display = 'none';
        activityHistorySection.style.display = 'none';
        subscriptionsSection.style.display = 'none';
        
        // Hide overlay
        hideOverlay();
        
        // Reset current open popup
        currentOpenPopup = null;
    }
    
    // Function to toggle a specific popup
    function togglePopup(popup) {
        // If clicking on the same popup that's already open, close it
        if (currentOpenPopup === popup && popup.style.display === 'block') {
            closeAllPopups();
            return;
        }
        
        // Close any open popups
        closeAllPopups();
        
        // Show the selected popup
        popup.style.display = 'block';
        popup.style.animation = 'slideIn 0.3s forwards';
        
        // Show overlay
        showOverlay();
        
        // Update current open popup reference
        currentOpenPopup = popup;
    }
    
    // Event Listeners
    
    // Hamburger menu click
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', toggleSidebar);
    }
    
    // Notification icon click
    if (notificationIcon) {
        notificationIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            togglePopup(notificationsPopup);
        });
    }
    
    // User profile icon click
    if (userProfileIcon) {
        userProfileIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            togglePopup(userProfilePopup);
        });
    }
    
    // Close buttons
    if (closeNotifications) {
        closeNotifications.addEventListener('click', closeAllPopups);
    }
    
    if (closeUserProfile) {
        closeUserProfile.addEventListener('click', closeAllPopups);
    }
    
    if (closeMyProfile) {
        closeMyProfile.addEventListener('click', closeAllPopups);
    }
    
    if (closeSettings) {
        closeSettings.addEventListener('click', closeAllPopups);
    }
    
    if (closeActivityHistory) {
        closeActivityHistory.addEventListener('click', closeAllPopups);
    }
    
    if (closeSubscriptions) {
        closeSubscriptions.addEventListener('click', closeAllPopups);
    }
    
    // Overlay click to close popups
    overlay.addEventListener('click', closeAllPopups);
    
    // Prevent clicks inside popups from closing them
    const popups = document.querySelectorAll('.notifications-popup, .user-profile-popup, .profile-section');
    popups.forEach(popup => {
        popup.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });
    
    // Mark notification as read
    markReadButtons.forEach(button => {
        button.addEventListener('click', function() {
            const notificationItem = this.closest('.notification-item');
            if (notificationItem) {
                notificationItem.classList.remove('unread');
                
                // Update notification badge count
                updateNotificationBadge();
            }
        });
    });
    
    // Function to update notification badge
    function updateNotificationBadge() {
        const unreadNotifications = document.querySelectorAll('.notification-item.unread').length;
        const badge = document.querySelector('.notification-badge');
        
        if (badge) {
            if (unreadNotifications > 0) {
                badge.textContent = unreadNotifications;
                badge.style.display = 'flex';
            } else {
                badge.style.display = 'none';
            }
        }
    }
    
    // Profile section options
    if (myProfileOption) {
        myProfileOption.addEventListener('click', function(e) {
            e.preventDefault();
            togglePopup(myProfileSection);
        });
    }
    
    if (settingsOption) {
        settingsOption.addEventListener('click', function(e) {
            e.preventDefault();
            togglePopup(settingsSection);
        });
    }
    
    if (activityHistoryOption) {
        activityHistoryOption.addEventListener('click', function(e) {
            e.preventDefault();
            togglePopup(activityHistorySection);
        });
    }
    
    if (subscriptionsOption) {
        subscriptionsOption.addEventListener('click', function(e) {
            e.preventDefault();
            togglePopup(subscriptionsSection);
        });
    }
    
    // Track button click simulation
    trackButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.classList.contains('completed')) {
                alert('Viewing trip summary...');
            } else {
                window.location.href = 'C:/Users/nderu/Documents/Development/Product/Safiri by Citrus/Safiri by Citrus Account Users/School Account/Transport Tracking/transport_tracking.html';
            }
        });
    });
    
    // Cancel buttons in forms
    cancelButtons.forEach(button => {
        button.addEventListener('click', closeAllPopups);
    });
    
    // Form submission handling
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate form submission
            const submitButton = this.querySelector('button[type="submit"]');
            if (submitButton) {
                const originalText = submitButton.textContent;
                submitButton.textContent = 'Saving...';
                submitButton.disabled = true;
                
                // Simulate API call delay
                setTimeout(() => {
                    alert('Changes saved successfully!');
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                    closeAllPopups();
                }, 1500);
            }
        });
    });
    
    // Toggle switches
    const toggleSwitches = document.querySelectorAll('.toggle-switch input');
    toggleSwitches.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const setting = this.closest('.settings-item-header').querySelector('span').textContent;
            if (this.checked) {
                console.log(`${setting} enabled`);
            } else {
                console.log(`${setting} disabled`);
            }
        });
    });
    
    // Pagination buttons in Activity History
    const prevPageBtn = document.querySelector('.pagination-btn.prev');
    const nextPageBtn = document.querySelector('.pagination-btn.next');
    const paginationInfo = document.querySelector('.pagination-info');
    
    if (prevPageBtn && nextPageBtn && paginationInfo) {
        let currentPage = 1;
        const totalPages = 5; // Example total pages
        
        // Update pagination info text
        function updatePaginationInfo() {
            paginationInfo.textContent = `Page ${currentPage} of ${totalPages}`;
            
            // Update button states
            prevPageBtn.disabled = currentPage === 1;
            nextPageBtn.disabled = currentPage === totalPages;
        }
        
        // Previous page button
        prevPageBtn.addEventListener('click', function() {
            if (currentPage > 1) {
                currentPage--;
                updatePaginationInfo();
                // In a real application, would fetch data for the previous page here
                animatePageChange();
            }
        });
        
        // Next page button
        nextPageBtn.addEventListener('click', function() {
            if (currentPage < totalPages) {
                currentPage++;
                updatePaginationInfo();
                // In a real application, would fetch data for the next page here
                animatePageChange();
            }
        });
        
        // Animate page change
        function animatePageChange() {
            const activityList = document.querySelector('.activity-history-list');
            if (activityList) {
                activityList.style.opacity = '0';
                
                setTimeout(() => {
                    // Simulate loading new content
                    activityList.style.opacity = '1';
                }, 300);
            }
        }
    }
    
    // Activity filter functionality
    const activityTypeFilter = document.getElementById('activityType');
    const dateRangeFilter = document.getElementById('dateRange');
    
    if (activityTypeFilter && dateRangeFilter) {
        activityTypeFilter.addEventListener('change', filterActivities);
        dateRangeFilter.addEventListener('change', filterActivities);
        
        function filterActivities() {
            const activityType = activityTypeFilter.value;
            const dateRange = dateRangeFilter.value;
            
            console.log(`Filtering activities: Type=${activityType}, Date Range=${dateRange}`);
            
            // Example of how filter would be implemented with real data
            const activityItems = document.querySelectorAll('.activity-history-item');
            
            // Simulate loading state
            activityItems.forEach(item => {
                item.style.opacity = '0.5';
            });
            
            setTimeout(() => {
                // Simulate filtered results
                activityItems.forEach(item => {
                    item.style.opacity = '1';
                    
                    // In a real implementation, we would check if the item matches the filter criteria
                    // and show/hide it accordingly
                });
                
                // Update pagination
                updatePaginationInfo();
            }, 500);
        }
    }
    
    // Change plan button functionality
    const changePlanBtn = document.querySelector('.change-plan-btn');
    if (changePlanBtn) {
        changePlanBtn.addEventListener('click', function() {
            alert('This will redirect to the subscription plans page in a real implementation.');
        });
    }
    
    // Manage payment button functionality
    const managePaymentBtn = document.querySelector('.manage-payment-btn');
    if (managePaymentBtn) {
        managePaymentBtn.addEventListener('click', function() {
            alert('This will open the payment methods management page in a real implementation.');
        });
    }
    
    // Download invoice button functionality
    const downloadInvoiceBtns = document.querySelectorAll('.download-invoice-btn');
    downloadInvoiceBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const paymentDate = this.closest('.payment-history-item').querySelector('.payment-date').textContent;
            alert(`Downloading invoice for payment made on ${paymentDate}...`);
        });
    });
    
    // Responsive sidebar handling
    function handleResponsiveSidebar() {
        if (window.innerWidth <= 768) {
            sidebar.classList.add('collapsed');
            content.classList.remove('expanded');
            
            // Show hamburger menu for mobile
            if (hamburgerMenu) {
                hamburgerMenu.style.display = 'block';
            }
            
            // On smaller screens, clicking hamburger expands the full sidebar
            if (hamburgerMenu) {
                hamburgerMenu.addEventListener('click', function() {
                    sidebar.classList.toggle('expanded');
                    
                    // Show overlay when sidebar is expanded on mobile
                    if (sidebar.classList.contains('expanded')) {
                        showOverlay();
                    } else {
                        hideOverlay();
                    }
                });
            }
            
            // Close sidebar when clicking outside on mobile
            overlay.addEventListener('click', function() {
                if (sidebar.classList.contains('expanded')) {
                    sidebar.classList.remove('expanded');
                    hideOverlay();
                }
            });
        } else {
            // Reset for larger screens
            sidebar.classList.remove('collapsed', 'expanded');
            content.classList.remove('expanded');
            
            // Hide hamburger on desktop
            if (hamburgerMenu) {
                hamburgerMenu.style.display = 'none';
            }
        }
    }
    
    // Initial call for responsive sidebar
    handleResponsiveSidebar();
    
    // Update on window resize
    window.addEventListener('resize', handleResponsiveSidebar);
    
    // Simulate data loading for charts and statistics
    function initializeDashboard() {
        console.log('Dashboard initialized');
        
        // In a real implementation, this would fetch data from APIs
        // and initialize charts and statistics
        
        // Simulate loading state for all sections
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const loader = document.createElement('div');
            loader.className = 'section-loader';
            loader.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Loading data...</span>';
            
            if (!section.querySelector('.section-loader')) {
                section.appendChild(loader);
                
                // Simulate data loading
                setTimeout(() => {
                    loader.remove();
                }, 1000);
            }
        });
    }
    
    // Call dashboard initialization
    initializeDashboard();
    
    // Add event listeners for quick action buttons
    const quickActionButtons = document.querySelectorAll('.action-card');
    quickActionButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const actionName = this.querySelector('span').textContent;
            console.log(`Quick action clicked: ${actionName}`);
        });
    });
    
    // Handle form submission in settings
    const settingsForm = document.querySelector('#settingsSection .form-buttons .save-btn');
    if (settingsForm) {
        settingsForm.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Collect settings data
            const settings = {
                darkMode: document.querySelector('#settingsSection .toggle-switch input[type="checkbox"]').checked,
                language: document.querySelector('#settingsSection .language-select').value
            };
            
            console.log('Saving settings:', settings);
            
            // Simulate API call
            this.textContent = 'Saving...';
            this.disabled = true;
            
            setTimeout(() => {
                alert('Settings saved successfully!');
                this.textContent = 'Save Changes';
                this.disabled = false;
                closeAllPopups();
                
                // Apply settings (in a real app)
                if (settings.darkMode) {
                    // Apply dark mode
                    document.body.classList.add('dark-mode');
                } else {
                    document.body.classList.remove('dark-mode');
                }
            }, 1500);
        });
    }
    
    // Global search functionality (if implemented)
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                const searchTerm = this.value.trim();
                if (searchTerm) {
                    console.log(`Searching for: ${searchTerm}`);
                    alert(`Search functionality would be implemented in a real application. You searched for: ${searchTerm}`);
                }
            }
        });
    }
});