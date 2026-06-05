/**
 * Safiri by Citrus - Safety & Security JavaScript
 * 
 * This file contains all the JavaScript functionality for the
 * Safety & Security features including attendance monitoring,
 * guardian verification, incident reporting, and emergency alerts.
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeSidebar();
    initializeNotifications();
    initializeUserProfile();
    initializeTabSwitching();
    initializeQuickActions();
    initializeModals();
    initializeAttendanceActions();
    initializeGuardianVerification();
});

/**
 * Sidebar Toggle Functionality
 */
function initializeSidebar() {
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const sidebar = document.getElementById('sidebar');
    const content = document.getElementById('content');

    if (hamburgerMenu && sidebar && content) {
        hamburgerMenu.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
            content.classList.toggle('expanded');
        });

        // Adjust sidebar for smaller screens
        function checkScreenSize() {
            if (window.innerWidth <= 768) {
                sidebar.classList.add('collapsed');
                content.classList.add('expanded');
            }
        }

        // Initial check and event listener for resize
        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
    }
}

/**
 * Notification System
 */
function initializeNotifications() {
    const notificationIcon = document.getElementById('notification-icon');
    const notificationsPopup = document.getElementById('notifications-popup');
    const closeNotifications = document.getElementById('close-notifications');
    const overlay = document.getElementById('overlay');
    const markReadButtons = document.querySelectorAll('.mark-read');

    if (notificationIcon && notificationsPopup && closeNotifications && overlay) {
        notificationIcon.addEventListener('click', function() {
            notificationsPopup.style.display = 'block';
            overlay.style.display = 'block';
        });

        closeNotifications.addEventListener('click', function() {
            notificationsPopup.style.display = 'none';
            overlay.style.display = 'none';
        });

        overlay.addEventListener('click', function() {
            notificationsPopup.style.display = 'none';
            document.getElementById('user-profile-popup').style.display = 'none';
            document.getElementById('my-profile-section').style.display = 'none';
            document.getElementById('settings-section').style.display = 'none';
            document.getElementById('activity-section').style.display = 'none';
            document.getElementById('subscriptions-section').style.display = 'none';
            document.getElementById('emergency-modal').style.display = 'none';
            document.getElementById('incident-modal').style.display = 'none';
            document.getElementById('guardian-modal').style.display = 'none';
            overlay.style.display = 'none';
        });

        // Mark notification as read
        markReadButtons.forEach(button => {
            button.addEventListener('click', function() {
                const notificationItem = button.closest('.notification-item');
                notificationItem.classList.remove('unread');
                
                // Update notification count
                updateNotificationCount();
            });
        });
    }
}

/**
 * Update notification count in badge
 */
function updateNotificationCount() {
    const unreadCount = document.querySelectorAll('.notification-item.unread').length;
    const badge = document.querySelector('.notification-badge');
    
    if (badge) {
        badge.textContent = unreadCount;
        
        // Hide badge if no unread notifications
        if (unreadCount === 0) {
            badge.style.display = 'none';
        } else {
            badge.style.display = 'flex';
        }
    }
}

/**
 * User Profile Management
 */
