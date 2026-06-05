/**
 * Safiri by Citrus - Student Management JavaScript
 * 
 * This file contains all the interactive functionality for the student management page
 * including tab navigation, form handling, modal functionality, and user interface interactions.
 */

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const sidebar = document.querySelector('.sidebar');
    const content = document.querySelector('.content');
    const overlay = document.getElementById('overlay');
    
    // Tab Navigation Elements
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    const subTabButtons = document.querySelectorAll('.sub-tab-btn');
    const subTabPanes = document.querySelectorAll('.sub-tab-pane');
    const tabsInCard = document.querySelectorAll('.tab-in-card');
    const tabInCardContents = document.querySelectorAll('.tab-in-card-content');
    
    // Bulk Import Elements
    const uploadArea = document.getElementById('uploadArea');
    const fileUpload = document.getElementById('fileUpload');
    const uploadedFile = document.querySelector('.uploaded-file');
    const removeFileBtn = document.querySelector('.remove-file-btn');
    const step1Next = document.getElementById('step1Next');
    const step2Back = document.getElementById('step2Back');
    const step2Next = document.getElementById('step2Next');
    const step3Back = document.getElementById('step3Back');
    const confirmImport = document.getElementById('confirmImport');
    const steps = document.querySelectorAll('.step');
    const stepContentPanes = document.querySelectorAll('.step-content-pane');
    
    // Student Approval Elements
    const filterCheckboxes = document.querySelectorAll('.filter-option input[type="checkbox"]');
    const approveButtons = document.querySelectorAll('.approve-btn');
    const rejectButtons = document.querySelectorAll('.reject-btn');
    const rejectRequestModal = document.getElementById('rejectRequestModal');
    const closeRejectModalButton = rejectRequestModal?.querySelector('.close-modal');
    const cancelRejectButton = rejectRequestModal?.querySelector('.cancel-btn');
    const rejectionReasonSelect = document.getElementById('rejectionReason');
    const otherReasonGroup = document.getElementById('otherReasonGroup');
    const rejectRequestForm = document.getElementById('rejectRequestForm');
    
    // Student Records Elements
    const viewStudentButtons = document.querySelectorAll('.action-btn.view-btn');
    const editStudentButtons = document.querySelectorAll('.action-btn.edit-btn');
    const studentProfileModal = document.getElementById('studentProfileModal');
    const closeStudentProfileModal = studentProfileModal?.querySelector('.close-modal');
    const profileTabs = document.querySelectorAll('.profile-tab');
    const profileTabPanes = document.querySelectorAll('.profile-tab-pane');
    
    // Attendance Tracking Elements
    const calendarToggle = document.getElementById('calendarToggle');
    const calendarDropdown = document.getElementById('calendarDropdown');
    const dateNavButtons = document.querySelectorAll('.date-nav');
    const currentDateElement = document.getElementById('currentDate');
    const reportType = document.getElementById('reportType');
    const weekSelection = document.getElementById('weekSelection');
    const monthSelection = document.getElementById('monthSelection');
    const generateReportBtn = document.querySelector('.generate-report-btn');
    
    // Form Elements
    const addStudentForm = document.getElementById('addStudentForm');
    
    // Notification Elements
    const notificationIcon = document.getElementById('notificationIcon');
    const notificationsPopup = document.getElementById('notificationsPopup');
    const closeNotifications = document.getElementById('closeNotifications');
    const markReadButtons = document.querySelectorAll('.mark-read');
    
    // User Profile Elements
    const userProfileIcon = document.getElementById('userProfileIcon');
    const userProfilePopup = document.getElementById('userProfilePopup');
    const closeUserProfile = document.getElementById('closeUserProfile');
    
    // Profile Section Elements
    const myProfileOption = document.getElementById('myProfileOption');
    const settingsOption = document.getElementById('settingsOption');
    const activityHistoryOption = document.getElementById('activityHistoryOption');
    const subscriptionsOption = document.getElementById('subscriptionsOption');
    
    const myProfileSection = document.getElementById('myProfileSection');
    const settingsSection = document.getElementById('settingsSection');
    const activityHistorySection = document.getElementById('activityHistorySection');
    const subscriptionsSection = document.getElementById('subscriptionsSection');
    
    const closeMyProfile = document.getElementById('closeMyProfile');
    const closeSettings = document.getElementById('closeSettings');
    const closeActivityHistory = document.getElementById('closeActivityHistory');
    const closeSubscriptions = document.getElementById('closeSubscriptions');
    
    // Cancel Buttons in forms
    const cancelButtons = document.querySelectorAll('.cancel-btn');
    
    // Current open popup reference
    let currentOpenPopup = null;
    
    // Function to toggle sidebar
    function toggleSidebar() {
        sidebar.classList.toggle('collapsed');
        sidebar.classList.toggle('expanded');
        content.classList.toggle('expanded');
    }
    
    // Function to show overlay
    function showOverlay() {
        overlay.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    // Function to hide overlay
    function hideOverlay() {
        overlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    // Function to close all popups
    function closeAllPopups() {
        // Hide all popups
        notificationsPopup.style.display = 'none';
        userProfilePopup.style.display = 'none';
        myProfileSection.style.display = 'none';
        settingsSection.style.display = 'none';
        activityHistorySection.style.display = 'none';
        subscriptionsSection.style.display = 'none';
        
        // Hide modals
        if (rejectRequestModal) rejectRequestModal.style.display = 'none';
        if (studentProfileModal) studentProfileModal.style.display = 'none';
        
        // Hide calendar dropdown
        if (calendarDropdown) calendarDropdown.style.display = 'none';
        
        // Hide overlay
        hideOverlay();
        
        // Reset current open popup
        currentOpenPopup = null;
    }
    
    // Function to toggle a specific popup
    function togglePopup(popup) {
        // If clicking on the same popup that's already open, close it
        if (currentOpenPopup === popup && popup.style.display === 'block') {
            closeAllPopups();
            return;
        }
        
        // Close any open popups
        closeAllPopups();
        
        // Show the selected popup
        popup.style.display = 'block';
        popup.style.animation = 'slideIn 0.3s forwards';
        
        // Show overlay for modals
        if (popup === rejectRequestModal || popup === studentProfileModal) {
            popup.style.display = 'flex';
        }
        
        // Show overlay
        showOverlay();
        
        // Update current open popup reference
        currentOpenPopup = popup;
    }
    
    // Tab Navigation Functions
    
    // Function to handle main tab navigation
    function handleTabClick() {
        const tabId = this.getAttribute('data-tab');
        
        // Remove active class from all tab buttons and panes
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanes.forEach(pane => pane.classList.remove('active'));
        
        // Add active class to the clicked tab button and corresponding pane
        this.classList.add('active');
        document.getElementById(tabId).classList.add('active');
        
        // Reset sub-tabs to first one when changing main tabs
        const activeTabSubTabs = document.getElementById(tabId).querySelectorAll('.sub-tab-btn');
        const activeTabSubPanes = document.getElementById(tabId).querySelectorAll('.sub-tab-pane');
        
        if (activeTabSubTabs.length > 0) {
            activeTabSubTabs.forEach(btn => btn.classList.remove('active'));
            activeTabSubPanes.forEach(pane => pane.classList.remove('active'));
            
            activeTabSubTabs[0].classList.add('active');
            activeTabSubPanes[0].classList.add('active');
        }
    }
    
    // Function to handle sub-tab navigation
    function handleSubTabClick() {
        const subTabId = this.getAttribute('data-subtab');
        const parentTabPane = this.closest('.tab-pane');
        
        // Remove active class from all sub-tab buttons and panes within the parent tab
        const subTabButtons = parentTabPane.querySelectorAll('.sub-tab-btn');
        const subTabPanes = parentTabPane.querySelectorAll('.sub-tab-pane');
        
        subTabButtons.forEach(btn => btn.classList.remove('active'));
        subTabPanes.forEach(pane => pane.classList.remove('active'));
        
        // Add active class to the clicked sub-tab button and corresponding pane
        this.classList.add('active');
        parentTabPane.querySelector(`#${subTabId}`).classList.add('active');
    }
    
    // Function to handle tabs within cards
    function handleTabInCardClick() {
        const tabId = this.getAttribute('data-tab');
        const tabContentId = `${tabId}-content`;
        
        // Remove active class from all tabs in card and their content
        tabsInCard.forEach(tab => tab.classList.remove('active'));
        tabInCardContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to the clicked tab and its content
        this.classList.add('active');
        document.getElementById(tabContentId).classList.add('active');
    }
    
    // Function to handle profile tabs
    function handleProfileTabClick() {
        const tabId = this.getAttribute('data-tab');
        const tabContentId = `${tabId}-content`;
        
        // Remove active class from all profile tabs and their content
        profileTabs.forEach(tab => tab.classList.remove('active'));
        profileTabPanes.forEach(pane => pane.classList.remove('active'));
        
        // Add active class to the clicked tab and its content
        this.classList.add('active');
        document.getElementById(tabContentId).classList.add('active');
    }
    
    // Bulk Import Functions
    
    // Function to handle file upload
    function handleFileUpload() {
        const file = fileUpload.files[0];
        if (file) {
            // Show the uploaded file section
            uploadedFile.style.display = 'flex';
            
            // Update file details
            const fileName = uploadedFile.querySelector('.file-name');
            const fileSize = uploadedFile.querySelector('.file-size');
            
            fileName.textContent = file.name;
            fileSize.textContent = formatFileSize(file.size);
            
            // Enable the next button
            step1Next.disabled = false;
        }
    }
    
    // Format file size
    function formatFileSize(bytes) {
        if (bytes < 1024) {
            return bytes + ' B';
        } else if (bytes < 1048576) {
            return (bytes / 1024).toFixed(1) + ' KB';
        } else {
            return (bytes / 1048576).toFixed(1) + ' MB';
        }
    }
    
    // Function to remove uploaded file
    function removeFile() {
        fileUpload.value = '';
        uploadedFile.style.display = 'none';
        step1Next.disabled = true;
    }
    
    // Function to navigate to the next step in bulk import
    function goToNextStep(currentStep) {
        // Update step indicators
        steps.forEach(step => step.classList.remove('active'));
        steps[currentStep].classList.add('active');
        
        // Show the current step content
        stepContentPanes.forEach(pane => pane.classList.remove('active'));
        stepContentPanes[currentStep].classList.add('active');
    }
    
    // Function to handle form submission
    function handleFormSubmit(event) {
        event.preventDefault();
        
        // Display success message or redirect as needed
        alert('Form submitted successfully!');
        
        // For bulk import, show success message
        if (this.id === 'addStudentForm') {
            // Simulate success and reset form
            this.reset();
        }
    }
    
    // Student Approval Functions
    
    // Function to handle approval button click
    function handleApproval() {
        const approvalItem = this.closest('.approval-item');
        const parentName = approvalItem.querySelector('.user-details h4').textContent;
        const studentName = approvalItem.querySelector('.request-details p:nth-child(2)').textContent.split(':')[1].trim();
        
        if (confirm(`Approve parent-student link for ${parentName} and ${studentName}?`)) {
            // Update UI to show approval
            const statusBadge = approvalItem.querySelector('.approval-status');
            statusBadge.classList.remove('pending');
            statusBadge.classList.add('approved');
            statusBadge.innerHTML = '<span>Approved</span>';
            
            // Replace approval actions with approval info
            const approvalBody = approvalItem.querySelector('.approval-body');
            const approvalActions = approvalItem.querySelector('.approval-actions');
            
            const approvalInfo = document.createElement('div');
            approvalInfo.className = 'approval-info';
            approvalInfo.innerHTML = `
                <p><strong>Approved on:</strong> ${new Date().toLocaleString()}</p>
                <p><strong>Approved by:</strong> Sarah Kimani (Admin)</p>
            `;
            
            approvalBody.removeChild(approvalActions);
            approvalBody.appendChild(approvalInfo);
            
            // Update notification badge
            updateNotificationBadge();
        }
    }
    
    // Function to handle rejection button click
    function handleRejection() {
        const approvalItem = this.closest('.approval-item');
        const parentName = approvalItem.querySelector('.user-details h4').textContent;
        const studentName = approvalItem.querySelector('.request-details p:nth-child(2)').textContent.split(':')[1].trim();
        const studentId = approvalItem.querySelector('.request-details p:nth-child(3)').textContent.split(':')[1].trim();
        
        // Update rejection modal with request details
        const requestSummary = rejectRequestModal.querySelector('.request-summary');
        requestSummary.innerHTML = `
            <p><strong>Parent:</strong> ${parentName}</p>
            <p><strong>Student:</strong> ${studentName} (${studentId})</p>
        `;
        
        // Show rejection modal
        togglePopup(rejectRequestModal);
    }
    
    // Function to handle rejection form submission
    function handleRejectionSubmit(event) {
        event.preventDefault();
        
        const reason = rejectionReasonSelect.value;
        let rejectionReason = '';
        
        if (reason === 'no_match') {
            rejectionReason = 'Student name doesn\'t match our records';
        } else if (reason === 'diff_parent') {
            rejectionReason = 'Student already linked to a different parent';
        } else if (reason === 'other') {
            rejectionReason = document.getElementById('otherReason').value;
        }
        
        // Close the modal
        closeAllPopups();
        
        // Find the approval item that was being rejected
        const approvalItems = document.querySelectorAll('.approval-item');
        let targetItem = null;
        
        approvalItems.forEach(item => {
            const statusBadge = item.querySelector('.approval-status');
            if (statusBadge.classList.contains('pending')) {
                targetItem = item;
            }
        });
        
        if (targetItem) {
            // Update UI to show rejection
            const statusBadge = targetItem.querySelector('.approval-status');
            statusBadge.classList.remove('pending');
            statusBadge.classList.add('rejected');
            statusBadge.innerHTML = '<span>Rejected</span>';
            
            // Replace approval actions with rejection details
            const approvalBody = targetItem.querySelector('.approval-body');
            const approvalActions = targetItem.querySelector('.approval-actions');
            
            const rejectionDetails = document.createElement('div');
            rejectionDetails.className = 'rejection-details';
            rejectionDetails.innerHTML = `
                <p><strong>Rejected on:</strong> ${new Date().toLocaleString()}</p>
                <p><strong>Rejected by:</strong> Sarah Kimani (Admin)</p>
                <p><strong>Reason:</strong> ${rejectionReason}</p>
            `;
            
            approvalBody.removeChild(approvalActions);
            approvalBody.appendChild(rejectionDetails);
            
            // Update notification badge
            updateNotificationBadge();
        }
    }
    
    // Function to handle rejection reason change
    function handleRejectionReasonChange() {
        if (rejectionReasonSelect.value === 'other') {
            otherReasonGroup.style.display = 'block';
        } else {
            otherReasonGroup.style.display = 'none';
        }
    }
    
    // Student Records Functions
    
    // Function to view student details
    function viewStudentDetails() {
        const studentId = this.getAttribute('data-student-id');
        // In a real implementation, fetch student data based on ID
        
        // Show student profile modal
        togglePopup(studentProfileModal);
    }
    
    // Attendance Tracking Functions
    
    // Function to toggle calendar dropdown
    function toggleCalendar() {
        if (calendarDropdown.style.display === 'none' || !calendarDropdown.style.display) {
            calendarDropdown.style.display = 'block';
            renderCalendar();
        } else {
            calendarDropdown.style.display = 'none';
        }
    }
    
    // Function to render calendar
    function renderCalendar() {
        const today = new Date();
        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        
        // Simple calendar implementation - in a real app, use a proper calendar library
        let calendarHTML = `
            <div class="calendar-header">
                <h4>${monthNames[today.getMonth()]} ${today.getFullYear()}</h4>
            </div>
            <div class="calendar-body">
                <div class="calendar-days">
                    <div class="day-name">Su</div>
                    <div class="day-name">Mo</div>
                    <div class="day-name">Tu</div>
                    <div class="day-name">We</div>
                    <div class="day-name">Th</div>
                    <div class="day-name">Fr</div>
                    <div class="day-name">Sa</div>
                </div>
                <div class="calendar-dates">
                    <!-- Calendar days would be generated here -->
                </div>
            </div>
        `;
        
        calendarDropdown.innerHTML = calendarHTML;
    }
    
    // Function to navigate dates
    function navigateDate(direction) {
        // In a real implementation, this would update the date and refresh the attendance data
        const currentDate = new Date(currentDateElement.textContent);
        const newDate = new Date(currentDate);
        
        if (direction === 'prev') {
            newDate.setDate(newDate.getDate() - 1);
        } else {
            newDate.setDate(newDate.getDate() + 1);
        }
        
        // Update the date display
        currentDateElement.textContent = newDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    }
    
    // Function to handle report type change
    function handleReportTypeChange() {
        if (reportType.value === 'weekly') {
            weekSelection.style.display = 'block';
            monthSelection.style.display = 'none';
        } else if (reportType.value === 'monthly') {
            weekSelection.style.display = 'none';
            monthSelection.style.display = 'block';
        } else {
            weekSelection.style.display = 'none';
            monthSelection.style.display = 'none';
        }
    }
    
    // Function to generate attendance report
    function generateReport() {
        const type = reportType.value;
        let period = '';
        
        if (type === 'daily') {
            period = currentDateElement.textContent;
        } else if (type === 'weekly') {
            period = document.getElementById('weekSelect').value;
        } else if (type === 'monthly') {
            period = document.getElementById('monthSelect').options[document.getElementById('monthSelect').selectedIndex].text;
        }
        
        const format = document.getElementById('reportFormat').value;
        
        alert(`Generating ${type} report for ${period} in ${format.toUpperCase()} format`);
    }
    
    // Notification Functions
    
    // Function to update notification badge
    function updateNotificationBadge() {
        const unreadNotifications = document.querySelectorAll('.notification-item.unread').length;
        const badge = document.querySelector('.notification-badge');
        
        if (badge) {
            if (unreadNotifications > 0) {
                badge.textContent = unreadNotifications;
                badge.style.display = 'flex';
            } else {
                badge.style.display = 'none';
            }
        }
    }
    
    // Event Listeners
    
    // Hamburger menu click
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', toggleSidebar);
    }
    
    // Tab navigation
    tabButtons.forEach(button => {
        button.addEventListener('click', handleTabClick);
    });
    
    // Sub-tab navigation
    subTabButtons.forEach(button => {
        button.addEventListener('click', handleSubTabClick);
    });
    
    // Tabs in card
    tabsInCard.forEach(tab => {
        tab.addEventListener('click', handleTabInCardClick);
    });
    
    // Profile tabs
    profileTabs.forEach(tab => {
        tab.addEventListener('click', handleProfileTabClick);
    });
    
    // File upload
    if (uploadArea) {
        uploadArea.addEventListener('click', () => fileUpload.click());
        fileUpload.addEventListener('change', handleFileUpload);
    }
    
    if (removeFileBtn) {
        removeFileBtn.addEventListener('click', removeFile);
    }
    
    // Bulk import navigation
    if (step1Next) {
        step1Next.addEventListener('click', () => goToNextStep(1));
    }
    
    if (step2Back) {
        step2Back.addEventListener('click', () => goToNextStep(0));
    }
    
    if (step2Next) {
        step2Next.addEventListener('click', () => goToNextStep(2));
    }
    
    if (step3Back) {
        step3Back.addEventListener('click', () => goToNextStep(1));
    }
    
    if (confirmImport) {
        confirmImport.addEventListener('click', () => {
            // Show success message
            stepContentPanes.forEach(pane => pane.classList.remove('active'));
            document.getElementById('import-success').classList.add('active');
        });
    }
    
    // Student approval
    approveButtons.forEach(button => {
        button.addEventListener('click', handleApproval);
    });
    
    rejectButtons.forEach(button => {
        button.addEventListener('click', handleRejection);
    });
    
    if (rejectionReasonSelect) {
        rejectionReasonSelect.addEventListener('change', handleRejectionReasonChange);
    }
    
    if (rejectRequestForm) {
        rejectRequestForm.addEventListener('submit', handleRejectionSubmit);
    }
    
    if (closeRejectModalButton) {
        closeRejectModalButton.addEventListener('click', closeAllPopups);
    }
    
    if (cancelRejectButton) {
        cancelRejectButton.addEventListener('click', closeAllPopups);
    }
    
    // Student records
    viewStudentButtons.forEach(button => {
        button.addEventListener('click', viewStudentDetails);
    });
    
    if (closeStudentProfileModal) {
        closeStudentProfileModal.addEventListener('click', closeAllPopups);
    }
    
    // Attendance tracking
    if (calendarToggle) {
        calendarToggle.addEventListener('click', toggleCalendar);
    }
    
    dateNavButtons.forEach(button => {
        button.addEventListener('click', function() {
            const direction = this.classList.contains('prev') ? 'prev' : 'next';
            navigateDate(direction);
        });
    });
    
    if (reportType) {
        reportType.addEventListener('change', handleReportTypeChange);
    }
    
    if (generateReportBtn) {
        generateReportBtn.addEventListener('click', generateReport);
    }
    
    // Form submissions
    if (addStudentForm) {
        addStudentForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Notification icon click
    if (notificationIcon) {
        notificationIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            togglePopup(notificationsPopup);
        });
    }
    
    // User profile icon click
    if (userProfileIcon) {
        userProfileIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            togglePopup(userProfilePopup);
        });
    }
    
    // Close buttons
    if (closeNotifications) {
        closeNotifications.addEventListener('click', closeAllPopups);
    }
    
    if (closeUserProfile) {
        closeUserProfile.addEventListener('click', closeAllPopups);
    }
    
    if (closeMyProfile) {
        closeMyProfile.addEventListener('click', closeAllPopups);
    }
    
    if (closeSettings) {
        closeSettings.addEventListener('click', closeAllPopups);
    }
    
    if (closeActivityHistory) {
        closeActivityHistory.addEventListener('click', closeAllPopups);
    }
    
    if (closeSubscriptions) {
        closeSubscriptions.addEventListener('click', closeAllPopups);
    }
    
    // Overlay click to close popups
    overlay.addEventListener('click', closeAllPopups);
    
    // Prevent clicks inside popups from closing them
    const popups = document.querySelectorAll('.notifications-popup, .user-profile-popup, .profile-section, .modal-content, .calendar-dropdown');
    popups.forEach(popup => {
        if (popup) {
            popup.addEventListener('click', function(e) {
                e.stopPropagation();
            });
        }
    });
    
    // Mark notification as read
    markReadButtons.forEach(button => {
        button.addEventListener('click', function() {
            const notificationItem = this.closest('.notification-item');
            if (notificationItem) {
                notificationItem.classList.remove('unread');
                
                // Update notification badge count
                updateNotificationBadge();
            }
        });
    });
    
    // Profile section options
    if (myProfileOption) {
        myProfileOption.addEventListener('click', function(e) {
            e.preventDefault();
            togglePopup(myProfileSection);
        });
    }
    
    if (settingsOption) {
        settingsOption.addEventListener('click', function(e) {
            e.preventDefault();
            togglePopup(settingsSection);
        });
    }
    
    if (activityHistoryOption) {
        activityHistoryOption.addEventListener('click', function(e) {
            e.preventDefault();
            togglePopup(activityHistorySection);
        });
    }
    
    if (subscriptionsOption) {
        subscriptionsOption.addEventListener('click', function(e) {
            e.preventDefault();
            togglePopup(subscriptionsSection);
        });
    }
    
    // Cancel buttons in forms
    cancelButtons.forEach(button => {
        button.addEventListener('click', closeAllPopups);
    });
    
    // Responsive sidebar handling
    function handleResponsiveSidebar() {
        if (window.innerWidth <= 768) {
            sidebar.classList.add('collapsed');
            content.classList.remove('expanded');
            
            // Show hamburger menu for mobile
            if (hamburgerMenu) {
                hamburgerMenu.style.display = 'block';
            }
            
            // On smaller screens, clicking hamburger expands the full sidebar
            if (hamburgerMenu) {
                hamburgerMenu.addEventListener('click', function() {
                    sidebar.classList.toggle('expanded');
                    
                    // Show overlay when sidebar is expanded on mobile
                    if (sidebar.classList.contains('expanded')) {
                        showOverlay();
                    } else {
                        hideOverlay();
                    }
                });
            }
            
            // Close sidebar when clicking outside on mobile
            overlay.addEventListener('click', function() {
                if (sidebar.classList.contains('expanded')) {
                    sidebar.classList.remove('expanded');
                    hideOverlay();
                }
            });
        } else {
            // Reset for larger screens
            sidebar.classList.remove('collapsed', 'expanded');
            content.classList.remove('expanded');
            
            // Hide hamburger on desktop
            if (hamburgerMenu) {
                hamburgerMenu.style.display = 'none';
            }
        }
    }
    
    // Initial call for responsive sidebar
    handleResponsiveSidebar();
    
    // Update on window resize
    window.addEventListener('resize', handleResponsiveSidebar);
    
    // Initial update of notification badge
    updateNotificationBadge();
});