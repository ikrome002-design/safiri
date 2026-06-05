/**
 * Safiri by Citrus - Earnings & Payments JavaScript
 * Main functionality for the earnings and payments page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Update current date and time
    updateDateTime();
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Initialize earnings chart
    initializeEarningsChart();
});

/**
 * Updates the current date and time display
 */
function updateDateTime() {
    const currentDateTimeElement = document.getElementById('currentDateTime');
    const now = new Date();
    
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    
    currentDateTimeElement.textContent = now.toLocaleDateString('en-US', options);
    
    // Update every minute
    setTimeout(updateDateTime, 60000);
}

/**
 * Initialize all event listeners for the page
 */
function initializeEventListeners() {
    // Toggle notifications popup
    const notificationsToggle = document.getElementById('notificationsToggle');
    const notificationsPopup = document.getElementById('notificationsPopup');
    const profilePopup = document.getElementById('profilePopup');
    
    if (notificationsToggle && notificationsPopup) {
        notificationsToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            notificationsPopup.classList.toggle('active');
            // Close profile popup if open
            if (profilePopup && profilePopup.classList.contains('active')) {
                profilePopup.classList.remove('active');
            }
        });
    }
    
    // Toggle user profile popup
    const userProfileToggle = document.getElementById('userProfileToggle');
    
    if (userProfileToggle && profilePopup) {
        userProfileToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            profilePopup.classList.toggle('active');
            // Close notifications popup if open
            if (notificationsPopup && notificationsPopup.classList.contains('active')) {
                notificationsPopup.classList.remove('active');
            }
        });
    }
    
    // Close popups when clicking outside
    document.addEventListener('click', function(e) {
        if (notificationsPopup && !notificationsPopup.contains(e.target) && !notificationsToggle.contains(e.target)) {
            notificationsPopup.classList.remove('active');
        }
        
        if (profilePopup && !profilePopup.contains(e.target) && !userProfileToggle.contains(e.target)) {
            profilePopup.classList.remove('active');
        }
    });
    
    // Main tabs navigation
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Show corresponding tab pane
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Period buttons
    const periodButtons = document.querySelectorAll('.period-btn');
    
    periodButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all period buttons
            periodButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update chart based on selected period
            const period = this.getAttribute('data-period');
            updateEarningsChart(period);
        });
    });
    
    // Date range select
    const dateRangeSelect = document.getElementById('dateRange');
    const customDateRange = document.getElementById('customDateRange');
    
    if (dateRangeSelect && customDateRange) {
        dateRangeSelect.addEventListener('change', function() {
            if (this.value === 'custom') {
                customDateRange.classList.add('active');
            } else {
                customDateRange.classList.remove('active');
            }
        });
    }
    
    // Chart controls
    const chartControls = document.querySelectorAll('.chart-control');
    
    chartControls.forEach(control => {
        control.addEventListener('click', function() {
            // Remove active class from all controls
            chartControls.forEach(ctrl => ctrl.classList.remove('active'));
            
            // Add active class to clicked control
            this.classList.add('active');
            
            // Update chart based on selected control
            const chartType = this.getAttribute('data-chart');
            updateChartType(chartType);
        });
    });
    
    // Expense type buttons
    const expenseTypeButtons = document.querySelectorAll('.expense-type-btn');
    const formFields = document.querySelectorAll('.form-fields');
    
    expenseTypeButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons and form fields
            expenseTypeButtons.forEach(btn => btn.classList.remove('active'));
            formFields.forEach(field => field.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Show corresponding form fields
            const fieldType = this.getAttribute('data-type');
            document.getElementById(fieldType + 'Fields').classList.add('active');
        });
    });
    
    // File upload input change handler
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        input.addEventListener('change', function() {
            const fileInfo = this.nextElementSibling;
            
            if (fileInfo && fileInfo.classList.contains('file-info')) {
                if (this.files.length > 0) {
                    fileInfo.textContent = this.files[0].name;
                } else {
                    fileInfo.textContent = 'No file selected';
                }
            }
        });
    });
    
    // Form submissions
    const reimbursementForm = document.getElementById('reimbursementForm');
    const expenseForm = document.getElementById('expenseForm');
    
    if (reimbursementForm) {
        reimbursementForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('Reimbursement request submitted successfully!', 'success');
            this.reset();
            
            // Reset file info text
            const fileInfo = document.getElementById('fileInfo');
            if (fileInfo) {
                fileInfo.textContent = 'No file selected';
            }
        });
    }
    
    if (expenseForm) {
        expenseForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('Expense logged successfully!', 'success');
            this.reset();
            
            // Reset file info text
            const fileInfos = this.querySelectorAll('.file-info');
            fileInfos.forEach(info => {
                info.textContent = 'No file selected';
            });
        });
    }
    
    // Payment details modal
    const viewDetailsButtons = document.querySelectorAll('.action-btn[title="View Details"]');
    const paymentDetailsModal = document.getElementById('paymentDetailsModal');
    const closePaymentModal = document.getElementById('closePaymentModal');
    
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (paymentDetailsModal) {
                paymentDetailsModal.classList.add('active');
            }
        });
    });
    
    if (closePaymentModal && paymentDetailsModal) {
        closePaymentModal.addEventListener('click', function() {
            paymentDetailsModal.classList.remove('active');
        });
        
        // Close modal when clicking outside
        paymentDetailsModal.addEventListener('click', function(e) {
            if (e.target === paymentDetailsModal) {
                paymentDetailsModal.classList.remove('active');
            }
        });
    }
    
    // Expense details modal
    const expenseDetailsButtons = document.querySelectorAll('.icon-btn[title="View Details"]');
    const expenseDetailsModal = document.getElementById('expenseDetailsModal');
    const closeExpenseModal = document.getElementById('closeExpenseModal');
    
    expenseDetailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (expenseDetailsModal) {
                expenseDetailsModal.classList.add('active');
            }
        });
    });
    
    if (closeExpenseModal && expenseDetailsModal) {
        closeExpenseModal.addEventListener('click', function() {
            expenseDetailsModal.classList.remove('active');
        });
        
        // Close modal when clicking outside
        expenseDetailsModal.addEventListener('click', function(e) {
            if (e.target === expenseDetailsModal) {
                expenseDetailsModal.classList.remove('active');
            }
        });
    }
    
    // Download payment receipt
    const downloadPaymentReceipt = document.getElementById('downloadPaymentReceipt');
    
    if (downloadPaymentReceipt) {
        downloadPaymentReceipt.addEventListener('click', function() {
            showToast('Payment receipt downloaded', 'success');
        });
    }
    
    // Report payment issue
    const reportPaymentIssue = document.getElementById('reportPaymentIssue');
    
    if (reportPaymentIssue) {
        reportPaymentIssue.addEventListener('click', function() {
            showToast('Issue reported to finance team', 'info');
        });
    }
    
    // Download expense receipt
    const downloadExpenseReceipt = document.getElementById('downloadExpenseReceipt');
    
    if (downloadExpenseReceipt) {
        downloadExpenseReceipt.addEventListener('click', function() {
            showToast('Expense receipt downloaded', 'success');
        });
    }
    
    // Payment filters
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterGroup = this.closest('.filter-group');
            const groupButtons = filterGroup.querySelectorAll('.filter-btn');
            
            // Remove active class from all buttons in this group
            groupButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // In a real app, this would filter the payment records
            showToast('Filters applied', 'info');
        });
    });
    
    // Pagination
    const paginationButtons = document.querySelectorAll('.page-btn:not(.prev-btn):not(.next-btn)');
    const prevButtons = document.querySelectorAll('.prev-btn');
    const nextButtons = document.querySelectorAll('.next-btn');
    
    paginationButtons.forEach(button => {
        button.addEventListener('click', function() {
            const paginationContainer = this.closest('.pagination');
            const pageButtons = paginationContainer.querySelectorAll('.page-btn:not(.prev-btn):not(.next-btn)');
            
            // Remove active class from all page buttons
            pageButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Enable/disable prev and next buttons based on active page
            const activePage = parseInt(this.textContent);
            const prevButton = paginationContainer.querySelector('.prev-btn');
            const nextButton = paginationContainer.querySelector('.next-btn');
            
            if (prevButton) {
                prevButton.disabled = activePage === 1;
            }
            
            if (nextButton) {
                nextButton.disabled = activePage === pageButtons.length;
            }
        });
    });
    
    prevButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (!this.disabled) {
                const paginationContainer = this.closest('.pagination');
                const activeButton = paginationContainer.querySelector('.page-btn.active:not(.prev-btn):not(.next-btn)');
                
                if (activeButton && activeButton.previousElementSibling && !activeButton.previousElementSibling.classList.contains('prev-btn')) {
                    activeButton.previousElementSibling.click();
                }
            }
        });
    });
    
    nextButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (!this.disabled) {
                const paginationContainer = this.closest('.pagination');
                const activeButton = paginationContainer.querySelector('.page-btn.active:not(.prev-btn):not(.next-btn)');
                
                if (activeButton && activeButton.nextElementSibling && !activeButton.nextElementSibling.classList.contains('next-btn')) {
                    activeButton.nextElementSibling.click();
                }
            }
        });
    });
    
    // Toggle sidebar on mobile
    const toggleMenu = document.querySelector('.toggle-menu');
    const sidebar = document.querySelector('.sidebar');
    
    if (toggleMenu && sidebar) {
        toggleMenu.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
}

