/**
 * security_&_compliance.js
 * JavaScript for the Safiri by Citrus Platform Administration Security & Compliance Page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Notifications Popup Toggle
    const notificationsBtn = document.getElementById('notificationsBtn');
    const notificationsPopup = document.getElementById('notificationsPopup');
    const closeNotificationsBtn = document.getElementById('closeNotificationsBtn');

    if (notificationsBtn && notificationsPopup && closeNotificationsBtn) {
        notificationsBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            notificationsPopup.classList.toggle('active');
            userProfilePopup.classList.remove('active'); // Close user profile popup if open
        });

        closeNotificationsBtn.addEventListener('click', function() {
            notificationsPopup.classList.remove('active');
        });
    }

    // User Profile Popup Toggle
    const userProfileBtn = document.getElementById('userProfileBtn');
    const userProfilePopup = document.getElementById('userProfilePopup');
    const closeProfileBtn = document.getElementById('closeProfileBtn');

    if (userProfileBtn && userProfilePopup && closeProfileBtn) {
        userProfileBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            userProfilePopup.classList.toggle('active');
            notificationsPopup.classList.remove('active'); // Close notifications popup if open
        });

        closeProfileBtn.addEventListener('click', function() {
            userProfilePopup.classList.remove('active');
        });
    }

    // Close popups when clicking outside
    document.addEventListener('click', function(e) {
        if (notificationsPopup && !notificationsPopup.contains(e.target) && !notificationsBtn.contains(e.target)) {
            notificationsPopup.classList.remove('active');
        }

        if (userProfilePopup && !userProfilePopup.contains(e.target) && !userProfileBtn.contains(e.target)) {
            userProfilePopup.classList.remove('active');
        }
    });

    // Mark notification as read
    const markReadBtns = document.querySelectorAll('.mark-read-btn');
    markReadBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const notificationItem = this.closest('.notification-item');
            notificationItem.classList.remove('unread');
            
            // Update notification badge count
            const notificationBadge = document.querySelector('.notification-badge');
            const unreadCount = document.querySelectorAll('.notification-item.unread').length;
            
            if (unreadCount > 0) {
                notificationBadge.textContent = unreadCount;
            } else {
                notificationBadge.style.display = 'none';
            }
        });
    });

    // Tab Navigation
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Get the parent panel of this tab button
            const panel = this.closest('.panel-content');
            
            // Remove active class from all tabs in this panel
            panel.querySelectorAll('.tab-btn').forEach(tab => {
                tab.classList.remove('active');
            });
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Get tab content ID
            const tabId = this.getAttribute('data-tab');
            
            // Hide all tab content in this panel
            panel.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Show selected tab content
            panel.querySelector(`#${tabId}`).classList.add('active');
        });
    });

    // Search functionality
    const searchInputs = document.querySelectorAll('.search-input');
    
    searchInputs.forEach(input => {
        input.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                const searchTerm = this.value.toLowerCase();
                const tabContent = this.closest('.tab-content');
                
                if (tabContent) {
                    // Get all table rows in the tab content
                    const tableRows = tabContent.querySelectorAll('.data-table tbody tr');
                    
                    tableRows.forEach(row => {
                        const text = row.textContent.toLowerCase();
                        if (text.includes(searchTerm)) {
                            row.style.display = '';
                        } else {
                            row.style.display = 'none';
                        }
                    });
                }
            }
        });
    });
    
    // Clear search on 'x' button click
    const searchBtns = document.querySelectorAll('.search-btn');
    
    searchBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.previousElementSibling;
            if (input && input.value) {
                input.value = '';
                
                // Reset table display
                const tabContent = this.closest('.tab-content');
                if (tabContent) {
                    const tableRows = tabContent.querySelectorAll('.data-table tbody tr');
                    tableRows.forEach(row => {
                        row.style.display = '';
                    });
                }
            }
        });
    });

    // Date range picker placeholder functionality
    const dateRangeBtns = document.querySelectorAll('.date-range-btn');
    
    dateRangeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // In a real implementation, this would show a date picker
            alert('Date range picker would open here. This is a placeholder for demonstration purposes.');
        });
    });

    // Action buttons in alerts
    const alertActionBtns = document.querySelectorAll('.alert-actions button');
    
    alertActionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const alertCard = this.closest('.alert-card');
            const action = this.textContent.trim();
            
            if (action.includes('Resolve')) {
                // Handle resolve action
                alert(`Alert marked as resolved. In a real implementation, this would update the alert status in the database.`);
                alertCard.style.opacity = '0.6';
            } else if (action.includes('Block IP')) {
                // Handle block IP action
                alert(`IP would be blocked. In a real implementation, this would add the IP to a block list.`);
            } else if (action.includes('Investigate')) {
                // Handle investigate action
                alert(`Investigation initiated. In a real implementation, this would create a new investigation case.`);
            } else if (action.includes('Lock Account')) {
                // Handle lock account action
                alert(`Account would be locked. In a real implementation, this would temporarily lock the user account.`);
            } else if (action.includes('Contact User')) {
                // Handle contact user action
                alert(`Contact user form would open. In a real implementation, this would open a communication form.`);
            } else if (action.includes('Terminate Session')) {
                // Handle terminate session action
                alert(`Session would be terminated. In a real implementation, this would force logout the user.`);
            }
        });
    });

    // Toggle switches in settings
    const toggleSwitches = document.querySelectorAll('.toggle-input');
    
    toggleSwitches.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const settingName = this.id;
            const isEnabled = this.checked;
            
            console.log(`Setting '${settingName}' ${isEnabled ? 'enabled' : 'disabled'}`);
            // In a real implementation, this would update the setting in the database
        });
    });

    // Report card actions
    const reportActionBtns = document.querySelectorAll('.report-actions button');
    
    reportActionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.textContent.trim();
            const reportTitle = this.closest('.report-card').querySelector('h4').textContent;
            
            if (action.includes('View')) {
                alert(`Viewing report: ${reportTitle}. In a real implementation, this would open the full report details.`);
            } else if (action.includes('Download')) {
                alert(`Downloading report: ${reportTitle}. In a real implementation, this would generate a PDF download.`);
            }
        });
    });

    // Table action buttons
    const tableActionBtns = document.querySelectorAll('.action-buttons button');
    
    tableActionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            const user = row.querySelector('.user-info span')?.textContent || 'Selected user';
            
            if (this.classList.contains('view-btn')) {
                alert(`Viewing details for: ${user}. In a real implementation, this would show a detailed view.`);
            } else if (this.classList.contains('terminate-btn')) {
                alert(`Terminating session for: ${user}. In a real implementation, this would end the user's current session.`);
            } else if (this.classList.contains('block-btn')) {
                alert(`Blocking access for IP. In a real implementation, this would add the IP to a blocklist.`);
            } else if (this.classList.contains('revert-btn')) {
                alert(`Reverting changes made by: ${user}. In a real implementation, this would undo the selected action.`);
            } else if (this.classList.contains('rollback-btn')) {
                alert(`Rolling back system change. In a real implementation, this would revert to the previous system state.`);
            } else if (this.classList.contains('fix-btn')) {
                alert(`Opening fix wizard. In a real implementation, this would guide you through resolving the issue.`);
            }
        });
    });

    // Save changes button in settings
    const saveSettingsBtn = document.querySelector('.tab-content#alert-settings .action-btn');
    
    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', function() {
            // In a real implementation, this would save all settings to the database
            alert('Settings saved successfully! In a real implementation, this would update all settings in the database.');
        });
    }

    // Recipients management
    const recipientsBtn = document.querySelector('.edit-btn');
    
    if (recipientsBtn) {
        recipientsBtn.addEventListener('click', function() {
            // In a real implementation, this would open a modal to manage recipients
            alert('Recipient management would open here. In a real implementation, this would open a modal to add or remove alert recipients.');
        });
    }

    // Initialize charts (placeholder)
    initializeCharts();
});

/**
 * Initialize charts
 * In a real implementation, this would use a charting library like Chart.js
 */
