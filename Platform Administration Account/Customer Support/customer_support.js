/**
 * customer_support.js
 * JavaScript for the Safiri by Citrus Customer Support Page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeNotifications();
    initializeUserProfile();
    initializeTabs();
    initializeFilters();
    initializeDataTables();
    initializeFAQs();
    initializeCharts();
});

/**
 * Notifications Popup Handler
 */
function initializeNotifications() {
    const notificationsBtn = document.getElementById('notificationsBtn');
    const notificationsPopup = document.getElementById('notificationsPopup');
    const closeNotificationsBtn = document.getElementById('closeNotificationsBtn');
    const markReadBtns = document.querySelectorAll('.mark-read-btn');
    
    if(!notificationsBtn || !notificationsPopup || !closeNotificationsBtn) return;
    
    // Show notifications popup
    notificationsBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        notificationsPopup.classList.toggle('active');
        userProfilePopup.classList.remove('active');
    });
    
    // Close notifications popup
    closeNotificationsBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        notificationsPopup.classList.remove('active');
    });
    
    // Mark notification as read
    markReadBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const notificationItem = this.closest('.notification-item');
            notificationItem.classList.remove('unread');
            
            // Update notification count
            updateNotificationCount();
        });
    });
    
    // Close popup when clicking outside
    document.addEventListener('click', function(e) {
        if (!notificationsPopup.contains(e.target) && e.target !== notificationsBtn) {
            notificationsPopup.classList.remove('active');
        }
    });
}

/**
 * Update Notification Count
 */
function updateNotificationCount() {
    const unreadNotifications = document.querySelectorAll('.notification-item.unread');
    const notificationBadge = document.querySelector('.notification-badge');
    
    if (unreadNotifications.length > 0) {
        notificationBadge.textContent = unreadNotifications.length;
        notificationBadge.style.display = 'flex';
    } else {
        notificationBadge.style.display = 'none';
    }
}

/**
 * User Profile Popup Handler
 */
function initializeUserProfile() {
    const userProfileBtn = document.getElementById('userProfileBtn');
    const userProfilePopup = document.getElementById('userProfilePopup');
    const closeProfileBtn = document.getElementById('closeProfileBtn');
    
    if(!userProfileBtn || !userProfilePopup || !closeProfileBtn) return;
    
    // Show user profile popup
    userProfileBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        userProfilePopup.classList.toggle('active');
        notificationsPopup.classList.remove('active');
    });
    
    // Close user profile popup
    closeProfileBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        userProfilePopup.classList.remove('active');
    });
    
    // Close popup when clicking outside
    document.addEventListener('click', function(e) {
        if (!userProfilePopup.contains(e.target) && e.target !== userProfileBtn) {
            userProfilePopup.classList.remove('active');
        }
    });
}

/**
 * Tabs Handler
 */
function initializeTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            const parentPanel = this.closest('.panel-content');
            
            // Update active tab button
            parentPanel.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
            
            // Show active tab content
            parentPanel.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            parentPanel.querySelector(`#${tabId}`).classList.add('active');
            
            // Initialize or refresh charts if needed
            if (tabId === 'ticket-analytics' || tabId === 'knowledge-analytics') {
                refreshCharts();
            }
        });
    });
}

/**
 * Filter Handlers
 */
function initializeFilters() {
    const filterOptions = document.querySelectorAll('.filter-option input');
    
    filterOptions.forEach(option => {
        option.addEventListener('change', function() {
            const filterType = this.id.split('-')[1]; // e.g., 'school', 'high', etc
            
            // Apply filter to data table
            filterDataTable(filterType, this.checked);
        });
    });
}

/**
 * Data Table Handlers
 */
function initializeDataTables() {
    // Search functionality
    const searchInputs = document.querySelectorAll('.search-input');
    
    searchInputs.forEach(input => {
        input.addEventListener('keyup', function() {
            const searchTerm = this.value.toLowerCase();
            const tabContent = this.closest('.tab-content');
            const tableRows = tabContent.querySelectorAll('.data-table tbody tr');
            
            tableRows.forEach(row => {
                const text = row.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    });
    
    // Pagination
    const paginationBtns = document.querySelectorAll('.pagination-btn');
    
    paginationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.classList.contains('disabled')) return;
            
            const paginationContainer = this.closest('.pagination');
            paginationContainer.querySelectorAll('.pagination-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            this.classList.add('active');
            
            // Here you would normally load the next page of data
            // For demo purposes, we'll just show a loading indicator
            const tableContainer = this.closest('.tab-content').querySelector('.data-table-container');
            tableContainer.style.opacity = '0.5';
            
            setTimeout(() => {
                tableContainer.style.opacity = '1';
            }, 500);
        });
    });
    
    // Table action buttons
    initializeTableActions();
}

