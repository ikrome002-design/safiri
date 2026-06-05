/**
 * Safiri by Citrus - Vehicle & Route Management JavaScript
 * 
 * This file contains all the interactive functionality for the vehicle and route management page,
 * including sidebar toggling, tab navigation, search and filtering, notifications,
 * user profile management, and modals for adding vehicles and creating routes.
 */

document.addEventListener('DOMContentLoaded', function() {
    // Toggle sidebar
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const sidebar = document.getElementById('sidebar');
    const content = document.getElementById('content');

    if (hamburgerMenu && sidebar && content) {
        hamburgerMenu.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
            content.classList.toggle('expanded');
        });
    }

    // Responsive sidebar behavior for smaller screens
    function handleResize() {
        if (window.innerWidth <= 768) {
            sidebar.classList.add('collapsed');
            content.classList.add('expanded');
        } else if (window.innerWidth > 1200) {
            sidebar.classList.remove('collapsed');
            content.classList.remove('expanded');
        }
    }

    // Initial call and event listener for resize
    handleResize();
    window.addEventListener('resize', handleResize);

    // Tab navigation functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            const tabId = button.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Search and Filter functionality for Vehicles
    const searchInput = document.querySelector('.search-box input');
    const filterStatusSelect = document.getElementById('filter-status');
    const filterTypeSelect = document.getElementById('filter-type');
    const filterCapacitySelect = document.getElementById('filter-capacity');
    const resetFilterBtn = document.querySelector('.reset-filter-btn');
    
    if (searchInput && resetFilterBtn) {
        // Search functionality (simplified for demonstration)
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const vehicleRows = document.querySelectorAll('.data-table tbody tr');
            
            vehicleRows.forEach(row => {
                const vehicleId = row.querySelector('td:first-child').textContent.toLowerCase();
                const vehicleModel = row.querySelector('td:nth-child(2)').textContent.toLowerCase();
                const vehicleReg = row.querySelector('td:nth-child(3)').textContent.toLowerCase();
                
                if (vehicleId.includes(searchTerm) || vehicleModel.includes(searchTerm) || vehicleReg.includes(searchTerm)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
        
        // Reset filters
        resetFilterBtn.addEventListener('click', function() {
            if (searchInput) searchInput.value = '';
            if (filterStatusSelect) filterStatusSelect.value = 'all';
            if (filterTypeSelect) filterTypeSelect.value = 'all';
            if (filterCapacitySelect) filterCapacitySelect.value = 'all';
            
            // Display all rows
            const vehicleRows = document.querySelectorAll('.data-table tbody tr');
            vehicleRows.forEach(row => {
                row.style.display = '';
            });
        });
    }
    
    // Filter selects functionality
    const filterSelects = [filterStatusSelect, filterTypeSelect, filterCapacitySelect].filter(Boolean);
    
    filterSelects.forEach(select => {
        select?.addEventListener('change', applyFilters);
    });
    
    function applyFilters() {
        const vehicleRows = document.querySelectorAll('.data-table tbody tr');
        
        vehicleRows.forEach(row => {
            let showRow = true;
            
            // Status filter
            if (filterStatusSelect && filterStatusSelect.value !== 'all') {
                const statusElement = row.querySelector('.status-badge');
                if (statusElement) {
                    const rowStatus = statusElement.classList.contains('active') ? 'active' : 
                                      statusElement.classList.contains('maintenance') ? 'maintenance' : 'inactive';
                    
                    if (rowStatus !== filterStatusSelect.value) {
                        showRow = false;
                    }
                }
            }
            
            // Type filter
            if (showRow && filterTypeSelect && filterTypeSelect.value !== 'all') {
                const vehicleType = row.querySelector('td:nth-child(4)')?.textContent.toLowerCase();
                if (vehicleType && !vehicleType.includes(filterTypeSelect.value.toLowerCase())) {
                    showRow = false;
                }
            }
            
            // Capacity filter
            if (showRow && filterCapacitySelect && filterCapacitySelect.value !== 'all') {
                const capacityCell = row.querySelector('td:nth-child(5)');
                if (capacityCell) {
                    const capacity = parseInt(capacityCell.textContent);
                    
                    switch (filterCapacitySelect.value) {
                        case 'small':
                            if (capacity >= 20) showRow = false;
                            break;
                        case 'medium':
                            if (capacity < 20 || capacity > 40) showRow = false;
                            break;
                        case 'large':
                            if (capacity <= 40) showRow = false;
                            break;
                    }
                }
            }
            
            row.style.display = showRow ? '' : 'none';
        });
    }

    // Route filters
    const filterRouteStatusSelect = document.getElementById('filter-route-status');
    const filterDistanceSelect = document.getElementById('filter-distance');
    const resetRouteFilterBtn = document.querySelector('.reset-route-filter-btn');
    
    if (resetRouteFilterBtn) {
        resetRouteFilterBtn.addEventListener('click', function() {
            if (filterRouteStatusSelect) filterRouteStatusSelect.value = 'all';
            if (filterDistanceSelect) filterDistanceSelect.value = 'all';
            
            // Show all route cards
            const routeCards = document.querySelectorAll('.route-card');
            routeCards.forEach(card => {
                card.style.display = '';
            });
        });
    }
    
    // Filter routes
    [filterRouteStatusSelect, filterDistanceSelect].filter(Boolean).forEach(select => {
        select?.addEventListener('change', applyRouteFilters);
    });
    
    function applyRouteFilters() {
        const routeCards = document.querySelectorAll('.route-card');
        
        routeCards.forEach(card => {
            let showCard = true;
            
            // Status filter
            if (filterRouteStatusSelect && filterRouteStatusSelect.value !== 'all') {
                const statusBadge = card.querySelector('.status-badge');
                if (statusBadge) {
                    const routeStatus = statusBadge.classList.contains('active') ? 'active' : 
                                    statusBadge.classList.contains('planning') ? 'planning' : 'inactive';
                    
                    if (routeStatus !== filterRouteStatusSelect.value) {
                        showCard = false;
                    }
                }
            }
            
            // Distance filter
            if (showCard && filterDistanceSelect && filterDistanceSelect.value !== 'all') {
                const distanceElement = card.querySelector('.route-stat:nth-child(2) span');
                if (distanceElement) {
                    const distanceText = distanceElement.textContent;
                    // Extract numeric distance value (assuming format like "8.5 km")
                    const distance = parseFloat(distanceText);
                    
                    switch (filterDistanceSelect.value) {
                        case 'short':
                            if (distance >= 5) showCard = false;
                            break;
                        case 'medium':
                            if (distance < 5 || distance > 15) showCard = false;
                            break;
                        case 'long':
                            if (distance <= 15) showCard = false;
                            break;
                    }
                }
            }
            
            card.style.display = showCard ? '' : 'none';
        });
    }

    // Date selector for assignments
    const prevDateBtn = document.querySelector('.date-nav.prev');
    const nextDateBtn = document.querySelector('.date-nav.next');
    const currentDateDisplay = document.querySelector('.current-date');
    
    if (prevDateBtn && nextDateBtn && currentDateDisplay) {
        // Parse current date
        let currentDate = new Date();
        try {
            const dateParts = currentDateDisplay.textContent.split(', ')[0].split(' ');
            const month = getMonthNumber(dateParts[0]);
            const day = parseInt(dateParts[1]);
            const year = parseInt(dateParts[2]);
            currentDate = new Date(year, month, day);
        } catch (e) {
            console.error('Error parsing date:', e);
        }
        
        // Previous date
        prevDateBtn.addEventListener('click', function() {
            currentDate.setDate(currentDate.getDate() - 1);
            updateDisplayDate();
        });
        
        // Next date
        nextDateBtn.addEventListener('click', function() {
            currentDate.setDate(currentDate.getDate() + 1);
            updateDisplayDate();
        });
        
        function updateDisplayDate() {
            const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
            const month = monthNames[currentDate.getMonth()];
            const day = currentDate.getDate();
            const year = currentDate.getFullYear();
            
            currentDateDisplay.textContent = `${month} ${day}, ${year}`;
            
            // In a real implementation, this would also load assignments for the selected date
            console.log(`Loading assignments for: ${month} ${day}, ${year}`);
        }
        
        function getMonthNumber(monthName) {
            const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
            return monthNames.findIndex(month => month === monthName);
        }
    }

    // Notifications functionality
    const notificationIcon = document.getElementById('notification-icon');
    const notificationsPopup = document.getElementById('notifications-popup');
    const closeNotifications = document.getElementById('close-notifications');
    const overlay = document.getElementById('overlay');
    
    if (notificationIcon && notificationsPopup && closeNotifications && overlay) {
        notificationIcon.addEventListener('click', function() {
            notificationsPopup.style.display = 'block';
            overlay.style.display = 'block';
        });
        
        closeNotifications.addEventListener('click', function() {
            notificationsPopup.style.display = 'none';
            overlay.style.display = 'none';
        });
        
        // Mark notification as read
        const markReadButtons = document.querySelectorAll('.mark-read');
        markReadButtons.forEach(button => {
            button.addEventListener('click', function() {
                const notificationItem = this.closest('.notification-item');
                notificationItem.classList.remove('unread');
                
                // Update notification badge count
                updateNotificationBadge();
            });
        });
    }
    
    function updateNotificationBadge() {
        const unreadNotifications = document.querySelectorAll('.notification-item.unread').length;
        const badge = document.querySelector('.notification-badge');
        
        if (badge) {
            badge.textContent = unreadNotifications;
            badge.style.display = unreadNotifications > 0 ? 'flex' : 'none';
        }
    }

    // User profile functionality
    const userProfile = document.getElementById('user-profile');
    const userProfilePopup = document.getElementById('user-profile-popup');
    const closeProfile = document.getElementById('close-profile');
    
    if (userProfile && userProfilePopup && closeProfile) {
        userProfile.addEventListener('click', function() {
            userProfilePopup.style.display = 'block';
            overlay.style.display = 'block';
        });
        
        closeProfile.addEventListener('click', function() {
            userProfilePopup.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // Profile sections functionality
    const myProfileBtn = document.getElementById('my-profile-btn');
    const settingsBtn = document.getElementById('settings-btn');
    const activityHistoryBtn = document.getElementById('activity-history-btn');
    const subscriptionsBtn = document.getElementById('subscriptions-btn');
    
    const myProfileSection = document.getElementById('my-profile-section');
    const settingsSection = document.getElementById('settings-section');
    const activityHistorySection = document.getElementById('activity-history-section');
    const subscriptionsSection = document.getElementById('subscriptions-section');
    
    const closeMyProfile = document.getElementById('close-my-profile');
    const closeSettings = document.getElementById('close-settings');
    const closeActivityHistory = document.getElementById('close-activity-history');
    const closeSubscriptions = document.getElementById('close-subscriptions');
    
    // My Profile Section
    if (myProfileBtn && myProfileSection && closeMyProfile) {
        myProfileBtn.addEventListener('click', function() {
            closeAllSections();
            myProfileSection.style.display = 'block';
            userProfilePopup.style.display = 'none';
        });
        
        closeMyProfile.addEventListener('click', function() {
            myProfileSection.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // Settings Section
    if (settingsBtn && settingsSection && closeSettings) {
        settingsBtn.addEventListener('click', function() {
            closeAllSections();
            settingsSection.style.display = 'block';
            userProfilePopup.style.display = 'none';
        });
        
        closeSettings.addEventListener('click', function() {
            settingsSection.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // Activity History Section
    if (activityHistoryBtn && activityHistorySection && closeActivityHistory) {
        activityHistoryBtn.addEventListener('click', function() {
            closeAllSections();
            activityHistorySection.style.display = 'block';
            userProfilePopup.style.display = 'none';
        });
        
        closeActivityHistory.addEventListener('click', function() {
            activityHistorySection.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // Subscriptions Section
    if (subscriptionsBtn && subscriptionsSection && closeSubscriptions) {
        subscriptionsBtn.addEventListener('click', function() {
            closeAllSections();
            subscriptionsSection.style.display = 'block';
            userProfilePopup.style.display = 'none';
        });
        
        closeSubscriptions.addEventListener('click', function() {
            subscriptionsSection.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    function closeAllSections() {
        // Hide all profile sections
        const sections = [myProfileSection, settingsSection, activityHistorySection, subscriptionsSection];
        sections.forEach(section => {
            if (section) section.style.display = 'none';
        });
        
        // Show overlay
        overlay.style.display = 'block';
    }
    
    // Close all popups when clicking on overlay
    if (overlay) {
        overlay.addEventListener('click', function() {
            // Hide all popups
            const popups = [
                notificationsPopup, 
                userProfilePopup, 
                myProfileSection, 
                settingsSection, 
                activityHistorySection, 
                subscriptionsSection,
                addVehicleModal,
                createRouteModal
            ];
            
            popups.forEach(popup => {
                if (popup) popup.style.display = 'none';
            });
            
            // Hide overlay
            overlay.style.display = 'none';
        });
    }
    
    // Add Vehicle Modal functionality
    const addVehicleBtn = document.getElementById('add-vehicle-btn');
    const addVehicleModal = document.getElementById('add-vehicle-modal');
    const closeVehicleModalBtn = addVehicleModal?.querySelector('.close-modal');
    
    if (addVehicleBtn && addVehicleModal && closeVehicleModalBtn) {
        addVehicleBtn.addEventListener('click', function() {
            addVehicleModal.style.display = 'block';
            overlay.style.display = 'block';
        });
        
        closeVehicleModalBtn.addEventListener('click', function() {
            addVehicleModal.style.display = 'none';
            overlay.style.display = 'none';
        });
    }

    // Create Route Modal functionality
    const createRouteBtn = document.getElementById('create-route-btn');
    const createRouteModal = document.getElementById('create-route-modal');
    const closeRouteModalBtn = createRouteModal?.querySelector('.close-modal');
    
    if (createRouteBtn && createRouteModal && closeRouteModalBtn) {
        createRouteBtn.addEventListener('click', function() {
            createRouteModal.style.display = 'block';
            overlay.style.display = 'block';
        });
        
        closeRouteModalBtn.addEventListener('click', function() {
            createRouteModal.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // Form tab navigation in add vehicle modal
    setupFormTabNavigation('add-vehicle-form', 'prev-btn', 'next-btn', 'submit-btn');
    
    // Form tab navigation in create route modal
    setupFormTabNavigation('create-route-form', 'route-prev-btn', 'route-next-btn', 'route-submit-btn');
    
    function setupFormTabNavigation(formId, prevBtnId, nextBtnId, submitBtnId) {
        const form = document.getElementById(formId);
        if (!form) return;
        
        const formTabs = form.querySelectorAll('.form-tab');
        const tabContents = form.querySelectorAll('.tab-form-content');
        const prevBtn = document.getElementById(prevBtnId);
        const nextBtn = document.getElementById(nextBtnId);
        const submitBtn = document.getElementById(submitBtnId);
        
        if (formTabs.length && tabContents.length && prevBtn && nextBtn && submitBtn) {
            let currentTabIndex = 0;
            
            // Initialize tab navigation
            updateFormTabButtons();
            
            formTabs.forEach((tab, index) => {
                tab.addEventListener('click', () => {
                    // Switch to clicked tab
                    setActiveFormTab(index);
                });
            });
            
            // Previous button
            prevBtn.addEventListener('click', () => {
                if (currentTabIndex > 0) {
                    setActiveFormTab(currentTabIndex - 1);
                }
            });
            
            // Next button
            nextBtn.addEventListener('click', () => {
                if (currentTabIndex < formTabs.length - 1) {
                    setActiveFormTab(currentTabIndex + 1);
                }
            });
            
            // Form submission
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // In a real implementation, this would submit the form data to the server
                // Show loading state
                submitBtn.textContent = formId === 'add-vehicle-form' ? 'Adding...' : 'Creating...';
                submitBtn.disabled = true;
                
                // Simulate server request
                setTimeout(() => {
                    // Close modal
                    const modal = form.closest('.modal');
                    if (modal) {
                        modal.style.display = 'none';
                        overlay.style.display = 'none';
                    }
                    
                    // Reset form
                    form.reset();
                    setActiveFormTab(0);
                    submitBtn.textContent = formId === 'add-vehicle-form' ? 'Add Vehicle' : 'Create Route';
                    submitBtn.disabled = false;
                    
                    // Show success message (in a real implementation, this would be a toast notification)
                    alert(formId === 'add-vehicle-form' ? 'Vehicle added successfully!' : 'Route created successfully!');
                    
                    // In a real implementation, this would also refresh the data table or route cards
                }, 2000);
            });
            
            function setActiveFormTab(index) {
                // Update tab index
                currentTabIndex = index;
                
                // Remove active class from all tabs and contents
                formTabs.forEach(tab => tab.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Add active class to current tab and content
                formTabs[index].classList.add('active');
                tabContents[index].classList.add('active');
                
                // Update buttons
                updateFormTabButtons();
            }
            
            function updateFormTabButtons() {
                // Enable/disable previous button
                prevBtn.disabled = currentTabIndex === 0;
                
                // Show/hide next and submit buttons
                if (currentTabIndex === formTabs.length - 1) {
                    nextBtn.style.display = 'none';
                    submitBtn.style.display = 'block';
                } else {
                    nextBtn.style.display = 'block';
                    submitBtn.style.display = 'none';
                }
            }
        }
    }
    
    // Add pickup point functionality
    const addPickupBtn = document.querySelector('.add-pickup-btn');
    const pickupPointsList = document.querySelector('.pickup-points');
    
    if (addPickupBtn && pickupPointsList) {
        addPickupBtn.addEventListener('click', function() {
            // Generate unique ID for the new pickup point
            const pickupPointId = 'pickup-' + Date.now();
            
            // Count existing pickup points for numbering
            const existingPoints = pickupPointsList.querySelectorAll('.pickup-point-item').length;
            
            // Create new pickup point HTML
            const newPickupPoint = document.createElement('div');
            newPickupPoint.className = 'pickup-point-item';
            newPickupPoint.id = pickupPointId;
            newPickupPoint.innerHTML = `
                <div class="pickup-point-number">${existingPoints + 1}</div>
                <div class="pickup-point-info">
                    <div class="pickup-point-name">New Location</div>
                    <div class="pickup-point-address">Add address details</div>
                </div>
                <div class="pickup-point-time">
                    <span class="morning-time">7:00 AM</span>
                    <span class="afternoon-time">4:00 PM</span>
                </div>
                <div class="pickup-point-actions">
                    <button type="button" class="edit-pickup-btn"><i class="fas fa-edit"></i></button>
                    <button type="button" class="delete-pickup-btn"><i class="fas fa-trash"></i></button>
                </div>
            `;
            
            // Add to the list
            pickupPointsList.appendChild(newPickupPoint);
            
            // Set up edit and delete functionality for the new pickup point
            setupPickupPointActions(newPickupPoint);
            
            // In a real implementation, this would also update the map
            // and add a new item to the pickup sequence in the route-map tab
        });
        
        // Set up actions for existing pickup points
        const existingPickupPoints = pickupPointsList.querySelectorAll('.pickup-point-item');
        existingPickupPoints.forEach(point => {
            setupPickupPointActions(point);
        });
    }
    
    function setupPickupPointActions(pickupPoint) {
        const editBtn = pickupPoint.querySelector('.edit-pickup-btn');
        const deleteBtn = pickupPoint.querySelector('.delete-pickup-btn');
        
        if (editBtn) {
            editBtn.addEventListener('click', function() {
                // In a real implementation, this would open a dialog to edit the pickup point
                alert('Edit pickup point: ' + pickupPoint.querySelector('.pickup-point-name').textContent);
            });
        }
        
        if (deleteBtn) {
            deleteBtn.addEventListener('click', function() {
                if (confirm('Are you sure you want to delete this pickup point?')) {
                    pickupPoint.remove();
                    
                    // Update pickup point numbers
                    const pickupPoints = pickupPointsList.querySelectorAll('.pickup-point-item');
                    pickupPoints.forEach((point, index) => {
                        point.querySelector('.pickup-point-number').textContent = index + 1;
                    });
                    
                    // In a real implementation, this would also update the map
                    // and remove the item from the pickup sequence in the route-map tab
                }
            });
        }
    }
    
    // Special schedule functionality
    const addSpecialScheduleBtn = document.querySelector('.add-special-schedule-btn');
    const specialSchedules = document.querySelector('.special-schedules');
    
    if (addSpecialScheduleBtn && specialSchedules) {
        addSpecialScheduleBtn.addEventListener('click', function() {
            // Generate unique ID for the new special schedule
            const scheduleId = 'schedule-' + Date.now();
            
            // Count existing special schedules for numbering
            const existingSchedules = specialSchedules.querySelectorAll('.special-schedule-item').length;
            
            // Create new special schedule HTML
            const newSchedule = document.createElement('div');
            newSchedule.className = 'special-schedule-item';
            newSchedule.id = scheduleId;
            newSchedule.innerHTML = `
                <div class="form-row">
                    <div class="form-group">
                        <label for="special-name-${existingSchedules + 1}">Schedule Name</label>
                        <input type="text" id="special-name-${existingSchedules + 1}" placeholder="e.g., Early Dismissal">
                    </div>
                    <div class="form-group">
                        <label for="special-date-${existingSchedules + 1}">Date</label>
                        <input type="date" id="special-date-${existingSchedules + 1}">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="special-depart-${existingSchedules + 1}">Departure Time</label>
                        <input type="time" id="special-depart-${existingSchedules + 1}">
                    </div>
                    <div class="form-group">
                        <div class="form-buttons special-schedule">
                            <button type="button" class="add-special-schedule-btn">Add Special Schedule</button>
                            <button type="button" class="remove-special-schedule-btn">Remove</button>
                        </div>
                    </div>
                </div>
            `;
            
            // Add to the list
            specialSchedules.appendChild(newSchedule);
            
            // Set up remove functionality for the new special schedule
            setupSpecialScheduleActions(newSchedule);
        });
        
        // Set up actions for existing special schedules
        const existingSchedules = specialSchedules.querySelectorAll('.special-schedule-item');
        existingSchedules.forEach(schedule => {
            setupSpecialScheduleActions(schedule);
        });
    }
    
    function setupSpecialScheduleActions(schedule) {
        const removeBtn = schedule.querySelector('.remove-special-schedule-btn');
        const addBtn = schedule.querySelector('.add-special-schedule-btn');
        
        if (removeBtn) {
            removeBtn.addEventListener('click', function() {
                schedule.remove();
            });
        }
        
        if (addBtn) {
            addBtn.addEventListener('click', function() {
                // This is delegated to the main add button outside the schedules
                document.querySelector('.special-schedules + .form-buttons .add-special-schedule-btn')?.click();
            });
        }
    }
    
    // Route optimization functionality
    const analyzeRoutesBtn = document.querySelector('.analyze-routes-btn');
    const simulationBtn = document.querySelector('.simulation-btn');
    
    if (analyzeRoutesBtn) {
        analyzeRoutesBtn.addEventListener('click', function() {
            // In a real implementation, this would trigger a route analysis process
            alert('Analyzing current routes...');
            
            // Simulate loading time
            this.disabled = true;
            this.textContent = 'Analyzing...';
            
            setTimeout(() => {
                this.disabled = false;
                this.textContent = 'Analyze Current Routes';
                alert('Analysis complete! Optimization suggestions available.');
            }, 2000);
        });
    }
    
    if (simulationBtn) {
        simulationBtn.addEventListener('click', function() {
            // In a real implementation, this would open a simulation modal or view
            alert('Running route simulation...');
            
            // Simulate loading time
            this.disabled = true;
            this.textContent = 'Simulating...';
            
            setTimeout(() => {
                this.disabled = false;
                this.textContent = 'Run Simulation';
                alert('Simulation complete! View results in the optimization tab.');
            }, 3000);
        });
    }
    
    // Apply optimization buttons
    const applyOptimizationBtns = document.querySelectorAll('.apply-optimization-btn');
    
    applyOptimizationBtns.forEach(button => {
        if (button.disabled) return; // Skip disabled buttons
        
        button.addEventListener('click', function() {
            const routeId = this.getAttribute('data-route');
            
            // In a real implementation, this would apply the optimization changes to the route
            alert(`Applying optimization changes to ${routeId}...`);
            
            // Simulate loading time
            this.disabled = true;
            this.textContent = 'Applying...';
            
            setTimeout(() => {
                this.disabled = false;
                this.textContent = 'Apply Changes';
                alert(`Optimization changes applied to ${routeId}!`);
            }, 2000);
        });
    });
    
    // Vehicle action buttons functionality
    setupActionButtons('.view-btn', viewVehicleDetails);
    setupActionButtons('.edit-btn', editVehicleDetails);
    setupActionButtons('.more-btn', showMoreOptions);
    
    function setupActionButtons(selector, callback) {
        const buttons = document.querySelectorAll(selector);
        buttons.forEach(button => {
            button.addEventListener('click', callback);
        });
    }
    
    function viewVehicleDetails() {
        const vehicleId = this.getAttribute('data-id');
        // In a real implementation, this would open a detailed view of the vehicle
        alert(`View details for vehicle ${vehicleId}`);
    }
    
    function editVehicleDetails() {
        const vehicleId = this.getAttribute('data-id');
        // In a real implementation, this would open a form to edit the vehicle
        alert(`Edit details for vehicle ${vehicleId}`);
    }
    
    function showMoreOptions(e) {
        e.stopPropagation();
        const vehicleId = this.getAttribute('data-id');
        
        // Create and display a context menu
        const contextMenu = document.createElement('div');
        contextMenu.className = 'context-menu';
        contextMenu.innerHTML = `
            <ul>
                <li data-action="maintenance">Schedule Maintenance</li>
                <li data-action="status">Change Status</li>
                <li data-action="assign">Assign to Route</li>
                <li data-action="delete" class="danger">Delete Vehicle</li>
            </ul>
        `;
        
        // Position the context menu
        const rect = this.getBoundingClientRect();
        contextMenu.style.position = 'absolute';
        contextMenu.style.top = `${rect.bottom + window.scrollY + 5}px`;
        contextMenu.style.left = `${rect.left + window.scrollX - 100}px`;
        contextMenu.style.zIndex = '2500';
        
        // Add to DOM
        document.body.appendChild(contextMenu);
        
        // Handle context menu actions
        contextMenu.addEventListener('click', function(e) {
            if (e.target.hasAttribute('data-action')) {
                const action = e.target.getAttribute('data-action');
                
                switch (action) {
                    case 'maintenance':
                        alert(`Schedule maintenance for vehicle ${vehicleId}`);
                        break;
                    case 'status':
                        const newStatus = prompt(
                            `Change status for vehicle ${vehicleId}. Enter new status:`,
                            'active'
                        );
                        if (newStatus) {
                            alert(`Status for vehicle ${vehicleId} changed to ${newStatus}`);
                        }
                        break;
                    case 'assign':
                        alert(`Assign vehicle ${vehicleId} to a route`);
                        break;
                    case 'delete':
                        if (confirm(`Are you sure you want to delete vehicle ${vehicleId}?`)) {
                            alert(`Vehicle ${vehicleId} deleted`);
                        }
                        break;
                }
                
                // Remove context menu
                document.body.removeChild(contextMenu);
            }
        });
        
        // Click outside to close
        document.addEventListener('click', function closeMenu() {
            if (document.body.contains(contextMenu)) {
                document.body.removeChild(contextMenu);
            }
            document.removeEventListener('click', closeMenu);
        });
    }
    
    // Route detail buttons
    const viewRouteButtons = document.querySelectorAll('.view-route-btn');
    const editRouteButtons = document.querySelectorAll('.edit-route-btn');
    
    viewRouteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const routeId = this.getAttribute('data-route');
            // In a real implementation, this would open a detailed view of the route
            alert(`View details for ${routeId}`);
        });
    });
    
    editRouteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const routeId = this.getAttribute('data-route');
            // In a real implementation, this would open a form to edit the route
            alert(`Edit ${routeId}`);
        });
    });
    
    // Pagination functionality
    setupPagination('.pagination-btn.prev', '.pagination-btn.next', '.pagination-info', 14, 5);
    
    function setupPagination(prevSelector, nextSelector, infoSelector, totalItems, itemsPerPage) {
        const prevPageBtn = document.querySelector(prevSelector);
        const nextPageBtn = document.querySelector(nextSelector);
        const paginationInfo = document.querySelector(infoSelector);
        
        if (prevPageBtn && nextPageBtn && paginationInfo) {
            let currentPage = 1;
            const totalPages = Math.ceil(totalItems / itemsPerPage);
            
            // Previous button
            prevPageBtn.addEventListener('click', function() {
                if (currentPage > 1) {
                    currentPage--;
                    updatePaginationInfo();
                    // In a real implementation, this would load the previous page of data
                    console.log(`Loading page ${currentPage}`);
                }
            });
            
            // Next button
            nextPageBtn.addEventListener('click', function() {
                if (currentPage < totalPages) {
                    currentPage++;
                    updatePaginationInfo();
                    // In a real implementation, this would load the next page of data
                    console.log(`Loading page ${currentPage}`);
                }
            });
            
            function updatePaginationInfo() {
                const startItem = (currentPage - 1) * itemsPerPage + 1;
                const endItem = Math.min(currentPage * itemsPerPage, totalItems);
                
                paginationInfo.textContent = `Showing ${startItem}-${endItem} of ${totalItems} items`;
                
                // Enable/disable pagination buttons
                prevPageBtn.disabled = currentPage === 1;
                nextPageBtn.disabled = currentPage === totalPages;
            }
        }
    }
    
    // Initialize the page
    updateNotificationBadge();
});