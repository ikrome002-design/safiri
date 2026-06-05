/**
 * Safiri by Citrus - Financial Reporting JavaScript
 * 
 * This file contains all the JavaScript functionality for the financial reporting page.
 */

document.addEventListener('DOMContentLoaded', function () {
    // Initialize all components and functionality
    initSidebar();
    initNotifications();
    initUserProfile();
    initDateFilter();
    initDataTables();
    initRevenueChart();
    initModals();
    initTransactionFilters();
    initPaymentProcess();
    initProgressCircles();

    // Populate data for tables
    populateTransactionTable();
    populateBalancesTable();
    populateInvoiceTable();
});

/**
 * Initialize sidebar toggle functionality
 */
function initSidebar() {
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const sidebar = document.getElementById('sidebar');
    const content = document.getElementById('content');

    if (hamburgerMenu && sidebar && content) {
        hamburgerMenu.addEventListener('click', function () {
            sidebar.classList.toggle('collapsed');
            content.classList.toggle('expanded');
        });

        // Auto-collapse sidebar on smaller screens
        function checkWindowSize() {
            if (window.innerWidth <= 768) {
                sidebar.classList.add('collapsed');
                content.classList.add('expanded');
            } else if (window.innerWidth > 1200) {
                sidebar.classList.remove('collapsed');
                content.classList.remove('expanded');
            }
        }

        // Check on load
        checkWindowSize();

        // Check on resize
        window.addEventListener('resize', checkWindowSize);
    }
}

/**
 * Initialize notifications functionality
 */
function initNotifications() {
    const notificationIcon = document.getElementById('notification-icon');
    const notificationsPopup = document.getElementById('notifications-popup');
    const closeNotifications = document.getElementById('close-notifications');
    const overlay = document.getElementById('overlay');
    const markReadButtons = document.querySelectorAll('.mark-read');

    if (notificationIcon && notificationsPopup && closeNotifications && overlay) {
        notificationIcon.addEventListener('click', function (e) {
            e.stopPropagation();
            notificationsPopup.style.display = 'block';
            overlay.style.display = 'block';

            // Close any other open popups
            document.getElementById('user-profile-popup').style.display = 'none';
            document.getElementById('my-profile-section').style.display = 'none';
            document.getElementById('settings-section').style.display = 'none';
            document.getElementById('activity-history-section').style.display = 'none';
            document.getElementById('subscriptions-section').style.display = 'none';
        });

        closeNotifications.addEventListener('click', function () {
            notificationsPopup.style.display = 'none';
            overlay.style.display = 'none';
        });

        overlay.addEventListener('click', function () {
            notificationsPopup.style.display = 'none';
            overlay.style.display = 'none';
        });

        // Mark notification as read
        markReadButtons.forEach(button => {
            button.addEventListener('click', function (e) {
                e.stopPropagation();
                const notificationItem = this.closest('.notification-item');
                notificationItem.classList.remove('unread');

                // Update notification badge count
                updateNotificationBadge();
            });
        });
    }
}

/**
 * Update notification badge count based on unread notifications
 */
function updateNotificationBadge() {
    const unreadNotifications = document.querySelectorAll('.notification-item.unread');
    const notificationBadge = document.querySelector('.notification-badge');

    if (notificationBadge) {
        const count = unreadNotifications.length;
        notificationBadge.textContent = count;

        if (count === 0) {
            notificationBadge.style.display = 'none';
        } else {
            notificationBadge.style.display = 'flex';
        }
    }
}

/**
 * Initialize user profile popup functionality
 */
function initUserProfile() {
    const userProfile = document.getElementById('user-profile');
    const userProfilePopup = document.getElementById('user-profile-popup');
    const closeProfile = document.getElementById('close-profile');
    const overlay = document.getElementById('overlay');

    // Profile section links
    const myProfileLink = document.getElementById('my-profile-link');
    const settingsLink = document.getElementById('settings-link');
    const activityHistoryLink = document.getElementById('activity-history-link');
    const subscriptionsLink = document.getElementById('subscriptions-link');

    // Profile sections
    const myProfileSection = document.getElementById('my-profile-section');
    const settingsSection = document.getElementById('settings-section');
    const activityHistorySection = document.getElementById('activity-history-section');
    const subscriptionsSection = document.getElementById('subscriptions-section');

    // Close buttons for each section
    const closeMyProfile = document.getElementById('close-my-profile');
    const closeSettings = document.getElementById('close-settings');
    const closeActivity = document.getElementById('close-activity');
    const closeSubscriptions = document.getElementById('close-subscriptions');

    if (userProfile && userProfilePopup && closeProfile && overlay) {
        userProfile.addEventListener('click', function (e) {
            e.stopPropagation();
            userProfilePopup.style.display = 'block';
            overlay.style.display = 'block';

            // Close any other open popups
            document.getElementById('notifications-popup').style.display = 'none';
            myProfileSection.style.display = 'none';
            settingsSection.style.display = 'none';
            activityHistorySection.style.display = 'none';
            subscriptionsSection.style.display = 'none';
        });

        closeProfile.addEventListener('click', function () {
            userProfilePopup.style.display = 'none';
            overlay.style.display = 'none';
        });

        overlay.addEventListener('click', function () {
            userProfilePopup.style.display = 'none';
            myProfileSection.style.display = 'none';
            settingsSection.style.display = 'none';
            activityHistorySection.style.display = 'none';
            subscriptionsSection.style.display = 'none';
            overlay.style.display = 'none';
        });

        // Open profile sections
        if (myProfileLink) {
            myProfileLink.addEventListener('click', function (e) {
                e.preventDefault();
                userProfilePopup.style.display = 'none';
                myProfileSection.style.display = 'block';
            });
        }

        if (settingsLink) {
            settingsLink.addEventListener('click', function (e) {
                e.preventDefault();
                userProfilePopup.style.display = 'none';
                settingsSection.style.display = 'block';
            });
        }

        if (activityHistoryLink) {
            activityHistoryLink.addEventListener('click', function (e) {
                e.preventDefault();
                userProfilePopup.style.display = 'none';
                activityHistorySection.style.display = 'block';
            });
        }

        if (subscriptionsLink) {
            subscriptionsLink.addEventListener('click', function (e) {
                e.preventDefault();
                userProfilePopup.style.display = 'none';
                subscriptionsSection.style.display = 'block';
            });
        }

        // Close profile sections
        if (closeMyProfile) {
            closeMyProfile.addEventListener('click', function () {
                myProfileSection.style.display = 'none';
                overlay.style.display = 'none';
            });
        }

        if (closeSettings) {
            closeSettings.addEventListener('click', function () {
                settingsSection.style.display = 'none';
                overlay.style.display = 'none';
            });
        }

        if (closeActivity) {
            closeActivity.addEventListener('click', function () {
                activityHistorySection.style.display = 'none';
                overlay.style.display = 'none';
            });
        }

        if (closeSubscriptions) {
            closeSubscriptions.addEventListener('click', function () {
                subscriptionsSection.style.display = 'none';
                overlay.style.display = 'none';
            });
        }
    }
}

