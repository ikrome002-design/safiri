/*
   Safiri by Citrus - Security & Safety JavaScript
   Script for security and safety functionality
*/

document.addEventListener('DOMContentLoaded', function() {
    // Initialize date and time display
    updateDateTime();
    setInterval(updateDateTime, 60000); // Update every minute

    // Initialize UI elements
    initializeTabs();
    initializePopups();
    initializeVerificationMethods();
    initializeSecurityCodes();
    initializeIncidentReporting();
    initializeGuidelines();
    initializeSafetyReports();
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
 * Initializes the verification methods section
 */
function initializeVerificationMethods() {
    // Facial Recognition Verification
    const facialRecognitionBtn = document.getElementById('facialRecognitionBtn');
    if (facialRecognitionBtn) {
        facialRecognitionBtn.addEventListener('click', () => {
            // In a real app, this would activate the device camera
            alert('Facial recognition would be initiated here. This would activate your camera for verification.');
        });
    }

    // PIN Verification
    const pinVerificationBtn = document.getElementById('pinVerificationBtn');
    const pinVerificationModal = document.getElementById('pinVerificationModal');
    if (pinVerificationBtn && pinVerificationModal) {
        pinVerificationBtn.addEventListener('click', () => {
            pinVerificationModal.classList.add('active');
        });
    }

    // Submit PIN
    const submitPinBtn = document.getElementById('submitPinBtn');
    const pinInput = document.getElementById('pinInput');
    if (submitPinBtn && pinInput) {
        submitPinBtn.addEventListener('click', () => {
            if (pinInput.value.length === 6) {
                // In a real app, this would verify the PIN with a server
                alert('PIN verification successful!');
                pinVerificationModal.classList.remove('active');
                pinInput.value = '';
            } else {
                alert('Please enter a valid 6-digit PIN');
            }
        });
    }

    // Cancel PIN verification
    const cancelPinBtn = document.getElementById('cancelPinBtn');
    if (cancelPinBtn && pinVerificationModal) {
        cancelPinBtn.addEventListener('click', () => {
            pinVerificationModal.classList.remove('active');
            if (pinInput) pinInput.value = '';
        });
    }

    // Biometric Verification
    const biometricVerificationBtn = document.getElementById('biometricVerificationBtn');
    if (biometricVerificationBtn) {
        biometricVerificationBtn.addEventListener('click', () => {
            // In a real app, this would use the device's biometric features
            alert('Biometric verification would be initiated here. This would activate your device\'s biometric sensor.');
        });
    }

    // Setup verification methods button
    const setupVerificationBtn = document.getElementById('setupVerificationBtn');
    if (setupVerificationBtn) {
        setupVerificationBtn.addEventListener('click', () => {
            alert('This would open a setup wizard for configuring your verification methods.');
        });
    }

    // Update PIN button
    const updatePinBtn = document.getElementById('updatePinBtn');
    if (updatePinBtn) {
        updatePinBtn.addEventListener('click', () => {
            alert('This would open a form to update your PIN.');
        });
    }

    // Update biometric data button
    const updateBiometricBtn = document.getElementById('updateBiometricBtn');
    if (updateBiometricBtn) {
        updateBiometricBtn.addEventListener('click', () => {
            alert('This would initiate the process to update your biometric data.');
        });
    }

    // Export verification history
    const exportVerificationHistoryBtn = document.getElementById('exportVerificationHistoryBtn');
    if (exportVerificationHistoryBtn) {
        exportVerificationHistoryBtn.addEventListener('click', () => {
            alert('Verification history would be exported to a CSV file.');
        });
    }
}

/**
 * Initializes the security codes section
 */
function initializeSecurityCodes() {
    // Scan QR Code
    const scanQRCodeBtn = document.getElementById('scanQRCodeBtn');
    if (scanQRCodeBtn) {
        scanQRCodeBtn.addEventListener('click', () => {
            // In a real app, this would open the camera to scan QR codes
            alert('QR code scanning would be initiated here. This would activate your camera.');
        });
    }

    // Verify Security Code
    const verifyCodeBtn = document.getElementById('verifyCodeBtn');
    const securityCodeInput = document.getElementById('securityCodeInput');
    if (verifyCodeBtn && securityCodeInput) {
        verifyCodeBtn.addEventListener('click', () => {
            if (securityCodeInput.value.length === 6) {
                // In a real app, this would verify the code with a server
                alert('Security code verification successful!');
                securityCodeInput.value = '';
            } else {
                alert('Please enter a valid 6-digit security code');
            }
        });
    }

    // Security Code History Tabs
    const historyTabs = document.querySelectorAll('.history-tab');
    const historyTabContents = document.querySelectorAll('.history-tab-content');

    historyTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and content
            historyTabs.forEach(t => t.classList.remove('active'));
            historyTabContents.forEach(content => content.classList.remove('active'));

            // Add active class to current tab
            tab.classList.add('active');

            // Show corresponding content
            const tabId = tab.getAttribute('data-history-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Export verification buttons
    const exportVerificationsBtn = document.getElementById('exportVerificationsBtn');
    if (exportVerificationsBtn) {
        exportVerificationsBtn.addEventListener('click', () => {
            alert('Recent verifications would be exported to a CSV file.');
        });
    }

    const exportFailedBtn = document.getElementById('exportFailedBtn');
    if (exportFailedBtn) {
        exportFailedBtn.addEventListener('click', () => {
            alert('Failed attempts would be exported to a CSV file.');
        });
    }
}

/**
 * Initializes the incident reporting section
 */
function initializeIncidentReporting() {
    // Show incident form when "Report New Incident" is clicked
    const newIncidentBtn = document.getElementById('newIncidentBtn');
    const incidentForm = document.getElementById('incidentForm');
    if (newIncidentBtn && incidentForm) {
        newIncidentBtn.addEventListener('click', () => {
            incidentForm.classList.add('active');
            // Scroll to the form
            incidentForm.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Hide incident form when "Cancel" is clicked
    const cancelIncidentBtn = document.getElementById('cancelIncidentBtn');
    if (cancelIncidentBtn && incidentForm) {
        cancelIncidentBtn.addEventListener('click', () => {
            incidentForm.classList.remove('active');
        });
    }

    // Handle incident category selection to show relevant subfields
    const incidentCategory = document.getElementById('incidentCategory');
    const studentIncidentGroup = document.getElementById('studentIncidentGroup');
    const roadIncidentGroup = document.getElementById('roadIncidentGroup');
    const vehicleIncidentGroup = document.getElementById('vehicleIncidentGroup');
    const otherIncidentGroup = document.getElementById('otherIncidentGroup');

    if (incidentCategory) {
        // Hide all subcategory groups initially
        if (studentIncidentGroup) studentIncidentGroup.style.display = 'none';
        if (roadIncidentGroup) roadIncidentGroup.style.display = 'none';
        if (vehicleIncidentGroup) vehicleIncidentGroup.style.display = 'none';
        if (otherIncidentGroup) otherIncidentGroup.style.display = 'none';

        incidentCategory.addEventListener('change', () => {
            // Hide all subcategory groups
            if (studentIncidentGroup) studentIncidentGroup.style.display = 'none';
            if (roadIncidentGroup) roadIncidentGroup.style.display = 'none';
            if (vehicleIncidentGroup) vehicleIncidentGroup.style.display = 'none';
            if (otherIncidentGroup) otherIncidentGroup.style.display = 'none';

            // Show relevant subcategory based on selection
            const selectedCategory = incidentCategory.value;
            if (selectedCategory === 'student' && studentIncidentGroup) {
                studentIncidentGroup.style.display = 'block';
            } else if (selectedCategory === 'road' && roadIncidentGroup) {
                roadIncidentGroup.style.display = 'block';
            } else if (selectedCategory === 'vehicle' && vehicleIncidentGroup) {
                vehicleIncidentGroup.style.display = 'block';
            } else if (selectedCategory === 'other' && otherIncidentGroup) {
                otherIncidentGroup.style.display = 'block';
            }
        });
    }

    // Handle incident form submission
    const submitIncidentForm = document.getElementById('submitIncidentForm');
    if (submitIncidentForm) {
        submitIncidentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app, this would submit the incident report to a server
            alert('Incident report submitted successfully!');
            submitIncidentForm.reset();
            if (incidentForm) incidentForm.classList.remove('active');
        });
    }

    // Handle incident category cards
    const categoryCards = document.querySelectorAll('.category-card');
    if (categoryCards.length && incidentCategory) {
        categoryCards.forEach(card => {
            card.addEventListener('click', () => {
                const category = card.getAttribute('data-category');
                // Show the form
                if (incidentForm) {
                    incidentForm.classList.add('active');
                    incidentForm.scrollIntoView({ behavior: 'smooth' });
                }
                // Set the category in the dropdown
                incidentCategory.value = category;
                // Trigger change event to show relevant subcategory
                const event = new Event('change');
                incidentCategory.dispatchEvent(event);
            });
        });
    }

    // Handle report status filter
    const reportStatusFilter = document.getElementById('reportStatusFilter');
    if (reportStatusFilter) {
        reportStatusFilter.addEventListener('change', () => {
            // In a real app, this would filter the incidents table
            console.log('Filtering by status:', reportStatusFilter.value);
        });
    }

    // Handle report export
    const exportReportsBtn = document.getElementById('exportReportsBtn');
    if (exportReportsBtn) {
        exportReportsBtn.addEventListener('click', () => {
            alert('Reports would be exported to a CSV file.');
        });
    }

    // View report buttons
    const viewReportBtns = document.querySelectorAll('.view-report');
    const incidentDetailsModal = document.getElementById('incidentDetailsModal');
    if (viewReportBtns.length && incidentDetailsModal) {
        viewReportBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const reportId = btn.getAttribute('data-id');
                // In a real app, this would load the specific report details
                console.log('Viewing report:', reportId);
                incidentDetailsModal.classList.add('active');
            });
        });
    }
}

