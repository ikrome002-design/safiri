/**
 * Safiri by Citrus - Driver Management JavaScript
 * 
 * This file contains all the interactive functionality for the driver management page,
 * including sidebar toggling, tab navigation, search and filtering, notifications,
 * user profile management, and the driver addition modal.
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

    // Period selector for performance tab
    const periodButtons = document.querySelectorAll('.period-btn');
    
    periodButtons.forEach(button => {
        button.addEventListener('click', () => {
            periodButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // In a real implementation, this would update the chart data
            // based on the selected period (week, month, quarter)
            const period = button.getAttribute('data-period');
            console.log(`Loading data for period: ${period}`);
            
            // Simulate chart loading
            simulateChartLoading();
        });
    });

    function simulateChartLoading() {
        const chartElements = document.querySelectorAll('.chart-placeholder');
        
        chartElements.forEach(chart => {
            const loadingElement = chart.querySelector('.loading-chart');
            if (loadingElement) {
                loadingElement.innerHTML = '<i class="fas fa-chart-bar"></i><span>Loading chart data...</span>';
                
                // Simulate loading delay
                setTimeout(() => {
                    loadingElement.innerHTML = '<i class="fas fa-check-circle"></i><span>Chart data loaded</span>';
                }, 1500);
            }
        });
    }

    // Search and Filter functionality
    const searchInput = document.querySelector('.search-box input');
    const filterStatusSelect = document.getElementById('filter-status');
    const filterRouteSelect = document.getElementById('filter-route');
    const filterRatingSelect = document.getElementById('filter-rating');
    const resetFilterBtn = document.querySelector('.reset-filter-btn');
    
    if (searchInput && resetFilterBtn) {
        // Search functionality (simplified for demonstration)
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const driverRows = document.querySelectorAll('.drivers-table tbody tr');
            
            driverRows.forEach(row => {
                const driverName = row.querySelector('.driver-name span').textContent.toLowerCase();
                const driverId = row.querySelector('td:first-child').textContent.toLowerCase();
                const route = row.querySelector('td:nth-child(4)').textContent.toLowerCase();
                
                if (driverName.includes(searchTerm) || driverId.includes(searchTerm) || route.includes(searchTerm)) {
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
            if (filterRouteSelect) filterRouteSelect.value = 'all';
            if (filterRatingSelect) filterRatingSelect.value = 'all';
            
            // Display all rows
            const driverRows = document.querySelectorAll('.drivers-table tbody tr');
            driverRows.forEach(row => {
                row.style.display = '';
            });
        });
    }
    
    // Filter selects functionality
    const filterSelects = [filterStatusSelect, filterRouteSelect, filterRatingSelect].filter(Boolean);
    
    filterSelects.forEach(select => {
        select.addEventListener('change', applyFilters);
    });
    
    function applyFilters() {
        const driverRows = document.querySelectorAll('.drivers-table tbody tr');
        
        driverRows.forEach(row => {
            let showRow = true;
            
            // Status filter
            if (filterStatusSelect && filterStatusSelect.value !== 'all') {
                const statusElement = row.querySelector('.status-badge');
                const rowStatus = statusElement.classList.contains('active') ? 'active' : 
                                  statusElement.classList.contains('inactive') ? 'inactive' : 'suspended';
                
                if (rowStatus !== filterStatusSelect.value) {
                    showRow = false;
                }
            }
            
            // Route filter
            if (showRow && filterRouteSelect && filterRouteSelect.value !== 'all') {
                const route = row.querySelector('td:nth-child(4)').textContent.trim();
                const routeCode = filterRouteSelect.value;
                
                // Map route codes to display names
                const routeMap = {
                    'route1': 'Route A (North)',
                    'route2': 'Route B (East)',
                    'route3': 'Route C (South)',
                    'route4': 'Route D (West)'
                };
                
                if (route !== routeMap[routeCode]) {
                    showRow = false;
                }
            }
            
            // Rating filter
            if (showRow && filterRatingSelect && filterRatingSelect.value !== 'all') {
                const ratingText = row.querySelector('.rating span').textContent;
                const rating = parseFloat(ratingText);
                const minRating = parseInt(filterRatingSelect.value);
                
                if (rating < minRating) {
                    showRow = false;
                }
            }
            
            row.style.display = showRow ? '' : 'none';
        });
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
                addDriverModal
            ];
            
            popups.forEach(popup => {
                if (popup) popup.style.display = 'none';
            });
            
            // Hide overlay
            overlay.style.display = 'none';
        });
    }
    
    // Add Driver Modal functionality
    const addDriverBtn = document.getElementById('add-driver-btn');
    const addDriverModal = document.getElementById('add-driver-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    
    if (addDriverBtn && addDriverModal && closeModalBtn) {
        addDriverBtn.addEventListener('click', function() {
            addDriverModal.style.display = 'block';
            overlay.style.display = 'block';
        });
        
        closeModalBtn.addEventListener('click', function() {
            addDriverModal.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // Form tab navigation in add driver modal
    const formTabs = document.querySelectorAll('.form-tab');
    const tabFormContents = document.querySelectorAll('.tab-form-content');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    
    if (formTabs.length && tabFormContents.length && prevBtn && nextBtn && submitBtn) {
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
        
        // Add driver form submission
        const addDriverForm = document.getElementById('add-driver-form');
        if (addDriverForm) {
            addDriverForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // In a real implementation, this would submit the form data to the server
                // Show loading state
                submitBtn.textContent = 'Creating...';
                submitBtn.disabled = true;
                
                // Simulate server request
                setTimeout(() => {
                    // Close modal
                    addDriverModal.style.display = 'none';
                    overlay.style.display = 'none';
                    
                    // Reset form
                    addDriverForm.reset();
                    setActiveFormTab(0);
                    submitBtn.textContent = 'Create Driver Account';
                    submitBtn.disabled = false;
                    
                    // Show success message (in a real implementation, this would be a toast notification)
                    alert('Driver account created successfully!');
                    
                    // Add the new driver to the table (simplified for demonstration)
                    addNewDriverToTable({
                        id: 'DR-006',
                        name: document.getElementById('first-name').value + ' ' + document.getElementById('last-name').value,
                        contact: document.getElementById('phone').value,
                        route: 'Route B (East)',
                        status: 'active',
                        rating: '4.0'
                    });
                }, 2000);
            });
        }
        
        function setActiveFormTab(index) {
            // Update tab index
            currentTabIndex = index;
            
            // Remove active class from all tabs and contents
            formTabs.forEach(tab => tab.classList.remove('active'));
            tabFormContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to current tab and content
            formTabs[index].classList.add('active');
            tabFormContents[index].classList.add('active');
            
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
        
        // Function to add a new driver to the table (simplified for demonstration)
        function addNewDriverToTable(driver) {
            const tableBody = document.querySelector('.drivers-table tbody');
            if (tableBody) {
                const newRow = document.createElement('tr');
                newRow.innerHTML = `
                    <td>${driver.id}</td>
                    <td>
                        <div class="driver-name">
                            <img src="/Technical Writings/Images/Icons/icons8-profile-picture-40.png" alt="Driver">
                            <span>${driver.name}</span>
                        </div>
                    </td>
                    <td>${driver.contact}</td>
                    <td>${driver.route}</td>
                    <td><span class="status-badge ${driver.status}">${driver.status.charAt(0).toUpperCase() + driver.status.slice(1)}</span></td>
                    <td>
                        <div class="rating">
                            <i class="fas fa-star"></i>
                            <span>${driver.rating}</span>
                        </div>
                    </td>
                    <td>
                        <div class="action-buttons">
                            <button class="view-btn" data-id="${driver.id}"><i class="fas fa-eye"></i></button>
                            <button class="edit-btn" data-id="${driver.id}"><i class="fas fa-edit"></i></button>
                            <button class="more-btn" data-id="${driver.id}"><i class="fas fa-ellipsis-v"></i></button>
                        </div>
                    </td>
                `;
                
                // Add event listeners to the new buttons
                const viewBtn = newRow.querySelector('.view-btn');
                const editBtn = newRow.querySelector('.edit-btn');
                const moreBtn = newRow.querySelector('.more-btn');
                
                if (viewBtn) {
                    viewBtn.addEventListener('click', function() {
                        const driverId = this.getAttribute('data-id');
                        alert(`View details for driver ${driverId}`);
                    });
                }
                
                if (editBtn) {
                    editBtn.addEventListener('click', function() {
                        const driverId = this.getAttribute('data-id');
                        alert(`Edit details for driver ${driverId}`);
                    });
                }
                
                if (moreBtn) {
                    moreBtn.addEventListener('click', function(e) {
                        e.stopPropagation();
                        const driverId = this.getAttribute('data-id');
                        
                        // Create and display a context menu (simplified for demonstration)
                        alert(`More options for driver ${driverId}`);
                    });
                }
                
                // Add the new row to the table
                tableBody.prepend(newRow);
                
                // Update the driver count in the stats
                updateDriverCount(1);
            }
        }
        
        // Function to update the driver count in the stats
        function updateDriverCount(increment) {
            const statNumber = document.querySelector('.stat-card:first-child .stat-number');
            if (statNumber) {
                const currentCount = parseInt(statNumber.textContent);
                statNumber.textContent = (currentCount + increment).toString();
            }
        }
    }
    
    // Driver action buttons functionality
    const viewButtons = document.querySelectorAll('.view-btn');
    const editButtons = document.querySelectorAll('.edit-btn');
    const moreButtons = document.querySelectorAll('.more-btn');
    
    // View driver details
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const driverId = this.getAttribute('data-id');
            alert(`View details for driver ${driverId}`);
            // In a real implementation, this would open a modal or navigate to a details page
        });
    });
    
    // Edit driver details
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const driverId = this.getAttribute('data-id');
            alert(`Edit details for driver ${driverId}`);
            // In a real implementation, this would open a modal with form for editing
        });
    });
    
    // More options for driver
    moreButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const driverId = this.getAttribute('data-id');
            
            // Create and display a context menu
            const contextMenu = document.createElement('div');
            contextMenu.className = 'context-menu';
            contextMenu.innerHTML = `
                <ul>
                    <li data-action="suspend">Suspend Driver</li>
                    <li data-action="reassign">Reassign Route</li>
                    <li data-action="message">Send Message</li>
                    <li data-action="delete" class="danger">Delete Driver</li>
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
                        case 'suspend':
                            alert(`Suspend driver ${driverId}`);
                            break;
                        case 'reassign':
                            alert(`Reassign route for driver ${driverId}`);
                            break;
                        case 'message':
                            alert(`Send message to driver ${driverId}`);
                            break;
                        case 'delete':
                            if (confirm(`Are you sure you want to delete driver ${driverId}?`)) {
                                alert(`Driver ${driverId} deleted`);
                            }
                            break;
                    }
                    
                    // Remove context menu
                    document.body.removeChild(contextMenu);
                }
            });
            
            // Click outside to close
            document.addEventListener('click', function closeMenu(event) {
                if (document.body.contains(contextMenu)) {
                    document.body.removeChild(contextMenu);
                }
                document.removeEventListener('click', closeMenu);
            });
        });
    });
    
    // Incident management functionality
    const incidentDetailsBtns = document.querySelectorAll('.details-btn');
    const incidentUpdateBtns = document.querySelectorAll('.update-btn');
    
    incidentDetailsBtns.forEach(button => {
        button.addEventListener('click', function() {
            const incidentId = this.getAttribute('data-id');
            alert(`View details for incident ${incidentId}`);
            // In a real implementation, this would open a modal with incident details
        });
    });
    
    incidentUpdateBtns.forEach(button => {
        button.addEventListener('click', function() {
            const incidentId = this.getAttribute('data-id');
            const newStatus = prompt(`Update status for incident ${incidentId}. Enter new status (open, investigating, resolved):`, 'investigating');
            
            if (newStatus) {
                alert(`Status for incident ${incidentId} updated to ${newStatus}`);
                
                // In a real implementation, this would update the status in the UI
                const statusElement = this.closest('.incident-card').querySelector('.incident-status');
                if (statusElement && ['open', 'investigating', 'resolved'].includes(newStatus.toLowerCase())) {
                    // Remove all status classes
                    statusElement.classList.remove('open', 'investigating', 'resolved');
                    // Add the new status class
                    statusElement.classList.add(newStatus.toLowerCase());
                    // Update the text
                    statusElement.textContent = newStatus.charAt(0).toUpperCase() + newStatus.slice(1);
                }
            }
        });
    });
    
    // Quick Action buttons functionality
    document.getElementById('bulk-import-btn')?.addEventListener('click', function() {
        alert('Bulk Import functionality coming soon!');
    });
    
    document.getElementById('manage-routes-btn')?.addEventListener('click', function() {
        alert('Redirecting to Route Management...');
        // In a real implementation, this would redirect to the Route Management page
    });
    
    document.getElementById('performance-report-btn')?.addEventListener('click', function() {
        // Switch to the Performance tab
        const performanceTabBtn = document.querySelector('.tab-btn[data-tab="performance"]');
        if (performanceTabBtn) {
            performanceTabBtn.click();
            
            // Scroll to the tab content
            const performanceTab = document.getElementById('performance');
            if (performanceTab) {
                performanceTab.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
    
    // Pagination functionality
    const prevPageBtn = document.querySelector('.pagination-btn.prev');
    const nextPageBtn = document.querySelector('.pagination-btn.next');
    const paginationInfo = document.querySelector('.pagination-info');
    
    if (prevPageBtn && nextPageBtn && paginationInfo) {
        let currentPage = 1;
        const totalItems = 14; // This would come from the server in a real implementation
        const itemsPerPage = 5;
        const totalPages = Math.ceil(totalItems / itemsPerPage);
        
        updatePaginationInfo();
        
        prevPageBtn.addEventListener('click', function() {
            if (currentPage > 1) {
                currentPage--;
                updatePaginationInfo();
                // In a real implementation, this would load the previous page of data
                alert(`Loading page ${currentPage}`);
            }
        });
        
        nextPageBtn.addEventListener('click', function() {
            if (currentPage < totalPages) {
                currentPage++;
                updatePaginationInfo();
                // In a real implementation, this would load the next page of data
                alert(`Loading page ${currentPage}`);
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
    
    // Add CSS for context menu (dynamically created)
    const style = document.createElement('style');
    style.textContent = `
        .context-menu {
            background-color: white;
            border-radius: 4px;
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
            overflow: hidden;
            min-width: 150px;
        }
        
        .context-menu ul {
            list-style: none;
            padding: 0;
            margin: 0;
        }
        
        .context-menu li {
            padding: 0.75rem 1rem;
            cursor: pointer;
            transition: background-color 0.2s;
        }
        
        .context-menu li:hover {
            background-color: #F5F5F5;
        }
        
        .context-menu li.danger {
            color: #f44336;
        }
        
        .context-menu li.danger:hover {
            background-color: rgba(244, 67, 54, 0.1);
        }
    `;
    document.head.appendChild(style);
    
    // Initialize the page
    // Update notification badge count on page load
    updateNotificationBadge();
    
    // Load initial data for the performance charts
    simulateChartLoading();
});