/**
 * Initialize date filter functionality
 */
function initDateFilter() {
    const dateRangeSelect = document.getElementById('date-range');
    const customDateRange = document.getElementById('custom-date-range');

    if (dateRangeSelect && customDateRange) {
        dateRangeSelect.addEventListener('change', function () {
            if (this.value === 'custom') {
                customDateRange.style.display = 'flex';
            } else {
                customDateRange.style.display = 'none';
            }
        });
    }
}

/**
 * Initialize data tables with pagination
 */
function initDataTables() {
    const tables = [
        {
            container: 'transaction-table-container',
            nextBtn: document.querySelector('.transaction-history-section .pagination-btn.next'),
            prevBtn: document.querySelector('.transaction-history-section .pagination-btn.prev'),
            info: document.querySelector('.transaction-history-section .pagination-info')
        },
        {
            container: 'balances-table-container',
            nextBtn: document.querySelector('.outstanding-balances-section .pagination-btn.next'),
            prevBtn: document.querySelector('.outstanding-balances-section .pagination-btn.prev'),
            info: document.querySelector('.outstanding-balances-section .pagination-info')
        },
        {
            container: 'invoice-table-container',
            nextBtn: document.querySelector('.invoice-management-section .pagination-btn.next'),
            prevBtn: document.querySelector('.invoice-management-section .pagination-btn.prev'),
            info: document.querySelector('.invoice-management-section .pagination-info')
        }
    ];

    tables.forEach(table => {
        if (table.nextBtn && table.prevBtn && table.info) {
            let currentPage = 1;

            table.nextBtn.addEventListener('click', function () {
                const maxPage = parseInt(table.info.textContent.split(' of ')[1]);
                if (currentPage < maxPage) {
                    currentPage++;
                    updatePagination(table, currentPage, maxPage);
                }
            });

            table.prevBtn.addEventListener('click', function () {
                if (currentPage > 1) {
                    currentPage--;
                    const maxPage = parseInt(table.info.textContent.split(' of ')[1]);
                    updatePagination(table, currentPage, maxPage);
                }
            });
        }
    });
}

/**
 * Update pagination UI based on current page
 */
function updatePagination(table, currentPage, maxPage) {
    table.info.textContent = `Page ${currentPage} of ${maxPage}`;

    if (currentPage === 1) {
        table.prevBtn.disabled = true;
    } else {
        table.prevBtn.disabled = false;
    }

    if (currentPage === maxPage) {
        table.nextBtn.disabled = true;
    } else {
        table.nextBtn.disabled = false;
    }
}

/**
 * Initialize the revenue chart
 */
