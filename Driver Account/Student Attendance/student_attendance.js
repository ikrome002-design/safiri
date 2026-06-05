/**
 * Safiri by Citrus - Student Attendance JavaScript
 * Main functionality for the student attendance page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Update current date and time
    updateDateTime();
    
    // Initialize all event listeners
    initializeEventListeners();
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
    
    if (notificationsToggle && notificationsPopup) {
        notificationsToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            notificationsPopup.classList.toggle('active');
            // Close profile popup if open
            if (profilePopup.classList.contains('active')) {
                profilePopup.classList.remove('active');
            }
        });
    }
    
    // Toggle user profile popup
    const userProfileToggle = document.getElementById('userProfileToggle');
    const profilePopup = document.getElementById('profilePopup');
    
    if (userProfileToggle && profilePopup) {
        userProfileToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            profilePopup.classList.toggle('active');
            // Close notifications popup if open
            if (notificationsPopup.classList.contains('active')) {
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
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Hide all tab panes
            const tabPanes = document.querySelectorAll('.tab-pane');
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Show the corresponding tab pane
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Route tabs navigation
    const routeTabs = document.querySelectorAll('.route-tab');
    
    routeTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all route tabs
            routeTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Hide all route content
            const routeContents = document.querySelectorAll('.route-content');
            routeContents.forEach(content => content.classList.remove('active'));
            
            // Show the corresponding route content
            const routeId = this.getAttribute('data-route');
            document.getElementById(routeId + '-route').classList.add('active');
        });
    });
    
    // Absentee tabs navigation
    const absenteeTabs = document.querySelectorAll('.absentee-tab');
    
    absenteeTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all absentee tabs
            absenteeTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Hide all absentee content
            const absenteeContents = document.querySelectorAll('.absentee-content');
            absenteeContents.forEach(content => content.classList.remove('active'));
            
            // Show the corresponding absentee content
            const absenteeId = this.getAttribute('data-absentee');
            document.getElementById(absenteeId + '-absentees').classList.add('active');
        });
    });
    
    // Incident category navigation
    const incidentCategories = document.querySelectorAll('.incident-category');
    
    incidentCategories.forEach(category => {
        category.addEventListener('click', function() {
            // Remove active class from all incident categories
            incidentCategories.forEach(c => c.classList.remove('active'));
            // Add active class to clicked category
            this.classList.add('active');
            
            // Hide all incident content
            const incidentContents = document.querySelectorAll('.incident-content');
            incidentContents.forEach(content => content.classList.remove('active'));
            
            // Show the corresponding incident content
            const categoryId = this.getAttribute('data-category');
            document.getElementById(categoryId + '-content').classList.add('active');
        });
    });
    
    // QR scanner modal functionality
    const scanQRBtn = document.getElementById('scanQRBtn');
    const scanQRBtnAfternoon = document.getElementById('scanQRBtnAfternoon');
    const qrScannerModal = document.getElementById('qrScannerModal');
    const closeQRModal = qrScannerModal.querySelector('.close-modal');
    
    if (scanQRBtn && qrScannerModal) {
        scanQRBtn.addEventListener('click', function() {
            qrScannerModal.style.display = 'flex';
        });
    }
    
    if (scanQRBtnAfternoon && qrScannerModal) {
        scanQRBtnAfternoon.addEventListener('click', function() {
            qrScannerModal.style.display = 'flex';
        });
    }
    
    if (closeQRModal) {
        closeQRModal.addEventListener('click', function() {
            qrScannerModal.style.display = 'none';
        });
    }
    
    // PIN entry modal functionality
    const enterPINBtn = document.getElementById('enterPINBtn');
    const enterPINBtnAfternoon = document.getElementById('enterPINBtnAfternoon');
    const pinEntryModal = document.getElementById('pinEntryModal');
    const closePINModal = pinEntryModal.querySelector('.close-modal');
    
    if (enterPINBtn && pinEntryModal) {
        enterPINBtn.addEventListener('click', function() {
            pinEntryModal.style.display = 'flex';
        });
    }
    
    if (enterPINBtnAfternoon && pinEntryModal) {
        enterPINBtnAfternoon.addEventListener('click', function() {
            pinEntryModal.style.display = 'flex';
        });
    }
    
    if (closePINModal) {
        closePINModal.addEventListener('click', function() {
            pinEntryModal.style.display = 'none';
        });
    }
    
    // Note modal functionality
    const addNoteButtons = document.querySelectorAll('.add-note-btn');
    const noteModal = document.getElementById('noteModal');
    const closeNoteModal = noteModal.querySelector('.close-modal');
    
    addNoteButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Get student info from the parent elements
            const studentItem = this.closest('.student-item');
            const studentName = studentItem.querySelector('.student-info h4').textContent;
            
            // Update the student name in the modal
            const studentNameDisplay = noteModal.querySelector('.student-name-display');
            studentNameDisplay.textContent = studentName;
            
            // Show the note modal
            noteModal.style.display = 'flex';
        });
    });
    
    if (closeNoteModal) {
        closeNoteModal.addEventListener('click', function() {
            noteModal.style.display = 'none';
        });
    }
    
    // Close modals when clicking outside the content
    window.addEventListener('click', function(e) {
        if (e.target === qrScannerModal) {
            qrScannerModal.style.display = 'none';
        }
        if (e.target === pinEntryModal) {
            pinEntryModal.style.display = 'none';
        }
        if (e.target === noteModal) {
            noteModal.style.display = 'none';
        }
    });
    
    // PIN input functionality
    const pinInputs = document.querySelectorAll('.pin-digit');
    
    pinInputs.forEach((input, index) => {
        // When the user types a digit, move to the next input field
        input.addEventListener('input', function() {
            if (this.value.length === 1) {
                if (index < pinInputs.length - 1) {
                    pinInputs[index + 1].focus();
                }
            }
        });
        
        // Allow backspace to move to the previous input field
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && this.value.length === 0 && index > 0) {
                pinInputs[index - 1].focus();
            }
        });
    });
    
    // Mark all present functionality
    const markAllBtn = document.getElementById('markAllBtn');
    const markAllBtnAfternoon = document.getElementById('markAllBtnAfternoon');
    
    if (markAllBtn) {
        markAllBtn.addEventListener('click', function() {
            const pendingStudents = document.querySelectorAll('#morning-route .student-item .status-badge.pending');
            
            pendingStudents.forEach(badge => {
                badge.textContent = 'Present';
                badge.classList.remove('pending');
                badge.classList.add('present');
            });
            
            showToast('All pending students marked as present');
        });
    }
    
    if (markAllBtnAfternoon) {
        markAllBtnAfternoon.addEventListener('click', function() {
            const pendingStudents = document.querySelectorAll('#afternoon-route .student-item .status-badge.pending, #afternoon-route .student-item .status-badge.awaiting');
            
            pendingStudents.forEach(badge => {
                badge.textContent = 'Present';
                badge.classList.remove('pending');
                badge.classList.remove('awaiting');
                badge.classList.add('present');
            });
            
            showToast('All pending students marked as present');
        });
    }
    
    // Mark present/absent functionality
    const markPresentButtons = document.querySelectorAll('.mark-present-btn');
    const markAbsentButtons = document.querySelectorAll('.mark-absent-btn');
    
    markPresentButtons.forEach(button => {
        button.addEventListener('click', function() {
            const studentItem = this.closest('.student-item');
            const statusBadge = studentItem.querySelector('.status-badge');
            
            statusBadge.textContent = 'Present';
            statusBadge.classList.remove('pending');
            statusBadge.classList.remove('awaiting');
            statusBadge.classList.add('present');
            
            const studentName = studentItem.querySelector('.student-info h4').textContent;
            showToast(`${studentName} marked as present`);
        });
    });
    
    markAbsentButtons.forEach(button => {
        button.addEventListener('click', function() {
            const studentItem = this.closest('.student-item');
            const statusBadge = studentItem.querySelector('.status-badge');
            
            statusBadge.textContent = 'Absent';
            statusBadge.classList.remove('pending');
            statusBadge.classList.remove('awaiting');
            statusBadge.classList.add('absent');
            
            // Show note modal to add absence reason
            const studentName = studentItem.querySelector('.student-info h4').textContent;
            const studentNameDisplay = noteModal.querySelector('.student-name-display');
            studentNameDisplay.textContent = studentName;
            
            noteModal.style.display = 'flex';
            
            showToast(`${studentName} marked as absent`);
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
    
    // Verify PIN button
    const verifyPinBtn = document.getElementById('verifyPinBtn');
    
    if (verifyPinBtn) {
        verifyPinBtn.addEventListener('click', function() {
            const pinValues = Array.from(pinInputs).map(input => input.value).join('');
            const studentSelect = document.getElementById('pinStudentSelect');
            const selectedStudent = studentSelect.options[studentSelect.selectedIndex].text;
            
            if (pinValues.length < 4) {
                showToast('Please enter a complete 4-digit PIN', 'error');
                return;
            }
            
            if (!selectedStudent || selectedStudent === 'Choose a student') {
                showToast('Please select a student', 'error');
                return;
            }
            
            // Simulate PIN verification
            // In a real app, this would validate against a database
            if (pinValues === '1234') {
                showToast(`${selectedStudent} verified successfully`, 'success');
                
                // Close the PIN modal
                pinEntryModal.style.display = 'none';
                
                // Reset PIN inputs
                pinInputs.forEach(input => input.value = '');
                
                // Mark the student as present
                updateStudentStatus(selectedStudent, 'present');
            } else {
                showToast('Invalid PIN. Please try again.', 'error');
                
                // Reset PIN inputs
                pinInputs.forEach(input => input.value = '');
                pinInputs[0].focus();
            }
        });
    }
    
    // Start Camera button for QR scanning
    const startScanBtn = document.getElementById('startScanBtn');
    
    if (startScanBtn) {
        startScanBtn.addEventListener('click', function() {
            // In a real app, this would initialize the camera and QR scanning
            this.textContent = 'Scanning...';
            this.disabled = true;
            
            // Simulate successful scan after 2 seconds
            setTimeout(() => {
                showToast('QR Code scanned successfully', 'success');
                qrScannerModal.style.display = 'none';
                this.textContent = 'Start Camera';
                this.disabled = false;
                
                // Simulate marking a student as present
                updateStudentStatus('Samuel Mwangi', 'present');
            }, 2000);
        });
    }
    
    // Save note button
    const saveNoteBtn = document.getElementById('saveNoteBtn');
    
    if (saveNoteBtn) {
        saveNoteBtn.addEventListener('click', function() {
            const studentNote = document.getElementById('studentNote').value;
            const studentName = noteModal.querySelector('.student-name-display').textContent;
            
            if (!studentNote) {
                showToast('Please enter a note', 'error');
                return;
            }
            
            showToast('Note saved successfully', 'success');
            
            // Close the note modal
            noteModal.style.display = 'none';
            
            // Clear the note textarea
            document.getElementById('studentNote').value = '';
        });
    }
    
    // Submit incident report buttons
    const submitIncidentBtns = document.querySelectorAll('.submit-incident');
    
    submitIncidentBtns.forEach(button => {
        button.addEventListener('click', function() {
            const incidentType = this.closest('.incident-content').id;
            showToast('Incident report submitted successfully', 'success');
            
            // Reset form fields
            const form = this.closest('.incident-form');
            const inputs = form.querySelectorAll('input, select, textarea');
            
            inputs.forEach(input => {
                if (input.type === 'checkbox') {
                    input.checked = false;
                } else {
                    input.value = '';
                }
            });
        });
    });
    
    // SOS button
    const sosBtn = document.querySelector('.emergency-btn.sos');
    
    if (sosBtn) {
        sosBtn.addEventListener('click', function() {
            // In a real app, this would trigger an emergency alert
            
            if (confirm('Are you sure you want to send an SOS alert? This will notify emergency contacts immediately.')) {
                showToast('SOS alert sent!', 'error');
            }
        });
    }
}

/**
 * Updates a student's attendance status by name
 * @param {string} studentName - The name of the student
 * @param {string} status - The new status ('present', 'absent', etc.)
 */
function updateStudentStatus(studentName, status) {
    // Find all student items with matching name
    const studentItems = document.querySelectorAll('.student-item');
    
    studentItems.forEach(item => {
        const nameElement = item.querySelector('.student-info h4');
        
        if (nameElement && nameElement.textContent === studentName) {
            const statusBadge = item.querySelector('.status-badge');
            
            if (statusBadge) {
                if (status === 'present') {
                    statusBadge.textContent = 'Present';
                    statusBadge.classList.remove('pending', 'awaiting', 'absent');
                    statusBadge.classList.add('present');
                } else if (status === 'absent') {
                    statusBadge.textContent = 'Absent';
                    statusBadge.classList.remove('pending', 'awaiting', 'present');
                    statusBadge.classList.add('absent');
                }
            }
        }
    });
}

/**
 * Shows a toast notification
 * @param {string} message - The message to display
 * @param {string} type - The type of toast ('success', 'error', 'info')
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