function initializeUserProfile() {
    const userProfileIcon = document.getElementById('user-profile');
    const userProfilePopup = document.getElementById('user-profile-popup');
    const closeProfile = document.getElementById('close-profile');
    const overlay = document.getElementById('overlay');

    // My Profile Section
    const showMyProfile = document.getElementById('show-my-profile');
    const myProfileSection = document.getElementById('my-profile-section');
    const closeMyProfile = document.getElementById('close-my-profile');
    const cancelProfile = document.getElementById('cancel-profile');

    // Settings Section
    const showSettings = document.getElementById('show-settings');
    const settingsSection = document.getElementById('settings-section');
    const closeSettings = document.getElementById('close-settings');
    const cancelSettings = document.getElementById('cancel-settings');

    // Activity History Section
    const showActivity = document.getElementById('show-activity');
    const activitySection = document.getElementById('activity-section');
    const closeActivity = document.getElementById('close-activity');

    // Subscriptions Section
    const showSubscriptions = document.getElementById('show-subscriptions');
    const subscriptionsSection = document.getElementById('subscriptions-section');
    const closeSubscriptions = document.getElementById('close-subscriptions');

    if (userProfileIcon && userProfilePopup && closeProfile && overlay) {
        userProfileIcon.addEventListener('click', function() {
            userProfilePopup.style.display = 'block';
            overlay.style.display = 'block';
        });

        closeProfile.addEventListener('click', function() {
            userProfilePopup.style.display = 'none';
            overlay.style.display = 'none';
        });

        // My Profile
        if (showMyProfile && myProfileSection && closeMyProfile && cancelProfile) {
            showMyProfile.addEventListener('click', function() {
                userProfilePopup.style.display = 'none';
                myProfileSection.style.display = 'block';
            });

            closeMyProfile.addEventListener('click', function() {
                myProfileSection.style.display = 'none';
                overlay.style.display = 'none';
            });

            cancelProfile.addEventListener('click', function() {
                myProfileSection.style.display = 'none';
                overlay.style.display = 'none';
            });
        }

        // Settings
        if (showSettings && settingsSection && closeSettings && cancelSettings) {
            showSettings.addEventListener('click', function() {
                userProfilePopup.style.display = 'none';
                settingsSection.style.display = 'block';
            });

            closeSettings.addEventListener('click', function() {
                settingsSection.style.display = 'none';
                overlay.style.display = 'none';
            });

            cancelSettings.addEventListener('click', function() {
                settingsSection.style.display = 'none';
                overlay.style.display = 'none';
            });
        }

        // Activity History
        if (showActivity && activitySection && closeActivity) {
            showActivity.addEventListener('click', function() {
                userProfilePopup.style.display = 'none';
                activitySection.style.display = 'block';
            });

            closeActivity.addEventListener('click', function() {
                activitySection.style.display = 'none';
                overlay.style.display = 'none';
            });
        }

        // Subscriptions
        if (showSubscriptions && subscriptionsSection && closeSubscriptions) {
            showSubscriptions.addEventListener('click', function() {
                userProfilePopup.style.display = 'none';
                subscriptionsSection.style.display = 'block';
            });

            closeSubscriptions.addEventListener('click', function() {
                subscriptionsSection.style.display = 'none';
                overlay.style.display = 'none';
            });
        }
    }
}

/**
 * Tab Switching Functionality
 */
function initializeTabSwitching() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabContainer = this.closest('.tab-buttons');
            const tabPrefix = this.getAttribute('data-tab');
            
            // Remove active class from all tabs
            tabContainer.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Hide all tab content
            const tabContents = document.querySelectorAll('.tab-content');
            tabContents.forEach(content => {
                content.classList.remove('active');
            });
            
            // Show corresponding tab content
            const activeTabContent = document.getElementById(`${tabPrefix}-tab`);
            if (activeTabContent) {
                activeTabContent.classList.add('active');
            }
        });
    });
}

/**
 * Quick Action Buttons
 */