/**
 * Initializes the guidelines section
 */
function initializeGuidelines() {
    // Initialize the accordion
    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        if (header) {
            header.addEventListener('click', () => {
                // Toggle current item
                item.classList.toggle('active');
            });
        }
    });

    // Print guidelines button
    const printGuidelinesBtn = document.getElementById('printGuidelinesBtn');
    if (printGuidelinesBtn) {
        printGuidelinesBtn.addEventListener('click', () => {
            window.print();
        });
    }

    // Download guidelines as PDF
    const downloadGuidelinesBtn = document.getElementById('downloadGuidelinesBtn');
    if (downloadGuidelinesBtn) {
        downloadGuidelinesBtn.addEventListener('click', () => {
            alert('Guidelines would be downloaded as a PDF file.');
        });
    }
}

/**
 * Initializes the safety reports section
 */
function initializeSafetyReports() {
    // Initialize charts
    initializeCharts();

    // Handle report period filter
    const reportPeriodFilter = document.getElementById('reportPeriodFilter');
    if (reportPeriodFilter) {
        reportPeriodFilter.addEventListener('change', () => {
            // In a real app, this would update the charts and data
            console.log('Filtering by period:', reportPeriodFilter.value);
        });
    }

    // Export history data
    const exportHistoryBtn = document.getElementById('exportHistoryBtn');
    if (exportHistoryBtn) {
        exportHistoryBtn.addEventListener('click', () => {
            alert('Incident history would be exported to a CSV file.');
        });
    }
}

