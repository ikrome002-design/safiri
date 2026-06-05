/**
 * Transport Tracking JavaScript
 * Safiri by Citrus
 */

// DOM Elements
const notificationToggle = document.getElementById('notification-toggle');
const notificationsPopup = document.getElementById('notifications-popup');
const profileToggle = document.getElementById('profile-toggle');
const profilePopup = document.getElementById('profile-popup');
const currentDateTimeElement = document.getElementById('current-date-time');
const zoomInButton = document.getElementById('zoom-in');
const zoomOutButton = document.getElementById('zoom-out');
const refreshLocationButton = document.getElementById('refresh-location');
const centerMapButton = document.getElementById('center-map');
const historyTabs = document.querySelectorAll('.history-tab');

// Map Variables
let map;
let busMarker;
let routePath;
let currentZoom = 15;
const busLocation = { lat: -1.2921, lng: 36.8219 }; // Example: Nairobi
const schoolLocation = { lat: -1.2999, lng: 36.8381 }; // Example
const homeLocation = { lat: -1.2891, lng: 36.8134 }; // Example
const routeCoordinates = [
    homeLocation,
    { lat: -1.2900, lng: 36.8150 },
    { lat: -1.2930, lng: 36.8180 },
    { lat: -1.2960, lng: 36.8250 },
    { lat: -1.2980, lng: 36.8300 },
    { lat: -1.2990, lng: 36.8350 },
    schoolLocation
];

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set current date and time
    updateDateTime();
    
    // Update date time every minute
    setInterval(updateDateTime, 60000);
    
    // Initialize event listeners
    initEventListeners();
    
    // Initialize history tabs
    initHistoryTabs();
    
    // Initialize charts when tab is active
    if (document.getElementById('weeklyTripsChart')) {
        initWeeklyChart();
    }
    
    if (document.getElementById('monthlyTripsChart')) {
        initMonthlyChart();
    }
});