function initializeQuickActions() {
    // Emergency Alert Button
    const emergencyAlertBtn = document.getElementById('emergency-alert');
    const emergencyModal = document.getElementById('emergency-modal');
    const closeEmergencyModal = document.getElementById('close-emergency-modal');
    const cancelEmergency = document.getElementById('cancel-emergency');
    const sendEmergency = document.getElementById('send-emergency');
    const overlay = document.getElementById('overlay');
    
    if (emergencyAlertBtn && emergencyModal) {
        emergencyAlertBtn.addEventListener('click', function() {
            emergencyModal.style.display = 'block';
            overlay.style.display = 'block';
        });
        
        if (closeEmergencyModal) {
            closeEmergencyModal.addEventListener('click', function() {
                emergencyModal.style.display = 'none';
                overlay.style.display = 'none';
            });
        }
        
        if (cancelEmergency) {
            cancelEmergency.addEventListener('click', function() {
                emergencyModal.style.display = 'none';
                overlay.style.display = 'none';
            });
        }
        
        if (sendEmergency) {
            sendEmergency.addEventListener('click', function() {
                // Validate form
                const emergencyType = document.getElementById('emergency-type').value;
                const emergencyMessage = document.getElementById('emergency-message').value;
                
                if (!emergencyType) {
                    showNotification('Please select an emergency type', 'error');
                    return;
                }
                
                if (!emergencyMessage) {
                    showNotification('Please enter an emergency message', 'error');
                    return;
                }
                
                // Simulate sending emergency alert
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                this.disabled = true;
                
                setTimeout(() => {
                    emergencyModal.style.display = 'none';
                    overlay.style.display = 'none';
                    showNotification('Emergency alert sent successfully!', 'success');
                    
                    // Reset form
                    document.getElementById('emergency-type').value = '';
                    document.getElementById('emergency-message').value = '';
                    this.innerHTML = 'Send Emergency Alert';
                    this.disabled = false;
                }, 2000);
            });
        }
    }
    
    // Verify Guardian Button
    const verifyGuardianBtn = document.getElementById('verify-guardian');
    const guardianModal = document.getElementById('guardian-modal');
    const closeGuardianModal = document.getElementById('close-guardian-modal');
    const cancelVerification = document.getElementById('cancel-verification');
    
    if (verifyGuardianBtn && guardianModal) {
        verifyGuardianBtn.addEventListener('click', function() {
            guardianModal.style.display = 'block';
            overlay.style.display = 'block';
        });
        
        if (closeGuardianModal) {
            closeGuardianModal.addEventListener('click', function() {
                guardianModal.style.display = 'none';
                overlay.style.display = 'none';
            });
        }
        
        if (cancelVerification) {
            cancelVerification.addEventListener('click', function() {
                guardianModal.style.display = 'none';
                overlay.style.display = 'none';
            });
        }
    }
    
    // Report Incident Button
    const reportIncidentBtn = document.getElementById('report-incident');
    const incidentModal = document.getElementById('incident-modal');
    const closeIncidentModal = document.getElementById('close-incident-modal');
    const cancelIncident = document.getElementById('cancel-incident');
    const submitIncident = document.getElementById('submit-incident');
    
    if (reportIncidentBtn && incidentModal) {
        reportIncidentBtn.addEventListener('click', function() {
            incidentModal.style.display = 'block';
            overlay.style.display = 'block';
        });
        
        if (closeIncidentModal) {
            closeIncidentModal.addEventListener('click', function() {
                incidentModal.style.display = 'none';
                overlay.style.display = 'none';
            });
        }
        
        if (cancelIncident) {
            cancelIncident.addEventListener('click', function() {
                incidentModal.style.display = 'none';
                overlay.style.display = 'none';
            });
        }
        
        if (submitIncident) {
            submitIncident.addEventListener('click', function() {
                // Validate form
                const incidentType = document.getElementById('incident-type').value;
                const incidentTitle = document.getElementById('incident-title').value;
                const incidentDescription = document.getElementById('incident-description').value;
                
                if (!incidentType) {
                    showNotification('Please select an incident type', 'error');
                    return;
                }
                
                if (!incidentTitle) {
                    showNotification('Please enter an incident title', 'error');
                    return;
                }
                
                if (!incidentDescription) {
                    showNotification('Please enter an incident description', 'error');
                    return;
                }
                
                // Simulate submitting incident report
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
                this.disabled = true;
                
                setTimeout(() => {
                    incidentModal.style.display = 'none';
                    overlay.style.display = 'none';
                    showNotification('Incident report submitted successfully!', 'success');
                    
                    // Reset form
                    document.getElementById('incident-type').value = '';
                    document.getElementById('incident-severity').value = '';
                    document.getElementById('incident-route').value = '';
                    document.getElementById('incident-title').value = '';
                    document.getElementById('incident-description').value = '';
                    document.getElementById('incident-action').value = '';
                    this.innerHTML = 'Submit Report';
                    this.disabled = false;
                }, 2000);
            });
        }
    }
    
    // View Reports Button
    const viewReportsBtn = document.getElementById('view-reports');
    if (viewReportsBtn) {
        viewReportsBtn.addEventListener('click', function() {
            // Redirect to reports page or show a modal
            showNotification('Reports feature would open here', 'info');
        });
    }
    
    // Manage Authorizations Button
    const manageAuthorizationsBtn = document.getElementById('manage-authorizations');
    if (manageAuthorizationsBtn) {
        manageAuthorizationsBtn.addEventListener('click', function() {
            guardianModal.style.display = 'block';
            overlay.style.display = 'block';
        });
    }
}