/**
 * Initialize Table Action Buttons
 */
function initializeTableActions() {
    // View details button
    const viewBtns = document.querySelectorAll('.icon-btn.view-btn');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const ticketId = this.closest('tr').querySelector('td:first-child').textContent;
            alert(`Viewing details for ticket ${ticketId}`);
            // In a real app, this would open a modal or navigate to a details page
        });
    });
    
    // Assign ticket button
    const assignBtns = document.querySelectorAll('.icon-btn.assign-btn');
    assignBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const ticketId = this.closest('tr').querySelector('td:first-child').textContent;
            alert(`Assigning ticket ${ticketId} to support staff`);
            // In a real app, this would open an assignment modal
        });
    });
    
    // Chat button
    const chatBtns = document.querySelectorAll('.icon-btn.chat-btn');
    chatBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const ticketId = this.closest('tr').querySelector('td:first-child').textContent;
            alert(`Opening chat for ticket ${ticketId}`);
            // In a real app, this would open a chat window
        });
    });
    
    // Close ticket button
    const closeBtns = document.querySelectorAll('.icon-btn.close-ticket-btn');
    closeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const ticketId = this.closest('tr').querySelector('td:first-child').textContent;
            if (confirm(`Are you sure you want to close ticket ${ticketId}?`)) {
                this.closest('tr').style.opacity = '0.5';
                setTimeout(() => {
                    this.closest('tr').remove();
                }, 500);
            }
        });
    });
}

/**
 * Filter Data Table
 * @param {string} filterType - Type of filter (school, driver, parent, high, medium, low)
 * @param {boolean} isChecked - Whether the filter is checked
 */
