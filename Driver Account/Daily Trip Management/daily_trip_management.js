/**
 * Safiri by Citrus - Daily Trip Management JavaScript
 * Provides interactivity for the daily trip management functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize date and time display
    updateDateTime();
    
    // Set interval to update date and time every minute
    setInterval(updateDateTime, 60000);
    
    // Initialize Tab Navigation
    initTabNavigation();
    
    // Initialize Popups
    initPopups();
    
    // Initialize Trip Management Functions
    initTripManagement();
    
    // Initialize Modals
    initModals();
});

/**
 * Updates the current date and time display
 */
function updateDateTime() {
    const currentDateTimeElement = document.getElementById('currentDateTime');
    if (currentDateTimeElement) {
        const now = new Date();
        
        // Format the date
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        
        const formattedDateTime = now.toLocaleDateString('en-US', options);
        currentDateTimeElement.textContent = formattedDateTime;
    }
}

/**
 * Initializes the tab navigation system
 */
function initTabNavigation() {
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
            
            // Save active tab to session storage
            sessionStorage.setItem('activeTripTab', tabId);
        });
    });
    
    // Check if there's a saved active tab in session storage
    const savedTab = sessionStorage.getItem('activeTripTab');
    if (savedTab) {
        const savedTabButton = document.querySelector(`[data-tab="${savedTab}"]`);
        if (savedTabButton) {
            savedTabButton.click();
        }
    }
}

/**
 * Initializes the user profile and notifications popups
 */