function initRevenueChart() {
    const ctx = document.getElementById('revenueChart').getContext('2d');

    if (ctx) {
        // Sample data for the chart
        const monthlyData = {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [
                {
                    label: 'Total Revenue',
                    data: [845000, 920000, 1050000, 980000, 1150000, 1245780, 1130000, 1210000, 1180000, 1350000, 1420000, 1500000],
                    borderColor: '#1A73E8',
                    backgroundColor: 'rgba(26, 115, 232, 0.1)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Platform Fees',
                    data: [84500, 92000, 105000, 98000, 115000, 124578, 113000, 121000, 118000, 135000, 142000, 150000],
                    borderColor: '#FFC107',
                    backgroundColor: 'rgba(255, 193, 7, 0.1)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true
                }
            ]
        };

        const quarterlyData = {
            labels: ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024', 'Q1 2025'],
            datasets: [
                {
                    label: 'Total Revenue',
                    data: [2815000, 3375780, 3520000, 4270000, 2450000],
                    borderColor: '#1A73E8',
                    backgroundColor: 'rgba(26, 115, 232, 0.1)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Platform Fees',
                    data: [281500, 337578, 352000, 427000, 245000],
                    borderColor: '#FFC107',
                    backgroundColor: 'rgba(255, 193, 7, 0.1)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true
                }
            ]
        };

        const yearlyData = {
            labels: ['2021', '2022', '2023', '2024', '2025 (YTD)'],
            datasets: [
                {
                    label: 'Total Revenue',
                    data: [8500000, 10200000, 12500000, 13980780, 2450000],
                    borderColor: '#1A73E8',
                    backgroundColor: 'rgba(26, 115, 232, 0.1)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Platform Fees',
                    data: [850000, 1020000, 1250000, 1398078, 245000],
                    borderColor: '#FFC107',
                    backgroundColor: 'rgba(255, 193, 7, 0.1)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true
                }
            ]
        };

        // Create chart with monthly data by default
        const revenueChart = new Chart(ctx, {
            type: 'line',
            data: monthlyData,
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
                            label: function (context) {
                                let label = context.dataset.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed.y !== null) {
                                    label += new Intl.NumberFormat('en-KE', {
                                        style: 'currency',
                                        currency: 'KES.',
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
                            callback: function (value) {
                                return 'KES. ' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });

        // Update chart when period changes
        const chartPeriod = document.getElementById('chart-period');
        if (chartPeriod) {
            chartPeriod.addEventListener('change', function () {
                let chartData;

                switch (this.value) {
                    case 'quarterly':
                        chartData = quarterlyData;
                        break;
                    case 'yearly':
                        chartData = yearlyData;
                        break;
                    default:
                        chartData = monthlyData;
                }

                revenueChart.data = chartData;
                revenueChart.update();
            });
        }
    }
}

/**
 * Initialize modal functionality
 */
function initModals() {
    const modals = [
        {
            id: 'transaction-detail-modal',
            triggers: document.querySelectorAll('.view-transaction-btn'),
            close: document.querySelector('#transaction-detail-modal .close-modal')
        },
        {
            id: 'process-payment-modal',
            triggers: [document.getElementById('process-payment-btn')],
            close: document.querySelector('#process-payment-modal .close-modal')
        },
        {
            id: 'payment-confirmation-modal',
            triggers: [],
            close: document.querySelector('#payment-confirmation-modal .close-modal')
        },
        {
            id: 'send-reminder-modal',
            triggers: [document.getElementById('send-reminders')],
            close: document.querySelector('#send-reminder-modal .close-modal')
        },
        {
            id: 'apply-discount-modal',
            triggers: [document.getElementById('apply-discount')],
            close: document.querySelector('#apply-discount-modal .close-modal')
        },
        {
            id: 'export-options-modal',
            triggers: [
                document.getElementById('export-transactions'),
                document.getElementById('export-balances'),
                document.getElementById('export-invoices')
            ],
            close: document.querySelector('#export-options-modal .close-modal')
        },
        {
            id: 'custom-report-modal',
            triggers: [document.getElementById('create-custom-report')],
            close: document.querySelector('#custom-report-modal .close-modal')
        }
    ];

    modals.forEach(modal => {
        if (modal.triggers && modal.close) {
            const modalElement = document.getElementById(modal.id);

            // Add click event to triggers
            modal.triggers.forEach(trigger => {
                if (trigger) {
                    trigger.addEventListener('click', function () {
                        modalElement.style.display = 'flex';
                    });
                }
            });

            // Add click event to close button
            modal.close.addEventListener('click', function () {
                modalElement.style.display = 'none';
            });

            // Close when clicking outside the modal content
            modalElement.addEventListener('click', function (e) {
                if (e.target === modalElement) {
                    modalElement.style.display = 'none';
                }
            });
        }
    });

    // Process Payment Modal Tabs
    const paymentTabs = document.querySelectorAll('.payment-tab');
    const paymentContents = document.querySelectorAll('.payment-tab-content');

    paymentTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const targetTab = this.getAttribute('data-tab');

            // Update tabs
            paymentTabs.forEach(tab => tab.classList.remove('active'));
            this.classList.add('active');

            // Update content
            paymentContents.forEach(content => {
                content.style.display = 'none';
            });
            document.getElementById(`${targetTab}-content`).style.display = 'block';
        });
    });

    // Payment Method Tabs
    const methodTabs = document.querySelectorAll('.payment-method-tab');
    const methodContents = document.querySelectorAll('.payment-method-content');

    methodTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const targetMethod = this.getAttribute('data-method');

            // Update tabs
            methodTabs.forEach(tab => tab.classList.remove('active'));
            this.classList.add('active');

            // Update content
            methodContents.forEach(content => {
                content.style.display = 'none';
            });
            document.getElementById(`${targetMethod}-content`).style.display = 'block';
        });
    });

    // New Card Form Toggle
    const newCardRadio = document.getElementById('new-card');
    const newCardForm = document.getElementById('new-card-form');

    if (newCardRadio && newCardForm) {
        const savedCardRadios = document.querySelectorAll('input[name="saved-card"]');

        savedCardRadios.forEach(radio => {
            radio.addEventListener('change', function () {
                if (newCardRadio.checked) {
                    newCardForm.style.display = 'block';
                } else {
                    newCardForm.style.display = 'none';
                }
            });
        });
    }

    // Discount Type Toggle
    const percentageDiscount = document.getElementById('percentage-discount');
    const fixedDiscount = document.getElementById('fixed-discount');
    const percentageInput = document.getElementById('percentage-input');
    const fixedInput = document.getElementById('fixed-input');

    if (percentageDiscount && fixedDiscount && percentageInput && fixedInput) {
        percentageDiscount.addEventListener('change', function () {
            if (this.checked) {
                percentageInput.style.display = 'block';
                fixedInput.style.display = 'none';
            }
        });

        fixedDiscount.addEventListener('change', function () {
            if (this.checked) {
                percentageInput.style.display = 'none';
                fixedInput.style.display = 'block';
            }
        });
    }

    // Other Reason Toggle
    const discountReason = document.getElementById('discount-reason');
    const otherReasonInput = document.getElementById('other-reason-input');

    if (discountReason && otherReasonInput) {
        discountReason.addEventListener('change', function () {
            if (this.value === 'other') {
                otherReasonInput.style.display = 'block';
            } else {
                otherReasonInput.style.display = 'none';
            }
        });
    }

    // Custom Date Range for Export
    const exportDateRange = document.getElementById('export-date-range');
    const customDateRangeExport = document.getElementById('custom-date-range-export');

    if (exportDateRange && customDateRangeExport) {
        exportDateRange.addEventListener('change', function () {
            if (this.value === 'custom') {
                customDateRangeExport.style.display = 'block';
            } else {
                customDateRangeExport.style.display = 'none';
            }
        });
    }

    // Custom Date Range for Report
    const reportPeriod = document.getElementById('report-period');
    const customDateRangeReport = document.getElementById('custom-date-range-report');

    if (reportPeriod && customDateRangeReport) {
        reportPeriod.addEventListener('change', function () {
            if (this.value === 'custom') {
                customDateRangeReport.style.display = 'block';
            } else {
                customDateRangeReport.style.display = 'none';
            }
        });
    }
}

/**
 * Initialize transaction filters
 */
function initTransactionFilters() {
    const transactionFilter = document.getElementById('transaction-filter');

    if (transactionFilter) {
        transactionFilter.addEventListener('change', function () {
            // Filter transactions based on selected value
            filterTransactions(this.value);
        });
    }

    const balanceFilter = document.getElementById('balance-filter');

    if (balanceFilter) {
        balanceFilter.addEventListener('change', function () {
            // Filter balances based on selected value
            filterBalances(this.value);
        });
    }

    const invoiceFilter = document.getElementById('invoice-filter');

    if (invoiceFilter) {
        invoiceFilter.addEventListener('change', function () {
            // Filter invoices based on selected value
            filterInvoices(this.value);
        });
    }

    // Apply and Reset filter buttons
    const applyFilterBtn = document.querySelector('.apply-filter-btn');
    const resetFilterBtn = document.querySelector('.reset-filter-btn');

    if (applyFilterBtn && resetFilterBtn) {
        applyFilterBtn.addEventListener('click', function () {
            // Apply additional filters
            applyAdvancedFilters();
        });

        resetFilterBtn.addEventListener('click', function () {
            // Reset all filters
            resetFilters();
        });
    }

    // Select all invoices checkbox
    const selectAllInvoices = document.getElementById('select-all-invoices');

    if (selectAllInvoices) {
        selectAllInvoices.addEventListener('change', function () {
            const checkboxes = document.querySelectorAll('#invoice-table-body input[type="checkbox"]');

            checkboxes.forEach(checkbox => {
                checkbox.checked = this.checked;
            });

            // Update bulk action buttons state
            updateBulkActionButtons();
        });
    }
}

