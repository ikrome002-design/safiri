/**
 * Account Management JavaScript
 * Safiri by Citrus
 */

document.addEventListener('DOMContentLoaded', function() {
    // Update current date and time
    updateDateTime();
    
    // Initialize tab navigation
    initTabs();
    
    // Initialize pop-ups
    initPopups();
    
    // Initialize form interactions
    initFormInteractions();
});

/**
 * Updates the current date and time display
 */
function updateDateTime() {
    const dateTimeElement = document.getElementById('currentDateTime');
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

/**
 * Initializes tab navigation functionality
 */
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button and corresponding pane
            button.classList.add('active');
            const tabId = button.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

/**
 * Initializes popup functionality
 */
function initPopups() {
    // User Profile Popup
    const userProfile = document.getElementById('userProfile');
    const profilePopup = document.getElementById('profilePopup');
    
    userProfile.addEventListener('click', function(e) {
        e.stopPropagation();
        profilePopup.classList.toggle('show');
        
        // Hide notifications popup if open
        if (notificationsPopup.classList.contains('show')) {
            notificationsPopup.classList.remove('show');
        }
    });
    
    // Notifications Popup
    const notificationIcon = document.getElementById('notificationIcon');
    const notificationsPopup = document.getElementById('notificationsPopup');
    
    notificationIcon.addEventListener('click', function(e) {
        e.stopPropagation();
        notificationsPopup.classList.toggle('show');
        
        // Hide profile popup if open
        if (profilePopup.classList.contains('show')) {
            profilePopup.classList.remove('show');
        }
    });
    
    // Close popups when clicking outside
    document.addEventListener('click', function(e) {
        if (!profilePopup.contains(e.target) && !userProfile.contains(e.target)) {
            profilePopup.classList.remove('show');
        }
        
        if (!notificationsPopup.contains(e.target) && !notificationIcon.contains(e.target)) {
            notificationsPopup.classList.remove('show');
        }
    });
}

/**
 * Initializes form interaction functionality
 */
function initFormInteractions() {
    // Edit buttons functionality
    const editButtons = document.querySelectorAll('.edit-btn');
    
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const cardTitle = this.closest('.profile-card-header').querySelector('h3').textContent;
            alert(`Edit functionality for "${cardTitle}" would open here.`);
        });
    });
    
    // Change photo button
    const changePhotoBtn = document.querySelector('.change-photo-btn');
    if (changePhotoBtn) {
        changePhotoBtn.addEventListener('click', function() {
            alert('Upload photo functionality would open here.');
        });
    }
    
    // Add contact button
    const addContactBtn = document.querySelector('.add-contact-btn');
    if (addContactBtn) {
        addContactBtn.addEventListener('click', function() {
            alert('Add new emergency contact form would open here.');
        });
    }
    
    // Add payment method button
    const addPaymentMethodBtn = document.querySelector('.add-payment-method-btn');
    if (addPaymentMethodBtn) {
        addPaymentMethodBtn.addEventListener('click', function() {
            alert('Add new payment method form would open here.');
        });
    }
    
    // Make default payment method buttons
    const makeDefaultBtns = document.querySelectorAll('.make-default-btn');
    makeDefaultBtns.forEach(button => {
        button.addEventListener('click', function() {
            const methodName = this.closest('.payment-method-item').querySelector('.payment-method-name').textContent;
            alert(`"${methodName}" would be set as your default payment method.`);
        });
    });
    
    // Change password button
    const changePasswordBtn = document.querySelector('.change-password-btn');
    if (changePasswordBtn) {
        changePasswordBtn.addEventListener('click', function() {
            alert('Change password form would open here.');
        });
    }
    
    // Security setup buttons
    const securitySetupBtns = document.querySelectorAll('.security-card-content .btn');
    securitySetupBtns.forEach(button => {
        button.addEventListener('click', function() {
            if (!this.disabled) {
                const securityFeature = this.closest('.option-item').querySelector('.option-name').textContent;
                alert(`Setup process for "${securityFeature}" would begin here.`);
            }
        });
    });
    
    // Add guardian button
    const addGuardianBtn = document.querySelector('.add-guardian-btn');
    if (addGuardianBtn) {
        addGuardianBtn.addEventListener('click', function() {
            alert('Add new authorized guardian form would open here.');
        });
    }
    
    // Guardian permission buttons
    const guardianPermissionBtns = document.querySelectorAll('.guardian-actions .btn');
    guardianPermissionBtns.forEach(button => {
        button.addEventListener('click', function() {
            const guardian = this.closest('.guardian-item').querySelector('h4').textContent;
            const action = this.textContent.trim();
            
            if (action.includes('Edit')) {
                alert(`Edit permissions for ${guardian} would open here.`);
            } else if (action.includes('Remove')) {
                alert(`Confirmation to remove ${guardian} as an authorized guardian would appear here.`);
            }
        });
    });
    
    // Add student button
    const addStudentBtn = document.querySelector('.add-student-card .btn');
    if (addStudentBtn) {
        addStudentBtn.addEventListener('click', function() {
            alert('Add new student form would open here.');
        });
    }
    
    // Student action buttons
    const studentActionBtns = document.querySelectorAll('.student-actions .btn');
    studentActionBtns.forEach(button => {
        button.addEventListener('click', function() {
            const student = this.closest('.student-card').querySelector('h3').textContent;
            const action = this.textContent.trim();
            
            if (action.includes('View')) {
                alert(`Detailed view for ${student} would open here.`);
            } else if (action.includes('Remove')) {
                alert(`Confirmation to remove ${student} from your account would appear here.`);
            }
        });
    });
    
    // Load more history button
    const loadMoreBtn = document.querySelector('.load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            alert('Additional account history would load here.');
        });
    }
    
    // Export history button
    const exportBtn = document.querySelector('.btn-export');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            alert('Account history export options would appear here.');
        });
    }
}