function initPopups() {
    // User Profile Popup Toggle
    const userProfileBtn = document.getElementById('userProfileBtn');
    const profilePopup = document.getElementById('profilePopup');
    
    if (userProfileBtn && profilePopup) {
        userProfileBtn.addEventListener('click', function(event) {
            event.stopPropagation();
            profilePopup.classList.toggle('active');
            // Close notifications popup if open
            if (notificationsPopup.classList.contains('active')) {
                notificationsPopup.classList.remove('active');
            }
        });
    }
    
    // Notifications Popup Toggle
    const notificationsBtn = document.getElementById('notificationsBtn');
    const notificationsPopup = document.getElementById('notificationsPopup');
    
    if (notificationsBtn && notificationsPopup) {
        notificationsBtn.addEventListener('click', function(event) {
            event.stopPropagation();
            notificationsPopup.classList.toggle('active');
            // Close profile popup if open
            if (profilePopup.classList.contains('active')) {
                profilePopup.classList.remove('active');
            }
        });
    }
    
    // Close popups when clicking outside
    document.addEventListener('click', function(event) {
        if (profilePopup && !profilePopup.contains(event.target) && !userProfileBtn.contains(event.target)) {
            profilePopup.classList.remove('active');
        }
        
        if (notificationsPopup && !notificationsPopup.contains(event.target) && !notificationsBtn.contains(event.target)) {
            notificationsPopup.classList.remove('active');
        }
    });
    
    // Mobile menu toggle
    const toggleMenu = document.querySelector('.toggle-menu');
    const sidebar = document.querySelector('.sidebar');
    
    if (toggleMenu && sidebar) {
        toggleMenu.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
}

/**
 * Initializes the trip management functionality
 */
function initTripManagement() {
    // View Students Buttons
    const viewStudentsBtns = document.querySelectorAll('.view-students-btn');
    viewStudentsBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const route = this.getAttribute('data-route');
            openStudentListModal(route);
        });
    });
    
    // View Trip Report Buttons
    const viewReportBtns = document.querySelectorAll('.view-report-btn');
    viewReportBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const route = this.getAttribute('data-route');
            showToast(`Viewing trip report for ${route} route`, 'info');
            // In a real app, this would open a detailed trip report
        });
    });
    
    // Start Trip Button (Today's Schedule)
    const startTripBtns = document.querySelectorAll('.start-trip-btn[data-route]');
    startTripBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const route = this.getAttribute('data-route');
            // Switch to Active Trip tab
            document.querySelector('[data-tab="active-trip"]').click();
            
            // Set route in the dropdown
            const routeSelect = document.getElementById('routeSelect');
            if (routeSelect) {
                routeSelect.value = route === 'morning' ? 'MR-2547' : 'AR-2548';
            }
        });
    });
    
    // Trip Preparation Controls
    const routeSelect = document.getElementById('routeSelect');
    const vehiclePreCheckBtn = document.getElementById('vehiclePreCheckBtn');
    const identityVerificationBtn = document.getElementById('identityVerificationBtn');
    const startTripBtn = document.getElementById('startTripBtn');
    
    if (routeSelect) {
        routeSelect.addEventListener('change', function() {
            updatePreparationStep(1, this.value !== '');
            checkStartTripEligibility();
        });
    }
    
    if (vehiclePreCheckBtn) {
        vehiclePreCheckBtn.addEventListener('click', function() {
            openModal('vehiclePreCheckModal');
        });
    }
    
    if (identityVerificationBtn) {
        identityVerificationBtn.addEventListener('click', function() {
            openModal('identityVerificationModal');
        });
    }
    
    if (startTripBtn) {
        startTripBtn.addEventListener('click', function() {
            startActiveTrip();
        });
    }
    
    // Active Trip Controls
    const reportDelayBtn = document.getElementById('reportDelayBtn');
    if (reportDelayBtn) {
        reportDelayBtn.addEventListener('click', function() {
            openModal('reportDelayModal');
        });
    }
    
    const emergencyBtn = document.getElementById('emergencyBtn');
    if (emergencyBtn) {
        emergencyBtn.addEventListener('click', function() {
            openModal('emergencyModal');
        });
    }
    
    // Student Verification Buttons
    const qrBtns = document.querySelectorAll('.verification-btn.qr-btn');
    qrBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const studentName = this.closest('.student-item').querySelector('.student-info h4').textContent;
            openQRScannerModal(studentName);
        });
    });
    
    const pinBtns = document.querySelectorAll('.verification-btn.pin-btn');
    pinBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const studentName = this.closest('.student-item').querySelector('.student-info h4').textContent;
            openPINEntryModal(studentName);
        });
    });
    
    // Complete Trip Button
    const completeTripBtn = document.getElementById('completeTripBtn');
    if (completeTripBtn) {
        completeTripBtn.addEventListener('click', function() {
            completeTrip();
        });
    }
    
    // Trip Report Form
    const incidentsRadios = document.querySelectorAll('input[name="incidents"]');
    incidentsRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const incidentDetails = document.querySelector('.incident-details');
            if (incidentDetails) {
                incidentDetails.style.display = this.value === 'yes' ? 'block' : 'none';
            }
        });
    });
    
    const vehicleConditionRadios = document.querySelectorAll('input[name="vehicleCondition"]');
    vehicleConditionRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const vehicleIssues = document.querySelector('.vehicle-issues');
            if (vehicleIssues) {
                vehicleIssues.style.display = this.value === 'issues' ? 'block' : 'none';
            }
        });
    });
    
    // Submit Report Button
    const submitReportBtn = document.getElementById('submitReportBtn');
    if (submitReportBtn) {
        submitReportBtn.addEventListener('click', function() {
            submitTripReport();
        });
    }
    
    // History Tab Controls
    const applyFilterBtn = document.getElementById('applyFilterBtn');
    if (applyFilterBtn) {
        applyFilterBtn.addEventListener('click', function() {
            applyHistoryFilters();
        });
    }
    
    const viewTripBtns = document.querySelectorAll('.view-trip-btn');
    viewTripBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tripId = this.getAttribute('data-trip');
            viewTripDetails(tripId);
        });
    });
    
    // Emergency Features
    const sosEmergencyBtn = document.getElementById('sosEmergencyBtn');
    if (sosEmergencyBtn) {
        sosEmergencyBtn.addEventListener('click', function() {
            triggerSOS();
        });
    }
    
    const callBtns = document.querySelectorAll('.call-btn');
    callBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const contactName = this.textContent.trim().split(':')[1].trim();
            initiateCall(contactName);
        });
    });
    
    const reportIncidentBtn = document.getElementById('reportIncidentBtn');
    if (reportIncidentBtn) {
        reportIncidentBtn.addEventListener('click', function() {
            openModal('reportIncidentModal');
        });
    }
    
    // Emergency Action Buttons
    const emergencyActionBtns = document.querySelectorAll('.emergency-action-btn');
    emergencyActionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const emergencyType = this.getAttribute('data-type');
            triggerEmergencyAction(emergencyType);
        });
    });
}