/**
 * Initialize Modal Functionality
 */
function initializeModals() {
    // Initialize PIN input functionality
    const pinInputs = document.querySelectorAll('.pin-input');
    
    if (pinInputs.length > 0) {
        pinInputs.forEach(input => {
            input.addEventListener('keyup', function(e) {
                const index = parseInt(this.getAttribute('data-index'));
                
                // If a number is entered
                if (/^[0-9]$/.test(e.key) && index < pinInputs.length - 1) {
                    // Focus next input
                    pinInputs[index + 1].focus();
                }
                
                // If backspace is pressed
                if (e.key === 'Backspace' && index > 0 && this.value === '') {
                    // Focus previous input
                    pinInputs[index - 1].focus();
                }
            });
            
            // Handle paste event
            input.addEventListener('paste', function(e) {
                e.preventDefault();
                const pasteData = (e.clipboardData || window.clipboardData).getData('text');
                
                // If pasted data is a 4-digit number
                if (/^\d{4}$/.test(pasteData)) {
                    // Distribute digits to inputs
                    pinInputs.forEach((input, i) => {
                        input.value = pasteData[i] || '';
                    });
                }
            });
        });
    }
    
    // Initialize verify PIN button
    const verifyPinBtn = document.getElementById('verify-pin');
    if (verifyPinBtn) {
        verifyPinBtn.addEventListener('click', function() {
            let pin = '';
            pinInputs.forEach(input => {
                pin += input.value;
            });
            
            // Check if PIN has 4 digits
            if (pin.length !== 4) {
                showNotification('Please enter a 4-digit PIN', 'error');
                return;
            }
            
            // Simulate PIN verification
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verifying...';
            this.disabled = true;
            
            setTimeout(() => {
                if (pin === '1234') { // Demo PIN
                    showNotification('Guardian verified successfully!', 'success');
                    
                    // Show approve button
                    document.getElementById('approve-guardian').style.display = 'block';
                } else {
                    showNotification('Invalid PIN. Please try again.', 'error');
                    
                    // Clear PIN inputs
                    pinInputs.forEach(input => {
                        input.value = '';
                    });
                    
                    // Focus first input
                    pinInputs[0].focus();
                }
                
                this.innerHTML = 'Verify PIN';
                this.disabled = false;
            }, 1500);
        });
    }
    
    // Initialize QR code scanning button
    const scanQrBtn = document.getElementById('scan-qr');
    if (scanQrBtn) {
        scanQrBtn.addEventListener('click', function() {
            // Simulate QR code scanning
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Scanning...';
            this.disabled = true;
            
            setTimeout(() => {
                showNotification('QR code scanned successfully!', 'success');
                
                // Show approve button
                document.getElementById('approve-guardian').style.display = 'block';
                
                this.innerHTML = 'Scan QR Code';
                this.disabled = false;
            }, 2000);
        });
    }
    
    // Initialize approve guardian button
    const approveGuardianBtn = document.getElementById('approve-guardian');
    if (approveGuardianBtn) {
        // Initially hide approve button
        approveGuardianBtn.style.display = 'none';
        
        approveGuardianBtn.addEventListener('click', function() {
            // Simulate guardian approval
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            this.disabled = true;
            
            setTimeout(() => {
                document.getElementById('guardian-modal').style.display = 'none';
                document.getElementById('overlay').style.display = 'none';
                showNotification('Pickup approved successfully!', 'success');
                
                // Reset modal
                this.innerHTML = 'Approve Pickup';
                this.disabled = false;
                this.style.display = 'none';
                
                // Clear PIN inputs
                document.querySelectorAll('.pin-input').forEach(input => {
                    input.value = '';
                });
            }, 1500);
        });
    }
    
    // Initialize student search
    const studentSearch = document.getElementById('student-search');
    const studentSearchResults = document.getElementById('student-search-results');
    const selectedStudent = document.getElementById('selected-student');
    const authorizedGuardians = document.getElementById('authorized-guardians');
    
    if (studentSearch && studentSearchResults) {
        studentSearch.addEventListener('keyup', function() {
            const searchTerm = this.value.toLowerCase();
            
            if (searchTerm.length < 2) {
                studentSearchResults.style.display = 'none';
                return;
            }
            
            // Simulate search results
            const students = [
                { id: 1, name: 'Emily Kamau', grade: 'Grade 4', route: 'Route A' },
                { id: 2, name: 'Michael Omondi', grade: 'Grade 2', route: 'Route A' },
                { id: 3, name: 'Sarah Johnson', grade: 'Grade 5', route: 'Route A' },
                { id: 4, name: 'Priya Sharma', grade: 'Grade 3', route: 'Route A' },
                { id: 5, name: 'David Kimani', grade: 'Grade 6', route: 'Route A' }
            ];
            
            // Filter students based on search term
            const filteredStudents = students.filter(student => 
                student.name.toLowerCase().includes(searchTerm)
            );
            
            // Display search results
            if (filteredStudents.length === 0) {
                studentSearchResults.innerHTML = '<div class="search-item">No students found</div>';
            } else {
                studentSearchResults.innerHTML = filteredStudents.map(student => `
                    <div class="search-item" data-id="${student.id}" data-name="${student.name}" data-grade="${student.grade}" data-route="${student.route}">
                        <img src="C:/Users/nderu/Documents/Development/Product/Safiri by Citrus/Technical Writings/Images/Icons/icons8-profile-picture-30.png" alt="${student.name}">
                        <div>
                            <span class="name">${student.name}</span>
                            <span class="detail">${student.grade} - ${student.route}</span>
                        </div>
                    </div>
                `).join('');
            }
            
            studentSearchResults.style.display = 'block';
            
            // Add click event to search items
            const searchItems = studentSearchResults.querySelectorAll('.search-item');
            searchItems.forEach(item => {
                item.addEventListener('click', function() {
                    const studentId = this.getAttribute('data-id');
                    const studentName = this.getAttribute('data-name');
                    const studentGrade = this.getAttribute('data-grade');
                    const studentRoute = this.getAttribute('data-route');
                    
                    // Display selected student
                    selectedStudent.innerHTML = `
                        <div class="student-info">
                            <img src="C:/Users/nderu/Documents/Development/Product/Safiri by Citrus/Technical Writings/Images/Icons/icons8-profile-picture-40.png" alt="${studentName}">
                            <div>
                                <h4>${studentName}</h4>
                                <p>${studentGrade} - ${studentRoute}</p>
                            </div>
                        </div>
                    `;
                    
                    selectedStudent.style.display = 'block';
                    studentSearchResults.style.display = 'none';
                    studentSearch.value = studentName;
                    
                    // Display authorized guardians
                    authorizedGuardians.innerHTML = `
                        <div class="guardian-item">
                            <img src="C:/Users/nderu/Documents/Development/Product/Safiri by Citrus/Technical Writings/Images/Icons/icons8-profile-picture-40.png" alt="James ${studentName.split(' ')[1]}">
                            <div class="guardian-details">
                                <div class="guardian-name">James ${studentName.split(' ')[1]}</div>
                                <div class="guardian-relation">Father</div>
                            </div>
                        </div>
                        <div class="guardian-item">
                            <img src="C:/Users/nderu/Documents/Development/Product/Safiri by Citrus/Technical Writings/Images/Icons/icons8-profile-picture-40.png" alt="Mary ${studentName.split(' ')[1]}">
                            <div class="guardian-details">
                                <div class="guardian-name">Mary ${studentName.split(' ')[1]}</div>
                                <div class="guardian-relation">Mother</div>
                            </div>
                        </div>
                        <div class="guardian-item">
                            <img src="C:/Users/nderu/Documents/Development/Product/Safiri by Citrus/Technical Writings/Images/Icons/icons8-profile-picture-40.png" alt="Susan ${studentName.split(' ')[1]}">
                            <div class="guardian-details">
                                <div class="guardian-name">Susan ${studentName.split(' ')[1]}</div>
                                <div class="guardian-relation">Grandmother</div>
                            </div>
                        </div>
                    `;
                });
            });
        });
        
        // Hide search results when clicking outside
        document.addEventListener('click', function(e) {
            if (!studentSearch.contains(e.target) && !studentSearchResults.contains(e.target)) {
                studentSearchResults.style.display = 'none';
            }
        });
    }
}