function filterDataTable(filterType, isChecked) {
    const ticketRows = document.querySelectorAll('#manage-tickets .data-table tbody tr');
    
    ticketRows.forEach(row => {
        let userTypeCell = row.querySelector('td:nth-child(3)');
        let priorityCell = row.querySelector('td:nth-child(6)');
        let userType = userTypeCell ? userTypeCell.textContent.trim().toLowerCase() : '';
        let priorityText = priorityCell ? priorityCell.textContent.trim().toLowerCase() : '';
        
        // Determine if this row should be shown based on the filter
        let showBasedOnUserType = true;
        let showBasedOnPriority = true;
        
        // Check if this is a user type filter
        if (['school', 'driver', 'parent'].includes(filterType)) {
            if (userType.includes(filterType)) {
                showBasedOnUserType = isChecked;
            }
        }
        
        // Check if this is a priority filter
        if (['high', 'medium', 'low'].includes(filterType)) {
            if (priorityText.includes(filterType)) {
                showBasedOnPriority = isChecked;
            }
        }
        
        // Show/hide the row
        if (showBasedOnUserType && showBasedOnPriority) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

/**
 * Initialize FAQ functionality
 */
/**
 * Initialize Charts
 */
function initializeCharts() {
    // If Chart.js or other charting libraries are available, initialize charts
    if (typeof Chart !== 'undefined') {
        initializeResolutionTimeChart();
        initializeCommonIssuesChart();
        initializeResolutionMetricsChart();
        initializeMostViewedChart();
        initializeResolutionRateChart();
    } else {
        // Placeholder charts with CSS only
        createPlaceholderCharts();
    }
}

/**
 * Create placeholder charts for demo purposes
 */
function createPlaceholderCharts() {
    // Resolution Time Chart placeholder
    const resolutionTimeChart = document.getElementById('resolutionTimeChart');
    if (resolutionTimeChart) {
        resolutionTimeChart.innerHTML = createBarChartPlaceholder();
    }
    
    // Common Issues Chart placeholder
    const commonIssuesChart = document.getElementById('commonIssuesChart');
    if (commonIssuesChart) {
        commonIssuesChart.innerHTML = createPieChartPlaceholder();
    }
    
    // Resolution Metrics Chart placeholder
    const resolutionMetricsChart = document.getElementById('resolutionMetricsChart');
    if (resolutionMetricsChart) {
        resolutionMetricsChart.innerHTML = createLineChartPlaceholder();
    }
    
    // Most Viewed Chart placeholder
    const mostViewedChart = document.getElementById('mostViewedChart');
    if (mostViewedChart) {
        mostViewedChart.innerHTML = createBarChartPlaceholder();
    }
    
    // Resolution Rate Chart placeholder
    const resolutionRateChart = document.getElementById('resolutionRateChart');
    if (resolutionRateChart) {
        resolutionRateChart.innerHTML = createLineChartPlaceholder();
    }
}

/**
 * Create a bar chart placeholder
 */
function createBarChartPlaceholder() {
    return `
        <div style="width:100%; height:100%; display:flex; align-items:flex-end; justify-content:space-between; padding:10px 0;">
            <div style="width:8%; height:60%; background-color:var(--primary-blue); border-radius:var(--border-radius-sm);"></div>
            <div style="width:8%; height:75%; background-color:var(--primary-blue); border-radius:var(--border-radius-sm);"></div>
            <div style="width:8%; height:45%; background-color:var(--primary-blue); border-radius:var(--border-radius-sm);"></div>
            <div style="width:8%; height:85%; background-color:var(--primary-blue); border-radius:var(--border-radius-sm);"></div>
            <div style="width:8%; height:50%; background-color:var(--primary-blue); border-radius:var(--border-radius-sm);"></div>
            <div style="width:8%; height:65%; background-color:var(--primary-blue); border-radius:var(--border-radius-sm);"></div>
            <div style="width:8%; height:40%; background-color:var(--primary-blue); border-radius:var(--border-radius-sm);"></div>
            <div style="width:8%; height:70%; background-color:var(--primary-blue); border-radius:var(--border-radius-sm);"></div>
        </div>
    `;
}

/**
 * Create a pie chart placeholder
 */
function createPieChartPlaceholder() {
    return `
        <div style="width:100%; height:100%; display:flex; justify-content:center; align-items:center;">
            <div style="width:160px; height:160px; border-radius:50%; background:conic-gradient(
                var(--primary-blue) 0% 38%,
                var(--secondary-yellow) 38% 62%,
                var(--accent-green) 62% 78%,
                var(--status-info) 78% 91%,
                var(--status-inactive) 91% 100%
            );"></div>
        </div>
    `;
}

/**
 * Create a line chart placeholder
 */
function createLineChartPlaceholder() {
    return `
        <div style="width:100%; height:100%; display:flex; align-items:center; justify-content:space-between; padding:10px 0; position:relative;">
            <svg width="100%" height="100%" viewBox="0 0 300 100" preserveAspectRatio="none">
                <polyline points="0,80 50,60 100,70 150,40 200,30 250,50 300,20" 
                    style="fill:none; stroke:var(--primary-blue); stroke-width:2;" />
                <polyline points="0,90 50,85 100,80 150,75 200,65 250,70 300,60" 
                    style="fill:none; stroke:var(--secondary-yellow); stroke-width:2;" />
            </svg>
        </div>
    `;
}

/**
 * Refresh charts if the tab is changed
 */
function refreshCharts() {
    // This function would reinitialize charts
    // For demo purposes, we'll just recreate placeholder charts
    createPlaceholderCharts();
}

/**
 * Initialize FAQs
 */
function initializeFAQs() {
    // Category selection
    const categoryItems = document.querySelectorAll('.category-item');
    
    categoryItems.forEach(item => {
        item.addEventListener('click', function() {
            // Update active category
            document.querySelectorAll('.category-item').forEach(cat => {
                cat.classList.remove('active');
            });
            this.classList.add('active');
            
            // In a real app, this would filter the FAQ list
            const categoryName = this.querySelector('.category-name').textContent;
            const faqItems = document.querySelectorAll('.faq-item');
            
            if (categoryName === 'All Categories') {
                faqItems.forEach(faq => {
                    faq.style.display = 'block';
                });
            } else {
                faqItems.forEach(faq => {
                    const faqCategory = faq.querySelector('.faq-category').textContent;
                    if (faqCategory === categoryName) {
                        faq.style.display = 'block';
                    } else {
                        faq.style.display = 'none';
                    }
                });
            }
        });
    });
    
    // FAQ accordion functionality
    const faqHeaders = document.querySelectorAll('.faq-header');
    
    faqHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const faqItem = this.closest('.faq-item');
            const faqContent = faqItem.querySelector('.faq-content');
            
            // Toggle visibility
            if (faqContent.style.display === 'none' || faqContent.style.display === '') {
                faqContent.style.display = 'block';
            } else {
                faqContent.style.display = 'none';
            }
        });
    });
    
    // FAQ edit button
    const editFaqBtns = document.querySelectorAll('.faq-actions .edit-btn');
    
    editFaqBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const faqItem = this.closest('.faq-item');
            const faqTitle = faqItem.querySelector('.faq-title').textContent;
            alert(`Editing FAQ: ${faqTitle}`);
            // In a real app, this would open an edit modal
        });
    });
    
    // FAQ delete button
    const deleteFaqBtns = document.querySelectorAll('.faq-actions .delete-btn');
    
    deleteFaqBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const faqItem = this.closest('.faq-item');
            const faqTitle = faqItem.querySelector('.faq-title').textContent;
            
            if (confirm(`Are you sure you want to delete the FAQ: "${faqTitle}"?`)) {
                faqItem.style.opacity = '0.5';
                setTimeout(() => {
                    faqItem.remove();
                }, 500);
            }
        });
    });
}