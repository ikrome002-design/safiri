/*
   Safiri by Citrus - Vehicle Management JavaScript
   Script for vehicle management functionality
*/

document.addEventListener('DOMContentLoaded', function() {
    // Initialize date and time display
    updateDateTime();
    setInterval(updateDateTime, 60000); // Update every minute

    // Initialize UI elements
    initializeTabs();
    initializePopups();
    initializeInspectionForms();
    initializeRefuelingForm();
    initializeMaintenanceForm();
    initializeModals();
    initializeFuelConsumptionChart();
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
 * Initializes the inspection forms
 */
function initializeInspectionForms() {
    // Toggle between pre-trip and post-trip inspection forms
    const inspectionTypeBtns = document.querySelectorAll('.inspection-type-btn');
    const inspectionForms = document.querySelectorAll('.inspection-form');

    inspectionTypeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and forms
            inspectionTypeBtns.forEach(b => b.classList.remove('active'));
            inspectionForms.forEach(form => form.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Show corresponding form
            const formType = btn.getAttribute('data-type');
            document.getElementById(`${formType}-form`).classList.add('active');
        });
    });

    // Show/hide issue details section in post-trip form
    const issuesRadios = document.querySelectorAll('input[name="issues-found"]');
    const issueDetails = document.getElementById('issueDetails');

    if (issuesRadios.length && issueDetails) {
        issuesRadios.forEach(radio => {
            radio.addEventListener('change', () => {
                if (radio.value === 'yes') {
                    issueDetails.classList.add('active');
                } else {
                    issueDetails.classList.remove('active');
                }
            });
        });
    }

    // Handle form submissions
    const preInspectionForm = document.getElementById('preInspectionForm');
    const postInspectionForm = document.getElementById('postInspectionForm');

    if (preInspectionForm) {
        preInspectionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real application, you would submit the form data to a server
            alert('Pre-trip inspection submitted successfully!');
            preInspectionForm.reset();
        });
    }

    if (postInspectionForm) {
        postInspectionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real application, you would submit the form data to a server
            alert('Post-trip inspection submitted successfully!');
            postInspectionForm.reset();
        });
    }

    // Report issue button
    const reportIssueBtn = document.getElementById('reportIssueBtn');
    if (reportIssueBtn) {
        reportIssueBtn.addEventListener('click', () => {
            alert('Issue reporting form will open here');
            // In a real application, this would open a modal or navigate to an issue form
        });
    }

    // Request deep cleaning button
    const reportCleaningBtn = document.getElementById('reportCleaningBtn');
    if (reportCleaningBtn) {
        reportCleaningBtn.addEventListener('click', () => {
            alert('Deep cleaning request submitted');
            // In a real application, this would send a request to the server
        });
    }

    // New inspection button
    const newInspectionBtn = document.getElementById('newInspectionBtn');
    if (newInspectionBtn) {
        newInspectionBtn.addEventListener('click', () => {
            // Reset and show the pre-trip form by default
            if (preInspectionForm) preInspectionForm.reset();
            
            // Activate pre-trip button and form
            inspectionTypeBtns.forEach(btn => {
                if (btn.getAttribute('data-type') === 'pre-trip') {
                    btn.click();
                }
            });
            
            // Scroll to inspection form
            document.querySelector('.inspection-selector').scrollIntoView({ behavior: 'smooth' });
        });
    }
}

/**
 * Initializes the refueling form and functionality
 */