function initializeCharts() {
    // Get all chart containers
    const chartContainers = document.querySelectorAll('.summary-chart');
    
    // Add placeholder content
    chartContainers.forEach(container => {
        container.textContent = 'Chart visualization would appear here';
    });
    
    // In a real implementation, this would initialize actual charts
    // For example, using Chart.js:
    /*
    if (typeof Chart !== 'undefined') {
        // Login Activity Chart
        const loginCtx = document.getElementById('loginActivityChart');
        new Chart(loginCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Successful Logins',
                    data: [65, 59, 80, 81, 56, 55, 40],
                    borderColor: '#1A73E8',
                    fill: false
                }, {
                    label: 'Failed Attempts',
                    data: [5, 2, 3, 7, 4, 6, 10],
                    borderColor: '#F44336',
                    fill: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
        
        // And similar for other charts...
    }
    */
}

/**
 * Filter table rows
 * @param {string} tableId - The ID of the table to filter
 * @param {Object} filterValues - Object with filter values
 */
function filterTable(tableId, filterValues) {
    const table = document.getElementById(tableId);
    if (!table) return;
    
    const rows = table.querySelectorAll('tbody tr');
    
    rows.forEach(row => {
        let showRow = true;
        
        // Apply each filter
        for (const [column, value] of Object.entries(filterValues)) {
            if (!value) continue;
            
            const cellValue = row.querySelector(`td[data-column="${column}"]`)?.textContent.toLowerCase() || '';
            if (!cellValue.includes(value.toLowerCase())) {
                showRow = false;
                break;
            }
        }
        
        // Show or hide the row
        row.style.display = showRow ? '' : 'none';
    });
}