/**
 * Initialize Attendance Actions
 */
function initializeAttendanceActions() {
    // Contact parent buttons
    const contactButtons = document.querySelectorAll('.contact-btn');
    
    contactButtons.forEach(button => {
        button.addEventListener('click', function() {
            const studentName = this.closest('tr').querySelector('.student-info span').textContent;
            
            // Show confirmation before calling
            if (confirm(`Call parent of ${studentName}?`)) {
                showNotification(`Calling parent of ${studentName}...`, 'info');
            }
        });
    });
    
    // Verify student buttons
    const verifyButtons = document.querySelectorAll('.verify-btn');
    
    verifyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const studentRow = this.closest('tr');
            const studentName = studentRow.querySelector('.student-info span').textContent;
            
            // Open guardian verification modal
            document.getElementById('guardian-modal').style.display = 'block';
            document.getElementById('overlay').style.display = 'block';
            
            // Set student name in search
            document.getElementById('student-search').value = studentName;
            
            // Trigger search
            const event = new Event('keyup');
            document.getElementById('student-search').dispatchEvent(event);
        });
    });
    
    // Table pagination
    const paginationBtns = document.querySelectorAll('.table-pagination .pagination-btn');
    
    paginationBtns.forEach(button => {
        button.addEventListener('click', function() {
            if (this.disabled) return;
            
            const currentPage = parseInt(document.querySelector('.table-pagination span').textContent.split(' ')[1]);
            const totalPages = parseInt(document.querySelector('.table-pagination span').textContent.split(' ')[3]);
            
            let newPage = currentPage;
            
            if (this.querySelector('.fa-chevron-right')) {
                newPage = Math.min(currentPage + 1, totalPages);
            } else if (this.querySelector('.fa-chevron-left')) {
                newPage = Math.max(currentPage - 1, 1);
            }
            
            // Update pagination text
            document.querySelector('.table-pagination span').textContent = `Page ${newPage} of ${totalPages}`;
            
            // Update buttons state
            document.querySelector('.pagination-btn:first-child').disabled = newPage === 1;
            document.querySelector('.pagination-btn:last-child').disabled = newPage === totalPages;
            
            // In a real app, you would load new data here
            showNotification(`Loaded page ${newPage} of attendance data`, 'info');
        });
    });
}