/**
 * Toggles classes for switches and interactive elements
 * @param {Element} element - The element to toggle
 * @param {string} className - The class to toggle
 */
function toggleClass(element, className) {
    if (element.classList.contains(className)) {
        element.classList.remove(className);
    } else {
        element.classList.add(className);
    }
}

/**
 * Account History Functionality
 * Safiri by Citrus - Account Management
 */

document.addEventListener('DOMContentLoaded', function() {
    initAccountHistoryFunctionality();
});

/**
 * Initializes the Account History functionality
 */
function initAccountHistoryFunctionality() {
    // Initialize filter controls
    initHistoryFilters();
    
    // Initialize timeline interaction
    initTimelineInteraction();
    
    // Initialize export functionality
    initExportFunctionality();
}

/**
 * Initializes history filter controls
 */
function initHistoryFilters() {
    const activityTypeSelect = document.getElementById('activity-type');
    const dateRangeSelect = document.getElementById('date-range');
    
    if (!activityTypeSelect || !dateRangeSelect) return;
    
    // Filter timeline items based on selections
    function filterTimeline() {
        const activityType = activityTypeSelect.value;
        const dateRange = dateRangeSelect.value;
        
        // Get all timeline items
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        // Example implementation for filtering
        timelineItems.forEach(item => {
            let showItem = true;
            
            // Filter by activity type
            if (activityType !== 'all') {
                const activityCategory = item.getAttribute('data-category') || '';
                if (!activityCategory.includes(activityType)) {
                    showItem = false;
                }
            }
            
            // Filter by date range
            if (dateRange !== 'all' && showItem) {
                const itemDate = new Date(item.getAttribute('data-timestamp') || '');
                const now = new Date();
                let rangeStart = new Date();
                
                // Calculate range start date
                switch(dateRange) {
                    case '7days':
                        rangeStart.setDate(now.getDate() - 7);
                        break;
                    case '30days':
                        rangeStart.setDate(now.getDate() - 30);
                        break;
                    case '90days':
                        rangeStart.setDate(now.getDate() - 90);
                        break;
                }
                
                if (itemDate < rangeStart) {
                    showItem = false;
                }
            }
            
            // Show or hide the item
            item.style.display = showItem ? 'flex' : 'none';
        });
        
        // Update date headers visibility
        updateDateHeaderVisibility();
    }
    
    // Update date headers visibility based on visible items
    function updateDateHeaderVisibility() {
        const dateHeaders = document.querySelectorAll('.timeline-date');
        
        dateHeaders.forEach(header => {
            // Get all timeline items after this header but before the next one
            let nextHeader = header.nextElementSibling;
            let visibleItemsCount = 0;
            
            while (nextHeader && !nextHeader.classList.contains('timeline-date')) {
                if (nextHeader.classList.contains('timeline-item') && 
                    nextHeader.style.display !== 'none') {
                    visibleItemsCount++;
                }
                nextHeader = nextHeader.nextElementSibling;
            }
            
            // Show/hide header based on visible items
            header.style.display = visibleItemsCount > 0 ? 'block' : 'none';
        });
    }
    
    // Add change event listeners to select elements
    activityTypeSelect.addEventListener('change', filterTimeline);
    dateRangeSelect.addEventListener('change', filterTimeline);
    
    // Set data attributes for demo timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    // For demo purposes, set some example categories and timestamps
    // In a real app, these would come from the server
    const categories = [
        'login', 'profile', 'payment', 'student', 'security'
    ];
    
    timelineItems.forEach((item, index) => {
        // Set a random category for demo
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        item.setAttribute('data-category', randomCategory);
        
        // Set timestamp based on the date in the timeline
        const dateHeader = item.previousElementSibling;
        let dateText = '';
        
        if (dateHeader && dateHeader.classList.contains('timeline-date')) {
            dateText = dateHeader.textContent;
        } else {
            let currentEl = item.previousElementSibling;
            while (currentEl) {
                if (currentEl.classList.contains('timeline-date')) {
                    dateText = currentEl.textContent;
                    break;
                }
                currentEl = currentEl.previousElementSibling;
            }
        }
        
        // Parse the date text and time
        let timestamp = new Date();
        
        if (dateText.includes('Today')) {
            // Today, use the time from the item
            const timeEl = item.querySelector('.timeline-time');
            if (timeEl) {
                const timeText = timeEl.textContent;
                const [hours, minutes] = timeText.match(/(\d+):(\d+)/).slice(1);
                const isPM = timeText.includes('PM');
                
                timestamp.setHours(
                    isPM && hours !== '12' ? parseInt(hours) + 12 : parseInt(hours),
                    parseInt(minutes),
                    0,
                    0
                );
            }
        } else if (dateText.includes('Yesterday')) {
            // Yesterday
            timestamp.setDate(timestamp.getDate() - 1);
            
            // Set time if available
            const timeEl = item.querySelector('.timeline-time');
            if (timeEl) {
                const timeText = timeEl.textContent;
                const [hours, minutes] = timeText.match(/(\d+):(\d+)/).slice(1);
                const isPM = timeText.includes('PM');
                
                timestamp.setHours(
                    isPM && hours !== '12' ? parseInt(hours) + 12 : parseInt(hours),
                    parseInt(minutes),
                    0,
                    0
                );
            }
        } else {
            // Parse other dates (e.g., "March 14, 2025")
            const dateMatch = dateText.match(/([A-Za-z]+)\s+(\d+),\s+(\d+)/);
            if (dateMatch) {
                const [_, month, day, year] = dateMatch;
                const monthIndex = new Date(`${month} 1, 2000`).getMonth();
                timestamp = new Date(parseInt(year), monthIndex, parseInt(day));
                
                // Set time if available
                const timeEl = item.querySelector('.timeline-time');
                if (timeEl) {
                    const timeText = timeEl.textContent;
                    if (timeText.includes(':')) {
                        const [hours, minutes] = timeText.match(/(\d+):(\d+)/).slice(1);
                        timestamp.setHours(parseInt(hours), parseInt(minutes), 0, 0);
                    }
                }
            }
        }
        
        item.setAttribute('data-timestamp', timestamp.toISOString());
    });
}