/**
 * Initializes the modal functionality
 */
function initModals() {
    // Close modal buttons
    const closeModalBtns = document.querySelectorAll('.close-modal');
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            closeModal(modal);
        });
    });
    
    // Cancel buttons in modals
    const cancelBtns = document.querySelectorAll('.cancel-btn');
    cancelBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            closeModal(modal);
        });
    });
    
    // Vehicle Pre-check Form
    const vehicleChecklistForm = document.getElementById('vehicleChecklistForm');
    if (vehicleChecklistForm) {
        vehicleChecklistForm.addEventListener('submit', function(event) {
            event.preventDefault();
            completeVehiclePreCheck();
        });
    }
    
    // Identity Verification
    const methodBtns = document.querySelectorAll('.method-btn');
    methodBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const method = this.getAttribute('data-method');
            changeVerificationMethod(method);
        });
    });
    
    // PIN Verification
    const verifyPinBtn = document.getElementById('verifyPinBtn');
    if (verifyPinBtn) {
        verifyPinBtn.addEventListener('click', function() {
            verifyDriverPin();
        });
    }
    
    // Biometric Verification
    const scanBtn = document.getElementById('scanBtn');
    if (scanBtn) {
        scanBtn.addEventListener('click', function() {
            startBiometricScan();
        });
    }
    
    // PIN Entry for Students
    const pinPadBtns = document.querySelectorAll('.pin-btn');
    pinPadBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const value = this.getAttribute('data-value');
            const closestInput = this.closest('.pin-entry-form, .verification-form')?.querySelector('input[type="password"]');
            
            if (this.classList.contains('clear-btn')) {
                if (closestInput) closestInput.value = '';
            } else if (this.classList.contains('backspace-btn')) {
                if (closestInput) closestInput.value = closestInput.value.slice(0, -1);
            } else if (value) {
                if (closestInput && closestInput.value.length < closestInput.maxLength) {
                    closestInput.value += value;
                }
            }
        });
    });
    
    // Student PIN Verification
    const verifyStudentPinBtn = document.getElementById('verifyStudentPinBtn');
    if (verifyStudentPinBtn) {
        verifyStudentPinBtn.addEventListener('click', function() {
            verifyStudentPin();
        });
    }
    
    // Cancel Student PIN
    const cancelStudentPinBtn = document.querySelector('.cancel-student-pin-btn');
    if (cancelStudentPinBtn) {
        cancelStudentPinBtn.addEventListener('click', function() {
            closeModal(document.getElementById('pinEntryModal'));
        });
    }
    
    // Delay Report Form
    const delayReportForm = document.getElementById('delayReportForm');
    if (delayReportForm) {
        delayReportForm.addEventListener('submit', function(event) {
            event.preventDefault();
            submitDelayReport();
        });
    }
    
    // Incident Report Form
    const incidentReportForm = document.getElementById('incidentReportForm');
    if (incidentReportForm) {
        incidentReportForm.addEventListener('submit', function(event) {
            event.preventDefault();
            submitIncidentReport();
        });
    }
}

/**
 * Opens a modal by ID
 * @param {string} modalId - The ID of the modal to open
 */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Closes a modal
 * @param {HTMLElement} modal - The modal element to close
 */