/**
 * Initialize Guardian Verification
 */
function initializeGuardianVerification() {
    // View details buttons for alerts and incidents
    const viewDetailsButtons = document.querySelectorAll('.btn-text');
    
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const item = this.closest('.alert-item, .incident-item');
            const title = item.querySelector('h3').textContent;
            
            // Show notification with details
            showNotification(`Details for "${title}" would be displayed here`, 'info');
        });
    });
}

/**
 * Show a notification toast
 * @param {string} message - The message to display
 * @param {string} type - The type of notification (success, error, warning, info)
 */
function showNotification(message, type = 'info') {
    // Remove any existing notifications
    const existingNotifications = document.querySelectorAll('.notification-toast');
    existingNotifications.forEach(notification => {
        document.body.removeChild(notification);
    });
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification-toast ${type}`;
    
    // Create icon based on type
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'exclamation-circle';
    if (type === 'warning') icon = 'exclamation-triangle';
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
        <button class="close-notification"><i class="fas fa-times"></i></button>
    `;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Show with animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
    
    // Close button functionality
    const closeButton = notification.querySelector('.close-notification');
    closeButton.addEventListener('click', function() {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    });
}

// Add hover effects to action cards
document.addEventListener('DOMContentLoaded', function() {
    const actionCards = document.querySelectorAll('.action-card');
    
    actionCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = 'var(--shadow-md)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'var(--shadow-sm)';
        });
    });
});