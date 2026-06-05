/*
   Safiri by Citrus - Performance & History JavaScript
   Script for performance and history functionality
*/

document.addEventListener('DOMContentLoaded', function() {
    // Initialize date and time display
    updateDateTime();
    setInterval(updateDateTime, 60000); // Update every minute

    // Initialize UI elements
    initializeTabs();
    initializePopups();
    initializeTripHistory();
    initializeRatingsFeedback();
    initializePerformanceMetrics();
    initializeModals();
});

/**
 * Updates the current date and time display
 */
function updateDateTime() {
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
 * Initializes the tab navigation
 */
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Add active class to current button
            button.classList.add('active');

            // Show corresponding tab content
            const tabId = button.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

/**
 * Initializes header popups (notifications and user profile)
 */
function initializePopups() {
    // Notifications popup
    const notificationsToggle = document.getElementById('notificationsToggle');
    const notificationsPopup = document.getElementById('notificationsPopup');

    if (notificationsToggle && notificationsPopup) {
        notificationsToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            notificationsPopup.classList.toggle('active');
            // Close profile popup if open
            if (profilePopup.classList.contains('active')) {
                profilePopup.classList.remove('active');
            }
        });
    }

    // User profile popup
    const userProfileToggle = document.getElementById('userProfileToggle');
    const profilePopup = document.getElementById('profilePopup');

    if (userProfileToggle && profilePopup) {
        userProfileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            profilePopup.classList.toggle('active');
            // Close notifications popup if open
            if (notificationsPopup.classList.contains('active')) {
                notificationsPopup.classList.remove('active');
            }
        });
    }

    // Close popups when clicking elsewhere
    document.addEventListener('click', (e) => {
        if (notificationsPopup && !notificationsPopup.contains(e.target) && e.target !== notificationsToggle) {
            notificationsPopup.classList.remove('active');
        }
        if (profilePopup && !profilePopup.contains(e.target) && e.target !== userProfileToggle) {
            profilePopup.classList.remove('active');
        }
    });

    // Prevent popup closing when clicking inside popups
    if (notificationsPopup) {
        notificationsPopup.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
    if (profilePopup) {
        profilePopup.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
}

/**
 * Initializes the Trip History section
 */
function initializeTripHistory() {
    // Date Range Filter
    const tripDateFilter = document.getElementById('trip-date-filter');
    const customDateRange = document.getElementById('customDateRange');
    
    if (tripDateFilter && customDateRange) {
        tripDateFilter.addEventListener('change', () => {
            if (tripDateFilter.value === 'custom') {
                customDateRange.classList.add('active');
            } else {
                customDateRange.classList.remove('active');
            }
        });
    }

    // Apply Date Filter
    const applyDateFilter = document.getElementById('applyDateFilter');
    const dateFrom = document.getElementById('dateFrom');
    const dateTo = document.getElementById('dateTo');
    
    if (applyDateFilter && dateFrom && dateTo) {
        applyDateFilter.addEventListener('click', () => {
            // In a real app, this would filter the trips based on the date range
            console.log(`Filtering trips from ${dateFrom.value} to ${dateTo.value}`);
            alert(`Filtering trips from ${dateFrom.value} to ${dateTo.value}`);
        });
    }

    // Trip Tabs
    const tripTabs = document.querySelectorAll('.trip-tab');
    const tripTabContents = document.querySelectorAll('.trip-tab-content');

    tripTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and contents
            tripTabs.forEach(t => t.classList.remove('active'));
            tripTabContents.forEach(content => content.classList.remove('active'));

            // Add active class to current tab
            tab.classList.add('active');

            // Show corresponding content
            const tabId = tab.getAttribute('data-trip-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Trip Details Modal
    const viewTripBtns = document.querySelectorAll('.view-trip-btn');
    const tripDetailsModal = document.getElementById('tripDetailsModal');
    
    if (viewTripBtns.length && tripDetailsModal) {
        viewTripBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const tripCard = btn.closest('.trip-card');
                const tripId = tripCard.getAttribute('data-trip-id');
                
                // In a real app, this would load the trip details from a server
                console.log(`Loading trip details for ${tripId}`);
                tripDetailsModal.classList.add('active');
            });
        });
    }

    // Export Trips Button
    const exportTripsBtn = document.getElementById('exportTripsBtn');
    if (exportTripsBtn) {
        exportTripsBtn.addEventListener('click', () => {
            alert('Exporting trip records to CSV file...');
        });
    }
}

