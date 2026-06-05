/**
 * Safiri by Citrus - Transport Tracking JavaScript
 * 
 * This file contains all the JavaScript functionality for the transport tracking page.
 */

document.addEventListener('DOMContentLoaded', function () {
    // Initialize all components and functionality
    initSidebar();
    initNotifications();
    initUserProfile();
    initTrackingMap();
    initVehiclesList();
    initTrackingFilters();
    initTrackingControls();
    initVehicleDetails();
    initTabSwitching();
    initLogsSection();
    initNotificationForm();
    initEmergencyAlerts();
    initModals();

    // Add sample data
    populateStudentManifest();
    populateTripTimeline();
    populateLogsData();
    populateCalendarData();
});

/**
 * Initialize sidebar toggle functionality
 */
function initSidebar() {
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const sidebar = document.getElementById('sidebar');
    const content = document.getElementById('content');

    if (hamburgerMenu && sidebar && content) {
        hamburgerMenu.addEventListener('click', function () {
            sidebar.classList.toggle('collapsed');
            content.classList.toggle('expanded');
        });

        // Auto-collapse sidebar on smaller screens
        function checkWindowSize() {
            if (window.innerWidth <= 768) {
                sidebar.classList.add('collapsed');
                content.classList.add('expanded');
            } else if (window.innerWidth > 1200) {
                sidebar.classList.remove('collapsed');
                content.classList.remove('expanded');
            }
        }

        // Check on load
        checkWindowSize();

        // Check on resize
        window.addEventListener('resize', checkWindowSize);
    }
}

/**
 * Initialize notifications functionality
 */
function initNotifications() {
    const notificationIcon = document.getElementById('notification-icon');
    const notificationsPopup = document.getElementById('notifications-popup');
    const closeNotifications = document.getElementById('close-notifications');
    const overlay = document.getElementById('overlay');
    const markReadButtons = document.querySelectorAll('.mark-read');

    if (notificationIcon && notificationsPopup && closeNotifications && overlay) {
        notificationIcon.addEventListener('click', function (e) {
            e.stopPropagation();
            notificationsPopup.style.display = 'block';
            overlay.style.display = 'block';

            // Close any other open popups
            document.getElementById('user-profile-popup').style.display = 'none';
            document.getElementById('my-profile-section').style.display = 'none';
            document.getElementById('settings-section').style.display = 'none';
            document.getElementById('activity-history-section').style.display = 'none';
            document.getElementById('subscriptions-section').style.display = 'none';
        });

        closeNotifications.addEventListener('click', function () {
            notificationsPopup.style.display = 'none';
            overlay.style.display = 'none';
        });

        overlay.addEventListener('click', function () {
            notificationsPopup.style.display = 'none';
            overlay.style.display = 'none';
        });

        // Mark notification as read
        markReadButtons.forEach(button => {
            button.addEventListener('click', function (e) {
                e.stopPropagation();
                const notificationItem = this.closest('.notification-item');
                notificationItem.classList.remove('unread');

                // Update notification badge count
                updateNotificationBadge();
            });
        });
    }
}

/**
 * Update notification badge count based on unread notifications
 */
function updateNotificationBadge() {
    const unreadNotifications = document.querySelectorAll('.notification-item.unread');
    const notificationBadge = document.querySelector('.notification-badge');

    if (notificationBadge) {
        const count = unreadNotifications.length;
        notificationBadge.textContent = count;

        if (count === 0) {
            notificationBadge.style.display = 'none';
        } else {
            notificationBadge.style.display = 'flex';
        }
    }
}

/**
 * Initialize user profile popup functionality
 */
function initUserProfile() {
    const userProfile = document.getElementById('user-profile');
    const userProfilePopup = document.getElementById('user-profile-popup');
    const closeProfile = document.getElementById('close-profile');
    const overlay = document.getElementById('overlay');

    // Profile section links
    const myProfileLink = document.getElementById('my-profile-link');
    const settingsLink = document.getElementById('settings-link');
    const activityHistoryLink = document.getElementById('activity-history-link');
    const subscriptionsLink = document.getElementById('subscriptions-link');

    // Profile sections
    const myProfileSection = document.getElementById('my-profile-section');
    const settingsSection = document.getElementById('settings-section');
    const activityHistorySection = document.getElementById('activity-history-section');
    const subscriptionsSection = document.getElementById('subscriptions-section');

    // Close buttons for each section
    const closeMyProfile = document.getElementById('close-my-profile');
    const closeSettings = document.getElementById('close-settings');
    const closeActivity = document.getElementById('close-activity');
    const closeSubscriptions = document.getElementById('close-subscriptions');

    if (userProfile && userProfilePopup && closeProfile && overlay) {
        userProfile.addEventListener('click', function (e) {
            e.stopPropagation();
            userProfilePopup.style.display = 'block';
            overlay.style.display = 'block';

            // Close any other open popups
            document.getElementById('notifications-popup').style.display = 'none';
            myProfileSection.style.display = 'none';
            settingsSection.style.display = 'none';
            activityHistorySection.style.display = 'none';
            subscriptionsSection.style.display = 'none';
        });

        closeProfile.addEventListener('click', function () {
            userProfilePopup.style.display = 'none';
            overlay.style.display = 'none';
        });

        overlay.addEventListener('click', function () {
            userProfilePopup.style.display = 'none';
            myProfileSection.style.display = 'none';
            settingsSection.style.display = 'none';
            activityHistorySection.style.display = 'none';
            subscriptionsSection.style.display = 'none';
            overlay.style.display = 'none';
        });

        // Open profile sections
        if (myProfileLink) {
            myProfileLink.addEventListener('click', function (e) {
                e.preventDefault();
                userProfilePopup.style.display = 'none';
                myProfileSection.style.display = 'block';
            });
        }

        if (settingsLink) {
            settingsLink.addEventListener('click', function (e) {
                e.preventDefault();
                userProfilePopup.style.display = 'none';
                settingsSection.style.display = 'block';
            });
        }

        if (activityHistoryLink) {
            activityHistoryLink.addEventListener('click', function (e) {
                e.preventDefault();
                userProfilePopup.style.display = 'none';
                activityHistorySection.style.display = 'block';
            });
        }

        if (subscriptionsLink) {
            subscriptionsLink.addEventListener('click', function (e) {
                e.preventDefault();
                userProfilePopup.style.display = 'none';
                subscriptionsSection.style.display = 'block';
            });
        }

        // Close profile sections
        if (closeMyProfile) {
            closeMyProfile.addEventListener('click', function () {
                myProfileSection.style.display = 'none';
                overlay.style.display = 'none';
            });
        }

        if (closeSettings) {
            closeSettings.addEventListener('click', function () {
                settingsSection.style.display = 'none';
                overlay.style.display = 'none';
            });
        }

        if (closeActivity) {
            closeActivity.addEventListener('click', function () {
                activityHistorySection.style.display = 'none';
                overlay.style.display = 'none';
            });
        }

        if (closeSubscriptions) {
            closeSubscriptions.addEventListener('click', function () {
                subscriptionsSection.style.display = 'none';
                overlay.style.display = 'none';
            });
        }
    }
}

/**
 * Initialize the tracking map with Leaflet
 */
