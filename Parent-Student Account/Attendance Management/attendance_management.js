/**
 * Attendance Management JavaScript
 * Safiri by Citrus
 */

// DOM Elements
const notificationToggle = document.getElementById('notification-toggle');
const notificationsPopup = document.getElementById('notifications-popup');
const profileToggle = document.getElementById('profile-toggle');
const profilePopup = document.getElementById('profile-popup');
const currentDateTimeElement = document.getElementById('current-date-time');
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');
const absenceTypeSelect = document.getElementById('absence-type');
const absenceReasonSelect = document.getElementById('absence-reason');
const otherReasonGroup = document.getElementById('other-reason-group');
const absenceForm = document.getElementById('absence-form');
const rescheduleForm = document.getElementById('reschedule-form');
const changeTypeSelect = document.getElementById('change-type');
const changePanels = document.querySelectorAll('.change-panel');
const timePeriodSelect = document.getElementById('time-period');
const customDateRange = document.getElementById('custom-date-range');
const exportBtn = document.getElementById('export-btn');
const exportDropdown = document.getElementById('export-dropdown');
const selectAllCheckbox = document.getElementById('select-all');
const studentCheckboxes = document.querySelectorAll('.student-checkbox');
const calendarControls = document.querySelectorAll('.calendar-view-options button');
const prevMonthBtn = document.getElementById('prev-month');
const nextMonthBtn = document.getElementById('next-month');
const calendarMonthElement = document.getElementById('calendar-month');
const calendarBody = document.getElementById('calendar-body');

// Global variables
let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Update date and time
    updateDateTime();
    
    // Initialize event listeners
    initEventListeners();
    
    // Initialize charts
    if (document.getElementById('attendanceChart')) {
        initAttendanceChart();
    }
    
    if (document.getElementById('comparisonChart')) {
        initComparisonChart();
    }
    
    // Initialize calendar
    if (calendarBody) {
        generateCalendar(currentMonth, currentYear);
    }
});

