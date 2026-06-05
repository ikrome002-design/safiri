/**
 * Safiri by Citrus - Reporting & Analytics JavaScript
 * 
 * This file contains JavaScript functionality for the Reporting & Analytics page.
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ========== SIDEBAR TOGGLE ==========
    const sidebar = document.getElementById('sidebar');
    const content = document.getElementById('content');
    const toggleSidebar = document.getElementById('toggle-sidebar');
    
    toggleSidebar.addEventListener('click', function() {
        sidebar.classList.toggle('collapsed');
        content.classList.toggle('expanded');
    });
    
    // Handle responsive sidebar for smaller screens
    function handleResponsiveSidebar() {
        if (window.innerWidth <= 768) {
            sidebar.classList.add('collapsed');
            content.classList.add('expanded');
        } else if (window.innerWidth > 1200) {
            sidebar.classList.remove('collapsed');
            content.classList.remove('expanded');
        }
    }
    
    // Initial call for sidebar setup
    handleResponsiveSidebar();
    
    // Update on window resize
    window.addEventListener('resize', handleResponsiveSidebar);
    
    // ========== POPUP FUNCTIONALITY ==========
    const overlay = document.getElementById('overlay');
    
    // Notifications Popup
    const notificationTrigger = document.getElementById('notification-trigger');
    const notificationsPopup = document.getElementById('notifications-popup');
    const closeNotifications = document.getElementById('close-notifications');
    
    notificationTrigger.addEventListener('click', function() {
        notificationsPopup.style.display = 'block';
        overlay.style.display = 'block';
    });
    
    closeNotifications.addEventListener('click', function() {
        notificationsPopup.style.display = 'none';
        overlay.style.display = 'none';
    });
    
    // Mark notifications as read
    const markReadButtons = document.querySelectorAll('.mark-read');
    markReadButtons.forEach(button => {
        button.addEventListener('click', function() {
            const notificationItem = this.closest('.notification-item');
            notificationItem.classList.remove('unread');
            
            // Update notification badge count
            updateNotificationBadge();
        });
    });
    
    // Update notification badge count
    function updateNotificationBadge() {
        const unreadNotifications = document.querySelectorAll('.notification-item.unread').length;
        const badge = document.querySelector('.notification-badge');
        
        if (unreadNotifications > 0) {
            badge.style.display = 'flex';
            badge.textContent = unreadNotifications;
        } else {
            badge.style.display = 'none';
        }
    }
    
    // User Profile Popup
    const profileTrigger = document.getElementById('profile-trigger');
    const userProfilePopup = document.getElementById('user-profile-popup');
    const closeProfile = document.getElementById('close-profile');
    
    profileTrigger.addEventListener('click', function() {
        userProfilePopup.style.display = 'block';
        overlay.style.display = 'block';
    });
    
    closeProfile.addEventListener('click', function() {
        userProfilePopup.style.display = 'none';
        overlay.style.display = 'none';
    });
    
    // My Profile Section
    const myProfileLink = document.getElementById('my-profile-link');
    const myProfileSection = document.getElementById('my-profile-section');
    const closeMyProfile = document.getElementById('close-my-profile');
    
    myProfileLink.addEventListener('click', function(e) {
        e.preventDefault();
        userProfilePopup.style.display = 'none';
        myProfileSection.style.display = 'block';
    });
    
    closeMyProfile.addEventListener('click', function() {
        myProfileSection.style.display = 'none';
        overlay.style.display = 'none';
    });
    
    // Settings Section
    const settingsLink = document.getElementById('settings-link');
    const settingsSection = document.getElementById('settings-section');
    const closeSettings = document.getElementById('close-settings');
    
    settingsLink.addEventListener('click', function(e) {
        e.preventDefault();
        userProfilePopup.style.display = 'none';
        settingsSection.style.display = 'block';
    });
    
    closeSettings.addEventListener('click', function() {
        settingsSection.style.display = 'none';
        overlay.style.display = 'none';
    });
    
    // Activity History Section
    const activityHistoryLink = document.getElementById('activity-history-link');
    const activityHistorySection = document.getElementById('activity-history-section');
    const closeActivityHistory = document.getElementById('close-activity-history');
    
    activityHistoryLink.addEventListener('click', function(e) {
        e.preventDefault();
        userProfilePopup.style.display = 'none';
        activityHistorySection.style.display = 'block';
    });
    
    closeActivityHistory.addEventListener('click', function() {
        activityHistorySection.style.display = 'none';
        overlay.style.display = 'none';
    });
    
    // Subscriptions Section
    const subscriptionsLink = document.getElementById('subscriptions-link');
    const subscriptionsSection = document.getElementById('subscriptions-section');
    const closeSubscriptions = document.getElementById('close-subscriptions');
    
    subscriptionsLink.addEventListener('click', function(e) {
        e.preventDefault();
        userProfilePopup.style.display = 'none';
        subscriptionsSection.style.display = 'block';
    });
    
    closeSubscriptions.addEventListener('click', function() {
        subscriptionsSection.style.display = 'none';
        overlay.style.display = 'none';
    });
    
    // Close overlay when clicking outside popups
    overlay.addEventListener('click', function() {
        notificationsPopup.style.display = 'none';
        userProfilePopup.style.display = 'none';
        myProfileSection.style.display = 'none';
        settingsSection.style.display = 'none';
        activityHistorySection.style.display = 'none';
        subscriptionsSection.style.display = 'none';
        overlay.style.display = 'none';
    });
    
    // ========== ANALYTICS FUNCTIONALITY ==========
    
    // Time Period Selection
    const periodSelect = document.getElementById('period');
    const dateRangeContainer = document.getElementById('date-range-container');
    
    periodSelect.addEventListener('change', function() {
        if (this.value === 'custom') {
            dateRangeContainer.style.display = 'flex';
        } else {
            dateRangeContainer.style.display = 'none';
        }
    });
    
    // Transport Efficiency Reports Selection
    const efficiencyMetricSelect = document.getElementById('efficiency-metric');
    const routePerformanceContainer = document.getElementById('route-performance-container');
    const scheduleAdherenceContainer = document.getElementById('schedule-adherence-container');
    const resourceUsageContainer = document.getElementById('resource-usage-container');
    
    efficiencyMetricSelect.addEventListener('change', function() {
        // Hide all containers
        routePerformanceContainer.classList.add('hidden');
        scheduleAdherenceContainer.classList.add('hidden');
        resourceUsageContainer.classList.add('hidden');
        
        // Show selected container
        if (this.value === 'route') {
            routePerformanceContainer.classList.remove('hidden');
        } else if (this.value === 'schedule') {
            scheduleAdherenceContainer.classList.remove('hidden');
        } else if (this.value === 'resource') {
            resourceUsageContainer.classList.remove('hidden');
        }
    });
    
    // Payment Reports Selection
    const paymentReportTypeSelect = document.getElementById('payment-report-type');
    const revenueOverviewContainer = document.getElementById('revenue-overview-container');
    const outstandingBalancesContainer = document.getElementById('outstanding-balances-container');
    
    paymentReportTypeSelect.addEventListener('change', function() {
        // Hide all containers
        revenueOverviewContainer.classList.add('hidden');
        outstandingBalancesContainer.classList.add('hidden');
        
        // Show selected container
        if (this.value === 'revenue') {
            revenueOverviewContainer.classList.remove('hidden');
        } else if (this.value === 'outstanding') {
            outstandingBalancesContainer.classList.remove('hidden');
        }
    });
    
    // Safety Reports Selection
    const safetyReportTypeSelect = document.getElementById('safety-report-type');
    const incidentsContainer = document.getElementById('incidents-container');
    const checksContainer = document.getElementById('checks-container');
    const checkinContainer = document.getElementById('checkin-container');
    
    safetyReportTypeSelect.addEventListener('change', function() {
        // Hide all containers
        incidentsContainer.classList.add('hidden');
        checksContainer.classList.add('hidden');
        checkinContainer.classList.add('hidden');
        
        // Show selected container
        if (this.value === 'incidents') {
            incidentsContainer.classList.remove('hidden');
        } else if (this.value === 'checks') {
            checksContainer.classList.remove('hidden');
        } else if (this.value === 'checkin') {
            checkinContainer.classList.remove('hidden');
        }
    });
    
    // Driver Performance Selection
    const driverPerformanceMetricSelect = document.getElementById('driver-performance-metric');
    const driverRatingsContainer = document.getElementById('driver-ratings-container');
    const punctualityContainer = document.getElementById('punctuality-container');
    const safetyRecordContainer = document.getElementById('safety-record-container');
    
    driverPerformanceMetricSelect.addEventListener('change', function() {
        // Hide all containers
        driverRatingsContainer.classList.add('hidden');
        punctualityContainer.classList.add('hidden');
        safetyRecordContainer.classList.add('hidden');
        
        // Show selected container
        if (this.value === 'ratings') {
            driverRatingsContainer.classList.remove('hidden');
        } else if (this.value === 'punctuality') {
            punctualityContainer.classList.remove('hidden');
        } else if (this.value === 'safety') {
            safetyRecordContainer.classList.remove('hidden');
        }
    });
    
    // Generate Report Button
    const generateReportBtn = document.getElementById('generate-report-btn');
    
    generateReportBtn.addEventListener('click', function() {
        // Show loading state
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
        this.disabled = true;
        
        // Simulate report generation
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-sync-alt"></i> Generate Report';
            this.disabled = false;
            
            // Show success message
            alert('Report generated successfully!');
            
            // Refresh charts after generation
            initializeCharts();
        }, 2000);
    });
    
    // Export Report Button
    const exportReportBtn = document.getElementById('export-report-btn');
    
    exportReportBtn.addEventListener('click', function() {
        // Create dropdown menu for export options
        const exportOptions = document.createElement('div');
        exportOptions.className = 'export-options';
        exportOptions.innerHTML = `
            <div class="export-option" data-format="pdf">PDF</div>
            <div class="export-option" data-format="excel">Excel</div>
            <div class="export-option" data-format="csv">CSV</div>
        `;
        
        // Position the dropdown
        const buttonRect = this.getBoundingClientRect();
        exportOptions.style.position = 'absolute';
        exportOptions.style.top = buttonRect.bottom + 5 + 'px';
        exportOptions.style.left = buttonRect.left + 'px';
        exportOptions.style.backgroundColor = 'white';
        exportOptions.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        exportOptions.style.borderRadius = '4px';
        exportOptions.style.overflow = 'hidden';
        exportOptions.style.zIndex = '1000';
        
        // Style the options
        const options = exportOptions.querySelectorAll('.export-option');
        options.forEach(option => {
            option.style.padding = '10px 15px';
            option.style.cursor = 'pointer';
            option.style.transition = 'background-color 0.3s';
            
            // Hover effect
            option.addEventListener('mouseover', function() {
                this.style.backgroundColor = '#f5f5f5';
            });
            
            option.addEventListener('mouseout', function() {
                this.style.backgroundColor = 'white';
            });
            
            // Click handler
            option.addEventListener('click', function() {
                const format = this.getAttribute('data-format');
                alert(`Exporting report as ${format.toUpperCase()}...`);
                document.body.removeChild(exportOptions);
            });
        });
        
        // Add to DOM
        document.body.appendChild(exportOptions);
        
        // Close dropdown when clicking elsewhere
        document.addEventListener('click', function closeDropdown(e) {
            if (!exportOptions.contains(e.target) && e.target !== exportReportBtn) {
                if (document.body.contains(exportOptions)) {
                    document.body.removeChild(exportOptions);
                }
                document.removeEventListener('click', closeDropdown);
            }
        });
    });
    
    // ========== CHART INITIALIZATION ==========
    function initializeCharts() {
        // Set chart defaults
        Chart.defaults.color = '#666666';
        Chart.defaults.font.family = "'Inter', sans-serif";
        
        // Common colors
        const primaryColor = '#1A73E8';
        const secondaryColor = '#FFC107';
        const accentColor = '#4CAF50';
        const dangerColor = '#f44336';
        const warningColor = '#ff9800';
        const neutralColor = '#757575';
        
        // Travel Time Analysis Chart
        const travelTimeCtx = document.getElementById('travel-time-chart').getContext('2d');
        new Chart(travelTimeCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [
                    {
                        label: 'Route A',
                        data: [35, 33, 34, 32],
                        borderColor: primaryColor,
                        backgroundColor: 'rgba(26, 115, 232, 0.1)',
                        tension: 0.3,
                        fill: true
                    },
                    {
                        label: 'Route B',
                        data: [42, 45, 47, 44],
                        borderColor: secondaryColor,
                        backgroundColor: 'rgba(255, 193, 7, 0.1)',
                        tension: 0.3,
                        fill: true
                    },
                    {
                        label: 'Route C',
                        data: [28, 29, 27, 26],
                        borderColor: accentColor,
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                        tension: 0.3,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: false
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    },
                    legend: {
                        position: 'bottom'
                    }
                },
                scales: {
                    y: {
                        title: {
                            display: true,
                            text: 'Minutes'
                        },
                        min: 20
                    }
                }
            }
        });
        
        // Distance Optimization Chart
        const distanceOptimizationCtx = document.getElementById('distance-optimization-chart').getContext('2d');
        new Chart(distanceOptimizationCtx, {
            type: 'bar',
            data: {
                labels: ['Route A', 'Route B', 'Route C', 'Route D', 'Route E'],
                datasets: [
                    {
                        label: 'Current Distance (km)',
                        data: [12.5, 15.2, 9.8, 11.3, 14.7],
                        backgroundColor: primaryColor
                    },
                    {
                        label: 'Optimized Distance (km)',
                        data: [11.2, 13.9, 9.1, 10.5, 13.2],
                        backgroundColor: accentColor
                    }
                ]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Distance (km)'
                        }
                    }
                }
            }
        });
        
        // Capacity Utilization Chart
        const capacityUtilizationCtx = document.getElementById('capacity-utilization-chart').getContext('2d');
        new Chart(capacityUtilizationCtx, {
            type: 'bar',
            data: {
                labels: ['Route A', 'Route B', 'Route C', 'Route D', 'Route E'],
                datasets: [
                    {
                        label: 'Morning Capacity Utilization',
                        data: [85, 92, 78, 88, 75],
                        backgroundColor: primaryColor
                    },
                    {
                        label: 'Afternoon Capacity Utilization',
                        data: [90, 95, 80, 85, 82],
                        backgroundColor: secondaryColor
                    }
                ]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        title: {
                            display: true,
                            text: 'Utilization (%)'
                        }
                    }
                }
            }
        });
        
        // Revenue Chart
        const revenueCtx = document.getElementById('revenue-chart').getContext('2d');
        new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Revenue (KES)',
                    data: [620000, 580000, 615000, 625000, 630000, 640000, 635000, 645000, 655000, 670000, 685000, 695000],
                    borderColor: primaryColor,
                    backgroundColor: 'rgba(26, 115, 232, 0.1)',
                    fill: true,
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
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
                            text: 'KES'
                        }
                    }
                }
            }
        });
        
        // Outstanding Balances Chart
        const outstandingCtx = document.getElementById('outstanding-chart').getContext('2d');
        new Chart(outstandingCtx, {
            type: 'doughnut',
            data: {
                labels: ['Current', '1-30 Days', '31-60 Days', '60+ Days'],
                datasets: [{
                    data: [99350, 118750, 67320, 0],
                    backgroundColor: [
                        accentColor,
                        secondaryColor,
                        warningColor,
                        dangerColor
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
        
        // Incident Types Chart
        const incidentTypesCtx = document.getElementById('incident-types-chart').getContext('2d');
        new Chart(incidentTypesCtx, {
            type: 'pie',
            data: {
                labels: ['Vehicle Breakdown', 'Traffic Delays', 'Weather Related', 'Student Related', 'Other'],
                datasets: [{
                    data: [15, 45, 25, 10, 5],
                    backgroundColor: [
                        primaryColor,
                        secondaryColor,
                        warningColor,
                        accentColor,
                        neutralColor
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
        
        // Incident Frequency Chart
        const incidentFrequencyCtx = document.getElementById('incident-frequency-chart').getContext('2d');
        new Chart(incidentFrequencyCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Number of Incidents',
                    data: [8, 6, 5, 7, 6, 4, 3, 2, 4, 5, 3, 2],
                    borderColor: dangerColor,
                    backgroundColor: 'rgba(244, 67, 54, 0.1)',
                    fill: true,
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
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
                            text: 'Incidents'
                        }
                    }
                }
            }
        });
        
        // Parent Feedback Chart
        const parentFeedbackCtx = document.getElementById('parent-feedback-chart').getContext('2d');
        new Chart(parentFeedbackCtx, {
            type: 'bar',
            data: {
                labels: ['John K.', 'Grace M.', 'Daniel O.', 'Sarah O.', 'Michael W.'],
                datasets: [{
                    label: 'Average Rating (out of 5)',
                    data: [4.9, 4.8, 4.7, 4.6, 4.5],
                    backgroundColor: primaryColor
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 5,
                        title: {
                            display: true,
                            text: 'Rating'
                        }
                    }
                }
            }
        });
        
        // Improvement Areas Chart
        const improvementAreasCtx = document.getElementById('improvement-areas-chart').getContext('2d');
        new Chart(improvementAreasCtx, {
            type: 'radar',
            data: {
                labels: ['Punctuality', 'Communication', 'Driving Skill', 'Student Management', 'Route Knowledge', 'Safety Awareness'],
                datasets: [
                    {
                        label: 'Average Score',
                        data: [4.5, 4.8, 4.7, 4.6, 4.9, 4.8],
                        backgroundColor: 'rgba(26, 115, 232, 0.2)',
                        borderColor: primaryColor,
                        pointBackgroundColor: primaryColor,
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: primaryColor
                    }
                ]
            },
            options: {
                responsive: true,
                scales: {
                    r: {
                        angleLines: {
                            display: true
                        },
                        suggestedMin: 0,
                        suggestedMax: 5
                    }
                }
            }
        });
        
        // Initialize other charts as needed for the initially hidden sections
        
    }
    
    // Initialize all charts
    initializeCharts();
    
});