function initTrackingMap() {
    const mapContainer = document.getElementById('tracking-map');

    if (mapContainer && typeof L !== 'undefined') {
        // Initialize map centered on Nairobi, Kenya
        const map = L.map('tracking-map').setView([-1.2921, 36.8219], 12);

        // Add standard tile layer
        const standardLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        // Add satellite tile layer (initially not added to map)
        const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
        });

        // Create a global variable to store the map instance
        window.trackingMap = map;
        window.mapLayers = {
            standard: standardLayer,
            satellite: satelliteLayer
        };

        // Add sample vehicle markers
        addVehicleMarkers();

        // Initialize map switch buttons
        const mapButtons = document.querySelectorAll('.map-btn');
        mapButtons.forEach(button => {
            button.addEventListener('click', function () {
                const view = this.getAttribute('data-view');

                // Update active button
                mapButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                // Switch map layers
                if (view === 'map') {
                    map.removeLayer(satelliteLayer);
                    map.addLayer(standardLayer);
                } else if (view === 'satellite') {
                    map.removeLayer(standardLayer);
                    map.addLayer(satelliteLayer);
                }
            });
        });

        // Initialize traffic toggle
        const trafficToggle = document.getElementById('traffic-toggle');
        if (trafficToggle) {
            // In a real implementation, this would add/remove a traffic layer
            trafficToggle.addEventListener('change', function () {
                // Simulated functionality
                console.log('Traffic layer ' + (this.checked ? 'enabled' : 'disabled'));
            });
        }
    }
}

/**
 * Add sample vehicle markers to the map
 */