/**
 * Initializes the Ratings & Feedback section
 */
function initializeRatingsFeedback() {
    // Feedback Tabs
    const feedbackTabs = document.querySelectorAll('.feedback-tab');
    const feedbackTabContents = document.querySelectorAll('.feedback-tab-content');

    feedbackTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and contents
            feedbackTabs.forEach(t => t.classList.remove('active'));
            feedbackTabContents.forEach(content => content.classList.remove('active'));

            // Add active class to current tab
            tab.classList.add('active');

            // Show corresponding content
            const tabId = tab.getAttribute('data-feedback-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Rating Filter
    const ratingFilter = document.getElementById('rating-filter');
    if (ratingFilter) {
        ratingFilter.addEventListener('change', () => {
            // In a real app, this would filter the ratings based on the selected star rating
            console.log(`Filtering ratings by ${ratingFilter.value} stars`);
        });
    }

    // Initialize Rating History Chart
    initializeRatingHistoryChart();
}

/**
 * Initializes the Performance Metrics section
 */
function initializePerformanceMetrics() {
    // Initialize Charts
    initializePunctualityChart();
    initializeSafetyChart();
    initializeAttendanceChart();
    initializeComparisonChart();
    initializeImprovementChart();

    // Comparison Period Filter
    const comparisonPeriod = document.getElementById('comparison-period');
    if (comparisonPeriod) {
        comparisonPeriod.addEventListener('change', () => {
            // In a real app, this would update the comparison chart based on the selected period
            console.log(`Updating comparison for period: ${comparisonPeriod.value}`);
            initializeComparisonChart();
        });
    }
}

/**
 * Initializes the Rating History Chart
 */
function initializeRatingHistoryChart() {
    const ratingHistoryChart = document.getElementById('ratingHistoryChart');
    
    if (ratingHistoryChart && typeof Chart !== 'undefined') {
        const ctx = ratingHistoryChart.getContext('2d');
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
                datasets: [{
                    label: 'Rating Over Time',
                    data: [4.7, 4.8, 4.8, 4.9, 4.9, 4.9],
                    backgroundColor: 'rgba(255, 193, 7, 0.2)',
                    borderColor: 'rgba(255, 193, 7, 1)',
                    borderWidth: 2,
                    tension: 0.3,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 4.5,
                        max: 5.0,
                        ticks: {
                            stepSize: 0.1
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
}

/**
 * Initializes the Punctuality Chart
 */
function initializePunctualityChart() {
    const punctualityChart = document.getElementById('punctualityChart');
    
    if (punctualityChart && typeof Chart !== 'undefined') {
        const ctx = punctualityChart.getContext('2d');
        
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['On-Time', 'Delayed'],
                datasets: [{
                    data: [98, 2],
                    backgroundColor: [
                        'rgba(26, 115, 232, 0.8)',
                        'rgba(255, 152, 0, 0.8)'
                    ],
                    borderColor: [
                        'rgba(26, 115, 232, 1)',
                        'rgba(255, 152, 0, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
}

/**
 * Initializes the Safety Chart
 */
function initializeSafetyChart() {
    const safetyChart = document.getElementById('safetyChart');
    
    if (safetyChart && typeof Chart !== 'undefined') {
        const ctx = safetyChart.getContext('2d');
        
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Incident-Free', 'Incidents'],
                datasets: [{
                    data: [97, 3],
                    backgroundColor: [
                        'rgba(76, 175, 80, 0.8)',
                        'rgba(244, 67, 54, 0.8)'
                    ],
                    borderColor: [
                        'rgba(76, 175, 80, 1)',
                        'rgba(244, 67, 54, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
}

/**
 * Initializes the Attendance Chart
 */
function initializeAttendanceChart() {
    const attendanceChart = document.getElementById('attendanceChart');
    
    if (attendanceChart && typeof Chart !== 'undefined') {
        const ctx = attendanceChart.getContext('2d');
        
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Verified', 'Discrepancies'],
                datasets: [{
                    data: [99.5, 0.5],
                    backgroundColor: [
                        'rgba(76, 175, 80, 0.8)',
                        'rgba(255, 152, 0, 0.8)'
                    ],
                    borderColor: [
                        'rgba(76, 175, 80, 1)',
                        'rgba(255, 152, 0, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
}

/**
 * Initializes the Comparison Chart
 */
function initializeComparisonChart() {
    const comparisonChart = document.getElementById('comparisonChart');
    
    if (comparisonChart && typeof Chart !== 'undefined') {
        const ctx = comparisonChart.getContext('2d');
        
        // Get selected period
        const comparisonPeriod = document.getElementById('comparison-period');
        const period = comparisonPeriod ? comparisonPeriod.value : 'month';
        
        // Data based on period (in a real app, this would come from the server)
        let labels, yourScores, schoolAverages;
        
        if (period === 'month') {
            labels = ['Punctuality', 'Safety', 'Attendance', 'Communication', 'Overall'];
            yourScores = [98, 97, 99.5, 96, 98];
            schoolAverages = [92, 94, 95, 90, 93];
        } else if (period === 'quarter') {
            labels = ['Punctuality', 'Safety', 'Attendance', 'Communication', 'Overall'];
            yourScores = [97, 98, 99, 95, 97];
            schoolAverages = [91, 93, 94, 89, 92];
        } else { // year
            labels = ['Punctuality', 'Safety', 'Attendance', 'Communication', 'Overall'];
            yourScores = [96, 97, 98, 94, 96];
            schoolAverages = [90, 92, 93, 88, 91];
        }
        
        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Your Score',
                        data: yourScores,
                        backgroundColor: 'rgba(26, 115, 232, 0.2)',
                        borderColor: 'rgba(26, 115, 232, 1)',
                        pointBackgroundColor: 'rgba(26, 115, 232, 1)',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: 'rgba(26, 115, 232, 1)'
                    },
                    {
                        label: 'School Average',
                        data: schoolAverages,
                        backgroundColor: 'rgba(158, 158, 158, 0.2)',
                        borderColor: 'rgba(158, 158, 158, 1)',
                        pointBackgroundColor: 'rgba(158, 158, 158, 1)',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: 'rgba(158, 158, 158, 1)'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        min: 80,
                        max: 100,
                        ticks: {
                            stepSize: 5
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
}

/**
 * Initializes the Improvement Chart
 */
function initializeImprovementChart() {
    const improvementChart = document.getElementById('improvementChart');
    
    if (improvementChart && typeof Chart !== 'undefined') {
        const ctx = improvementChart.getContext('2d');
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
                datasets: [
                    {
                        label: 'Punctuality',
                        data: [94, 95, 96, 97, 98, 98],
                        borderColor: 'rgba(26, 115, 232, 1)',
                        backgroundColor: 'rgba(26, 115, 232, 0.1)',
                        tension: 0.3,
                        fill: false
                    },
                    {
                        label: 'Safety',
                        data: [92, 93, 94, 95, 96, 97],
                        borderColor: 'rgba(76, 175, 80, 1)',
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                        tension: 0.3,
                        fill: false
                    },
                    {
                        label: 'Attendance',
                        data: [97, 97.5, 98, 98.5, 99, 99.5],
                        borderColor: 'rgba(255, 193, 7, 1)',
                        backgroundColor: 'rgba(255, 193, 7, 0.1)',
                        tension: 0.3,
                        fill: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 90,
                        max: 100,
                        ticks: {
                            stepSize: 2
                        }
                    }
                },
                plugins: {
                    legend: {
                        position: 'top'
                    }
                }
            }
        });
    }
}

/**
 * Initializes the modals
 */
function initializeModals() {
    // Get all modals and close buttons
    const modals = document.querySelectorAll('.modal');
    const closeBtns = document.querySelectorAll('.close-modal');

    // Close modal functionality
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
            }
        });
    });

    // Close modal when clicking outside content
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
}

/**
 * Toggle sidebar for mobile view
 */
document.addEventListener('DOMContentLoaded', function() {
    const toggleMenu = document.querySelector('.toggle-menu');
    const sidebar = document.querySelector('.sidebar');
    
    if (toggleMenu && sidebar) {
        toggleMenu.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
});