/**
 * Initializes timeline interaction functionality
 */
function initTimelineInteraction() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const loadMoreBtn = document.querySelector('.load-more-btn');
    
    // Make timeline items clickable to show details
    timelineItems.forEach(item => {
        item.addEventListener('click', function() {
            showActivityDetails(this);
        });
    });
    
    // Load more button functionality
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            loadMoreHistory();
        });
    }
    
    // Create modal for activity details if it doesn't exist
    if (!document.getElementById('activityDetailsModal')) {
        createActivityDetailsModal();
    }
}

/**
 * Shows detailed information for a timeline activity
 * @param {HTMLElement} item - The timeline item element
 */
function showActivityDetails(item) {
    // Get activity details
    const title = item.querySelector('h4').textContent;
    const description = item.querySelector('p').textContent;
    const time = item.querySelector('.timeline-time').textContent;
    const icon = item.querySelector('.timeline-icon i').className;
    
    // Get data attributes for additional information
    const category = item.getAttribute('data-category') || '';
    const timestamp = item.getAttribute('data-timestamp') || '';
    
    // Format category for display
    const categoryDisplay = category.charAt(0).toUpperCase() + category.slice(1);
    
    // Get device/location info if available
    let deviceInfo = '';
    let locationInfo = '';
    
    if (description.includes('from')) {
        const fromParts = description.split('from')[1].split('in');
        if (fromParts.length >= 1) {
            deviceInfo = fromParts[0].trim();
        }
        if (fromParts.length >= 2) {
            locationInfo = fromParts[1].trim();
        }
    }
    
    // Open the modal with the details
    const modal = document.getElementById('activityDetailsModal');
    if (!modal) return;
    
    // Update modal content
    const modalTitle = modal.querySelector('.activity-modal-header h3');
    const modalBody = modal.querySelector('.activity-modal-body');
    
    if (modalTitle) {
        modalTitle.innerHTML = `<i class="${icon}"></i> ${title}`;
    }
    
    if (modalBody) {
        modalBody.innerHTML = `
            <div class="activity-detail-item">
                <div class="activity-detail-label">Activity</div>
                <div class="activity-detail-value">${description}</div>
            </div>
            <div class="activity-detail-item">
                <div class="activity-detail-label">Date & Time</div>
                <div class="activity-detail-value timestamp">${formatDate(new Date(timestamp))}</div>
            </div>
            <div class="activity-detail-item">
                <div class="activity-detail-label">Category</div>
                <div class="activity-detail-value">${categoryDisplay}</div>
            </div>
            ${deviceInfo ? `
            <div class="activity-detail-item">
                <div class="activity-detail-label">Device</div>
                <div class="activity-detail-value">${deviceInfo}</div>
            </div>
            ` : ''}
            ${locationInfo ? `
            <div class="activity-detail-item">
                <div class="activity-detail-label">Location</div>
                <div class="activity-detail-value">${locationInfo}</div>
            </div>
            ` : ''}
            <div class="activity-detail-item">
                <div class="activity-detail-label">Activity ID</div>
                <div class="activity-detail-value">ACT-${Date.now().toString().substr(-6)}</div>
            </div>
        `;
    }
    
    // Show the modal
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

/**
 * Creates the activity details modal
 */
function createActivityDetailsModal() {
    const modal = document.createElement('div');
    modal.id = 'activityDetailsModal';
    modal.className = 'activity-details-modal';
    
    modal.innerHTML = `
        <div class="activity-modal-content">
            <div class="activity-modal-header">
                <h3><i class="fas fa-history"></i> Activity Details</h3>
                <button type="button" class="close-modal" aria-label="Close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="activity-modal-body">
                <!-- Content will be dynamically updated -->
            </div>
            <div class="activity-modal-footer">
                <button type="button" class="btn btn-outline close-btn">Close</button>
            </div>
        </div>
    `;
    
    // Add event listeners
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeActivityModal();
        }
    });
    
    const closeButton = modal.querySelector('.close-modal');
    if (closeButton) {
        closeButton.addEventListener('click', closeActivityModal);
    }
    
    const closeBtn = modal.querySelector('.close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeActivityModal);
    }
    
    document.body.appendChild(modal);
    return modal;
}