// Initialize event listeners
function initEventListeners() {
    // Notification toggle
    if (notificationToggle) {
        notificationToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            notificationsPopup.classList.toggle('show');
            profilePopup.classList.remove('show');
        });
    }
    
    // Profile toggle
    if (profileToggle) {
        profileToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            profilePopup.classList.toggle('show');
            notificationsPopup.classList.remove('show');
        });
    }
    
    // Close popups when clicking outside
    document.addEventListener('click', function(event) {
        if (!notificationToggle?.contains(event.target) && 
            !notificationsPopup?.contains(event.target) &&
            !profileToggle?.contains(event.target) && 
            !profilePopup?.contains(event.target)) {
            notificationsPopup?.classList.remove('show');
            profilePopup?.classList.remove('show');
        }
        
        if (!exportBtn?.contains(event.target) && !exportDropdown?.contains(event.target)) {
            exportDropdown?.classList.remove('show');
        }
    });
    
    // Tab buttons
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            
            // Remove active class from all tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked tab
            button.classList.add('active');
            document.getElementById(tabId).classList.add('active');
            
            // Initialize charts if needed
            if (tabId === 'view-history' && document.getElementById('attendanceChart')) {
                initAttendanceChart();
            } else if (tabId === 'multi-student' && document.getElementById('comparisonChart')) {
                initComparisonChart();
            }
        });
    });
    
    // Absence type change
    if (absenceTypeSelect) {
        absenceTypeSelect.addEventListener('change', function() {
            const selectedType = this.value;
            document.querySelectorAll('.absence-options').forEach(option => {
                option.style.display = 'none';
            });
            
            if (selectedType === 'single') {
                document.getElementById('single-day-options').style.display = 'block';
            } else if (selectedType === 'range') {
                document.getElementById('date-range-options').style.display = 'block';
            } else if (selectedType === 'recurring') {
                document.getElementById('recurring-options').style.display = 'block';
            }
        });
    }
    
    // Absence reason change
    if (absenceReasonSelect) {
        absenceReasonSelect.addEventListener('change', function() {
            if (this.value === 'other') {
                otherReasonGroup.style.display = 'block';
            } else {
                otherReasonGroup.style.display = 'none';
            }
        });
    }
    
    // Absence form submit
    if (absenceForm) {
        absenceForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showConfirmation('Absence has been successfully submitted!');
        });
    }
    
    // Reschedule type change
    if (changeTypeSelect) {
        changeTypeSelect.addEventListener('change', function() {
            const selectedType = this.value;
            
            changePanels.forEach(panel => {
                panel.style.display = 'none';
            });
            
            if (selectedType) {
                if (selectedType === 'both') {
                    document.getElementById('pickupTime-panel').style.display = 'block';
                    document.getElementById('dropoffTime-panel').style.display = 'block';
                } else {
                    document.getElementById(`${selectedType}-panel`).style.display = 'block';
                }
            }
        });
    }
    
    // Reschedule form submit
    if (rescheduleForm) {
        rescheduleForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showConfirmation('Schedule change request has been submitted!');
        });
    }
    
    // Time period change
    if (timePeriodSelect) {
        timePeriodSelect.addEventListener('change', function() {
            if (this.value === 'custom') {
                customDateRange.style.display = 'block';
            } else {
                customDateRange.style.display = 'none';
            }
        });
    }
    
    // Export button
    if (exportBtn) {
        exportBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            exportDropdown.classList.toggle('show');
        });
    }
    
    // Export dropdown buttons
    document.querySelectorAll('#export-dropdown a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const exportType = this.id.split('-')[1];
            
            if (exportType === 'pdf') {
                showConfirmation('Report downloaded as PDF');
            } else if (exportType === 'excel') {
                showConfirmation('Report downloaded as Excel');
            } else if (exportType === 'email') {
                showConfirmation('Report has been emailed to you');
            } else if (exportType === 'print') {
                window.print();
            }
            
            exportDropdown.classList.remove('show');
        });
    });
    
    // Select all checkbox
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', function() {
            studentCheckboxes.forEach(checkbox => {
                checkbox.checked = this.checked;
            });
        });
        
        // Update "Select All" state based on individual checkboxes
        studentCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', updateSelectAllCheckbox);
        });
    }
    
    // Calendar view options
    calendarControls.forEach(control => {
        control.addEventListener('click', function() {
            calendarControls.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            // Here you would implement logic to change calendar view
            // (month, day, list, etc.)
        });
    });
    
    // Previous month
    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', function() {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            generateCalendar(currentMonth, currentYear);
        });
    }
    
    // Next month
    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', function() {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            generateCalendar(currentMonth, currentYear);
        });
    }
}

// Update current date and time
function updateDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    if (currentDateTimeElement) {
        currentDateTimeElement.textContent = now.toLocaleDateString('en-US', options);
    }
    
    // Update every minute
    setTimeout(updateDateTime, 60000);
}

// Initialize attendance chart
function initAttendanceChart() {
    const ctx = document.getElementById('attendanceChart').getContext('2d');
    
    const chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Present',
                data: [5, 4, 5, 4],
                backgroundColor: 'rgba(76, 175, 80, 0.6)',
                borderColor: 'rgba(76, 175, 80, 1)',
                borderWidth: 1
            }, {
                label: 'Absent',
                data: [0, 1, 0, 1],
                backgroundColor: 'rgba(244, 67, 54, 0.6)',
                borderColor: 'rgba(244, 67, 54, 1)',
                borderWidth: 1
            }, {
                label: 'Late',
                data: [0, 0, 0, 1],
                backgroundColor: 'rgba(255, 152, 0, 0.6)',
                borderColor: 'rgba(255, 152, 0, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    stacked: true,
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    max: 5,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

// Initialize comparison chart
function initComparisonChart() {
    const ctx = document.getElementById('comparisonChart').getContext('2d');
    
    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['January', 'February', 'March', 'April', 'May'],
            datasets: [{
                label: 'Lisa Doe',
                data: [98, 96, 90, 92, 95],
                borderColor: 'rgba(26, 115, 232, 1)',
                backgroundColor: 'rgba(26, 115, 232, 0.1)',
                fill: true,
                tension: 0.4
            }, {
                label: 'James Doe',
                data: [95, 98, 95, 96, 97],
                borderColor: 'rgba(76, 175, 80, 1)',
                backgroundColor: 'rgba(76, 175, 80, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: false,
                    min: 85,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Attendance Rate (%)'
                    }
                }
            }
        }
    });
}