/**
 * Initialize the earnings chart
 */
function initializeEarningsChart() {
    const ctx = document.getElementById('earningsChart').getContext('2d');
    
    // Demo data for earnings chart
    const dailyData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'Daily Earnings (KES)',
            data: [2500, 3000, 2800, 3200, 2900, 3100, 3500],
            backgroundColor: 'rgba(26, 115, 232, 0.1)',
            borderColor: '#1A73E8',
            borderWidth: 2,
            pointBackgroundColor: '#1A73E8',
            tension: 0.4
        }]
    };
    
    window.earningsChart = new Chart(ctx, {
        type: 'line',
        data: dailyData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'KES ' + value.toLocaleString();
                        }
                    }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'KES ' + context.parsed.y.toLocaleString();
                        }
                    }
                },
                legend: {
                    display: false
                }
            }
        }
    });
}

/**
 * Update the earnings chart based on selected period
 * @param {string} period - The period to display (daily, weekly, monthly)
 */
function updateEarningsChart(period) {
    if (!window.earningsChart) return;
    
    let labels, data;
    
    // Different data based on selected period
    switch(period) {
        case 'weekly':
            labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
            data = [16000, 18500, 17000, 19500];
            break;
        case 'monthly':
            labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
            data = [42000, 44500, 43200, 45600, 48000, 46500];
            break;
        default: // daily
            labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            data = [2500, 3000, 2800, 3200, 2900, 3100, 3500];
    }
    
    window.earningsChart.data.labels = labels;
    window.earningsChart.data.datasets[0].data = data;
    window.earningsChart.update();
}