/**
 * Closes the activity details modal
 */
function closeActivityModal() {
    const modal = document.getElementById('activityDetailsModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = ''; // Restore scrolling
    }
}

/**
 * Simulates loading more history items
 */
function loadMoreHistory() {
    const timelineContainer = document.querySelector('.activity-timeline');
    const loadMoreBtn = document.querySelector('.load-more-btn');
    
    if (!timelineContainer || !loadMoreBtn) return;
    
    // Show loading state
    loadMoreBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    loadMoreBtn.disabled = true;
    
    // Simulate API delay
    setTimeout(() => {
        // Create old date header
        const oldDateHeader = document.createElement('div');
        oldDateHeader.className = 'timeline-date';
        oldDateHeader.textContent = 'March 5, 2025';
        
        // Create sample items
        const newItems = [
            {
                icon: 'fas fa-user-edit',
                title: 'Profile Picture Updated',
                description: 'Changed profile picture',
                time: '2:30 PM',
                category: 'profile'
            },
            {
                icon: 'fas fa-credit-card',
                title: 'Subscription Renewed',
                description: 'Monthly transport subscription automatically renewed',
                time: '10:15 AM',
                category: 'payment'
            },
            {
                icon: 'fas fa-sign-in-alt',
                title: 'Account Login',
                description: 'Logged in from iPhone (Safari) in Nairobi, Kenya',
                time: '8:45 AM',
                category: 'login'
            }
        ];
        
        // Append to timeline
        timelineContainer.insertBefore(oldDateHeader, loadMoreBtn);
        
        newItems.forEach(item => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.setAttribute('data-category', item.category);
            
            // Create timestamp for March 5, 2025
            const timestamp = new Date(2025, 2, 5); // Month is 0-indexed
            const [hours, minutes] = item.time.match(/(\d+):(\d+)/).slice(1);
            const isPM = item.time.includes('PM');
            
            timestamp.setHours(
                isPM && hours !== '12' ? parseInt(hours) + 12 : parseInt(hours),
                parseInt(minutes),
                0,
                0
            );
            
            timelineItem.setAttribute('data-timestamp', timestamp.toISOString());
            
            timelineItem.innerHTML = `
                <div class="timeline-icon">
                    <i class="${item.icon}"></i>
                </div>
                <div class="timeline-content">
                    <h4>${item.title}</h4>
                    <p>${item.description}</p>
                    <span class="timeline-time">${item.time}</span>
                </div>
            `;
            
            timelineContainer.insertBefore(timelineItem, loadMoreBtn);
            
            // Add click event
            timelineItem.addEventListener('click', function() {
                showActivityDetails(this);
            });
        });
        
        // Update button state
        loadMoreBtn.innerHTML = '<i class="fas fa-history"></i> Load More History';
        loadMoreBtn.disabled = false;
        
        // If we've loaded everything, hide the button
        if (Math.random() > 0.3) { // 70% chance to "run out" of history
            loadMoreBtn.innerHTML = 'No more history to load';
            loadMoreBtn.disabled = true;
            
            // Fade out after a delay
            setTimeout(() => {
                loadMoreBtn.style.opacity = '0.5';
            }, 2000);
        }
    }, 1500);
}