function initializeRefuelingForm() {
    const addRefuelingBtn = document.getElementById('addRefuelingBtn');
    const refuelingForm = document.getElementById('refuelingForm');
    const addRefuelingForm = document.getElementById('addRefuelingForm');
    const cancelRefuelingBtn = document.getElementById('cancelRefuelingBtn');

    // Show refueling form
    if (addRefuelingBtn && refuelingForm) {
        addRefuelingBtn.addEventListener('click', () => {
            refuelingForm.classList.add('active');
            // Scroll to form
            refuelingForm.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Hide refueling form
    if (cancelRefuelingBtn && refuelingForm) {
        cancelRefuelingBtn.addEventListener('click', () => {
            refuelingForm.classList.remove('active');
        });
    }

    // Auto-calculate total cost
    if (addRefuelingForm) {
        const fuelAmountInput = addRefuelingForm.querySelector('input[name="fuel-amount"]');
        const costPerLiterInput = addRefuelingForm.querySelector('input[name="cost-per-liter"]');
        const totalCostInput = addRefuelingForm.querySelector('input[name="total-cost"]');

        if (fuelAmountInput && costPerLiterInput && totalCostInput) {
            const calculateTotal = () => {
                const amount = parseFloat(fuelAmountInput.value) || 0;
                const costPerLiter = parseFloat(costPerLiterInput.value) || 0;
                const total = (amount * costPerLiter).toFixed(2);
                totalCostInput.value = total;
            };

            fuelAmountInput.addEventListener('input', calculateTotal);
            costPerLiterInput.addEventListener('input', calculateTotal);
        }

        // Handle form submission
        addRefuelingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real application, you would submit the form data to a server
            alert('Refueling entry saved successfully!');
            addRefuelingForm.reset();
            refuelingForm.classList.remove('active');
        });
    }

    // Period filter buttons
    const periodBtns = document.querySelectorAll('.period-btn');
    periodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            periodBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            // In a real application, this would update the chart data based on the selected period
        });
    });

    // Refueling history filter
    const refuelingPeriodFilter = document.getElementById('refuelingPeriodFilter');
    if (refuelingPeriodFilter) {
        refuelingPeriodFilter.addEventListener('change', () => {
            // In a real application, this would filter the refueling history table
        });
    }
}

/**
 * Initializes the maintenance form and functionality
 */
function initializeMaintenanceForm() {
    const newMaintenanceBtn = document.getElementById('newMaintenanceBtn');
    const maintenanceForm = document.getElementById('maintenanceForm');
    const submitMaintenanceForm = document.getElementById('submitMaintenanceForm');
    const cancelMaintenanceBtn = document.getElementById('cancelMaintenanceBtn');

    // Show maintenance form
    if (newMaintenanceBtn && maintenanceForm) {
        newMaintenanceBtn.addEventListener('click', () => {
            maintenanceForm.classList.add('active');
            // Scroll to form
            maintenanceForm.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Hide maintenance form
    if (cancelMaintenanceBtn && maintenanceForm) {
        cancelMaintenanceBtn.addEventListener('click', () => {
            maintenanceForm.classList.remove('active');
        });
    }

    // Handle form submission
    if (submitMaintenanceForm) {
        submitMaintenanceForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real application, you would submit the form data to a server
            alert('Maintenance request submitted successfully!');
            submitMaintenanceForm.reset();
            maintenanceForm.classList.remove('active');
        });
    }

    // Maintenance status filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            // In a real application, this would filter the maintenance requests table
        });
    });

    // Date range filter
    const applyDateFilterBtn = document.getElementById('applyDateFilterBtn');
    if (applyDateFilterBtn) {
        applyDateFilterBtn.addEventListener('click', () => {
            const fromDate = document.getElementById('historyFromDate').value;
            const toDate = document.getElementById('historyToDate').value;
            // In a real application, this would filter the maintenance history table
            console.log(`Filtering from ${fromDate} to ${toDate}`);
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

    // Modal trigger buttons
    // Example for inspection report modal:
    const inspectionViewBtns = document.querySelectorAll('.history-table .icon-btn');
    const inspectionReportModal = document.getElementById('inspectionReportModal');

    if (inspectionViewBtns.length && inspectionReportModal) {
        inspectionViewBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                inspectionReportModal.classList.add('active');
            });
        });
    }

    // Print vehicle details button
    const printVehicleBtn = document.getElementById('printVehicleBtn');
    if (printVehicleBtn) {
        printVehicleBtn.addEventListener('click', () => {
            window.print();
        });
    }
}

/**
 * Initializes the fuel consumption chart
 */
function initializeFuelConsumptionChart() {
    const chartCanvas = document.getElementById('fuelConsumptionChart');
    
    if (chartCanvas && typeof Chart !== 'undefined') {
        // Sample data - in a real application, this would come from the server
        const chartData = {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [
                {
                    label: 'Fuel Consumption (L/100km)',
                    data: [8.4, 8.2, 7.9, 8.3],
                    borderColor: '#1A73E8',
                    backgroundColor: 'rgba(26, 115, 232, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Distance Traveled (km x 100)',
                    data: [1.5, 2.2, 1.8, 1.6],
                    borderColor: '#4CAF50',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        };

        new Chart(chartCanvas, {
            type: 'line',
            data: chartData,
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
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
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