function addVehicleMarkers() {
    if (!window.trackingMap) return;

    const map = window.trackingMap;
    const vehicles = [
        {
            id: 'A1',
            name: 'Bus A1 - Toyota Coaster',
            position: [-1.2850, 36.8250],
            status: 'en-route',
            route: 'Route A1 (CBD - School)',
            progress: 65
        },
        {
            id: 'A2',
            name: 'Bus A2 - Toyota Coaster',
            position: [-1.2950, 36.7950],
            status: 'en-route',
            route: 'Route A2 (Eastlands - School)',
            progress: 45
        },
        {
            id: 'B3',
            name: 'Bus B3 - Isuzu Bus',
            position: [-1.3100, 36.7850],
            status: 'at-stop',
            route: 'Route B3 (Karen - School)',
            progress: 30
        },
        {
            id: 'B4',
            name: 'Bus B4 - Isuzu Bus',
            position: [-1.2600, 36.8050],
            status: 'en-route',
            route: 'Route B4 (Westlands - School)',
            progress: 75
        },
        {
            id: 'C5',
            name: 'Van C5 - Nissan Caravan',
            position: [-1.2750, 36.8150],
            status: 'at-stop',
            route: 'Route C5 (South B - School)',
            progress: 50
        },
        {
            id: 'C6',
            name: 'Van C6 - Nissan Caravan',
            position: [-1.3050, 36.8350],
            status: 'delayed',
            route: 'Route C6 (South C - School)',
            progress: 20
        },
        {
            id: 'D7',
            name: 'Bus D7 - Toyota Coaster',
            position: [-1.2800, 36.8450],
            status: 'en-route',
            route: 'Route D7 (Upperhill - School)',
            progress: 85
        },
        {
            id: 'D8',
            name: 'Bus D8 - Toyota Coaster',
            position: [-1.2900, 36.8750],
            status: 'completed',
            route: 'Route D8 (Kilimani - School)',
            progress: 100
        }
    ];

    // Store markers globally for later reference
    window.vehicleMarkers = {};

    vehicles.forEach(vehicle => {
        // Create custom icon based on vehicle status
        let iconColor = 'blue';
        switch (vehicle.status) {
            case 'at-stop':
                iconColor = 'orange';
                break;
            case 'completed':
                iconColor = 'green';
                break;
            case 'delayed':
                iconColor = 'red';
                break;
            default:
                iconColor = 'blue';
        }

        const busIcon = L.divIcon({
            className: 'vehicle-marker-icon',
            html: `<div class="marker-content ${vehicle.status}"><i class="fas fa-bus"></i></div>`,
            iconSize: [40, 40],
            iconAnchor: [20, 20]
        });

        // Create marker and popup
        const marker = L.marker(vehicle.position, {
            icon: busIcon,
            vehicleId: vehicle.id
        }).addTo(map);

        // Add popup with basic info
        marker.bindPopup(`
            <div class="map-popup">
                <h3>${vehicle.name}</h3>
                <p><strong>Route:</strong> ${vehicle.route}</p>
                <p><strong>Status:</strong> ${formatStatus(vehicle.status)}</p>
                <button class="popup-details-btn" data-vehicle="${vehicle.id}">View Details</button>
            </div>
        `);

        // Store marker reference
        window.vehicleMarkers[vehicle.id] = marker;

        // Add marker click event
        marker.on('click', function () {
            // When marker is clicked, highlight the vehicle in the list
            highlightVehicleInList(vehicle.id);
        });
    });

    // Add click event to "View Details" button in popup
    map.on('popupopen', function () {
        const detailsBtn = document.querySelector('.popup-details-btn');
        if (detailsBtn) {
            detailsBtn.addEventListener('click', function () {
                const vehicleId = this.getAttribute('data-vehicle');
                showVehicleDetails(vehicleId);
            });
        }
    });

    // Add school marker
    const schoolIcon = L.divIcon({
        className: 'school-marker-icon',
        html: '<div class="school-marker"><i class="fas fa-school"></i></div>',
        iconSize: [40, 40],
        iconAnchor: [20, 20]
    });

    const schoolMarker = L.marker([-1.2921, 36.8219], {
        icon: schoolIcon
    }).addTo(map);

    schoolMarker.bindPopup('<div class="map-popup"><h3>City Primary School</h3><p>Main Campus</p></div>');

    // Add sample route paths
    // These would be more accurate in a real implementation
    const routeA1 = L.polyline([
        [-1.2921, 36.8219], // School
        [-1.2890, 36.8230],
        [-1.2870, 36.8240],
        [-1.2850, 36.8250]  // Current position of Bus A1
    ], { color: '#1A73E8', weight: 4 }).addTo(map);

    const routeB4 = L.polyline([
        [-1.2921, 36.8219], // School
        [-1.2850, 36.8150],
        [-1.2750, 36.8100],
        [-1.2650, 36.8070],
        [-1.2600, 36.8050]  // Current position of Bus B4
    ], { color: '#4CAF50', weight: 4 }).addTo(map);

    // Add CSS styles for markers
    const style = document.createElement('style');
    style.textContent = `
        .vehicle-marker-icon {
            background: transparent;
        }
        .marker-content {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            background-color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
            border: 2px solid #1A73E8;
            color: #1A73E8;
            font-size: 16px;
        }
        .marker-content.at-stop {
            border-color: #FFC107;
            color: #FFC107;
        }
        .marker-content.completed {
            border-color: #4CAF50;
            color: #4CAF50;
        }
        .marker-content.delayed {
            border-color: #f44336;
            color: #f44336;
        }
        .school-marker {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background-color: #4CAF50;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
            font-size: 20px;
        }
        .map-popup h3 {
            margin: 0 0 8px 0;
            font-size: 14px;
        }
        .map-popup p {
            margin: 4px 0;
            font-size: 12px;
        }
        .popup-details-btn {
            background-color: #1A73E8;
            color: white;
            border: none;
            padding: 6px 10px;
            border-radius: 4px;
            margin-top: 8px;
            cursor: pointer;
            font-size: 12px;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Format vehicle status for display
 * @param {string} status - Status code
 * @return {string} - Formatted status
 */
function formatStatus(status) {
    switch (status) {
        case 'en-route':
            return 'En Route';
        case 'at-stop':
            return 'At Stop';
        case 'completed':
            return 'Completed';
        case 'delayed':
            return 'Delayed';
        default:
            return status;
    }
}

/**
 * Highlight the selected vehicle in the list
 * @param {string} vehicleId - ID of the vehicle to highlight
 */
function highlightVehicleInList(vehicleId) {
    // Remove active class from all vehicles
    const vehicleItems = document.querySelectorAll('.vehicle-item');
    vehicleItems.forEach(item => item.classList.remove('active'));

    // Add active class to the selected vehicle
    const selectedVehicle = document.querySelector(`.vehicle-item[data-id="${vehicleId}"]`);
    if (selectedVehicle) {
        selectedVehicle.classList.add('active');
        selectedVehicle.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // Show vehicle details panel
    showVehicleDetails(vehicleId);
}

/**
 * Initialize vehicles list with sample data
 */
function initVehiclesList() {
    const vehiclesList = document.getElementById('vehicles-list');

    if (!vehiclesList) return;

    // Sample vehicles data (should match the markers data)
    const vehicles = [
        {
            id: 'A1',
            name: 'Bus A1',
            model: 'Toyota Coaster',
            route: 'Route A1 (CBD - School)',
            driver: 'John Mbugua',
            students: '24/30',
            nextStop: 'Westlands Stage',
            eta: '5 minutes',
            status: 'en-route',
            progress: 65
        },
        {
            id: 'A2',
            name: 'Bus A2',
            model: 'Toyota Coaster',
            route: 'Route A2 (Eastlands - School)',
            driver: 'James Odhiambo',
            students: '28/30',
            nextStop: 'Donholm Stage',
            eta: '10 minutes',
            status: 'en-route',
            progress: 45
        },
        {
            id: 'B3',
            name: 'Bus B3',
            model: 'Isuzu Bus',
            route: 'Route B3 (Karen - School)',
            driver: 'Sarah Mwangi',
            students: '22/35',
            nextStop: 'Karen Shopping Center',
            eta: '2 minutes',
            status: 'at-stop',
            progress: 30
        },
        {
            id: 'B4',
            name: 'Bus B4',
            model: 'Isuzu Bus',
            route: 'Route B4 (Westlands - School)',
            driver: 'Peter Wanjiku',
            students: '32/35',
            nextStop: 'Sarit Centre',
            eta: '8 minutes',
            status: 'en-route',
            progress: 75
        },
        {
            id: 'C5',
            name: 'Van C5',
            model: 'Nissan Caravan',
            route: 'Route C5 (South B - School)',
            driver: 'Emily Kamau',
            students: '10/14',
            nextStop: 'South B Shopping Centre',
            eta: '1 minute',
            status: 'at-stop',
            progress: 50
        },
        {
            id: 'C6',
            name: 'Van C6',
            model: 'Nissan Caravan',
            route: 'Route C6 (South C - School)',
            driver: 'David Otieno',
            students: '8/14',
            nextStop: 'Mombasa Road Junction',
            eta: '15 minutes',
            status: 'delayed',
            progress: 20
        },
        {
            id: 'D7',
            name: 'Bus D7',
            model: 'Toyota Coaster',
            route: 'Route D7 (Upperhill - School)',
            driver: 'Michael Nganga',
            students: '26/30',
            nextStop: 'Kenyatta National Hospital',
            eta: '4 minutes',
            status: 'en-route',
            progress: 85
        },
        {
            id: 'D8',
            name: 'Bus D8',
            model: 'Toyota Coaster',
            route: 'Route D8 (Kilimani - School)',
            driver: 'Janet Njeri',
            students: '29/30',
            nextStop: 'City Primary School',
            eta: 'Arrived',
            status: 'completed',
            progress: 100
        }
    ];

    // Create vehicle items
    let vehiclesHtml = '';
    vehicles.forEach(vehicle => {
        vehiclesHtml += `
            <div class="vehicle-item" data-id="${vehicle.id}" data-status="${vehicle.status}">
                <div class="vehicle-header">
                    <div class="vehicle-title">
                        <div class="vehicle-name">${vehicle.name} - ${vehicle.model}</div>
                        <div class="vehicle-route">${vehicle.route}</div>
                    </div>
                    <span class="status-badge ${vehicle.status}">${formatStatus(vehicle.status)}</span>
                </div>
                <div class="vehicle-info">
                    <div class="info-group">
                        <span class="info-label">Driver</span>
                        <span class="info-value">${vehicle.driver}</span>
                    </div>
                    <div class="info-group">
                        <span class="info-label">Students</span>
                        <span class="info-value">${vehicle.students}</span>
                    </div>
                    <div class="info-group">
                        <span class="info-label">Next Stop</span>
                        <span class="info-value">${vehicle.nextStop}</span>
                    </div>
                    <div class="info-group">
                        <span class="info-label">ETA</span>
                        <span class="info-value">${vehicle.eta}</span>
                    </div>
                </div>
                <div class="vehicle-progress">
                    <div class="progress-bar">
                        <div class="progress" style="width: ${vehicle.progress}%;"></div>
                    </div>
                    <div class="progress-text">
                        <span>Trip Progress</span>
                        <span>${vehicle.progress}%</span>
                    </div>
                </div>
            </div>
        `;
    });

    vehiclesList.innerHTML = vehiclesHtml;

    // Add click event to vehicle items
    const vehicleItems = document.querySelectorAll('.vehicle-item');
    vehicleItems.forEach(item => {
        item.addEventListener('click', function () {
            const vehicleId = this.getAttribute('data-id');

            // Update active state in list
            vehicleItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');

            // Center map on the vehicle
            const marker = window.vehicleMarkers[vehicleId];
            if (marker && window.trackingMap) {
                window.trackingMap.setView(marker.getLatLng(), 14);
                marker.openPopup();
            }

            // Show vehicle details
            showVehicleDetails(vehicleId);
        });
    });
}

/**
 * Show vehicle details in the side panel
 * @param {string} vehicleId - ID of the vehicle to show details for
 */
function showVehicleDetails(vehicleId) {
    const vehicleDetailsPanel = document.getElementById('vehicle-details');

    if (!vehicleDetailsPanel) return;

    // Get vehicle data based on ID
    // In a real implementation, this would fetch data from an API
    const vehicles = {
        'A1': {
            name: 'Bus A1 - Toyota Coaster',
            status: 'en-route',
            route: 'Route A1 (CBD - School)',
            driver: 'John Mbugua',
            license: 'KDA 123A',
            speed: '32 km/h',
            students: '24/30',
            nextStop: 'Westlands Stage',
            eta: '5 minutes',
            progress: 65
        },
        'B3': {
            name: 'Bus B3 - Isuzu Bus',
            status: 'at-stop',
            route: 'Route B3 (Karen - School)',
            driver: 'Sarah Mwangi',
            license: 'KDC 789C',
            speed: '0 km/h',
            students: '22/35',
            nextStop: 'Karen Shopping Center',
            eta: '2 minutes',
            progress: 30
        },
        'C6': {
            name: 'Van C6 - Nissan Caravan',
            status: 'delayed',
            route: 'Route C6 (South C - School)',
            driver: 'David Otieno',
            license: 'KDF 456F',
            speed: '15 km/h',
            students: '8/14',
            nextStop: 'Mombasa Road Junction',
            eta: '15 minutes',
            progress: 20
        }
    };

    // Default to A1 if vehicle not found
    const vehicle = vehicles[vehicleId] || vehicles['A1'];

    // Update panel details
    document.getElementById('detail-vehicle-name').textContent = vehicle.name;
    document.getElementById('detail-status').textContent = formatStatus(vehicle.status);
    document.getElementById('detail-status').className = `status-badge ${vehicle.status}`;
    document.getElementById('detail-route').textContent = vehicle.route;
    document.getElementById('detail-driver').textContent = vehicle.driver;
    document.getElementById('detail-license').textContent = vehicle.license;
    document.getElementById('detail-speed').textContent = vehicle.speed;
    document.getElementById('detail-students').textContent = vehicle.students;
    document.getElementById('detail-next-stop').textContent = vehicle.nextStop;
    document.getElementById('detail-eta').textContent = vehicle.eta;
    document.getElementById('detail-progress').style.width = `${vehicle.progress}%`;
    document.getElementById('detail-progress-text').textContent = `${vehicle.progress}%`;

    // Show the panel
    vehicleDetailsPanel.classList.add('active');

    // Add event listener to close button
    const closeDetailsBtn = document.getElementById('close-details');
    if (closeDetailsBtn) {
        closeDetailsBtn.addEventListener('click', function () {
            vehicleDetailsPanel.classList.remove('active');
        });
    }

    // Add event listener to action buttons
    const sendMessageBtn = document.getElementById('send-message-btn');
    const emergencyAlertBtn = document.getElementById('emergency-alert-btn');

    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', function () {
            openSendMessageModal(vehicle);
        });
    }

    if (emergencyAlertBtn) {
        emergencyAlertBtn.addEventListener('click', function () {
            openEmergencyAlertModal(vehicle);
        });
    }
}

/**
 * Initialize tracking filters functionality
 */
function initTrackingFilters() {
    const routeFilter = document.getElementById('route-filter');
    const vehicleSearch = document.getElementById('vehicle-search');
    const statusFilters = document.querySelectorAll('.filter-btn');

    if (routeFilter) {
        routeFilter.addEventListener('change', function () {
            applyFilters();
        });
    }

    if (vehicleSearch) {
        vehicleSearch.addEventListener('input', function () {
            applyFilters();
        });
    }

    if (statusFilters.length > 0) {
        statusFilters.forEach(filter => {
            filter.addEventListener('click', function () {
                // Update active filter
                statusFilters.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                applyFilters();
            });
        });
    }
}

/**
 * Apply filters to the vehicles list
 */
function applyFilters() {
    const routeFilter = document.getElementById('route-filter');
    const vehicleSearch = document.getElementById('vehicle-search');
    const activeStatusFilter = document.querySelector('.filter-btn.active');
    const vehicleItems = document.querySelectorAll('.vehicle-item');

    let routeValue = routeFilter ? routeFilter.value : 'all';
    let searchValue = vehicleSearch ? vehicleSearch.value.toLowerCase() : '';
    let statusValue = activeStatusFilter ? activeStatusFilter.getAttribute('data-status') : 'all';

    // Count visible vehicles
    let visibleCount = 0;

    vehicleItems.forEach(item => {
        const itemRoute = item.querySelector('.vehicle-route').textContent.toLowerCase();
        const itemName = item.querySelector('.vehicle-name').textContent.toLowerCase();
        const itemStatus = item.getAttribute('data-status');

        // Check if item matches all filters
        let routeMatch = routeValue === 'all' ||
            (routeValue === 'morning' && itemRoute.includes('school')) ||
            (routeValue === 'afternoon' && itemRoute.includes('home')) ||
            (routeValue === 'special' && itemRoute.includes('special'));

        let searchMatch = searchValue === '' || itemName.includes(searchValue) || itemRoute.includes(searchValue);
        let statusMatch = statusValue === 'all' || itemStatus === statusValue;

        // Show or hide based on filter match
        if (routeMatch && searchMatch && statusMatch) {
            item.style.display = '';
            visibleCount++;
        } else {
            item.style.display = 'none';
        }
    });

    // Update count display
    const activeCount = document.getElementById('active-count');
    if (activeCount) {
        activeCount.textContent = visibleCount;
    }
}

/**
 * Initialize map controls functionality
 */
function initTrackingControls() {
    const zoomInBtn = document.getElementById('zoom-in');
    const zoomOutBtn = document.getElementById('zoom-out');
    const centerMapBtn = document.getElementById('center-map');
    const refreshBtn = document.getElementById('refresh-tracking');

    if (zoomInBtn && window.trackingMap) {
        zoomInBtn.addEventListener('click', function () {
            window.trackingMap.zoomIn();
        });
    }

    if (zoomOutBtn && window.trackingMap) {
        zoomOutBtn.addEventListener('click', function () {
            window.trackingMap.zoomOut();
        });
    }

    if (centerMapBtn && window.trackingMap) {
        centerMapBtn.addEventListener('click', function () {
            // Center map back to school location
            window.trackingMap.setView([-1.2921, 36.8219], 12);
        });
    }

    if (refreshBtn) {
        refreshBtn.addEventListener('click', function () {
            // Simulate refresh with animation
            this.classList.add('spinning');

            setTimeout(() => {
                this.classList.remove('spinning');
                // In a real implementation, this would fetch fresh tracking data
                alert('Tracking data refreshed successfully!');
            }, 1500);
        });
    }

    // Add spinning animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        .spinning i {
            animation: spin 1s linear infinite;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Initialize vehicle details panel functionality
 */
function initVehicleDetails() {
    // Close details panel when clicking outside
    document.addEventListener('click', function (e) {
        const vehicleDetailsPanel = document.getElementById('vehicle-details');
        const vehiclesList = document.getElementById('vehicles-list');

        if (vehicleDetailsPanel && vehicleDetailsPanel.classList.contains('active')) {
            // Check if click is outside the panel and not on a vehicle item
            if (!vehicleDetailsPanel.contains(e.target) &&
                !(vehiclesList && vehiclesList.contains(e.target)) &&
                !e.target.closest('.leaflet-popup-content')) {
                vehicleDetailsPanel.classList.remove('active');
            }
        }
    });
}

/**
 * Initialize tab switching functionality
 */
function initTabSwitching() {
    // Vehicle details tabs
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function () {
            const tab = this.getAttribute('data-tab');

            // Update active tab button
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Show corresponding tab content
            tabContents.forEach(content => content.classList.remove('active'));
            document.getElementById(tab).classList.add('active');
        });
    });

    // Logs section tabs
    const logTabs = document.querySelectorAll('.log-tab');
    const logContents = document.querySelectorAll('.logs-content');

    logTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const logType = this.getAttribute('data-log');

            // Update active tab
            logTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // Show corresponding content
            logContents.forEach(content => content.classList.remove('active'));
            document.getElementById(`${logType}-content`).classList.add('active');
        });
    });

    // Trip filters
    const tripFilters = document.querySelectorAll('.trip-filter');

    tripFilters.forEach(filter => {
        filter.addEventListener('click', function () {
            // Update active filter
            tripFilters.forEach(f => f.classList.remove('active'));
            this.classList.add('active');

            // In a real implementation, this would filter the trip logs
            const tripType = this.getAttribute('data-trip');
            filterTripLogs(tripType);
        });
    });
}

/**
 * Filter trip logs based on selected type
 * @param {string} tripType - Type of trip to filter for
 */
function filterTripLogs(tripType) {
    const tripRows = document.querySelectorAll('#trip-logs-body tr');

    tripRows.forEach(row => {
        const trip = row.querySelector('td:first-child').textContent.toLowerCase();

        if (tripType === 'all' ||
            (tripType === 'morning-pickup' && trip.includes('morning pickup')) ||
            (tripType === 'school-arrival' && trip.includes('school arrival')) ||
            (tripType === 'afternoon-departure' && trip.includes('afternoon departure')) ||
            (tripType === 'home-dropoff' && trip.includes('home drop-off'))) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

/**
 * Initialize logs section functionality
 */
function initLogsSection() {
    // Date navigation
    const prevDateBtn = document.getElementById('prev-date');
    const nextDateBtn = document.getElementById('next-date');
    const logDate = document.getElementById('log-date');

    if (prevDateBtn && nextDateBtn && logDate) {
        prevDateBtn.addEventListener('click', function () {
            const currentDate = new Date(logDate.value);
            currentDate.setDate(currentDate.getDate() - 1);
            logDate.value = formatDate(currentDate);
            // In a real implementation, this would fetch logs for the new date
        });

        nextDateBtn.addEventListener('click', function () {
            const currentDate = new Date(logDate.value);
            currentDate.setDate(currentDate.getDate() + 1);
            logDate.value = formatDate(currentDate);
            // In a real implementation, this would fetch logs for the new date
        });

        logDate.addEventListener('change', function () {
            // In a real implementation, this would fetch logs for the selected date
        });
    }

    // Initialize attendance filters
    const attendanceSearch = document.getElementById('attendance-search');
    const routeAttendanceFilter = document.getElementById('route-attendance-filter');
    const statusAttendanceFilter = document.getElementById('status-attendance-filter');

    if (attendanceSearch) {
        attendanceSearch.addEventListener('input', function () {
            filterAttendanceLogs();
        });
    }

    if (routeAttendanceFilter) {
        routeAttendanceFilter.addEventListener('change', function () {
            filterAttendanceLogs();
        });
    }

    if (statusAttendanceFilter) {
        statusAttendanceFilter.addEventListener('change', function () {
            filterAttendanceLogs();
        });
    }

    // Initialize export logs button
    const exportLogsBtn = document.getElementById('export-logs');

    if (exportLogsBtn) {
        exportLogsBtn.addEventListener('click', function () {
            openExportLogsModal();
        });
    }

    // Initialize punctuality chart
    initPunctualityChart();
}

/**
 * Format date to YYYY-MM-DD string
 * @param {Date} date - Date to format
 * @return {string} - Formatted date
 */
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

/**
 * Filter attendance logs based on search and filters
 */
function filterAttendanceLogs() {
    const attendanceSearch = document.getElementById('attendance-search');
    const routeAttendanceFilter = document.getElementById('route-attendance-filter');
    const statusAttendanceFilter = document.getElementById('status-attendance-filter');
    const attendanceRows = document.querySelectorAll('#attendance-logs-body tr');

    const searchValue = attendanceSearch ? attendanceSearch.value.toLowerCase() : '';
    const routeValue = routeAttendanceFilter ? routeAttendanceFilter.value : 'all';
    const statusValue = statusAttendanceFilter ? statusAttendanceFilter.value : 'all';

    attendanceRows.forEach(row => {
        const student = row.querySelector('td:first-child').textContent.toLowerCase();
        const route = row.querySelector('td:nth-child(3)').textContent.toLowerCase();
        const morningStatus = row.querySelector('td:nth-child(4)').textContent.toLowerCase();
        const afternoonStatus = row.querySelector('td:nth-child(5)').textContent.toLowerCase();

        // Check if row matches all filters
        let searchMatch = searchValue === '' || student.includes(searchValue);

        let routeMatch = routeValue === 'all' ||
            (routeValue === 'a1' && route.includes('a1')) ||
            (routeValue === 'a2' && route.includes('a2')) ||
            (routeValue === 'b3' && route.includes('b3')) ||
            (routeValue === 'b4' && route.includes('b4'));

        let statusMatch = statusValue === 'all' ||
            (statusValue === 'present' && (morningStatus.includes('present') || afternoonStatus.includes('present'))) ||
            (statusValue === 'absent' && (morningStatus.includes('absent') || afternoonStatus.includes('absent'))) ||
            (statusValue === 'notified' && (morningStatus.includes('notified') || afternoonStatus.includes('notified')));

        // Show or hide based on filter match
        if (searchMatch && routeMatch && statusMatch) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

/**
 * Initialize punctuality chart with Chart.js
 */
function initPunctualityChart() {
    const ctx = document.getElementById('punctualityChart');

    if (ctx && typeof Chart !== 'undefined') {
        const chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
                datasets: [
                    {
                        label: 'On-time Trips',
                        data: [8, 7, 6, 8, 9, 7, 8, 9, 8, 8],
                        backgroundColor: 'rgba(76, 175, 80, 0.6)',
                        borderColor: 'rgba(76, 175, 80, 1)',
                        borderWidth: 1
                    },
                    {
                        label: 'Delayed Trips',
                        data: [2, 3, 4, 2, 1, 3, 2, 1, 2, 0],
                        backgroundColor: 'rgba(244, 67, 54, 0.6)',
                        borderColor: 'rgba(244, 67, 54, 1)',
                        borderWidth: 1
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Trips'
                        },
                        ticks: {
                            stepSize: 2
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Last Two Weeks'
                        }
                    }
                },
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                }
            }
        });
    }
}

/**
 * Initialize notification form functionality
 */
function initNotificationForm() {
    const notificationType = document.getElementById('notification-type');
    const notificationTemplate = document.getElementById('notification-template');
    const recipientOptions = document.querySelectorAll('input[name="recipients"]');
    const routeSelection = document.getElementById('route-selection');
    const driverSelection = document.getElementById('driver-selection');
    const scheduleOptions = document.querySelectorAll('input[name="schedule"]');
    const scheduleTimeGroup = document.getElementById('schedule-time-group');
    const sendNotificationBtn = document.getElementById('send-notification-btn');
    const previewTitle = document.querySelector('.preview-title');
    const previewBody = document.querySelector('.preview-body');
    const previewTime = document.querySelector('.preview-time');
    const previewIcon = document.querySelector('.preview-icon i');

    // Update template based on notification type
    if (notificationType && notificationTemplate && previewTitle && previewIcon) {
        notificationType.addEventListener('change', function () {
            const type = this.value;
            let template = '';
            let icon = 'fa-bell';

            switch (type) {
                case 'route-change':
                    template = 'Dear Parents, Please note that due to road maintenance on Main Street, Route A1 will be temporarily rerouted via West Avenue starting tomorrow. This may add 5-10 minutes to the journey time. We apologize for any inconvenience caused.';
                    icon = 'fa-map-signs';
                    break;
                case 'schedule-update':
                    template = 'Dear Parents, Please be informed that starting next week, the morning pickup time for Route B3 will be adjusted to 6:45 AM instead of 7:00 AM. This change is to accommodate increasing traffic in the area.';
                    icon = 'fa-clock';
                    break;
                case 'weather-alert':
                    template = 'Dear Parents, Due to the heavy rainfall warning issued for tomorrow, please expect possible delays in all transport routes. Our drivers will exercise extra caution to ensure safety.';
                    icon = 'fa-cloud-rain';
                    break;
                case 'general':
                    template = 'Dear Parents, This is to inform you that all school transport vehicles have completed their scheduled maintenance checks this weekend and are ready for the week ahead.';
                    icon = 'fa-info-circle';
                    break;
                case 'custom':
                    template = '';
                    icon = 'fa-comment';
                    break;
            }

            notificationTemplate.value = template;
            previewBody.textContent = template;
            previewTitle.textContent = formatCamelCase(type);
            previewIcon.className = `fas ${icon}`;
        });

        // Update preview on template change
        notificationTemplate.addEventListener('input', function () {
            previewBody.textContent = this.value;
        });
    }

    // Toggle route/driver selection based on recipient
    if (recipientOptions.length > 0 && routeSelection && driverSelection) {
        recipientOptions.forEach(option => {
            option.addEventListener('change', function () {
                const value = this.value;

                if (value === 'route') {
                    routeSelection.style.display = 'block';
                    driverSelection.style.display = 'none';
                } else if (value === 'drivers') {
                    routeSelection.style.display = 'none';
                    driverSelection.style.display = 'block';
                } else {
                    routeSelection.style.display = 'none';
                    driverSelection.style.display = 'none';
                }
            });
        });
    }

    // Toggle schedule time input
    if (scheduleOptions.length > 0 && scheduleTimeGroup) {
        scheduleOptions.forEach(option => {
            option.addEventListener('change', function () {
                const value = this.value;

                if (value === 'later') {
                    scheduleTimeGroup.style.display = 'block';
                    previewTime.textContent = 'Scheduled';
                } else {
                    scheduleTimeGroup.style.display = 'none';
                    previewTime.textContent = 'Now';
                }
            });
        });
    }

    // Send notification button click
    if (sendNotificationBtn) {
        sendNotificationBtn.addEventListener('click', function () {
            // In a real implementation, this would send the notification to the selected recipients

            // Show success modal
            const modal = document.getElementById('notification-success-modal');
            if (modal) {
                modal.style.display = 'flex';

                // Calculate recipient count
                let count = 42; // Default count
                const recipientType = document.querySelector('input[name="recipients"]:checked').value;

                if (recipientType === 'route') {
                    const selectedRoutes = document.querySelectorAll('#notification-routes option:checked');
                    count = selectedRoutes.length * 15; // Assuming 15 parents per route
                } else if (recipientType === 'drivers') {
                    const selectedDrivers = document.querySelectorAll('#notification-drivers option:checked');
                    count = selectedDrivers.length;
                }

                // Update count in message
                const recipientCount = document.getElementById('recipient-count');
                if (recipientCount) {
                    recipientCount.textContent = count;
                }

                // Close success modal when done button is clicked
                const closeSuccessBtn = document.getElementById('close-success-modal');
                if (closeSuccessBtn) {
                    closeSuccessBtn.addEventListener('click', function () {
                        modal.style.display = 'none';
                    });
                }
            }
        });
    }
}

/**
 * Format camel case string to title case with spaces
 * @param {string} str - String to format
 * @return {string} - Formatted string
 */
function formatCamelCase(str) {
    return str
        .replace(/-/g, ' ')
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

/**
 * Initialize emergency alerts functionality
 */
function initEmergencyAlerts() {
    const emergencyButtons = document.querySelectorAll('.emergency-btn');

    if (emergencyButtons.length > 0) {
        emergencyButtons.forEach(button => {
            button.addEventListener('click', function () {
                const emergencyType = this.getAttribute('data-type');
                openEmergencyAlertModal(null, emergencyType);
            });
        });
    }
}

/**
 * Initialize modals functionality
 */
function initModals() {
    const modals = document.querySelectorAll('.modal');

    modals.forEach(modal => {
        // Close button
        const closeBtn = modal.querySelector('.close-modal');
        if (closeBtn) {
            closeBtn.addEventListener('click', function () {
                modal.style.display = 'none';
            });
        }

        // Cancel buttons
        const cancelBtns = modal.querySelectorAll('.cancel-btn');
        cancelBtns.forEach(btn => {
            btn.addEventListener('click', function () {
                modal.style.display = 'none';
            });
        });

        // Close when clicking outside
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Export logs modal
    const exportDateRange = document.getElementById('export-date-range');
    const customExportDates = document.getElementById('custom-export-dates');

    if (exportDateRange && customExportDates) {
        exportDateRange.addEventListener('change', function () {
            if (this.value === 'custom') {
                customExportDates.style.display = 'block';
            } else {
                customExportDates.style.display = 'none';
            }
        });
    }

    // Download logs button
    const downloadLogsBtn = document.getElementById('download-logs-btn');

    if (downloadLogsBtn) {
        downloadLogsBtn.addEventListener('click', function () {
            const modal = this.closest('.modal');

            // Simulate download
            setTimeout(() => {
                alert('Logs exported successfully!');
                modal.style.display = 'none';
            }, 1000);
        });
    }

    // Initialize trip details viewers
    const viewTripButtons = document.querySelectorAll('.view-trip-btn');

    viewTripButtons.forEach(button => {
        button.addEventListener('click', function () {
            const tripId = this.getAttribute('data-trip');
            openTripDetailsModal(tripId);
        });
    });

    // Initialize student attendance viewers
    const viewAttendanceButtons = document.querySelectorAll('.view-attendance-btn');

    viewAttendanceButtons.forEach(button => {
        button.addEventListener('click', function () {
            const studentId = this.getAttribute('data-student');
            openStudentAttendanceModal(studentId);
        });
    });
}

/**
 * Open the send message modal
 * @param {Object} vehicle - Vehicle details object
 */
function openSendMessageModal(vehicle) {
    const modal = document.getElementById('send-message-modal');

    if (modal) {
        // Update modal with vehicle/driver info
        document.getElementById('message-driver-name').textContent = vehicle.driver;
        document.getElementById('message-vehicle-info').textContent = `${vehicle.name} (${vehicle.license})`;

        // Show the modal
        modal.style.display = 'flex';

        // Add event listener to send button
        const sendMessageBtn = document.getElementById('send-driver-message');
        if (sendMessageBtn) {
            sendMessageBtn.addEventListener('click', function () {
                const messageContent = document.getElementById('message-content').value;

                if (messageContent.trim() === '') {
                    alert('Please enter a message to send.');
                    return;
                }

                // In a real implementation, this would send the message to the driver

                // Add message to history
                const messageHistory = document.querySelector('.message-history');
                if (messageHistory) {
                    const newMessage = document.createElement('div');
                    newMessage.className = 'message-item sent';
                    newMessage.innerHTML = `
                        <div class="message-content">${messageContent}</div>
                        <div class="message-time">Just now</div>
                    `;
                    messageHistory.appendChild(newMessage);
                    messageHistory.scrollTop = messageHistory.scrollHeight;
                }

                // Clear input
                document.getElementById('message-content').value = '';

                // Close modal after a delay
                setTimeout(() => {
                    modal.style.display = 'none';
                }, 1500);
            });
        }
    }
}

/**
 * Open the emergency alert modal
 * @param {Object} vehicle - Vehicle details object (optional)
 * @param {string} emergencyType - Type of emergency (optional)
 */
function openEmergencyAlertModal(vehicle, emergencyType) {
    const modal = document.getElementById('emergency-alert-modal');

    if (modal) {
        // Set emergency type if provided
        if (emergencyType) {
            const typeSelect = document.getElementById('emergency-type');
            if (typeSelect) {
                typeSelect.value = emergencyType;
                // Trigger change event to update form
                const event = new Event('change');
                typeSelect.dispatchEvent(event);
            }
        }

        // Set vehicle if provided
        if (vehicle) {
            const vehicleSelect = document.getElementById('affected-vehicle');
            if (vehicleSelect) {
                // Add option if it doesn't exist
                let optionExists = false;
                for (let i = 0; i < vehicleSelect.options.length; i++) {
                    if (vehicleSelect.options[i].value === vehicle.id) {
                        optionExists = true;
                        break;
                    }
                }

                if (!optionExists) {
                    const option = document.createElement('option');
                    option.value = vehicle.id;
                    option.textContent = `${vehicle.name} (${vehicle.license})`;
                    vehicleSelect.appendChild(option);
                }

                vehicleSelect.value = vehicle.id;
            }
        }

        // Show the modal
        modal.style.display = 'flex';

        // Add event listener to send button
        const sendAlertBtn = document.getElementById('send-emergency-alert');
        if (sendAlertBtn) {
            sendAlertBtn.addEventListener('click', function () {
                // Validate form
                const incidentLocation = document.getElementById('incident-location').value;
                const incidentDescription = document.getElementById('incident-description').value;

                if (incidentLocation.trim() === '' || incidentDescription.trim() === '') {
                    alert('Please fill in all required fields.');
                    return;
                }

                // In a real implementation, this would create and send the emergency alert

                // Close modal
                modal.style.display = 'none';

                // Show success message
                alert('Emergency alert sent successfully!');

                // Add to recent alerts list
                const alertsList = document.querySelector('.alerts-list');
                if (alertsList) {
                    const newAlert = document.createElement('div');
                    newAlert.className = 'alert-item';

                    const emergencyType = document.getElementById('emergency-type').value;
                    const vehicleSelect = document.getElementById('affected-vehicle');
                    const vehicleName = vehicleSelect.options[vehicleSelect.selectedIndex].textContent;

                    newAlert.innerHTML = `
                        <div class="alert-icon ${emergencyType}">
                            <i class="fas fa-${getEmergencyIcon(emergencyType)}"></i>
                        </div>
                        <div class="alert-details">
                            <div class="alert-title">${formatCamelCase(emergencyType)} - ${vehicleName}</div>
                            <div class="alert-description">${incidentDescription}</div>
                            <div class="alert-meta">
                                <span class="alert-time">Just now</span>
                                <span class="alert-status active">Active</span>
                            </div>
                        </div>
                    `;

                    // Add at the beginning
                    alertsList.insertBefore(newAlert, alertsList.firstChild);
                }
            });
        }
    }
}

/**
 * Get icon class for emergency type
 * @param {string} type - Emergency type
 * @return {string} - Icon class
 */
function getEmergencyIcon(type) {
    switch (type) {
        case 'breakdown':
            return 'car-crash';
        case 'traffic':
            return 'traffic-light';
        case 'medical':
            return 'heartbeat';
        case 'diversion':
            return 'random';
        default:
            return 'exclamation-triangle';
    }
}

/**
 * Open the trip details modal
 * @param {string} tripId - ID of the trip to show details for
 */
function openTripDetailsModal(tripId) {
    const modal = document.getElementById('trip-details-modal');

    if (modal) {
        // In a real implementation, this would fetch trip details from an API

        // Show the modal
        modal.style.display = 'flex';
    }
}

/**
 * Open the student attendance modal
 * @param {string} studentId - ID of the student to show attendance for
 */
function openStudentAttendanceModal(studentId) {
    const modal = document.getElementById('student-attendance-modal');

    if (modal) {
        // In a real implementation, this would fetch student attendance data from an API

        // Show the modal
        modal.style.display = 'flex';
    }
}

/**
 * Open the export logs modal
 */
function openExportLogsModal() {
    const modal = document.getElementById('export-logs-modal');

    if (modal) {
        // Set default date to today
        const today = new Date();
        document.getElementById('export-start-date').value = formatDate(today);
        document.getElementById('export-end-date').value = formatDate(today);

        // Show the modal
        modal.style.display = 'flex';
    }
}

/**
 * Populate student manifest with sample data
 */
function populateStudentManifest() {
    const manifestList = document.getElementById('manifest-list');

    if (!manifestList) return;

    // Sample student data
    const students = [
        { name: 'Emily Mwangi', status: 'boarded', location: 'CBD Central Station' },
        { name: 'John Wangari', status: 'boarded', location: 'CBD Central Station' },
        { name: 'Michael Odhiambo', status: 'boarded', location: 'CBD Central Station' },
        { name: 'Sarah Njoroge', status: 'boarded', location: 'CBD Central Station' },
        { name: 'David Kamau', status: 'boarded', location: 'Ngong Road Junction' },
        { name: 'Grace Akinyi', status: 'boarded', location: 'Ngong Road Junction' },
        { name: 'Peter Muthoni', status: 'boarded', location: 'Ngong Road Junction' },
        { name: 'Faith Wambui', status: 'boarded', location: 'Ngong Road Junction' },
        { name: 'Joseph Kimani', status: 'pending', location: 'Westlands Stage' },
        { name: 'Mary Waithaka', status: 'pending', location: 'Westlands Stage' },
        { name: 'Daniel Gitau', status: 'pending', location: 'Westlands Stage' },
        { name: 'Nancy Adhiambo', status: 'pending', location: 'Westlands Stage' },
        { name: 'Samuel Maina', status: 'absent', location: 'Westlands Stage' },
        { name: 'Elizabeth Njeri', status: 'absent', location: 'Westlands Stage' }
    ];

    // Generate HTML for each student
    let manifestHtml = '';
    students.forEach(student => {
        manifestHtml += `
            <div class="manifest-item">
                <div class="student-name">${student.name}</div>
                <div class="student-status ${student.status}">${formatStudentStatus(student.status)}</div>
                <div class="student-location">${student.location}</div>
            </div>
        `;
    });

    manifestList.innerHTML = manifestHtml;
}

/**
 * Format student status for display
 * @param {string} status - Status code
 * @return {string} - Formatted status
 */
function formatStudentStatus(status) {
    switch (status) {
        case 'boarded':
            return 'Boarded';
        case 'pending':
            return 'Pending';
        case 'absent':
            return 'Absent';
        default:
            return status;
    }
}

/**
 * Populate trip timeline with sample data
 */
function populateTripTimeline() {
    const timeline = document.querySelector('.timeline');

    if (!timeline) return;

    // Sample timeline data
    const events = [
        { time: '07:00 AM', title: 'Trip Started', description: 'Bus departed from CBD Central Station', status: 'completed' },
        { time: '07:25 AM', title: 'Arrived at Ngong Road Junction', description: 'Picked up 6 students', status: 'completed' },
        { time: '07:50 AM', title: 'Arrived at Westlands Stage', description: 'Currently loading students', status: 'current' },
        { time: '08:30 AM', title: 'Arrival at School', description: 'Estimated arrival at City Primary School', status: 'pending' }
    ];

    // Generate HTML for each event
    let timelineHtml = '';
    events.forEach(event => {
        timelineHtml += `
            <div class="timeline-item">
                <div class="timeline-dot ${event.status}"></div>
                <div class="timeline-content">
                    <div class="timeline-time">${event.time}</div>
                    <div class="timeline-title">${event.title}</div>
                    <div class="timeline-description">${event.description}</div>
                </div>
            </div>
        `;
    });

    timeline.innerHTML = timelineHtml;
}

/**
 * Populate logs data with sample data
 */
function populateLogsData() {
    // Populate trip logs
    const tripLogsBody = document.getElementById('trip-logs-body');

    if (tripLogsBody) {
        // Sample trip logs
        const tripLogs = [
            { trip: 'Morning Pickup', vehicle: 'Bus A1', driver: 'John Mbugua', scheduled: '07:00 AM', actual: '07:05 AM', status: 'Completed', students: '24/30' },
            { trip: 'School Arrival', vehicle: 'Bus A1', driver: 'John Mbugua', scheduled: '08:30 AM', actual: '08:40 AM', status: 'Completed', students: '24/30' },
            { trip: 'Morning Pickup', vehicle: 'Bus A2', driver: 'James Odhiambo', scheduled: '07:00 AM', actual: '07:10 AM', status: 'Completed', students: '28/30' },
            { trip: 'School Arrival', vehicle: 'Bus A2', driver: 'James Odhiambo', scheduled: '08:30 AM', actual: '08:45 AM', status: 'Completed', students: '28/30' },
            { trip: 'Morning Pickup', vehicle: 'Bus B3', driver: 'Sarah Mwangi', scheduled: '06:45 AM', actual: '06:50 AM', status: 'En Route', students: '22/35' },
            { trip: 'Morning Pickup', vehicle: 'Bus B4', driver: 'Peter Wanjiku', scheduled: '06:45 AM', actual: '06:45 AM', status: 'En Route', students: '32/35' },
            { trip: 'Afternoon Departure', vehicle: 'Bus D8', driver: 'Janet Njeri', scheduled: '04:00 PM', actual: '-', status: 'Scheduled', students: '0/30' },
            { trip: 'Home Drop-off', vehicle: 'Bus D8', driver: 'Janet Njeri', scheduled: '05:30 PM', actual: '-', status: 'Scheduled', students: '0/30' }
        ];

        // Generate HTML for each trip log
        let tripLogsHtml = '';
        tripLogs.forEach(log => {
            const statusClass = getStatusClass(log.status);

            tripLogsHtml += `
                <tr>
                    <td>${log.trip}</td>
                    <td>${log.vehicle}</td>
                    <td>${log.driver}</td>
                    <td>${log.scheduled}</td>
                    <td>${log.actual}</td>
                    <td><span class="status-badge ${statusClass}">${log.status}</span></td>
                    <td>${log.students}</td>
                    <td>
                        <div class="table-actions">
                            <button class="table-action-btn view-trip-btn" title="View Details" data-trip="1">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="table-action-btn" title="Export Details">
                                <i class="fas fa-download"></i>
                            </button>
                            <button class="table-action-btn" title="More Options">
                                <i class="fas fa-ellipsis-v"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        });

        tripLogsBody.innerHTML = tripLogsHtml;
    }

    // Populate attendance logs
    const attendanceLogsBody = document.getElementById('attendance-logs-body');

    if (attendanceLogsBody) {
        // Sample attendance logs
        const attendanceLogs = [
            { student: 'Emily Mwangi', grade: 'Grade 5', route: 'Route B4', morning: 'Present', afternoon: 'Present', notification: 'N/A' },
            { student: 'John Wangari', grade: 'Grade 3', route: 'Route A1', morning: 'Present', afternoon: 'Present', notification: 'N/A' },
            { student: 'Michael Odhiambo', grade: 'Grade 4', route: 'Route A1', morning: 'Present', afternoon: 'Present', notification: 'N/A' },
            { student: 'Sarah Njoroge', grade: 'Grade 6', route: 'Route A1', morning: 'Present', afternoon: 'Present', notification: 'N/A' },
            { student: 'David Kamau', grade: 'Grade 5', route: 'Route A2', morning: 'Present', afternoon: 'Present', notification: 'N/A' },
            { student: 'Grace Akinyi', grade: 'Grade 2', route: 'Route A2', morning: 'Present', afternoon: 'Present', notification: 'N/A' },
            { student: 'Samuel Maina', grade: 'Grade 4', route: 'Route B4', morning: 'Absent', afternoon: 'Absent', notification: 'Parent Notified' },
            { student: 'Elizabeth Njeri', grade: 'Grade 3', route: 'Route B4', morning: 'Absent', afternoon: 'Absent', notification: 'Parent Notified' }
        ];

        // Generate HTML for each attendance log
        let attendanceLogsHtml = '';
        attendanceLogs.forEach(log => {
            const morningClass = getAttendanceClass(log.morning);
            const afternoonClass = getAttendanceClass(log.afternoon);

            attendanceLogsHtml += `
                <tr>
                    <td>${log.student}</td>
                    <td>${log.grade}</td>
                    <td>${log.route}</td>
                    <td><span class="status-badge ${morningClass}">${log.morning}</span></td>
                    <td><span class="status-badge ${afternoonClass}">${log.afternoon}</span></td>
                    <td>${log.notification}</td>
                    <td>
                        <div class="table-actions">
                            <button class="table-action-btn view-attendance-btn" title="View Attendance" data-student="1">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="table-action-btn" title="Contact Parent">
                                <i class="fas fa-phone-alt"></i>
                            </button>
                            <button class="table-action-btn" title="More Options">
                                <i class="fas fa-ellipsis-v"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        });

        attendanceLogsBody.innerHTML = attendanceLogsHtml;
    }

    // Populate punctuality logs
    const punctualityLogsBody = document.getElementById('punctuality-logs-body');

    if (punctualityLogsBody) {
        // Sample punctuality logs
        const punctualityLogs = [
            { route: 'Route A1', vehicle: 'Bus A1', trip: 'Morning Pickup', scheduled: '07:00 AM', actual: '07:05 AM', delay: '5 min', reason: 'Light traffic' },
            { route: 'Route A1', vehicle: 'Bus A1', trip: 'School Arrival', scheduled: '08:30 AM', actual: '08:40 AM', delay: '10 min', reason: 'Traffic at Ngong Road Junction' },
            { route: 'Route A2', vehicle: 'Bus A2', trip: 'Morning Pickup', scheduled: '07:00 AM', actual: '07:10 AM', delay: '10 min', reason: 'Mechanical check' },
            { route: 'Route A2', vehicle: 'Bus A2', trip: 'School Arrival', scheduled: '08:30 AM', actual: '08:45 AM', delay: '15 min', reason: 'Heavy traffic at Moi Avenue' },
            { route: 'Route B3', vehicle: 'Bus B3', trip: 'Morning Pickup', scheduled: '06:45 AM', actual: '06:50 AM', delay: '5 min', reason: 'Driver arrived late' },
            { route: 'Route B4', vehicle: 'Bus B4', trip: 'Morning Pickup', scheduled: '06:45 AM', actual: '06:45 AM', delay: '0 min', reason: 'N/A' },
            { route: 'Route C5', vehicle: 'Van C5', trip: 'Morning Pickup', scheduled: '07:15 AM', actual: '07:15 AM', delay: '0 min', reason: 'N/A' },
            { route: 'Route C6', vehicle: 'Van C6', trip: 'Morning Pickup', scheduled: '07:15 AM', actual: '07:25 AM', delay: '10 min', reason: 'Road construction' }
        ];

        // Generate HTML for each punctuality log
        let punctualityLogsHtml = '';
        punctualityLogs.forEach(log => {
            const delayClass = getDelayClass(log.delay);

            punctualityLogsHtml += `
                <tr>
                    <td>${log.route}</td>
                    <td>${log.vehicle}</td>
                    <td>${log.trip}</td>
                    <td>${log.scheduled}</td>
                    <td>${log.actual}</td>
                    <td><span class="delay-badge ${delayClass}">${log.delay}</span></td>
                    <td>${log.reason}</td>
                </tr>
            `;
        });

        punctualityLogsBody.innerHTML = punctualityLogsHtml;
    }
}

/**
 * Get CSS class for trip status
 * @param {string} status - Trip status
 * @return {string} - CSS class name
 */
function getStatusClass(status) {
    switch (status) {
        case 'Completed':
            return 'success';
        case 'En Route':
            return 'info';
        case 'Scheduled':
            return 'warning';
        case 'Delayed':
            return 'danger';
        default:
            return '';
    }
}

/**
 * Get CSS class for attendance status
 * @param {string} status - Attendance status
 * @return {string} - CSS class name
 */
function getAttendanceClass(status) {
    switch (status) {
        case 'Present':
            return 'success';
        case 'Absent':
            return 'danger';
        case 'Late':
            return 'warning';
        case 'Excused':
            return 'info';
        default:
            return '';
    }
}

/**
 * Get CSS class for delay time
 * @param {string} delay - Delay time
 * @return {string} - CSS class name
 */
function getDelayClass(delay) {
    if (delay === '0 min' || delay === 'N/A') {
        return 'success';
    } else if (delay.startsWith('5') || delay.startsWith('1')) {
        return 'warning';
    } else {
        return 'danger';
    }
}

/**
 * Populate calendar data with sample data
 */
function populateCalendarData() {
    const calendarBody = document.getElementById('attendance-calendar');

    if (!calendarBody) return;

    // Generate days for March 2025 (first 20 days)
    const days = [];
    for (let i = 1; i <= 20; i++) {
        // Skip weekends (assuming 1st is a Monday)
        if (i % 7 === 6 || i % 7 === 0) {
            continue;
        }

        // Determine status (just for demo purposes)
        let status = 'present';
        if (i === 8 || i === 15) {
            status = 'notified';
        }

        days.push({
            day: i,
            status: status
        });
    }

    // Create calendar cells
    let calendarHtml = '';
    days.forEach(day => {
        calendarHtml += `
            <div class="calendar-day ${day.status} ${day.day === 19 ? 'today' : ''}">
                <div class="day-number">${day.day}</div>
            </div>
        `;
    });

    calendarBody.innerHTML = calendarHtml;
}