function closeModal(modal) {
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/**
 * Updates the completion status of a preparation step
 * @param {number} stepNumber - The step number (1-3)
 * @param {boolean} isComplete - Whether the step is complete
 */
function updatePreparationStep(stepNumber, isComplete) {
    const steps = document.querySelectorAll('.preparation-step');
    if (steps.length >= stepNumber) {
        const step = steps[stepNumber - 1];
        const status = step.querySelector('.step-status');
        
        if (isComplete) {
            status.classList.remove('incomplete');
            status.classList.add('complete');
            status.innerHTML = '<i class="fas fa-check-circle"></i>';
        } else {
            status.classList.remove('complete');
            status.classList.add('incomplete');
            status.innerHTML = '<i class="fas fa-exclamation-circle"></i>';
        }
    }
}

/**
 * Checks if all preparation steps are complete to enable Start Trip button
 */
function checkStartTripEligibility() {
    const startTripBtn = document.getElementById('startTripBtn');
    const statusElements = document.querySelectorAll('.step-status');
    
    // Check if all steps are complete
    const allComplete = Array.from(statusElements).every(element => 
        element.classList.contains('complete')
    );
    
    if (startTripBtn) {
        startTripBtn.disabled = !allComplete;
    }
}

/**
 * Completes the vehicle pre-check process
 */
function completeVehiclePreCheck() {
    // Close the modal
    closeModal(document.getElementById('vehiclePreCheckModal'));
    
    // Update the step status
    updatePreparationStep(2, true);
    
    // Check if we can enable the Start Trip button
    checkStartTripEligibility();
    
    // Show success message
    showToast('Vehicle pre-check completed successfully', 'success');
}

/**
 * Changes the identity verification method
 * @param {string} method - The verification method ('pin' or 'biometric')
 */
function changeVerificationMethod(method) {
    const methodBtns = document.querySelectorAll('.method-btn');
    const pinVerification = document.getElementById('pinVerification');
    const biometricVerification = document.getElementById('biometricVerification');
    
    methodBtns.forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.querySelector(`[data-method="${method}"]`).classList.add('active');
    
    if (method === 'pin') {
        pinVerification.style.display = 'block';
        biometricVerification.style.display = 'none';
    } else {
        pinVerification.style.display = 'none';
        biometricVerification.style.display = 'block';
    }
}

/**
 * Verifies the driver's PIN
 */
function verifyDriverPin() {
    const pinInput = document.getElementById('driverPin');
    if (!pinInput || !pinInput.value) {
        showToast('Please enter your PIN', 'error');
        return;
    }
    
    // In a real app, this would verify the PIN against a server
    // For this demo, we'll accept any 6-digit PIN
    if (pinInput.value.length === 6) {
        // Close the modal
        closeModal(document.getElementById('identityVerificationModal'));
        
        // Update the step status
        updatePreparationStep(3, true);
        
        // Check if we can enable the Start Trip button
        checkStartTripEligibility();
        
        // Show success message
        showToast('Identity verified successfully', 'success');
    } else {
        showToast('Invalid PIN. Please enter a 6-digit PIN', 'error');
    }
}

/**
 * Starts a biometric scan for identity verification
 */
function startBiometricScan() {
    const scanBtn = document.getElementById('scanBtn');
    const biometricStatus = document.querySelector('.biometric-status');
    
    if (scanBtn && biometricStatus) {
        scanBtn.disabled = true;
        scanBtn.textContent = 'Scanning...';
        biometricStatus.textContent = 'Place your finger on the scanner...';
        
        // Simulate a scan process
        setTimeout(() => {
            biometricStatus.textContent = 'Analyzing...';
            
            setTimeout(() => {
                biometricStatus.textContent = 'Verification successful!';
                scanBtn.textContent = 'Scan Complete';
                
                // Close the modal and update step after a short delay
                setTimeout(() => {
                    closeModal(document.getElementById('identityVerificationModal'));
                    updatePreparationStep(3, true);
                    checkStartTripEligibility();
                    showToast('Identity verified successfully', 'success');
                }, 1000);
            }, 2000);
        }, 2000);
    }
}

/**
 * Starts the active trip
 */
function startActiveTrip() {
    // Hide pre-trip section and show during-trip section
    document.getElementById('pre-trip-section').style.display = 'none';
    document.getElementById('during-trip-section').style.display = 'block';
    
    // Start trip timer
    startTripTimer();
    
    // Show success message
    showToast('Trip started successfully', 'success');
}

/**
 * Starts the trip timer
 */
function startTripTimer() {
    // Set the start time
    window.tripStartTime = new Date();
    
    // Update the timer display immediately
    updateTripTimer();
    
    // Update the timer every second
    window.tripTimerInterval = setInterval(updateTripTimer, 1000);
}

/**
 * Updates the trip timer display
 */
function updateTripTimer() {
    const tripTimerElement = document.getElementById('tripTimer');
    if (tripTimerElement && window.tripStartTime) {
        const now = new Date();
        const elapsed = now - window.tripStartTime;
        
        // Format the elapsed time as HH:MM:SS
        const hours = Math.floor(elapsed / 3600000).toString().padStart(2, '0');
        const minutes = Math.floor((elapsed % 3600000) / 60000).toString().padStart(2, '0');
        const seconds = Math.floor((elapsed % 60000) / 1000).toString().padStart(2, '0');
        
        tripTimerElement.textContent = `${hours}:${minutes}:${seconds}`;
    }
}

/**
 * Completes the active trip
 */
function completeTrip() {
    // Stop the trip timer
    clearInterval(window.tripTimerInterval);
    
    // Hide during-trip section and show trip-complete section
    document.getElementById('during-trip-section').style.display = 'none';
    document.getElementById('trip-complete-section').style.display = 'block';
    
    // Show success message
    showToast('Trip completed successfully', 'success');
}

/**
 * Submits the trip report
 */
function submitTripReport() {
    // In a real app, this would send the report data to a server
    
    // Show success message
    showToast('Trip report submitted successfully', 'success');
    
    // Reset the trip management UI
    document.getElementById('pre-trip-section').style.display = 'block';
    document.getElementById('during-trip-section').style.display = 'none';
    document.getElementById('trip-complete-section').style.display = 'none';
    
    // Reset the preparation steps
    document.querySelectorAll('.step-status').forEach(status => {
        status.classList.remove('complete');
        status.classList.add('incomplete');
        status.innerHTML = '<i class="fas fa-exclamation-circle"></i>';
    });
    
    // Disable the start trip button
    document.getElementById('startTripBtn').disabled = true;
    
    // Reset the route select
    document.getElementById('routeSelect').value = '';
    
    // Go back to Today's Schedule tab
    document.querySelector('[data-tab="todays-schedule"]').click();
}

/**
 * Opens the QR scanner modal for student verification
 * @param {string} studentName - The name of the student
 */
function openQRScannerModal(studentName) {
    openModal('qrScannerModal');
    
    // Simulate a QR scan
    setTimeout(() => {
        // Close the modal
        closeModal(document.getElementById('qrScannerModal'));
        
        // Mark the student as verified
        markStudentVerified(studentName);
        
        // Show success message
        showToast(`${studentName} verified successfully`, 'success');
    }, 3000);
}

/**
 * Opens the PIN entry modal for student verification
 * @param {string} studentName - The name of the student
 */
function openPINEntryModal(studentName) {
    const studentNameElement = document.getElementById('pinVerificationStudentName');
    if (studentNameElement) {
        studentNameElement.textContent = studentName;
    }
    
    openModal('pinEntryModal');
}

/**
 * Verifies a student's PIN
 */
function verifyStudentPin() {
    const pinInput = document.getElementById('studentPin');
    const studentName = document.getElementById('pinVerificationStudentName').textContent;
    
    if (!pinInput || !pinInput.value) {
        showToast('Please enter the PIN', 'error');
        return;
    }
    
    // In a real app, this would verify the PIN against a server
    // For this demo, we'll accept any 4-digit PIN
    if (pinInput.value.length === 4) {
        // Close the modal
        closeModal(document.getElementById('pinEntryModal'));
        
        // Mark the student as verified
        markStudentVerified(studentName);
        
        // Show success message
        showToast(`${studentName} verified successfully`, 'success');
        
        // Reset the PIN input
        pinInput.value = '';
    } else {
        showToast('Invalid PIN. Please enter a 4-digit PIN', 'error');
    }
}

/**
 * Marks a student as verified
 * @param {string} studentName - The name of the student to mark as verified
 */
function markStudentVerified(studentName) {
    // Find the student item by name
    const studentItems = document.querySelectorAll('.student-item');
    
    studentItems.forEach(item => {
        const name = item.querySelector('.student-info h4').textContent;
        if (name === studentName) {
            // Replace verification actions with verified status
            const verificationActions = item.querySelector('.verification-actions');
            if (verificationActions) {
                verificationActions.innerHTML = `
                    <div class="verification-status">
                        <i class="fas fa-check-circle"></i>
                        <span>Verified</span>
                    </div>
                `;
            }
            
            // Add verified class to the student item
            item.classList.add('verified');
            
            // Update verification count
            updateVerificationCount();
        }
    });
}

/**
 * Updates the verification count in the header
 */
function updateVerificationCount() {
    const verifiedStudents = document.querySelectorAll('.student-item.verified').length;
    const totalStudents = document.querySelectorAll('.student-item').length;
    
    const countElement = document.querySelector('.student-verification .section-header span');
    if (countElement) {
        countElement.textContent = `${verifiedStudents} of ${totalStudents} verified`;
    }
}

/**
 * Submits a delay report
 */
function submitDelayReport() {
    const delayReason = document.getElementById('delayReason').value;
    const delayDuration = document.getElementById('delayDuration').value;
    
    if (!delayReason || !delayDuration) {
        showToast('Please select a reason and duration for the delay', 'error');
        return;
    }
    
    // In a real app, this would send the delay report to a server
    
    // Close the modal
    closeModal(document.getElementById('reportDelayModal'));
    
    // Show success message
    showToast('Delay reported successfully. Notifications have been sent to affected parties.', 'success');
}

/**
 * Submits an incident report
 */
function submitIncidentReport() {
    const incidentType = document.getElementById('incidentType').value;
    const description = document.getElementById('incidentDescription').value;
    
    if (!incidentType || !description) {
        showToast('Please select an incident type and provide a description', 'error');
        return;
    }
    
    // In a real app, this would send the incident report to a server
    
    // Close the modal
    closeModal(document.getElementById('reportIncidentModal'));
    
    // Show success message
    showToast('Incident report submitted successfully', 'success');
}

/**
 * Applies filters to the trip history
 */
function applyHistoryFilters() {
    const dateFilter = document.getElementById('dateFilter').value;
    const routeFilter = document.getElementById('routeFilter').value;
    
    // In a real app, this would filter the trip history based on the selected filters
    
    showToast('Filters applied', 'info');
}

/**
 * Views trip details
 * @param {string} tripId - The ID of the trip to view
 */
function viewTripDetails(tripId) {
    // In a real app, this would fetch and display trip details
    
    showToast(`Viewing details for trip ${tripId}`, 'info');
}

/**
 * Triggers an SOS emergency alert
 */
function triggerSOS() {
    if (confirm('Are you sure you want to send an SOS emergency alert? This will notify emergency services and school administration of your situation.')) {
        // In a real app, this would send an emergency alert to relevant parties
        
        showToast('SOS alert sent! Emergency services have been notified of your location.', 'error');
    }
}

/**
 * Initiates a call
 * @param {string} contactName - The name of the contact to call
 */
function initiateCall(contactName) {
    // In a real app, this would initiate a call
    
    showToast(`Calling ${contactName}...`, 'info');
}

/**
 * Triggers an emergency action
 * @param {string} emergencyType - The type of emergency
 */
function triggerEmergencyAction(emergencyType) {
    // In a real app, this would trigger the appropriate emergency action
    
    let actionMsg = '';
    switch (emergencyType) {
        case 'medical':
            actionMsg = 'Medical emergency services have been notified';
            break;
        case 'accident':
            actionMsg = 'Accident report has been sent to emergency services';
            break;
        case 'breakdown':
            actionMsg = 'Mechanical assistance request has been sent';
            break;
        case 'security':
            actionMsg = 'Security services have been alerted';
            break;
        default:
            actionMsg = 'Emergency services have been notified';
    }
    
    // Close the modal
    closeModal(document.getElementById('emergencyModal'));
    
    // Show message
    showToast(actionMsg, 'error');
}

/**
 * Opens the student list modal
 * @param {string} route - The route to show students for ('morning' or 'afternoon')
 */
function openStudentListModal(route) {
    const studentListTitle = document.getElementById('studentListTitle');
    const studentListBody = document.getElementById('studentListBody');
    
    if (studentListTitle && studentListBody) {
        studentListTitle.textContent = route === 'morning' ? 'Morning Route Students' : 'Afternoon Route Students';
        
        // Clear existing content
        studentListBody.innerHTML = '';
        
        // Add student data based on route
        // In a real app, this would be fetched from a server
        const students = getStudentData(route);
        
        students.forEach(student => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.name}</td>
                <td>${student.grade}</td>
                <td>${student.location}</td>
                <td>${student.time}</td>
                <td>${student.instructions}</td>
            `;
            studentListBody.appendChild(row);
        });
        
        // Open the modal
        openModal('studentListModal');
    }
}

/**
 * Gets student data for a route
 * @param {string} route - The route to get students for ('morning' or 'afternoon')
 * @returns {Array} - Array of student objects
 */
function getStudentData(route) {
    // Sample student data
    if (route === 'morning') {
        return [
            { name: 'Emma Thompson', grade: 'Grade 5', location: 'Stop #1 - Karen Shopping Center', time: '6:40 AM', instructions: 'Has asthma medication' },
            { name: 'James Wilson', grade: 'Grade 3', location: 'Stop #1 - Karen Shopping Center', time: '6:40 AM', instructions: 'None' },
            { name: 'Sarah Johnson', grade: 'Grade 4', location: 'Stop #2 - Langata Road', time: '6:50 AM', instructions: 'None' },
            { name: 'Michael Brown', grade: 'Grade 6', location: 'Stop #2 - Langata Road', time: '6:50 AM', instructions: 'None' },
            { name: 'Olivia Davis', grade: 'Grade 2', location: 'Stop #2 - Langata Road', time: '6:50 AM', instructions: 'None' },
            { name: 'William Taylor', grade: 'Grade 5', location: 'Stop #2 - Langata Road', time: '6:50 AM', instructions: 'Needs booster seat' },
            { name: 'Sophia Martinez', grade: 'Grade 3', location: 'Stop #3 - Riverside Drive', time: '7:00 AM', instructions: 'None' },
            { name: 'Daniel Anderson', grade: 'Grade 4', location: 'Stop #3 - Riverside Drive', time: '7:00 AM', instructions: 'None' },
            { name: 'Isabella White', grade: 'Grade 1', location: 'Stop #4 - Waiyaki Way', time: '7:10 AM', instructions: 'None' },
            { name: 'Alexander Lee', grade: 'Grade 6', location: 'Stop #4 - Waiyaki Way', time: '7:10 AM', instructions: 'None' },
            { name: 'Charlotte Harris', grade: 'Grade 2', location: 'Stop #5 - Westlands', time: '7:20 AM', instructions: 'None' },
            { name: 'Benjamin Clark', grade: 'Grade 5', location: 'Stop #5 - Westlands', time: '7:20 AM', instructions: 'None' },
            { name: 'Amelia Lewis', grade: 'Grade 3', location: 'Stop #5 - Westlands', time: '7:20 AM', instructions: 'None' },
            { name: 'Henry Walker', grade: 'Grade 4', location: 'Stop #5 - Westlands', time: '7:20 AM', instructions: 'None' },
            { name: 'Mia Robinson', grade: 'Grade 6', location: 'Stop #5 - Westlands', time: '7:20 AM', instructions: 'None' }
        ];
    } else {
        return [
            { name: 'Emma Thompson', grade: 'Grade 5', location: 'Stop #1 - Greenfield Academy', time: '2:40 PM', instructions: 'Has asthma medication' },
            { name: 'James Wilson', grade: 'Grade 3', location: 'Stop #1 - Greenfield Academy', time: '2:40 PM', instructions: 'None' },
            { name: 'Sarah Johnson', grade: 'Grade 4', location: 'Stop #2 - Westlands', time: '2:55 PM', instructions: 'None' },
            { name: 'Michael Brown', grade: 'Grade 6', location: 'Stop #2 - Westlands', time: '2:55 PM', instructions: 'None' },
            { name: 'Olivia Davis', grade: 'Grade 2', location: 'Stop #2 - Westlands', time: '2:55 PM', instructions: 'None' },
            { name: 'William Taylor', grade: 'Grade 5', location: 'Stop #2 - Westlands', time: '2:55 PM', instructions: 'Needs booster seat' },
            { name: 'Sophia Martinez', grade: 'Grade 3', location: 'Stop #3 - Riverside Drive', time: '3:10 PM', instructions: 'None' },
            { name: 'Daniel Anderson', grade: 'Grade 4', location: 'Stop #3 - Riverside Drive', time: '3:10 PM', instructions: 'None' },
            { name: 'Isabella White', grade: 'Grade 1', location: 'Stop #4 - Langata Road', time: '3:25 PM', instructions: 'None' },
            { name: 'Alexander Lee', grade: 'Grade 6', location: 'Stop #4 - Langata Road', time: '3:25 PM', instructions: 'None' },
            { name: 'Charlotte Harris', grade: 'Grade 2', location: 'Stop #5 - Karen Shopping Center', time: '3:40 PM', instructions: 'None' },
            { name: 'Benjamin Clark', grade: 'Grade 5', location: 'Stop #5 - Karen Shopping Center', time: '3:40 PM', instructions: 'None' },
            { name: 'Amelia Lewis', grade: 'Grade 3', location: 'Stop #5 - Karen Shopping Center', time: '3:40 PM', instructions: 'None' },
            { name: 'Henry Walker', grade: 'Grade 4', location: 'Stop #5 - Karen Shopping Center', time: '3:40 PM', instructions: 'None' },
            { name: 'Mia Robinson', grade: 'Grade 6', location: 'Stop #5 - Karen Shopping Center', time: '3:40 PM', instructions: 'None' }
        ];
    }
}

/**
 * Shows a toast notification
 * @param {string} message - The message to display
 * @param {string} type - The type of notification (success, error, info, warning)
 */
function showToast(message, type) {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Set icon based on type
    let icon = '';
    switch (type) {
        case 'success':
            icon = '<i class="fas fa-check-circle"></i>';
            break;
        case 'error':
            icon = '<i class="fas fa-exclamation-circle"></i>';
            break;
        case 'warning':
            icon = '<i class="fas fa-exclamation-triangle"></i>';
            break;
        case 'info':
        default:
            icon = '<i class="fas fa-info-circle"></i>';
            break;
    }
    
    // Set toast content
    toast.innerHTML = `
        ${icon}
        <span class="toast-message">${message}</span>
        <button class="toast-close"><i class="fas fa-times"></i></button>
    `;
    
    // Add toast to the document
    document.body.appendChild(toast);
    
    // Show the toast after a brief delay (for animation)
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Add click event to close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    });
    
    // Auto-close after 5 seconds
    setTimeout(() => {
        if (document.body.contains(toast)) {
            toast.classList.remove('show');
            setTimeout(() => {
                if (document.body.contains(toast)) {
                    document.body.removeChild(toast);
                }
            }, 300);
        }
    }, 5000);
}

// Add toast styles
const toastStyles = document.createElement('style');
toastStyles.textContent = `
    .toast {
        position: fixed;
        bottom: 20px;
        right: 20px;
        min-width: 300px;
        background-color: white;
        border-radius: 5px;
        padding: 15px 20px;
        display: flex;
        align-items: center;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        transform: translateY(100px);
        opacity: 0;
        transition: all 0.3s ease;
    }
    
    .toast.show {
        transform: translateY(0);
        opacity: 1;
    }
    
    .toast i {
        font-size: 24px;
        margin-right: 15px;
    }
    
    .toast.success i {
        color: var(--accent-color);
    }
    
    .toast.error i {
        color: var(--error-color);
    }
    
    .toast.warning i {
        color: var(--warning-color);
    }
    
    .toast.info i {
        color: var(--info-color);
    }
    
    .toast-message {
        flex: 1;
    }
    
    .toast-close {
        background: none;
        border: none;
        font-size: 16px;
        cursor: pointer;
        opacity: 0.7;
        transition: opacity 0.2s;
    }
    
    .toast-close:hover {
        opacity: 1;
    }
`;

document.head.appendChild(toastStyles);