// Initialize Map
function initMap() {
    map = new google.maps.Map(document.getElementById('tracking-map'), {
        center: busLocation,
        zoom: currentZoom,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
        zoomControl: false,
        styles: [
            {
                featureType: "poi",
                elementType: "labels",
                stylers: [{ visibility: "off" }]
            }
        ]
    });
    
    // Create bus marker
    busMarker = new google.maps.Marker({
        position: busLocation,
        map: map,
        icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#1A73E8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M6 17h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2z"></path>
                    <path d="M2 5h20"></path>
                    <path d="M2 19h20"></path>
                    <circle cx="8" cy="17" r="1"></circle>
                    <circle cx="16" cy="17" r="1"></circle>
                </svg>
            `),
            scaledSize: new google.maps.Size(36, 36),
            anchor: new google.maps.Point(18, 18)
        },
        title: "School Bus"
    });
    
    // Create home marker
    const homeMarker = new google.maps.Marker({
        position: homeLocation,
        map: map,
        icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#4CAF50" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
            `),
            scaledSize: new google.maps.Size(32, 32),
            anchor: new google.maps.Point(16, 16)
        },
        title: "Home"
    });
    
    // Create school marker
    const schoolMarker = new google.maps.Marker({
        position: schoolLocation,
        map: map,
        icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#FFC107" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M2 22v-4h4"></path>
                    <path d="M3.6 17.4L7 14"></path>
                    <path d="M4 10V4h16v6"></path>
                    <path d="M12 12v5"></path>
                    <path d="M12 12l-8 2"></path>
                    <path d="M12 12l8 2"></path>
                    <path d="M18 17.4l3.4 3.6"></path>
                    <path d="M18 22h4v-4"></path>
                </svg>
            `),
            scaledSize: new google.maps.Size(32, 32),
            anchor: new google.maps.Point(16, 16)
        },
        title: "School"
    });
    
    // Draw route path
    routePath = new google.maps.Polyline({
        path: routeCoordinates,
        geodesic: true,
        strokeColor: '#1A73E8',
        strokeOpacity: 0.8,
        strokeWeight: 3
    });
    
    routePath.setMap(map);
    
    // Simulate bus movement
    simulateBusMovement();
}

// Simulate bus movement along the route
function simulateBusMovement() {
    let step = 0;
    const numSteps = 50; // Total steps for animation
    const routeLength = routeCoordinates.length;
    
    // Define current position in the route (between 0 and 1)
    let routePosition = 0.35; // 35% of the way through the route
    
    const interval = setInterval(() => {
        step++;
        if (step > numSteps) {
            clearInterval(interval);
            return;
        }
        
        // Calculate the segment of the route
        const segmentIndex = Math.floor(routePosition * (routeLength - 1));
        const segmentPosition = (routePosition * (routeLength - 1)) % 1;
        
        // Interpolate position between points
        const start = routeCoordinates[segmentIndex];
        const end = routeCoordinates[segmentIndex + 1];
        
        const newPosition = {
            lat: start.lat + (end.lat - start.lat) * segmentPosition,
            lng: start.lng + (end.lng - start.lng) * segmentPosition
        };
        
        // Update marker position
        busMarker.setPosition(newPosition);
        
        // Increment route position
        routePosition += 0.01;
        if (routePosition > 1) {
            routePosition = 0;
        }
    }, 3000); // Update every 3 seconds
}

// Initialize event listeners
function initEventListeners() {
    // Notification toggle
    notificationToggle.addEventListener('click', function() {
        notificationsPopup.classList.toggle('show');
        profilePopup.classList.remove('show');
    });
    
    // Profile toggle
    profileToggle.addEventListener('click', function() {
        profilePopup.classList.toggle('show');
        notificationsPopup.classList.remove('show');
    });
    
    // Close popups when clicking outside
    document.addEventListener('click', function(event) {
        if (!notificationToggle.contains(event.target) && 
            !notificationsPopup.contains(event.target) &&
            !profileToggle.contains(event.target) && 
            !profilePopup.contains(event.target)) {
            notificationsPopup.classList.remove('show');
            profilePopup.classList.remove('show');
        }
    });
    
    // Map control buttons
    if (zoomInButton) {
        zoomInButton.addEventListener('click', function() {
            if (map) {
                currentZoom = Math.min(currentZoom + 1, 20);
                map.setZoom(currentZoom);
            }
        });
    }
    
    if (zoomOutButton) {
        zoomOutButton.addEventListener('click', function() {
            if (map) {
                currentZoom = Math.max(currentZoom - 1, 10);
                map.setZoom(currentZoom);
            }
        });
    }
    
    if (refreshLocationButton) {
        refreshLocationButton.addEventListener('click', function() {
            // Add refresh animation
            this.classList.add('rotating');
            
            // Simulate refreshing data
            setTimeout(() => {
                this.classList.remove('rotating');
                // Could update bus position here
            }, 1000);
        });
    }
    
    if (centerMapButton) {
        centerMapButton.addEventListener('click', function() {
            if (map && busMarker) {
                map.panTo(busMarker.getPosition());
            }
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
    currentDateTimeElement.textContent = now.toLocaleDateString('en-US', options);
}

// Initialize history tabs
function initHistoryTabs() {
    historyTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            historyTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Hide all tab content
            document.querySelectorAll('.history-tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Show selected tab content
            const tabId = tab.getAttribute('data-tab');
            document.getElementById(`${tabId}-content`).classList.add('active');
            
            // Initialize charts if needed
            if (tabId === 'week' && document.getElementById('weeklyTripsChart')) {
                initWeeklyChart();
            } else if (tabId === 'month' && document.getElementById('monthlyTripsChart')) {
                initMonthlyChart();
            }
        });
    });
}

// Initialize weekly trips chart
function initWeeklyChart() {
    const ctx = document.getElementById('weeklyTripsChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            datasets: [{
                label: 'Morning Trips',
                data: [1, 1, 1, 1, 0],
                backgroundColor: 'rgba(26, 115, 232, 0.7)',
                borderColor: 'rgba(26, 115, 232, 1)',
                borderWidth: 1
            }, {
                label: 'Afternoon Trips',
                data: [1, 1, 1, 1, 0],
                backgroundColor: 'rgba(76, 175, 80, 0.7)',
                borderColor: 'rgba(76, 175, 80, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 2,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

// Initialize monthly trips chart
function initMonthlyChart() {
    const ctx = document.getElementById('monthlyTripsChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Completed Trips',
                data: [10, 10, 10, 9],
                borderColor: 'rgba(76, 175, 80, 1)',
                backgroundColor: 'rgba(76, 175, 80, 0.1)',
                fill: true,
                tension: 0.4
            }, {
                label: 'Scheduled Trips',
                data: [10, 10, 10, 12],
                borderColor: 'rgba(26, 115, 232, 1)',
                borderDash: [5, 5],
                backgroundColor: 'transparent',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 2
                    }
                }
            }
        }
    });
}

// Add CSS class for refresh animation
const style = document.createElement('style');
style.textContent = `
    .rotating {
        animation: rotate 1s linear;
    }
    
    @keyframes rotate {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);