/**
 * Update the chart type based on selection
 * @param {string} chartType - The type of chart to display (earnings, trips, combined)
 */
function updateChartType(chartType) {
    if (!window.earningsChart) return;
    
    let datasets;
    const period = document.querySelector('.period-btn.active').getAttribute('data-period');
    let labels;
    
    // Set labels based on current period
    switch(period) {
        case 'weekly':
            labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
            break;
        case 'monthly':
            labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
            break;
        default: // daily
            labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    }
    
    // Different datasets based on selected chart type
    switch(chartType) {
        case 'trips':
            datasets = [{
                label: 'Number of Trips',
                data: period === 'monthly' ? [42, 44, 40, 46, 48, 50] : 
                      period === 'weekly' ? [20, 22, 18, 24] : 
                      [2, 2, 2, 2, 2, 2, 2],
                backgroundColor: 'rgba(255, 193, 7, 0.1)',
                borderColor: '#FFC107',
                borderWidth: 2,
                pointBackgroundColor: '#FFC107',
                tension: 0.4
            }];
            break;
        case 'combined':
            // For combined view, show earnings on left axis, trips on right
            datasets = [
                {
                    label: 'Earnings (KES)',
                    data: period === 'monthly' ? [42000, 44500, 43200, 45600, 48000, 46500] : 
                          period === 'weekly' ? [16000, 18500, 17000, 19500] : 
                          [2500, 3000, 2800, 3200, 2900, 3100, 3500],
                    backgroundColor: 'rgba(26, 115, 232, 0.1)',
                    borderColor: '#1A73E8',
                    borderWidth: 2,
                    pointBackgroundColor: '#1A73E8',
                    tension: 0.4,
                    yAxisID: 'y'
                },
                {
                    label: 'Number of Trips',
                    data: period === 'monthly' ? [42, 44, 40, 46, 48, 50] : 
                          period === 'weekly' ? [20, 22, 18, 24] : 
                          [2, 2, 2, 2, 2, 2, 2],
                    backgroundColor: 'rgba(255, 193, 7, 0.1)',
                    borderColor: '#FFC107',
                    borderWidth: 2,
                    pointBackgroundColor: '#FFC107',
                    tension: 0.4,
                    yAxisID: 'y1'
                }
            ];
            break;
        default: // earnings
            datasets = [{
                label: 'Earnings (KES)',
                data: period === 'monthly' ? [42000, 44500, 43200, 45600, 48000, 46500] : 
                      period === 'weekly' ? [16000, 18500, 17000, 19500] : 
                      [2500, 3000, 2800, 3200, 2900, 3100, 3500],
                backgroundColor: 'rgba(26, 115, 232, 0.1)',
                borderColor: '#1A73E8',
                borderWidth: 2,
                pointBackgroundColor: '#1A73E8',
                tension: 0.4
            }];
    }
    
    // Update chart options for combined view
    if (chartType === 'combined') {
        window.earningsChart.options.scales = {
            y: {
                type: 'linear',
                display: true,
                position: 'left',
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Earnings (KES)'
                },
                ticks: {
                    callback: function(value) {
                        return 'KES ' + value.toLocaleString();
                    }
                }
            },
            y1: {
                type: 'linear',
                display: true,
                position: 'right',
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Number of Trips'
                },
                grid: {
                    drawOnChartArea: false
                }
            }
        };
        
        window.earningsChart.options.plugins.legend.display = true;
    } else {
        window.earningsChart.options.scales = {
            y: {
                beginAtZero: true,
                ticks: {
                    callback: function(value) {
                        return chartType === 'trips' ? value : 'KES ' + value.toLocaleString();
                    }
                }
            }
        };
        
        window.earningsChart.options.plugins.legend.display = false;
    }
    
    // Update chart data and redraw
    window.earningsChart.data.labels = labels;
    window.earningsChart.data.datasets = datasets;
    window.earningsChart.update();
}