// Generate calendar
function generateCalendar(month, year) {
    // Clear previous calendar
    if (calendarBody) {
        calendarBody.innerHTML = '';
    }
    
    // Set the month display
    if (calendarMonthElement) {
        const monthNames = ["January", "February", "March", "April", "May", "June",
                           "July", "August", "September", "October", "November", "December"];
        calendarMonthElement.textContent = `${monthNames[month]} ${year}`;
    }
    
    // Get first day of month
    const firstDay = new Date(year, month, 1).getDay();
    
    // Get number of days in month
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Get last day of previous month
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    
    // Calendar grid has 6 rows and 7 columns (42 cells)
    const totalCells = 42;
    
    // Sample attendance data - in a real app, this would come from an API
    const attendanceData = {
        '2025-03-10': { student: 'Lisa Doe', status: 'absent', reason: 'Illness' },
        '2025-03-11': { student: 'Lisa Doe', status: 'late', reason: 'Traffic delay' },
        '2025-03-21': { status: 'holiday', reason: 'School Holiday - Spring Equinox' },
        '2025-03-27': { status: 'event', reason: 'Parent-Teacher Conference' }
    };
    
    let date = 1;
    let nextMonthDate = 1;
    
    // Create calendar cells
    for (let i = 0; i < totalCells; i++) {
        const cell = document.createElement('div');
        cell.className = 'calendar-day';
        
        // Create day number element
        const dayNumber = document.createElement('div');
        dayNumber.className = 'day-number';
        
        // Previous month days
        if (i < firstDay) {
            dayNumber.textContent = prevMonthLastDay - (firstDay - i - 1);
            cell.classList.add('other-month');
        }
        // Current month days
        else if (i < firstDay + daysInMonth) {
            dayNumber.textContent = date;
            
            // Mark current day
            if (date === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear()) {
                cell.classList.add('current-day');
            }
            
            // Check for attendance data
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;
            if (attendanceData[dateStr]) {
                const event = document.createElement('div');
                event.className = `day-event ${attendanceData[dateStr].status}`;
                event.textContent = attendanceData[dateStr].reason;
                cell.appendChild(event);
            }
            
            date++;
        }
        // Next month days
        else {
            dayNumber.textContent = nextMonthDate;
            cell.classList.add('other-month');
            nextMonthDate++;
        }
        
        cell.appendChild(dayNumber);
        calendarBody?.appendChild(cell);
    }
}

// Update "Select All" checkbox state
function updateSelectAllCheckbox() {
    if (!selectAllCheckbox) return;
    
    const allChecked = Array.from(studentCheckboxes).every(checkbox => checkbox.checked);
    const someChecked = Array.from(studentCheckboxes).some(checkbox => checkbox.checked);
    
    selectAllCheckbox.checked = allChecked;
    selectAllCheckbox.indeterminate = someChecked && !allChecked;
}

// Show confirmation message
function showConfirmation(message) {
    // Create confirmation element
    const confirmation = document.createElement('div');
    confirmation.className = 'confirmation-message';
    confirmation.innerHTML = `
        <div class="confirmation-content">
            <i class="fas fa-check-circle"></i>
            <p>${message}</p>
        </div>
    `;
    
    // Add to body
    document.body.appendChild(confirmation);
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .confirmation-message {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            animation: slideIn 0.3s ease forwards;
        }
        
        .confirmation-content {
            background-color: var(--success-color);
            color: white;
            padding: 15px 20px;
            border-radius: 4px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .confirmation-content i {
            font-size: 20px;
        }
        
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // Remove after 3 seconds
    setTimeout(() => {
        confirmation.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => {
            document.body.removeChild(confirmation);
        }, 300);
    }, 3000);
}