/**
 * Filter transactions based on selected type
 */
function filterTransactions(filterType) {
    const rows = document.querySelectorAll('#transaction-table-body tr');

    rows.forEach(row => {
        const paymentMethod = row.querySelector('td:nth-child(6)').textContent;

        if (filterType === 'all') {
            row.style.display = '';
        } else if (filterType === 'platform' && (paymentMethod === 'M-Pesa' || paymentMethod === 'Card Payment')) {
            row.style.display = '';
        } else if (filterType === 'external' && paymentMethod !== 'M-Pesa' && paymentMethod !== 'Card Payment') {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

/**
 * Filter balances based on selected type
 */
function filterBalances(filterType) {
    const rows = document.querySelectorAll('#balances-table-body tr');

    rows.forEach(row => {
        const status = row.querySelector('td:nth-child(8)').textContent;

        if (filterType === 'all') {
            row.style.display = '';
        } else if (filterType === 'overdue' && status === 'Overdue') {
            row.style.display = '';
        } else if (filterType === 'upcoming' && status === 'Upcoming') {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

/**
 * Filter invoices based on selected type
 */
function filterInvoices(filterType) {
    const rows = document.querySelectorAll('#invoice-table-body tr');

    rows.forEach(row => {
        const status = row.querySelector('td:nth-child(8)').textContent;

        if (filterType === 'all') {
            row.style.display = '';
        } else if (filterType === 'current' && status !== 'Paid') {
            row.style.display = '';
        } else if (filterType === 'past' && status === 'Paid') {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

/**
 * Apply advanced filters for transactions
 */
function applyAdvancedFilters() {
    const dateStart = document.getElementById('date-range-filter-start').value;
    const dateEnd = document.getElementById('date-range-filter-end').value;
    const paymentMethod = document.getElementById('payment-method-filter').value;
    const parentSearch = document.getElementById('parent-filter').value.toLowerCase();

    const rows = document.querySelectorAll('#transaction-table-body tr');

    rows.forEach(row => {
        const date = row.querySelector('td:nth-child(1)').textContent;
        const method = row.querySelector('td:nth-child(6)').textContent;
        const parent = row.querySelector('td:nth-child(4)').textContent.toLowerCase();

        let showRow = true;

        // Date range filter
        if (dateStart && dateEnd) {
            const rowDate = new Date(date);
            const startDate = new Date(dateStart);
            const endDate = new Date(dateEnd);

            if (rowDate < startDate || rowDate > endDate) {
                showRow = false;
            }
        }

        // Payment method filter
        if (paymentMethod !== 'all' && method !== paymentMethod) {
            showRow = false;
        }

        // Parent search filter
        if (parentSearch && !parent.includes(parentSearch)) {
            showRow = false;
        }

        row.style.display = showRow ? '' : 'none';
    });
}

/**
 * Reset all filters
 */
function resetFilters() {
    document.getElementById('date-range-filter-start').value = '';
    document.getElementById('date-range-filter-end').value = '';
    document.getElementById('payment-method-filter').value = 'all';
    document.getElementById('parent-filter').value = '';

    // Reset transaction filter
    document.getElementById('transaction-filter').value = 'all';
    filterTransactions('all');
}

/**
 * Update bulk action buttons based on checkbox selection
 */
function updateBulkActionButtons() {
    const checkedBoxes = document.querySelectorAll('#invoice-table-body input[type="checkbox"]:checked');
    const sendRemindersBtn = document.getElementById('send-reminders');
    const applyDiscountBtn = document.getElementById('apply-discount');
    const reminderCount = document.getElementById('reminder-count');
    const discountCount = document.getElementById('discount-count');

    if (sendRemindersBtn && applyDiscountBtn) {
        const count = checkedBoxes.length;

        if (count > 0) {
            sendRemindersBtn.disabled = false;
            applyDiscountBtn.disabled = false;
        } else {
            sendRemindersBtn.disabled = true;
            applyDiscountBtn.disabled = true;
        }

        if (reminderCount) reminderCount.textContent = count;
        if (discountCount) discountCount.textContent = count;
    }
}

/**
 * Initialize payment process functionality
 */
function initPaymentProcess() {
    const mpesaAmount = document.getElementById('mpesa-amount');
    const mpesaTransportFee = document.getElementById('mpesa-transport-fee');
    const mpesaServiceFee = document.getElementById('mpesa-service-fee');
    const mpesaTotal = document.getElementById('mpesa-total');

    const cardAmount = document.getElementById('card-amount');
    const cardTransportFee = document.getElementById('card-transport-fee');
    const cardServiceFee = document.getElementById('card-service-fee');
    const cardTotal = document.getElementById('card-total');

    const externalAmount = document.getElementById('external-amount');
    const externalTransportFee = document.getElementById('external-transport-fee');
    const externalServiceFee = document.getElementById('external-service-fee');
    const externalTotal = document.getElementById('external-total');

    const processMpesa = document.getElementById('process-mpesa');
    const processCard = document.getElementById('process-card');
    const recordExternalPayment = document.getElementById('record-external-payment');

    // Update payment summary for M-Pesa
    if (mpesaAmount && mpesaTransportFee && mpesaServiceFee && mpesaTotal) {
        mpesaAmount.addEventListener('input', function () {
            const amount = parseFloat(this.value) || 0;
            const serviceFee = amount * 0.1; // 10% service fee

            mpesaTransportFee.textContent = `KES. ${amount.toLocaleString()}`;
            mpesaServiceFee.textContent = `KES. ${serviceFee.toLocaleString()}`;
            mpesaTotal.textContent = `KES. ${(amount + serviceFee).toLocaleString()}`;
        });
    }

    // Update payment summary for Card
    if (cardAmount && cardTransportFee && cardServiceFee && cardTotal) {
        cardAmount.addEventListener('input', function () {
            const amount = parseFloat(this.value) || 0;
            const serviceFee = amount * 0.1; // 10% service fee

            cardTransportFee.textContent = `KES. ${amount.toLocaleString()}`;
            cardServiceFee.textContent = `KES. ${serviceFee.toLocaleString()}`;
            cardTotal.textContent = `KES. ${(amount + serviceFee).toLocaleString()}`;
        });
    }

    // Update payment summary for External
    if (externalAmount && externalTransportFee && externalServiceFee && externalTotal) {
        externalAmount.addEventListener('input', function () {
            const amount = parseFloat(this.value) || 0;
            const serviceFee = amount * 0.1; // 10% service fee

            externalTransportFee.textContent = `KES. ${amount.toLocaleString()}`;
            externalServiceFee.textContent = `KES. ${serviceFee.toLocaleString()}`;
            externalTotal.textContent = `KES. ${(amount + serviceFee).toLocaleString()}`;
        });
    }

    // Process M-Pesa Payment
    if (processMpesa) {
        processMpesa.addEventListener('click', function () {
            const student = document.getElementById('mpesa-student').value;
            const amount = document.getElementById('mpesa-amount').value;
            const phoneNumber = document.getElementById('mpesa-number').value;

            if (!student || !amount || !phoneNumber) {
                alert('Please fill in all required fields.');
                return;
            }

            // Simulate payment processing
            setTimeout(function () {
                document.getElementById('process-payment-modal').style.display = 'none';
                document.getElementById('payment-confirmation-modal').style.display = 'flex';

                // Update confirmation details
                document.getElementById('confirmation-student').textContent = document.getElementById('mpesa-student').options[document.getElementById('mpesa-student').selectedIndex].text;
                document.getElementById('confirmation-method').textContent = 'M-Pesa';
                document.getElementById('confirmation-amount').textContent = `KES ${parseFloat(amount).toLocaleString()}`;

                // Generate a unique transaction ID
                const now = new Date();
                const transactionId = `TRX-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${Math.floor(Math.random() * 100000)}`;
                document.getElementById('confirmation-transaction-id').textContent = `Transaction ID: ${transactionId}`;

                // After confirmation, add to transactions table
                addNewTransaction({
                    date: now.toISOString().split('T')[0],
                    id: transactionId,
                    student: document.getElementById('mpesa-student').options[document.getElementById('mpesa-student').selectedIndex].text,
                    parent: getParentNameByStudent(document.getElementById('mpesa-student').options[document.getElementById('mpesa-student').selectedIndex].text),
                    amount: parseFloat(amount),
                    method: 'M-Pesa',
                    status: 'Successful'
                });
            }, 1500);
        });
    }

    // Process Card Payment
    if (processCard) {
        processCard.addEventListener('click', function () {
            const student = document.getElementById('card-student').value;
            const amount = document.getElementById('card-amount').value;
            const isSavedCard = !document.getElementById('new-card').checked;

            if (!student || !amount) {
                alert('Please fill in all required fields.');
                return;
            }

            if (!isSavedCard) {
                const cardHolder = document.getElementById('card-holder').value;
                const cardNumber = document.getElementById('card-number').value;
                const expiryDate = document.getElementById('expiry-date').value;
                const cvv = document.getElementById('cvv').value;

                if (!cardHolder || !cardNumber || !expiryDate || !cvv) {
                    alert('Please fill in all card details.');
                    return;
                }
            }

            // Simulate payment processing
            setTimeout(function () {
                document.getElementById('process-payment-modal').style.display = 'none';
                document.getElementById('payment-confirmation-modal').style.display = 'flex';

                // Update confirmation details
                document.getElementById('confirmation-student').textContent = document.getElementById('card-student').options[document.getElementById('card-student').selectedIndex].text;
                document.getElementById('confirmation-method').textContent = 'Card Payment';
                document.getElementById('confirmation-amount').textContent = `KES. ${parseFloat(amount).toLocaleString()}`;

                // Generate a unique transaction ID
                const now = new Date();
                const transactionId = `TRX-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${Math.floor(Math.random() * 100000)}`;
                document.getElementById('confirmation-transaction-id').textContent = `Transaction ID: ${transactionId}`;

                // After confirmation, add to transactions table
                addNewTransaction({
                    date: now.toISOString().split('T')[0],
                    id: transactionId,
                    student: document.getElementById('card-student').options[document.getElementById('card-student').selectedIndex].text,
                    parent: getParentNameByStudent(document.getElementById('card-student').options[document.getElementById('card-student').selectedIndex].text),
                    amount: parseFloat(amount),
                    method: 'Card Payment',
                    status: 'Successful'
                });
            }, 1500);
        });
    }

    // Record External Payment
    if (recordExternalPayment) {
        recordExternalPayment.addEventListener('click', function () {
            const student = document.getElementById('external-student').value;
            const amount = document.getElementById('external-amount').value;
            const paymentDate = document.getElementById('payment-date').value;
            const paymentMethod = document.getElementById('payment-method').value;

            if (!student || !amount || !paymentDate || !paymentMethod) {
                alert('Please fill in all required fields.');
                return;
            }

            // Simulate payment processing
            setTimeout(function () {
                document.getElementById('process-payment-modal').style.display = 'none';
                document.getElementById('payment-confirmation-modal').style.display = 'flex';

                // Update confirmation details
                document.getElementById('confirmation-student').textContent = document.getElementById('external-student').options[document.getElementById('external-student').selectedIndex].text;
                document.getElementById('confirmation-method').textContent = document.getElementById('payment-method').options[document.getElementById('payment-method').selectedIndex].text;
                document.getElementById('confirmation-amount').textContent = `KES. ${parseFloat(amount).toLocaleString()}`;
                document.getElementById('confirmation-date').textContent = paymentDate;

                // Generate a unique transaction ID
                const now = new Date();
                const transactionId = `TRX-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${Math.floor(Math.random() * 100000)}`;
                document.getElementById('confirmation-transaction-id').textContent = `Transaction ID: ${transactionId}`;

                // After confirmation, add to transactions table
                addNewTransaction({
                    date: paymentDate,
                    id: transactionId,
                    student: document.getElementById('external-student').options[document.getElementById('external-student').selectedIndex].text,
                    parent: getParentNameByStudent(document.getElementById('external-student').options[document.getElementById('external-student').selectedIndex].text),
                    amount: parseFloat(amount),
                    method: document.getElementById('payment-method').options[document.getElementById('payment-method').selectedIndex].text,
                    status: 'Verified'
                });
            }, 1000);
        });
    }

    // Done button in confirmation modal
    const doneConfirmation = document.getElementById('done-confirmation');
    if (doneConfirmation) {
        doneConfirmation.addEventListener('click', function () {
            document.getElementById('payment-confirmation-modal').style.display = 'none';
        });
    }
}

/**
 * Get parent name by student name
 * @param {string} studentName - Name of the student
 * @returns {string} - Name of the parent
 */
function getParentNameByStudent(studentName) {
    const studentParentMap = {
        'Emily Mwangi': 'James Mwangi',
        'David Kamau': 'Peter Kamau',
        'Sarah Njeri': 'Mary Njeri'
    };

    return studentParentMap[studentName] || 'Unknown Parent';
}

/**
 * Add a new transaction to the table
 * @param {Object} transaction - Transaction details
 */
function addNewTransaction(transaction) {
    const tbody = document.getElementById('transaction-table-body');
    if (!tbody) return;

    const tr = document.createElement('tr');

    tr.innerHTML = `
        <td>${transaction.date}</td>
        <td>${transaction.id}</td>
        <td>${transaction.student}</td>
        <td>${transaction.parent}</td>
        <td>KES ${transaction.amount.toLocaleString()}</td>
        <td>${transaction.method}</td>
        <td><span class="status-badge success">${transaction.status}</span></td>
        <td>
            <div class="table-actions">
                <button class="table-action-btn view-transaction-btn" title="View Details">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="table-action-btn" title="Download Receipt">
                    <i class="fas fa-download"></i>
                </button>
                <button class="table-action-btn" title="Email Receipt">
                    <i class="fas fa-envelope"></i>
                </button>
            </div>
        </td>
    `;

    // Add click event to view transaction button
    tr.querySelector('.view-transaction-btn').addEventListener('click', function () {
        document.getElementById('transaction-detail-modal').style.display = 'flex';

        // Update transaction details
        document.getElementById('detail-transaction-id').textContent = transaction.id;
        document.getElementById('detail-date').textContent = `${transaction.date}, ${new Date().toLocaleTimeString()}`;
        document.getElementById('detail-amount').textContent = `KES. ${transaction.amount.toLocaleString()}`;
        document.getElementById('detail-payment-method').textContent = transaction.method;
        document.getElementById('detail-status').innerHTML = `<span class="status-badge success">${transaction.status}</span>`;
        document.getElementById('detail-student').textContent = transaction.student;
        document.getElementById('detail-parent').textContent = transaction.parent;
        document.getElementById('detail-contact').textContent = '+254 712 345 678'; // Sample contact
        document.getElementById('detail-route').textContent = 'B4 (Westlands - School)'; // Sample route
        document.getElementById('detail-transport-fee').textContent = `KES. ${(transaction.amount * 0.9).toLocaleString()}`; // 90% of amount
        document.getElementById('detail-service-fee').textContent = `KES. ${(transaction.amount * 0.1).toLocaleString()}`; // 10% of amount
        document.getElementById('detail-sms-charges').textContent = 'KES. 0';
        document.getElementById('detail-total').textContent = `KES. ${transaction.amount.toLocaleString()}`;
    });

    // Insert at the beginning of the table
    tbody.insertBefore(tr, tbody.firstChild);
}

/**
 * Initialize progress circles
 */
function initProgressCircles() {
    const progressCircles = document.querySelectorAll('.progress-circle');

    progressCircles.forEach(circle => {
        const percentage = circle.getAttribute('data-percentage');
        const radius = circle.querySelector('.progress-ring-circle').getAttribute('r');
        const circumference = 2 * Math.PI * radius;

        const progressCircle = circle.querySelector('.progress-ring-circle');
        progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
        progressCircle.style.strokeDashoffset = circumference - (percentage / 100) * circumference;
    });
}

/**
 * Populate transaction table with sample data
 */
function populateTransactionTable() {
    const tbody = document.getElementById('transaction-table-body');
    if (!tbody) return;

    const transactions = [
        {
            date: '2025-03-19',
            id: 'TRX-20250319-12345',
            student: 'Emily Mwangi',
            parent: 'James Mwangi',
            amount: 5500,
            method: 'M-Pesa',
            status: 'Successful'
        },
        {
            date: '2025-03-18',
            id: 'TRX-20250318-98765',
            student: 'David Kamau',
            parent: 'Peter Kamau',
            amount: 6000,
            method: 'Card Payment',
            status: 'Successful'
        },
        {
            date: '2025-03-15',
            id: 'TRX-20250315-45678',
            student: 'Sarah Njeri',
            parent: 'Mary Njeri',
            amount: 12000,
            method: 'M-Pesa',
            status: 'Successful'
        },
        {
            date: '2025-03-12',
            id: 'TRX-20250312-34567',
            student: 'John Ochieng',
            parent: 'Daniel Ochieng',
            amount: 7500,
            method: 'Cash',
            status: 'Verified'
        },
        {
            date: '2025-03-10',
            id: 'TRX-20250310-87654',
            student: 'Lucy Wanjiku',
            parent: 'Jane Wanjiku',
            amount: 5000,
            method: 'Bank Transfer',
            status: 'Successful'
        },
        {
            date: '2025-03-05',
            id: 'TRX-20250305-23456',
            student: 'Michael Otieno',
            parent: 'Robert Otieno',
            amount: 8500,
            method: 'M-Pesa',
            status: 'Successful'
        },
        {
            date: '2025-03-02',
            id: 'TRX-20250302-76543',
            student: 'Grace Wambui',
            parent: 'Rachel Wambui',
            amount: 6500,
            method: 'Card Payment',
            status: 'Successful'
        },
        {
            date: '2025-02-28',
            id: 'TRX-20250228-65432',
            student: 'Alex Ndirangu',
            parent: 'Kennedy Ndirangu',
            amount: 5500,
            method: 'Cash',
            status: 'Verified'
        },
        {
            date: '2025-02-25',
            id: 'TRX-20250225-54321',
            student: 'Faith Muthoni',
            parent: 'Catherine Muthoni',
            amount: 7000,
            method: 'M-Pesa',
            status: 'Successful'
        },
        {
            date: '2025-02-20',
            id: 'TRX-20250220-43210',
            student: 'Brian Kipchoge',
            parent: 'Samuel Kipchoge',
            amount: 9000,
            method: 'Bank Transfer',
            status: 'Verified'
        }
    ];

    transactions.forEach(transaction => {
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${transaction.date}</td>
            <td>${transaction.id}</td>
            <td>${transaction.student}</td>
            <td>${transaction.parent}</td>
            <td>KES ${transaction.amount.toLocaleString()}</td>
            <td>${transaction.method}</td>
            <td><span class="status-badge success">${transaction.status}</span></td>
            <td>
                <div class="table-actions">
                    <button class="table-action-btn view-transaction-btn" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="table-action-btn" title="Download Receipt">
                        <i class="fas fa-download"></i>
                    </button>
                    <button class="table-action-btn" title="Email Receipt">
                        <i class="fas fa-envelope"></i>
                    </button>
                </div>
            </td>
        `;

        // Add click event to view transaction button
        tr.querySelector('.view-transaction-btn').addEventListener('click', function () {
            document.getElementById('transaction-detail-modal').style.display = 'flex';

            // Update transaction details
            document.getElementById('detail-transaction-id').textContent = transaction.id;
            document.getElementById('detail-date').textContent = `${transaction.date}, 10:30 AM`; // Sample time
            document.getElementById('detail-amount').textContent = `KES ${transaction.amount.toLocaleString()}`;
            document.getElementById('detail-payment-method').textContent = transaction.method;
            document.getElementById('detail-status').innerHTML = `<span class="status-badge success">${transaction.status}</span>`;
            document.getElementById('detail-student').textContent = transaction.student;
            document.getElementById('detail-parent').textContent = transaction.parent;
            document.getElementById('detail-contact').textContent = '+254 712 345 678'; // Sample contact
            document.getElementById('detail-route').textContent = 'B4 (Westlands - School)'; // Sample route
            document.getElementById('detail-transport-fee').textContent = `KES ${(transaction.amount * 0.9).toLocaleString()}`; // 90% of amount
            document.getElementById('detail-service-fee').textContent = `KES ${(transaction.amount * 0.1).toLocaleString()}`; // 10% of amount
            document.getElementById('detail-sms-charges').textContent = 'KES 0';
            document.getElementById('detail-total').textContent = `KES ${transaction.amount.toLocaleString()}`;
        });

        tbody.appendChild(tr);
    });
}

/**
 * Populate balances table with sample data
 */
function populateBalancesTable() {
    const tbody = document.getElementById('balances-table-body');
    if (!tbody) return;

    const balances = [
        {
            student: 'John Ochieng',
            parent: 'Daniel Ochieng',
            route: 'A1 (CBD - School)',
            totalAmount: 15000,
            paidAmount: 7500,
            balance: 7500,
            dueDate: '2025-03-25',
            status: 'Upcoming'
        },
        {
            student: 'Lucy Wanjiku',
            parent: 'Jane Wanjiku',
            route: 'A2 (Eastlands - School)',
            totalAmount: 12000,
            paidAmount: 5000,
            balance: 7000,
            dueDate: '2025-03-15',
            status: 'Overdue'
        },
        {
            student: 'Alex Ndirangu',
            parent: 'Kennedy Ndirangu',
            route: 'B3 (Karen - School)',
            totalAmount: 18000,
            paidAmount: 5500,
            balance: 12500,
            dueDate: '2025-03-20',
            status: 'Overdue'
        },
        {
            student: 'Faith Muthoni',
            parent: 'Catherine Muthoni',
            route: 'B4 (Westlands - School)',
            totalAmount: 15000,
            paidAmount: 7000,
            balance: 8000,
            dueDate: '2025-03-30',
            status: 'Upcoming'
        },
        {
            student: 'Brian Kipchoge',
            parent: 'Samuel Kipchoge',
            route: 'A1 (CBD - School)',
            totalAmount: 15000,
            paidAmount: 9000,
            balance: 6000,
            dueDate: '2025-04-05',
            status: 'Upcoming'
        },
        {
            student: 'Grace Wambui',
            parent: 'Rachel Wambui',
            route: 'A2 (Eastlands - School)',
            totalAmount: 12000,
            paidAmount: 6500,
            balance: 5500,
            dueDate: '2025-03-18',
            status: 'Overdue'
        },
        {
            student: 'Peter Mwangi',
            parent: 'James Mwangi',
            route: 'B3 (Karen - School)',
            totalAmount: 18000,
            paidAmount: 0,
            balance: 18000,
            dueDate: '2025-04-10',
            status: 'Upcoming'
        },
        {
            student: 'Elizabeth Njoroge',
            parent: 'David Njoroge',
            route: 'B4 (Westlands - School)',
            totalAmount: 15000,
            paidAmount: 0,
            balance: 15000,
            dueDate: '2025-03-10',
            status: 'Overdue'
        }
    ];

    balances.forEach(balance => {
        const tr = document.createElement('tr');

        const statusClass = balance.status === 'Overdue' ? 'danger' : 'warning';

        tr.innerHTML = `
            <td>${balance.student}</td>
            <td>${balance.parent}</td>
            <td>${balance.route}</td>
            <td>KES ${balance.totalAmount.toLocaleString()}</td>
            <td>KES ${balance.paidAmount.toLocaleString()}</td>
            <td>KES ${balance.balance.toLocaleString()}</td>
            <td>${balance.dueDate}</td>
            <td><span class="status-badge ${statusClass}">${balance.status}</span></td>
            <td>
                <div class="table-actions">
                    <button class="table-action-btn process-payment-btn" title="Process Payment">
                        <i class="fas fa-credit-card"></i>
                    </button>
                    <button class="table-action-btn send-reminder-btn" title="Send Reminder">
                        <i class="fas fa-envelope"></i>
                    </button>
                    <button class="table-action-btn" title="More Options">
                        <i class="fas fa-ellipsis-v"></i>
                    </button>
                </div>
            </td>
        `;

        // Add click event to process payment button
        tr.querySelector('.process-payment-btn').addEventListener('click', function () {
            document.getElementById('process-payment-modal').style.display = 'flex';
        });

        // Add click event to send reminder button
        tr.querySelector('.send-reminder-btn').addEventListener('click', function () {
            document.getElementById('send-reminder-modal').style.display = 'flex';
            document.getElementById('reminder-count').textContent = '1';
        });

        tbody.appendChild(tr);
    });
}

/**
 * Populate invoice table with sample data
 */
function populateInvoiceTable() {
    const tbody = document.getElementById('invoice-table-body');
    if (!tbody) return;

    const invoices = [
        {
            id: 'INV-20250301-12345',
            student: 'John Ochieng',
            parent: 'Daniel Ochieng',
            issueDate: '2025-03-01',
            dueDate: '2025-03-25',
            amount: 15000,
            status: 'Unpaid'
        },
        {
            id: 'INV-20250301-23456',
            student: 'Lucy Wanjiku',
            parent: 'Jane Wanjiku',
            issueDate: '2025-03-01',
            dueDate: '2025-03-15',
            amount: 12000,
            status: 'Partially Paid'
        },
        {
            id: 'INV-20250301-34567',
            student: 'Alex Ndirangu',
            parent: 'Kennedy Ndirangu',
            issueDate: '2025-03-01',
            dueDate: '2025-03-20',
            amount: 18000,
            status: 'Partially Paid'
        },
        {
            id: 'INV-20250301-45678',
            student: 'Faith Muthoni',
            parent: 'Catherine Muthoni',
            issueDate: '2025-03-01',
            dueDate: '2025-03-30',
            amount: 15000,
            status: 'Partially Paid'
        },
        {
            id: 'INV-20250301-56789',
            student: 'Brian Kipchoge',
            parent: 'Samuel Kipchoge',
            issueDate: '2025-03-01',
            dueDate: '2025-04-05',
            amount: 15000,
            status: 'Partially Paid'
        },
        {
            id: 'INV-20250301-67890',
            student: 'Grace Wambui',
            parent: 'Rachel Wambui',
            issueDate: '2025-03-01',
            dueDate: '2025-03-18',
            amount: 12000,
            status: 'Partially Paid'
        },
        {
            id: 'INV-20250301-78901',
            student: 'Peter Mwangi',
            parent: 'James Mwangi',
            issueDate: '2025-03-01',
            dueDate: '2025-04-10',
            amount: 18000,
            status: 'Unpaid'
        },
        {
            id: 'INV-20250301-89012',
            student: 'Elizabeth Njoroge',
            parent: 'David Njoroge',
            issueDate: '2025-03-01',
            dueDate: '2025-03-10',
            amount: 15000,
            status: 'Unpaid'
        },
        {
            id: 'INV-20250201-90123',
            student: 'Emily Mwangi',
            parent: 'James Mwangi',
            issueDate: '2025-02-01',
            dueDate: '2025-02-25',
            amount: 5500,
            status: 'Paid'
        },
        {
            id: 'INV-20250201-01234',
            student: 'David Kamau',
            parent: 'Peter Kamau',
            issueDate: '2025-02-01',
            dueDate: '2025-02-25',
            amount: 6000,
            status: 'Paid'
        },
        {
            id: 'INV-20250201-12346',
            student: 'Sarah Njeri',
            parent: 'Mary Njeri',
            issueDate: '2025-02-01',
            dueDate: '2025-02-25',
            amount: 12000,
            status: 'Paid'
        }
    ];

    invoices.forEach(invoice => {
        const tr = document.createElement('tr');

        let statusClass;
        switch (invoice.status) {
            case 'Paid':
                statusClass = 'success';
                break;
            case 'Partially Paid':
                statusClass = 'warning';
                break;
            case 'Unpaid':
                statusClass = 'danger';
                break;
            default:
                statusClass = 'info';
        }

        tr.innerHTML = `
            <td>
                <input type="checkbox" class="invoice-checkbox">
            </td>
            <td>${invoice.id}</td>
            <td>${invoice.student}</td>
            <td>${invoice.parent}</td>
            <td>${invoice.issueDate}</td>
            <td>${invoice.dueDate}</td>
            <td>KES ${invoice.amount.toLocaleString()}</td>
            <td><span class="status-badge ${statusClass}">${invoice.status}</span></td>
            <td>
                <div class="table-actions">
                    <button class="table-action-btn" title="View Invoice">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="table-action-btn" title="Download Invoice">
                        <i class="fas fa-download"></i>
                    </button>
                    <button class="table-action-btn process-invoice-btn" title="Process Payment">
                        <i class="fas fa-credit-card"></i>
                    </button>
                </div>
            </td>
        `;

        // Add click event to process invoice button
        tr.querySelector('.process-invoice-btn').addEventListener('click', function () {
            document.getElementById('process-payment-modal').style.display = 'flex';
        });

        // Add change event to checkbox
        tr.querySelector('.invoice-checkbox').addEventListener('change', function () {
            // Update bulk action buttons state
            updateBulkActionButtons();
        });

        tbody.appendChild(tr);
    });
}

// Initialize custom preview message in send reminder modal
const reminderMessage = document.getElementById('reminder-message');
const customMessagePreview = document.querySelector('.custom-message-preview');

if (reminderMessage && customMessagePreview) {
    reminderMessage.addEventListener('input', function () {
        customMessagePreview.textContent = this.value;
    });
}

// Handle send reminders button click
const sendRemindersBtn = document.getElementById('send-reminders-btn');
if (sendRemindersBtn) {
    sendRemindersBtn.addEventListener('click', function () {
        // Simulate sending reminders
        document.getElementById('send-reminder-modal').style.display = 'none';

        // Show success message
        alert('Payment reminders sent successfully!');
    });
}

// Handle apply discount button click
const applyDiscountBtn = document.getElementById('apply-discount-btn');
if (applyDiscountBtn) {
    applyDiscountBtn.addEventListener('click', function () {
        // Get discount details
        const discountType = document.querySelector('input[name="discount-type"]:checked').value;
        const discountAmount = discountType === 'percentage'
            ? document.getElementById('discount-percentage').value + '%'
            : 'KES ' + document.getElementById('discount-amount').value;

        const reason = document.getElementById('discount-reason').value === 'other'
            ? document.getElementById('other-discount-reason').value
            : document.getElementById('discount-reason').options[document.getElementById('discount-reason').selectedIndex].text;

        document.getElementById('apply-discount-modal').style.display = 'none';

        // Show success message
        alert(`Discount of ${discountAmount} has been applied successfully for ${document.getElementById('discount-count').textContent} student(s) due to ${reason}.`);
    });
}

// Handle export data button click
const startExportBtn = document.getElementById('start-export-btn');
if (startExportBtn) {
    startExportBtn.addEventListener('click', function () {
        // Get export details
        const format = document.querySelector('input[name="export-format"]:checked').value;
        const dateRange = document.getElementById('export-date-range').value;

        document.getElementById('export-options-modal').style.display = 'none';

        // Show success message
        alert(`Data exported successfully as ${format.toUpperCase()} format for ${dateRange} period.`);
    });
}

// Handle create report button click
const createReportBtn = document.getElementById('create-report-btn');
if (createReportBtn) {
    createReportBtn.addEventListener('click', function () {
        // Get report details
        const reportName = document.getElementById('report-name').value || 'Custom Financial Report';
        const reportPeriod = document.getElementById('report-period').value;

        document.getElementById('custom-report-modal').style.display = 'none';

        // Show success message
        alert(`Report "${reportName}" for ${reportPeriod} period has been created successfully.`);
    });
}