/**
 * Initializes export functionality
 */
function initExportFunctionality() {
    const exportBtn = document.querySelector('.btn-export');
    
    if (!exportBtn) return;
    
    exportBtn.addEventListener('click', function() {
        // Create export options modal
        showExportOptions();
    });
}

/**
 * Shows export options in a modal
 */
function showExportOptions() {
    // Create modal if it doesn't exist
    let exportModal = document.getElementById('exportModal');
    
    if (!exportModal) {
        exportModal = document.createElement('div');
        exportModal.id = 'exportModal';
        exportModal.className = 'activity-details-modal'; // Reuse the same styling
        
        exportModal.innerHTML = `
            <div class="activity-modal-content">
                <div class="activity-modal-header">
                    <h3><i class="fas fa-download"></i> Export Account History</h3>
                    <button type="button" class="close-modal" aria-label="Close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="activity-modal-body">
                    <p>Select the format and date range for your export:</p>
                    
                    <div class="form-row">
                        <label for="exportFormat">Export Format</label>
                        <select id="exportFormat" class="form-select">
                            <option value="pdf">PDF Document</option>
                            <option value="csv">CSV Spreadsheet</option>
                            <option value="excel">Excel Spreadsheet</option>
                            <option value="json">JSON Data</option>
                        </select>
                    </div>
                    
                    <div class="form-row">
                        <label for="exportDateRange">Date Range</label>
                        <select id="exportDateRange" class="form-select">
                            <option value="7days">Last 7 Days</option>
                            <option value="30days">Last 30 Days</option>
                            <option value="90days">Last 90 Days</option>
                            <option value="custom">Custom Range</option>
                            <option value="all">All Time</option>
                        </select>
                    </div>
                    
                    <div id="customDateRange" style="display: none;" class="form-row columns">
                        <div>
                            <label for="startDate">Start Date</label>
                            <input type="date" id="startDate" class="form-input">
                        </div>
                        <div>
                            <label for="endDate">End Date</label>
                            <input type="date" id="endDate" class="form-input">
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <label for="exportContent">Include</label>
                        <div style="margin-top: 10px;">
                            <label style="display: flex; align-items: center; margin-bottom: 8px;">
                                <input type="checkbox" checked style="margin-right: 8px;"> Login Activity
                            </label>
                            <label style="display: flex; align-items: center; margin-bottom: 8px;">
                                <input type="checkbox" checked style="margin-right: 8px;"> Profile Changes
                            </label>
                            <label style="display: flex; align-items: center; margin-bottom: 8px;">
                                <input type="checkbox" checked style="margin-right: 8px;"> Payment Activity
                            </label>
                            <label style="display: flex; align-items: center; margin-bottom: 8px;">
                                <input type="checkbox" checked style="margin-right: 8px;"> Student Management
                            </label>
                            <label style="display: flex; align-items: center;">
                                <input type="checkbox" checked style="margin-right: 8px;"> Security Changes
                            </label>
                        </div>
                    </div>
                </div>
                <div class="activity-modal-footer">
                    <button type="button" class="btn btn-outline close-btn">Cancel</button>
                    <button type="button" class="btn btn-primary export-confirm-btn">Export</button>
                </div>
            </div>
        `;
        
        // Add event listeners
        exportModal.addEventListener('click', function(e) {
            if (e.target === exportModal) {
                closeExportModal();
            }
        });
        
        const closeButton = exportModal.querySelector('.close-modal');
        if (closeButton) {
            closeButton.addEventListener('click', closeExportModal);
        }
        
        const closeBtn = exportModal.querySelector('.close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', closeExportModal);
        }
        
        const exportBtn = exportModal.querySelector('.export-confirm-btn');
        if (exportBtn) {
            exportBtn.addEventListener('click', function() {
                performExport();
                closeExportModal();
            });
        }
        
        // Custom date range toggle
        const dateRangeSelect = exportModal.querySelector('#exportDateRange');
        const customDateRange = exportModal.querySelector('#customDateRange');
        
        if (dateRangeSelect && customDateRange) {
            dateRangeSelect.addEventListener('change', function() {
                customDateRange.style.display = this.value === 'custom' ? 'grid' : 'none';
            });
        }
        
        document.body.appendChild(exportModal);
    }
    
    // Show the modal
    exportModal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

