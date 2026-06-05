/**
 * revenue_management.js
 * JavaScript for Safiri by Citrus Revenue Management Page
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
    
    // ====== Chart Initialization ======
    // Revenue Chart
    const revenueChartCtx = document.getElementById('revenueChart');
    if (revenueChartCtx) {
        const revenueChart = new Chart(revenueChartCtx, {
            type: 'line',
            data: {
                labels: ['Oct 2024', 'Nov 2024', 'Dec 2024', 'Jan 2025', 'Feb 2025', 'Mar 2025'],
                datasets: [{
                    label: 'Revenue (KES)',
                    data: [1386000, 1495300, 1612700, 1575000, 1642000, 1847500],
                    backgroundColor: 'rgba(26, 115, 232, 0.1)',
                    borderColor: '#1A73E8',
                    borderWidth: 2,
                    tension: 0.4,
                    pointBackgroundColor: '#1A73E8',
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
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
                        intersect: false,
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed.y !== null) {
                                    label += 'KES ' + context.parsed.y.toLocaleString();
                                }
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 1300000,
                        ticks: {
                            callback: function(value) {
                                return 'KES ' + (value / 1000) + 'K';
                            }
                        }
                    }
                }
            }
        });
    }
    
    // School Revenue Chart
    const schoolRevenueChartCtx = document.getElementById('schoolRevenueChart');
    if (schoolRevenueChartCtx) {
        const schoolRevenueChart = new Chart(schoolRevenueChartCtx, {
            type: 'bar',
            data: {
                labels: ['Brookside', 'Highland', 'Victory', 'Greenfield', 'Sunshine', 'Summit'],
                datasets: [{
                    label: 'Revenue (KES)',
                    data: [135000, 96000, 109500, 84000, 105000, 126000],
                    backgroundColor: [
                        'rgba(26, 115, 232, 0.7)',
                        'rgba(33, 150, 243, 0.7)',
                        'rgba(0, 188, 212, 0.7)',
                        'rgba(76, 175, 80, 0.7)',
                        'rgba(255, 193, 7, 0.7)',
                        'rgba(255, 152, 0, 0.7)'
                    ],
                    borderColor: [
                        '#1A73E8',
                        '#2196F3',
                        '#00BCD4',
                        '#4CAF50',
                        '#FFC107',
                        '#FF9800'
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
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed.y !== null) {
                                    label += 'KES ' + context.parsed.y.toLocaleString();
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
                                return 'KES ' + (value / 1000) + 'K';
                            }
                        }
                    }
                }
            }
        });
    }
    
    // SMS Usage Chart
    const smsUsageChartCtx = document.getElementById('smsUsageChart');
    if (smsUsageChartCtx) {
        const smsUsageChart = new Chart(smsUsageChartCtx, {
            type: 'line',
            data: {
                labels: ['Oct 2024', 'Nov 2024', 'Dec 2024', 'Jan 2025', 'Feb 2025', 'Mar 2025'],
                datasets: [{
                    label: 'SMS Count',
                    data: [15600, 18100, 19200, 19900, 20750, 21900],
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    borderColor: '#4CAF50',
                    borderWidth: 2,
                    tension: 0.4,
                    pointBackgroundColor: '#4CAF50',
                    yAxisID: 'y'
                }, {
                    label: 'SMS Cost (KES)',
                    data: [31200, 36200, 38400, 39800, 41500, 43800],
                    backgroundColor: 'rgba(255, 193, 7, 0.1)',
                    borderColor: '#FFC107',
                    borderWidth: 2,
                    tension: 0.4,
                    pointBackgroundColor: '#FFC107',
                    yAxisID: 'y1'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed.y !== null) {
                                    if (context.datasetIndex === 0) {
                                        label += context.parsed.y.toLocaleString();
                                    } else {
                                        label += 'KES ' + context.parsed.y.toLocaleString();
                                    }
                                }
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'SMS Count'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'SMS Cost (KES)'
                        },
                        grid: {
                            drawOnChartArea: false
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
            const tableRows = this.closest('.data-table-container').querySelectorAll('tbody tr');
            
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
    
    // ====== Filter Invoice Status ======
    const filterInvoiceStatus = document.getElementById('filterInvoiceStatus');
    if (filterInvoiceStatus) {
        filterInvoiceStatus.addEventListener('change', function() {
            const selectedStatus = this.value.toLowerCase();
            const tableRows = this.closest('.invoice-management').querySelectorAll('tbody tr');
            
            tableRows.forEach(function(row) {
                const statusCell = row.querySelector('.status-badge');
                const statusText = statusCell.textContent.toLowerCase();
                
                if (selectedStatus === 'all' || statusText === selectedStatus) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }
    
    // ====== Filter Invoice Month ======
    const filterInvoiceMonth = document.getElementById('filterInvoiceMonth');
    if (filterInvoiceMonth) {
        filterInvoiceMonth.addEventListener('change', function() {
            const selectedMonth = this.value;
            const tableRows = this.closest('.invoice-management').querySelectorAll('tbody tr');
            
            tableRows.forEach(function(row) {
                const dateCell = row.cells[2].textContent; // Issue date column
                
                if (selectedMonth === 'all') {
                    row.style.display = '';
                } else if (selectedMonth === 'mar2025' && dateCell.includes('Mar-2025')) {
                    row.style.display = '';
                } else if (selectedMonth === 'feb2025' && dateCell.includes('Feb-2025')) {
                    row.style.display = '';
                } else if (selectedMonth === 'jan2025' && dateCell.includes('Jan-2025')) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }
    
    // ====== SMS Cost Month Filter ======
    const smsCostMonth = document.getElementById('smsCostMonth');
    if (smsCostMonth) {
        smsCostMonth.addEventListener('change', function() {
            // In a real application, this would fetch new data for the selected month
            // For demo purposes, we'll just show an alert
            alert(`Loading SMS cost data for ${this.options[this.selectedIndex].text}`);
        });
    }
    
    // ====== Revenue Time Period Filter ======
    const revenueTimePeriod = document.getElementById('revenueTimePeriod');
    if (revenueTimePeriod) {
        revenueTimePeriod.addEventListener('change', function() {
            // In a real application, this would update charts with new data
            // For demo purposes, we'll just show an alert
            alert(`Loading revenue data for ${this.options[this.selectedIndex].text}`);
        });
    }
    
    // ====== Invoice Actions ======
    // Send payment reminders
    const reminderBtns = document.querySelectorAll('.icon-btn.reminder');
    reminderBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            const schoolName = row.cells[0].textContent || row.cells[1].textContent; // First or second column depending on context
            
            if (confirm(`Send payment reminder to ${schoolName}?`)) {
                alert(`Payment reminder sent to ${schoolName}`);
            }
        });
    });
    
    // Verify payment
    const verifyBtns = document.querySelectorAll('.icon-btn.verify');
    verifyBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            const transactionId = row.cells[0].textContent;
            
            if (confirm(`Verify payment for transaction ${transactionId}?`)) {
                alert(`Payment for transaction ${transactionId} has been verified`);
                // Update status cell
                const statusCell = row.cells[5];
                statusCell.innerHTML = '<span class="status-badge success">Completed</span>';
            }
        });
    });
    
    // Retry failed transaction
    const retryBtns = document.querySelectorAll('.icon-btn.retry');
    retryBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            const transactionId = row.cells[0].textContent;
            
            if (confirm(`Retry transaction ${transactionId}?`)) {
                alert(`Transaction ${transactionId} has been resubmitted for processing`);
                // Update status cell
                const statusCell = row.cells[5];
                statusCell.innerHTML = '<span class="status-badge warning">Pending</span>';
            }
        });
    });
    
    // ====== Pagination Functionality ======
    const paginationBtns = document.querySelectorAll('.pagination-btn.page-number');
    const prevBtn = document.querySelector('.pagination-btn.prev');
    const nextBtn = document.querySelector('.pagination-btn.next');
    
    if (paginationBtns.length > 0) {
        // Set up pagination buttons
        paginationBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                // Remove active class from all pagination buttons
                paginationBtns.forEach(function(btn) {
                    btn.classList.remove('active');
                });
                
                // Add active class to clicked pagination button
                this.classList.add('active');
                
                // Enable/disable prev and next buttons
                const currentPage = parseInt(this.textContent);
                const totalPages = paginationBtns.length;
                
                if (currentPage === 1) {
                    prevBtn.classList.add('disabled');
                } else {
                    prevBtn.classList.remove('disabled');
                }
                
                if (currentPage === totalPages) {
                    nextBtn.classList.add('disabled');
                } else {
                    nextBtn.classList.remove('disabled');
                }
                
                // In a real application, this would fetch data for the selected page
                // For demo purposes, we'll just show a message in the console
                console.log(`Loading page ${currentPage} data...`);
            });
        });
        
        // Previous page button
        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                if (!this.classList.contains('disabled')) {
                    const activeBtn = document.querySelector('.pagination-btn.page-number.active');
                    const currentPage = parseInt(activeBtn.textContent);
                    
                    if (currentPage > 1) {
                        const prevPageBtn = document.querySelector(`.pagination-btn.page-number:nth-child(${currentPage})`);
                        if (prevPageBtn) {
                            prevPageBtn.click();
                        }
                    }
                }
            });
        }
        
        // Next page button
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                if (!this.classList.contains('disabled')) {
                    const activeBtn = document.querySelector('.pagination-btn.page-number.active');
                    const currentPage = parseInt(activeBtn.textContent);
                    const totalPages = document.querySelectorAll('.pagination-btn.page-number').length;
                    
                    if (currentPage < totalPages) {
                        const nextPageBtn = document.querySelector(`.pagination-btn.page-number:nth-child(${currentPage + 2})`);
                        if (nextPageBtn) {
                            nextPageBtn.click();
                        }
                    }
                }
            });
        }
    }
    
    // ====== Generate Reports ======
    const reportBtns = document.querySelectorAll('.report-card .action-btn');
    reportBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const reportName = this.closest('.report-card').querySelector('h4').textContent;
            
            // In a real application, this would generate the report
            // For demo purposes, we'll just show an alert
            alert(`Generating ${reportName}. Please wait...`);
            
            // Simulate report generation with a timeout
            setTimeout(() => {
                alert(`${reportName} has been generated successfully!`);
            }, 1500);
        });
    });
    
    // ====== Initialize the Page ======
    // Update notification badge count on page load
    updateNotificationBadge();
    
    // Show a welcome message for the current date
    const today = new Date();
    const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    console.log(`Revenue Management dashboard loaded. Current date: ${today.toLocaleDateString('en-US', dateOptions)}`);
});