/**
 * Shows a toast notification
 * @param {string} message - The message to display
 * @param {string} type - The type of toast (success, error, info)
 */
function showToast(message, type = 'info') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    
    // Add icon based on type
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'exclamation-circle';
    
    toast.innerHTML = `<i class="fas fa-${icon}"></i>${message}`;
    
    // Append to body
    document.body.appendChild(toast);
    
    // Add show class after a small delay (for animation)
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

/**
 * Add CSS for toast notifications
 */
const toastStyle = document.createElement('style');
toastStyle.textContent = `
.toast {
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 12px 20px;
    border-radius: 5px;
    background-color: #333;
    color: white;
    display: flex;
    align-items: center;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
    transform: translateY(100px);
    opacity: 0;
    transition: all 0.3s ease;
    z-index: 1001;
    font-family: 'Inter', sans-serif;
    font-size: 14px;
    max-width: 300px;
}

.toast.show {
    transform: translateY(0);
    opacity: 1;
}

.toast i {
    margin-right: 10px;
    font-size: 16px;
}

.toast.success {
    background-color: #4CAF50;
    color: white;
}

.toast.error {
    background-color: #F44336;
    color: white;
}

.toast.info {
    background-color: #2196F3;
    color: white;
}
`;

document.head.appendChild(toastStyle);