/**
 * Initializes the Chart.js charts
 */
function initializeCharts() {
    // Incidents by Category chart
    const incidentsByCategoryChart = document.getElementById('incidentsByCategory');
    if (incidentsByCategoryChart && typeof Chart !== 'undefined') {
        new Chart(incidentsByCategoryChart, {
            type: 'doughnut',
            data: {
                labels: ['Student-Related', 'Road & Traffic', 'Vehicle-Related', 'Other'],
                datasets: [{
                    data: [4, 3, 2, 1],
                    backgroundColor: [
                        'rgba(33, 150, 243, 0.7)',
                        'rgba(255, 152, 0, 0.7)',
                        'rgba(244, 67, 54, 0.7)',
                        'rgba(158, 158, 158, 0.7)'
                    ],
                    borderColor: [
                        'rgba(33, 150, 243, 1)',
                        'rgba(255, 152, 0, 1)',
                        'rgba(244, 67, 54, 1)',
                        'rgba(158, 158, 158, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                    }
                }
            }
        });
    }

    // Safety Trend chart
    const safetyTrendChart = document.getElementById('safetyTrend');
    if (safetyTrendChart && typeof Chart !== 'undefined') {
        new Chart(safetyTrendChart, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Safety Score',
                    data: [92, 94, 93, 95, 97, 98],
                    borderColor: 'rgba(76, 175, 80, 1)',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Incidents',
                    data: [5, 4, 4, 3, 2, 1],
                    borderColor: 'rgba(244, 67, 54, 1)',
                    backgroundColor: 'rgba(244, 67, 54, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 80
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