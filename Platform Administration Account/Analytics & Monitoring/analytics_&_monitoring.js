/**
 * analytics_&_monitoring.js
 * JavaScript for Safiri by Citrus Analytics & Monitoring Page
 */

// Wait for the DOM to be fully loaded before executing scripts
document.addEventListener('DOMContentLoaded', function() {
    // ====== Notifications Popup ======
    const notificationsBtn = document.getElementById('notificationsBtn');
    const notificationsPopup = document.getElementById('notificationsPopup');
    const closeNotificationsBtn = document.getElementById('closeNotificationsBtn');
    
    // Toggle notifications popup
    notificationsBtn.addEventListener('click', function(event) {
        event.stopPropagation();
        notificationsPopup.classList.toggle('active');
        
        // Close user profile popup if open
        userProfilePopup.classList.remove('active');
    });
    
    // Close notifications popup when close button is clicked
    closeNotificationsBtn.addEventListener('click', function() {
        notificationsPopup.classList.remove('active');
    });
    
    // Mark notification as read
    const markReadBtns = document.querySelectorAll('.mark-read-btn');
    markReadBtns.forEach(function(btn) {
        btn.addEventListener('click', function(event) {
            event.stopPropagation();
            const notificationItem = this.closest('.notification-item');
            notificationItem.classList.remove('unread');
            
            // Update notification badge count
            updateNotificationBadge();
        });
    });
    
    // Function to update notification badge count
    function updateNotificationBadge() {
        const unreadNotifications = document.querySelectorAll('.notification-item.unread').length;
        const notificationBadge = document.querySelector('.notification-badge');
        
        if (unreadNotifications > 0) {
            notificationBadge.textContent = unreadNotifications;
            notificationBadge.style.display = 'flex';
        } else {
            notificationBadge.style.display = 'none';
        }
    }
    
    // ====== User Profile Popup ======
    const userProfileBtn = document.getElementById('userProfileBtn');
    const userProfilePopup = document.getElementById('userProfilePopup');
    const closeProfileBtn = document.getElementById('closeProfileBtn');
    
    // Toggle user profile popup
    userProfileBtn.addEventListener('click', function(event) {
        event.stopPropagation();
        userProfilePopup.classList.toggle('active');
        
        // Close notifications popup if open
        notificationsPopup.classList.remove('active');
    });
    
    // Close user profile popup when close button is clicked
    closeProfileBtn.addEventListener('click', function() {
        userProfilePopup.classList.remove('active');
    });
    
    // Close popups when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.notifications-popup') && 
            !event.target.closest('.notifications-btn') && 
            !event.target.closest('.user-profile-popup') && 
            !event.target.closest('.user-profile-btn')) {
            notificationsPopup.classList.remove('active');
            userProfilePopup.classList.remove('active');
        }
    });
    
    // ====== Tab Switching ======
    // Main tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            // Remove active class from all tab buttons
            tabBtns.forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked tab button
            this.classList.add('active');
            
            // Get tab ID
            const tabId = this.getAttribute('data-tab');
            
            // Hide all tab contents
            tabContents.forEach(function(content) {
                content.classList.remove('active');
            });
            
            // Show selected tab content
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Sub tabs in transaction monitoring
    const subTabBtns = document.querySelectorAll('.sub-tab-btn');
    const subTabContents = document.querySelectorAll('.sub-tab-content');
    
    subTabBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            // Get the parent tab content
            const parentTab = this.closest('.tab-content');
            
            // Remove active class from all sub tab buttons in this tab
            parentTab.querySelectorAll('.sub-tab-btn').forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked sub tab button
            this.classList.add('active');
            
            // Get sub tab ID
            const subTabId = this.getAttribute('data-subtab');
            
            // Hide all sub tab contents in this tab
            parentTab.querySelectorAll('.sub-tab-content').forEach(function(content) {
                content.classList.remove('active');
            });
            
            // Show selected sub tab content
            document.getElementById(subTabId).classList.add('active');
        });
    });
    
    // ====== Chart Initialization ======
    // Active Users Chart
    const activeUsersChartCtx = document.getElementById('activeUsersChart');
    if (activeUsersChartCtx) {
        const activeUsersChart = new Chart(activeUsersChartCtx, {
            type: 'line',
            data: {
                labels: ['Oct 2024', 'Nov 2024', 'Dec 2024', 'Jan 2025', 'Feb 2025', 'Mar 2025'],
                datasets: [
                    {
                        label: 'School Admins',
                        data: [254, 286, 305, 320, 342, 358],
                        borderColor: '#1A73E8',
                        backgroundColor: 'rgba(26, 115, 232, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Parents/Students',
                        data: [1850, 2150, 2420, 2680, 2950, 3120],
                        borderColor: '#4CAF50',
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Drivers',
                        data: [120, 135, 152, 310, 345, 364],
                        borderColor: '#FFC107',
                        backgroundColor: 'rgba(255, 193, 7, 0.1)',
                        tension: 0.4,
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
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Active Users'
                        }
                    }
                },
                interaction: {
                    mode: 'nearest',
                    axis: 'x',
                    intersect: false
                }
            }
        });
    }
    
    // User Type Distribution Chart
    const userTypeChartCtx = document.getElementById('userTypeChart');
    if (userTypeChartCtx) {
        const userTypeChart = new Chart(userTypeChartCtx, {
            type: 'doughnut',
            data: {
                labels: ['School Admins', 'Parents/Students', 'Drivers'],
                datasets: [{
                    data: [358, 3120, 364],
                    backgroundColor: [
                        '#1A73E8',
                        '#4CAF50',
                        '#FFC107'
                    ],
                    borderColor: [
                        '#1A73E8',
                        '#4CAF50',
                        '#FFC107'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.label || '';
                                let value = context.raw || 0;
                                let total = context.dataset.data.reduce((a, b) => a + b, 0);
                                let percentage = Math.round((value / total) * 100);
                                return `${label}: ${value} (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
    }
    
    // User Activity by Time of Day Chart
    const activityTimeChartCtx = document.getElementById('activityTimeChart');
    if (activityTimeChartCtx) {
        const activityTimeChart = new Chart(activityTimeChartCtx, {
            type: 'bar',
            data: {
                labels: ['6AM', '8AM', '10AM', '12PM', '2PM', '4PM', '6PM', '8PM'],
                datasets: [
                    {
                        label: 'School Admins',
                        data: [45, 120, 95, 75, 110, 150, 90, 25],
                        backgroundColor: 'rgba(26, 115, 232, 0.7)',
                    },
                    {
                        label: 'Parents/Students',
                        data: [320, 640, 140, 120, 180, 580, 850, 290],
                        backgroundColor: 'rgba(76, 175, 80, 0.7)',
                    },
                    {
                        label: 'Drivers',
                        data: [180, 220, 85, 60, 70, 210, 250, 110],
                        backgroundColor: 'rgba(255, 193, 7, 0.7)',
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
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    x: {
                        stacked: false,
                    },
                    y: {
                        stacked: false,
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Active Users'
                        }
                    }
                }
            }
        });
    }
    
    // Completion Rate by School Chart
    const completionRateSchoolChartCtx = document.getElementById('completionRateSchoolChart');
    if (completionRateSchoolChartCtx) {
        const completionRateSchoolChart = new Chart(completionRateSchoolChartCtx, {
            type: 'bar',
            data: {
                labels: ['Brookside', 'Highland', 'Victory', 'Greenfield', 'Sunshine'],
                datasets: [{
                    label: 'Trip Completion Rate (%)',
                    data: [98.5, 92.8, 96.7, 97.2, 94.5],
                    backgroundColor: [
                        'rgba(76, 175, 80, 0.7)',
                        'rgba(255, 193, 7, 0.7)',
                        'rgba(76, 175, 80, 0.7)',
                        'rgba(76, 175, 80, 0.7)',
                        'rgba(255, 193, 7, 0.7)'
                    ],
                    borderColor: [
                        '#4CAF50',
                        '#FFC107',
                        '#4CAF50',
                        '#4CAF50',
                        '#FFC107'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 80,
                        max: 100,
                        title: {
                            display: true,
                            text: 'Completion Rate (%)'
                        }
                    }
                }
            }
        });
    }
    
    // Completion Rate by Region Chart
    const completionRateRegionChartCtx = document.getElementById('completionRateRegionChart');
    if (completionRateRegionChartCtx) {
        const completionRateRegionChart = new Chart(completionRateRegionChartCtx, {
            type: 'radar',
            data: {
                labels: ['Central', 'East', 'West', 'North', 'South'],
                datasets: [{
                    label: 'Completion Rate (%)',
                    data: [97.2, 93.5, 95.8, 98.1, 94.3],
                    backgroundColor: 'rgba(26, 115, 232, 0.2)',
                    borderColor: '#1A73E8',
                    borderWidth: 2,
                    pointBackgroundColor: '#1A73E8',
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    r: {
                        beginAtZero: false,
                        min: 90,
                        max: 100,
                        ticks: {
                            stepSize: 2
                        }
                    }
                }
            }
        });
    }
    
    // Traffic Pattern Chart
    const trafficPatternChartCtx = document.getElementById('trafficPatternChart');
    if (trafficPatternChartCtx) {
        const trafficPatternChart = new Chart(trafficPatternChartCtx, {
            type: 'line',
            data: {
                labels: ['6AM', '7AM', '8AM', '9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM', '4PM', '5PM', '6PM', '7PM'],
                datasets: [
                    {
                        label: 'Morning Routes',
                        data: [2, 5, 8, 7, 4, 3, 2, null, null, null, null, null, null, null],
                        borderColor: '#1A73E8',
                        backgroundColor: 'rgba(26, 115, 232, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Afternoon Routes',
                        data: [null, null, null, null, null, null, 2, 3, 4, 6, 9, 7, 4, 2],
                        borderColor: '#FFC107',
                        backgroundColor: 'rgba(255, 193, 7, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Traffic Intensity',
                        data: [1, 4, 9, 6, 4, 5, 6, 5, 4, 5, 8, 9, 7, 4],
                        borderColor: '#F44336',
                        backgroundColor: 'rgba(244, 67, 54, 0.1)',
                        borderDash: [5, 5],
                        tension: 0.4,
                        fill: false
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
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 10,
                        title: {
                            display: true,
                            text: 'Intensity (1-10)'
                        }
                    }
                }
            }
        });
    }
    
    // Resolution Metrics Chart
    const resolutionMetricsChartCtx = document.getElementById('resolutionMetricsChart');
    if (resolutionMetricsChartCtx) {
        const resolutionMetricsChart = new Chart(resolutionMetricsChartCtx, {
            type: 'line',
            data: {
                labels: ['Oct 2024', 'Nov 2024', 'Dec 2024', 'Jan 2025', 'Feb 2025', 'Mar 2025'],
                datasets: [
                    {
                        label: 'Incidents Reported',
                        data: [18, 21, 14, 19, 25, 23],
                        borderColor: '#1A73E8',
                        backgroundColor: 'rgba(26, 115, 232, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Resolved Incidents',
                        data: [16, 19, 14, 18, 23, 22],
                        borderColor: '#4CAF50',
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                        tension: 0.4,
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
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Incidents'
                        }
                    }
                }
            }
        });
    }
    
    // Response Time Chart
    const responseTimeChartCtx = document.getElementById('responseTimeChart');
    if (responseTimeChartCtx) {
        const responseTimeChart = new Chart(responseTimeChartCtx, {
            type: 'bar',
            data: {
                labels: ['High Priority', 'Medium Priority', 'Low Priority'],
                datasets: [{
                    label: 'Average Response Time (hours)',
                    data: [0.5, 1.5, 3.2],
                    backgroundColor: [
                        'rgba(244, 67, 54, 0.7)',
                        'rgba(255, 160, 0, 0.7)',
                        'rgba(33, 150, 243, 0.7)'
                    ],
                    borderColor: [
                        '#F44336',
                        '#FFA000',
                        '#2196F3'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Hours'
                        }
                    }
                }
            }
        });
    }
    
    // Resolution Rate Chart
    const resolutionRateChartCtx = document.getElementById('resolutionRateChart');
    if (resolutionRateChartCtx) {
        const resolutionRateChart = new Chart(resolutionRateChartCtx, {
            type: 'doughnut',
            data: {
                labels: ['Resolved', 'In Progress', 'Open'],
                datasets: [{
                    data: [22, 3, 1],
                    backgroundColor: [
                        '#4CAF50',
                        '#FFC107',
                        '#F44336'
                    ],
                    borderColor: [
                        '#4CAF50',
                        '#FFC107',
                        '#F44336'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.label || '';
                                let value = context.raw || 0;
                                let total = context.dataset.data.reduce((a, b) => a + b, 0);
                                let percentage = Math.round((value / total) * 100);
                                return `${label}: ${value} (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
    }
    
    // ====== Search Functionality ======
    const searchInputs = document.querySelectorAll('.search-input');
    
    searchInputs.forEach(function(input) {
        input.addEventListener('keyup', function() {
            const searchValue = this.value.toLowerCase();
            const tableRows = this.closest('.tab-content').querySelectorAll('tbody tr');
            
            tableRows.forEach(function(row) {
                const text = row.textContent.toLowerCase();
                if (text.includes(searchValue)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    });
    
    // ====== Trip Status Filter ======
    const tripStatusFilter = document.getElementById('tripStatusFilter');
    if (tripStatusFilter) {
        tripStatusFilter.addEventListener('change', function() {
            const selectedStatus = this.value.toLowerCase();
            const tableRows = this.closest('.active-trips').querySelectorAll('tbody tr');
            
            tableRows.forEach(function(row) {
                const statusCell = row.querySelector('.status-badge');
                const statusText = statusCell.textContent.toLowerCase();
                
                if (selectedStatus === 'all' || statusText.includes(selectedStatus)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }
    
    // ====== Quality Score Filter ======
    const qualityScoreFilter = document.getElementById('qualityScoreFilter');
    if (qualityScoreFilter) {
        qualityScoreFilter.addEventListener('change', function() {
            const selectedSchool = this.value;
            const tableRows = this.closest('.quality-scores').querySelectorAll('tbody tr');
            
            tableRows.forEach(function(row) {
                const schoolName = row.cells[0].textContent.toLowerCase();
                
                if (selectedSchool === 'all' || schoolName.toLowerCase().includes(selectedSchool)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }
    
    // ====== Incident Type Filter ======
    const incidentTypeFilter = document.getElementById('incidentTypeFilter');
    if (incidentTypeFilter) {
        incidentTypeFilter.addEventListener('change', function() {
            filterIncidents();
        });
    }
    
    // ====== Incident Status Filter ======
    const incidentStatusFilter = document.getElementById('incidentStatusFilter');
    if (incidentStatusFilter) {
        incidentStatusFilter.addEventListener('change', function() {
            filterIncidents();
        });
    }
    
    // ====== Incident Priority Filter ======
    const incidentPriorityFilter = document.getElementById('incidentPriorityFilter');
    if (incidentPriorityFilter) {
        incidentPriorityFilter.addEventListener('change', function() {
            filterIncidents();
        });
    }
    
    // Combined incident filtering function
    function filterIncidents() {
        // Get selected values
        const typeFilter = incidentTypeFilter ? incidentTypeFilter.value.toLowerCase() : 'all';
        const statusFilter = incidentStatusFilter ? incidentStatusFilter.value.toLowerCase() : 'all';
        const priorityFilter = incidentPriorityFilter ? incidentPriorityFilter.value.toLowerCase() : 'all';
        
        // Get table rows
        const tableRows = document.querySelector('#incident-reports').querySelectorAll('tbody tr');
        
        tableRows.forEach(function(row) {
            const typeText = row.cells[3].textContent.toLowerCase();
            const statusCell = row.querySelector('.status-badge');
            const statusText = statusCell ? statusCell.textContent.toLowerCase() : '';
            const priorityCell = row.querySelector('.priority-badge');
            const priorityText = priorityCell ? priorityCell.textContent.toLowerCase() : '';
            
            // Check if row matches all selected filters
            const typeMatch = typeFilter === 'all' || typeText.includes(typeFilter);
            const statusMatch = statusFilter === 'all' || statusText.includes(statusFilter);
            const priorityMatch = priorityFilter === 'all' || priorityText.includes(priorityFilter);
            
            // Show/hide row based on filter matches
            if (typeMatch && statusMatch && priorityMatch) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    }
    
    // ====== Verify Payment ======
    const verifyBtns = document.querySelectorAll('.icon-btn.verify');
    verifyBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            const transactionId = row.cells[0].textContent;
            
            if (confirm(`Verify payment for transaction ${transactionId}?`)) {
                alert(`Payment for transaction ${transactionId} has been verified.`);
                // Update status cell
                const statusCell = row.querySelector('.status-badge').parentNode;
                statusCell.innerHTML = '<span class="status-badge success">Verified</span>';
                
                // Remove verify button
                this.remove();
            }
        });
    });
    
    // ====== Update Last Updated Time ======
    const lastUpdatedTime = document.getElementById('lastUpdatedTime');
    if (lastUpdatedTime) {
        function updateTime() {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            lastUpdatedTime.textContent = `${hours}:${minutes}:${seconds}`;
        }
        
        // Update initially
        updateTime();
        
        // Set up refresh button
        const refreshBtn = lastUpdatedTime.closest('.refresh-controls').querySelector('.action-btn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', function() {
                updateTime();
                alert('Data refreshed successfully.');
            });
        }
    }
    
    // ====== Apply Route Optimization ======
    const optimizationBtns = document.querySelectorAll('.suggestion-item .action-btn');
    optimizationBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const suggestion = this.closest('.suggestion-item').querySelector('h6').textContent;
            
            if (confirm(`Apply optimization suggestion for ${suggestion}?`)) {
                alert(`Optimization applied to ${suggestion}. Route has been updated.`);
                this.textContent = 'Applied';
                this.disabled = true;
                this.style.backgroundColor = '#4CAF50';
            }
        });
    });
    
    // ====== Date Range Change ======
    const dateRange = document.getElementById('dateRange');
    if (dateRange) {
        dateRange.addEventListener('change', function() {
            const selectedRange = this.options[this.selectedIndex].text;
            
            // Here you would typically make an API call to fetch data for the selected date range
            // For demo purposes, we'll just show an alert
            alert(`Loading data for ${selectedRange}. Please wait...`);
            
            // Show a loading message and update the page after a short delay
            setTimeout(() => {
                alert(`Data updated for ${selectedRange}.`);
            }, 1000);
        });
    }
    
    // ====== Report Generation ======
    const reportButtons = document.querySelectorAll('.report-actions button');
    reportButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const reportType = this.innerHTML.includes('CSV') ? 'CSV' : 
                              this.innerHTML.includes('PDF') ? 'PDF' : 'Excel';
            const reportName = this.closest('.report-item').querySelector('.report-title').textContent;
            
            alert(`Generating ${reportName} in ${reportType} format. Please wait...`);
            
            setTimeout(() => {
                alert(`${reportName} has been generated successfully!`);
            }, 1500);
        });
    });
    
    // ====== Map Interaction ======
    // Since we're using a placeholder for the map in this example,
    // let's add some basic interactivity to the map controls
    const mapControls = document.querySelectorAll('.map-control-btn');
    mapControls.forEach(function(control) {
        control.addEventListener('click', function() {
            const action = this.getAttribute('title');
            alert(`Map action: ${action}`);
        });
    });
    
    const mapFilter = document.querySelector('.map-filter');
    if (mapFilter) {
        mapFilter.addEventListener('change', function() {
            const selectedSchool = this.options[this.selectedIndex].text;
            alert(`Map filtered to show buses for: ${selectedSchool}`);
        });
    }
    
    // ====== Initialize the Page ======
    // Update notification badge count on page load
    updateNotificationBadge();
    
    // Show welcome message in console
    const today = new Date();
    const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    console.log(`Analytics & Monitoring dashboard loaded. Current date: ${today.toLocaleDateString('en-US', dateOptions)}`);
});