/**
 * Closes the export modal
 */
function closeExportModal() {
    const modal = document.getElementById('exportModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = ''; // Restore scrolling
    }
}

/**
 * Simulates exporting the account history
 */
function performExport() {
    const exportFormat = document.getElementById('exportFormat').value;
    const dateRange = document.getElementById('exportDateRange').value;
    
    // Show a notification that export is processing
    showNotification(`Preparing ${exportFormat.toUpperCase()} export...`, 'info');
    
    // Simulate processing delay
    setTimeout(() => {
        // In a real application, this would trigger a file download
        showNotification(`Account history has been exported as ${exportFormat.toUpperCase()} file!`, 'success');
    }, 2000);
}

/**
 * Formats a date for display
 * @param {Date} date - The date to format
 * @returns {string} - Formatted date string
 */
function formatDate(date) {
    if (!(date instanceof Date) || isNaN(date)) {
        return 'Invalid date';
    }
    
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    };
    
    return date.toLocaleDateString('en-US', options);
}

/**
 * Shows a notification message
 * @param {string} message - The message to display
 * @param {string} type - The notification type (success, error, info, warning)
 */
function showNotification(message, type = 'info') {
    // Check if a notification container exists, create one if not
    let notifContainer = document.querySelector('.notification-container');
    if (!notifContainer) {
        notifContainer = document.createElement('div');
        notifContainer.className = 'notification-container';
        document.body.appendChild(notifContainer);
        
        // Add styles if not already in the CSS
        const style = document.createElement('style');
        style.textContent = `
            .notification-container {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 9999;
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            .notification {
                padding: 12px 20px;
                border-radius: 4px;
                color: white;
                box-shadow: 0 3px 6px rgba(0,0,0,0.16);
                animation: slideIn 0.3s ease, fadeOut 0.5s ease 2.5s forwards;
                cursor: pointer;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            .notification.success { background-color: #4CAF50; }
            .notification.error { background-color: #F44336; }
            .notification.info { background-color: #2196F3; }
            .notification.warning { background-color: #FFC107; color: #333; }
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; visibility: hidden; }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    // Add icon based on type
    let icon;
    switch(type) {
        case 'success':
            icon = 'fa-check-circle';
            break;
        case 'error':
            icon = 'fa-exclamation-circle';
            break;
        case 'warning':
            icon = 'fa-exclamation-triangle';
            break;
        default: // info
            icon = 'fa-info-circle';
    }
    
    notification.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
    
    // Add to container
    notifContainer.appendChild(notification);
    
    // Remove after animation completes
    setTimeout(() => {
        notification.remove();
    }, 3000);
    
    // Click to dismiss
    notification.addEventListener('click', () => {
        notification.remove();
    });
}

/**
 * Footer Functionality
 * Safiri by Citrus - Account Management
 */

document.addEventListener('DOMContentLoaded', function() {
    initFooterFunctionality();
});

/**
 * Initializes the footer functionality
 */
function initFooterFunctionality() {
    // Create and add the footer toggle button if in mobile view
    createFooterToggle();
    
    // Initialize social media links interactions
    initSocialLinks();
    
    // Add footer policy links in mobile view
    addFooterPolicies();
    
    // Handle window resize events
    handleWindowResize();
}

/**
 * Creates and adds the footer toggle button for mobile views
 */
function createFooterToggle() {
    // Only add toggle if screen width is below mobile breakpoint
    if (window.innerWidth > 768) return;
    
    const footer = document.querySelector('.footer');
    if (!footer) return;
    
    // Check if toggle already exists
    if (footer.querySelector('.footer-toggle')) return;
    
    // Create toggle button
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'footer-toggle';
    toggleBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    toggleBtn.setAttribute('aria-label', 'Toggle footer');
    
    // Add click event
    toggleBtn.addEventListener('click', function() {
        toggleFooter();
    });
    
    // Add to footer
    footer.appendChild(toggleBtn);
}

/**
 * Toggles the footer expanded state
 */
function toggleFooter() {
    const footer = document.querySelector('.footer');
    const toggleBtn = document.querySelector('.footer-toggle');
    
    if (!footer || !toggleBtn) return;
    
    // Toggle expanded class
    footer.classList.toggle('expanded');
    
    // Update icon
    if (footer.classList.contains('expanded')) {
        toggleBtn.innerHTML = '<i class="fas fa-chevron-down"></i>';
    } else {
        toggleBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    }
}

/**
 * Initializes social media links interactions
 */
function initSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-links a');
    
    socialLinks.forEach(link => {
        // Add specific class for each platform for custom hover styles
        if (link.href.includes('instagram')) {
            link.classList.add('instagram');
        } else if (link.href.includes('twitter') || link.href.includes('x.com')) {
            link.classList.add('twitter');
        } else if (link.href.includes('facebook')) {
            link.classList.add('facebook');
        } else if (link.href.includes('youtube')) {
            link.classList.add('youtube');
        } else if (link.href.includes('linkedin')) {
            link.classList.add('linkedin');
        }
        
        // Add hover animation
        link.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bounce');
            }
        });
        
        link.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-bounce');
            }
        });
    });
}

/**
 * Adds footer policy links for mobile view
 */
function addFooterPolicies() {
    const footer = document.querySelector('.footer');
    const footerContent = document.querySelector('.footer-content');
    
    if (!footer || !footerContent) return;
    
    // Check if policies section already exists
    if (footer.querySelector('.footer-policies')) return;
    
    // Create policies section
    const policiesSection = document.createElement('div');
    policiesSection.className = 'footer-policies';
    
    policiesSection.innerHTML = `
        <ul>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Cookie Policy</a></li>
            <li><a href="#">Transport Policy</a></li>
        </ul>
    `;
    
    // Add to footer content
    footerContent.appendChild(policiesSection);
}

/**
 * Handles window resize events
 */
function handleWindowResize() {
    // Initial check
    checkFooterDisplay();
    
    // Add resize event listener
    window.addEventListener('resize', function() {
        checkFooterDisplay();
    });
}

/**
 * Checks and updates footer display based on window size
 */
function checkFooterDisplay() {
    const footer = document.querySelector('.footer');
    if (!footer) return;
    
    // Show/hide toggle button based on window width
    if (window.innerWidth <= 768) {
        // Mobile view - ensure toggle exists
        createFooterToggle();
        
        // Reset expanded state when switching to mobile
        if (window.innerWidth <= 480 && footer.classList.contains('expanded')) {
            footer.classList.remove('expanded');
            const toggleBtn = footer.querySelector('.footer-toggle');
            if (toggleBtn) {
                toggleBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
            }
        }
    } else {
        // Desktop view - remove expanded class and toggle button
        footer.classList.remove('expanded');
        const toggleBtn = footer.querySelector('.footer-toggle');
        if (toggleBtn) {
            toggleBtn.remove();
        }
    }
}

/**
 * Updates the copyright year to current year
 */
function updateCopyrightYear() {
    const copyrightElement = document.querySelector('.copyright');
    if (!copyrightElement) return;
    
    const currentYear = new Date().getFullYear();
    const copyrightText = copyrightElement.textContent;
    
    // Replace the year in the copyright text with the current year
    const updatedText = copyrightText.replace(/\d{4}/, currentYear);
    copyrightElement.textContent = updatedText;
}

// Call the copyright update function when DOM is loaded
document.addEventListener('DOMContentLoaded', updateCopyrightYear);