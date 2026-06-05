// Reports & Analytics JavaScript
// Safiri by Citrus

document.addEventListener('DOMContentLoaded', function() {
    // Initialize components
    initDateTime();
    initUserInteractions();
    initCharts();
    initFilters();
    initModals();
    initRatingSystem();
    initTabSwitching();
    initExportOptions();
});

// =====================
// Date & Time Functions
// =====================
function initDateTime() {
    // Update current date and time
    updateDateTime();
    // Update every minute
    setInterval(updateDateTime, 60000);
}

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
    const formattedDate = now.toLocaleDateString('en-US', options);
    document.getElementById('currentDateTime').textContent = formattedDate;
}

// ==============================
// User Interactions & Navigation
// ==============================
function initUserInteractions() {
    // Profile popup toggle
    const userProfile = document.getElementById('userProfile');
    const profilePopup = document.getElementById('profilePopup');
    
    if (userProfile && profilePopup) {
        userProfile.addEventListener('click', function(e) {
            e.stopPropagation();
            profilePopup.classList.toggle('show');
            
            // Hide notifications popup if open
            if (notificationsPopup.classList.contains('show')) {
                notificationsPopup.classList.remove('show');
            }
        });
    }
    
    // Notifications popup toggle
    const notificationIcon = document.getElementById('notificationIcon');
    const notificationsPopup = document.getElementById('notificationsPopup');
    
    if (notificationIcon && notificationsPopup) {
        notificationIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            notificationsPopup.classList.toggle('show');
            
            // Hide profile popup if open
            if (profilePopup.classList.contains('show')) {
                profilePopup.classList.remove('show');
            }
        });
    }
    
    // Close popups when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('#profilePopup') && !e.target.closest('#userProfile')) {
            if (profilePopup.classList.contains('show')) {
                profilePopup.classList.remove('show');
            }
        }
        
        if (!e.target.closest('#notificationsPopup') && !e.target.closest('#notificationIcon')) {
            if (notificationsPopup.classList.contains('show')) {
                notificationsPopup.classList.remove('show');
            }
        }
    });
    
    // Handle notification item clicks
    const notificationItems = document.querySelectorAll('.notification-item');
    notificationItems.forEach(item => {
        item.addEventListener('click', function() {
            // Mark as read (remove unread class)
            this.classList.remove('unread');
            
            // Update notification count
            updateNotificationCount();
            
            // Here you would typically navigate to the related content
            // For demo purposes, we'll just close the popup
            notificationsPopup.classList.remove('show');
        });
    });

    // History visualization view switching
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const viewType = this.getAttribute('data-view');
            switchView(viewType, this);
        });
    });
}

function updateNotificationCount() {
    const unreadCount = document.querySelectorAll('.notification-item.unread').length;
    const badge = document.querySelector('.notification-badge');
    
    if (badge) {
        if (unreadCount > 0) {
            badge.textContent = unreadCount;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    }
}

function switchView(viewType, buttonElement) {
    // Hide all views
    const views = document.querySelectorAll('.visualization-view');
    views.forEach(view => {
        view.style.display = 'none';
    });
    
    // Show selected view
    const selectedView = document.getElementById(viewType + 'View');
    if (selectedView) {
        selectedView.style.display = 'block';
    }
    
    // Update button active states
    const buttons = buttonElement.parentElement.querySelectorAll('.view-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });
    buttonElement.classList.add('active');
    
    // Reinitialize charts for the active view
    if (viewType === 'timeline') {
        initTimelineChart();
    } else if (viewType === 'calendar') {
        initCalendarChart();
    } else if (viewType === 'map') {
        initRouteMap();
    }
}

// ======================
// Tab Switching Functions
// ======================
function initTabSwitching() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            switchTab(tabId, this);
        });
    });
}

function switchTab(tabId, buttonElement) {
    // Get parent container
    const tabContainer = buttonElement.closest('.section-card');
    
    // Hide all tab contents
    const tabContents = tabContainer.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
    });
    
    // Show selected tab content
    const selectedTab = document.getElementById(tabId);
    if (selectedTab) {
        selectedTab.classList.add('active');
        
        // Load content for monthly report and improvement plan tabs (demo only)
        if (tabId === 'monthlyReportTab' && selectedTab.innerHTML.trim() === '') {
            loadMonthlyReportContent(selectedTab);
        } else if (tabId === 'improvementPlanTab' && selectedTab.innerHTML.trim() === '') {
            loadImprovementPlanContent(selectedTab);
        } else if (tabId === 'pastDriversTab' && selectedTab.innerHTML.trim() === '') {
            loadPastDriversContent(selectedTab);
        }
    }
    
    // Update button active states
    const buttons = buttonElement.parentElement.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });
    buttonElement.classList.add('active');
}

function loadMonthlyReportContent(container) {
    // Create monthly report content
    const reportHTML = `
        <div class="report-summary">
            <div class="report-header">
                <h4>Monthly Safety Report</h4>
                <span class="report-date">March 2025</span>
            </div>
            <div class="report-content">
                <p>This monthly safety report provides a comprehensive overview of all transport operations for Green Valley Academy during March 2025.</p>
                
                <div class="monthly-stats">
                    <div class="stat-group">
                        <h5>Safety Metrics</h5>
                        <ul class="stat-list">
                            <li>
                                <span class="stat-label">Safety Compliance Rating:</span>
                                <span class="stat-value">98.5%</span>
                            </li>
                            <li>
                                <span class="stat-label">Vehicle Inspections Completed:</span>
                                <span class="stat-value">100%</span>
                            </li>
                            <li>
                                <span class="stat-label">Driver Training Compliance:</span>
                                <span class="stat-value">100%</span>
                            </li>
                            <li>
                                <span class="stat-label">Safety Incidents:</span>
                                <span class="stat-value">2 minor</span>
                            </li>
                        </ul>
                    </div>
                    
                    <div class="stat-group">
                        <h5>Operational Statistics</h5>
                        <ul class="stat-list">
                            <li>
                                <span class="stat-label">Total Routes Operated:</span>
                                <span class="stat-value">12</span>
                            </li>
                            <li>
                                <span class="stat-label">Total Distance Covered:</span>
                                <span class="stat-value">8,625 km</span>
                            </li>
                            <li>
                                <span class="stat-label">Average On-Time Performance:</span>
                                <span class="stat-value">96.3%</span>
                            </li>
                            <li>
                                <span class="stat-label">Weather-Related Delays:</span>
                                <span class="stat-value">3 instances</span>
                            </li>
                        </ul>
                    </div>
                </div>
                
                <h5>Safety Highlights</h5>
                <ul class="highlight-list">
                    <li>Successfully completed quarterly emergency evacuation drills on all buses.</li>
                    <li>All drivers completed refresher training on adverse weather driving procedures.</li>
                    <li>Implemented enhanced pre-trip inspection procedures for all vehicles.</li>
                    <li>Conducted safety awareness workshop for all students.</li>
                </ul>
            </div>
        </div>
    `;
    
    // Set content to container
    container.innerHTML = reportHTML;
}

function loadImprovementPlanContent(container) {
    // Create improvement plan content
    const planHTML = `
        <div class="improvement-plan">
            <div class="plan-header">
                <h4>Transport Safety Improvement Plan</h4>
                <span class="plan-date">2025-2026 School Year</span>
            </div>
            
            <div class="plan-content">
                <p>Green Valley Academy is committed to continuously improving the safety and efficiency of our student transportation system. The following improvement initiatives are planned for the upcoming period.</p>
                
                <div class="plan-timeline">
                    <div class="timeline-item">
                        <div class="timeline-date">April 2025</div>
                        <div class="timeline-content">
                            <h5>Driver Safety Technology Upgrade</h5>
                            <p>Installing advanced driver assistance systems in all transportation vehicles, including lane departure warnings, collision avoidance, and enhanced monitoring systems.</p>
                            <div class="timeline-status">
                                <span class="status-badge scheduled">Scheduled</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="timeline-item">
                        <div class="timeline-date">May 2025</div>
                        <div class="timeline-content">
                            <h5>Fleet Renewal Program</h5>
                            <p>Replacement of 5 older buses with new models featuring enhanced safety features, improved fuel efficiency, and reduced emissions.</p>
                            <div class="timeline-status">
                                <span class="status-badge planned">Planned</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="timeline-item">
                        <div class="timeline-date">June 2025</div>
                        <div class="timeline-content">
                            <h5>Enhanced Driver Training Program</h5>
                            <p>Implementation of comprehensive defensive driving course and emergency response training for all drivers before the new academic year.</p>
                            <div class="timeline-status">
                                <span class="status-badge planned">Planned</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="timeline-item">
                        <div class="timeline-date">Aug 2025</div>
                        <div class="timeline-content">
                            <h5>Route Optimization Initiative</h5>
                            <p>Complete review and optimization of all routes to reduce travel time, improve punctuality, and enhance overall efficiency.</p>
                            <div class="timeline-status">
                                <span class="status-badge planned">Planned</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Set content to container
    container.innerHTML = planHTML;
}

function loadPastDriversContent(container) {
    // Create past drivers content
    const driversHTML = `
        <div class="drivers-grid">
            <div class="driver-card">
                <div class="driver-image">
                    <img src="C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Technical Writings\\Images\\Icons\\icons8-profile-picture-150.png" alt="Michael Johnson">
                </div>
                <div class="driver-info">
                    <h4>Michael Johnson</h4>
                    <div class="driver-details">
                        <div class="driver-routes">North Route #301 (Former)</div>
                        <div class="driver-experience">Worked from 2022-2024</div>
                    </div>
                    <div class="driver-rating">
                        <div class="rating-stars">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="far fa-star"></i>
                        </div>
                        <div class="rating-value">4.0</div>
                    </div>
                    <div class="rating-categories">
                        <div class="category-item">
                            <span class="category-label">Punctuality</span>
                            <div class="category-bar">
                                <div class="category-fill" style="width: 80%"></div>
                            </div>
                            <span class="category-value">4.0</span>
                        </div>
                        <div class="category-item">
                            <span class="category-label">Safety</span>
                            <div class="category-bar">
                                <div class="category-fill" style="width: 86%"></div>
                            </div>
                            <span class="category-value">4.3</span>
                        </div>
                        <div class="category-item">
                            <span class="category-label">Professionalism</span>
                            <div class="category-bar">
                                <div class="category-fill" style="width: 74%"></div>
                            </div>
                            <span class="category-value">3.7</span>
                        </div>
                    </div>
                    <div class="former-driver-note">
                        No longer with Safiri by Citrus
                    </div>
                </div>
            </div>
            
            <div class="driver-card">
                <div class="driver-image">
                    <img src="C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Technical Writings\\Images\\Icons\\icons8-profile-picture-150.png" alt="Diana Williams">
                </div>
                <div class="driver-info">
                    <h4>Diana Williams</h4>
                    <div class="driver-details">
                        <div class="driver-routes">South Route #403 (Former)</div>
                        <div class="driver-experience">Worked from 2023-2024</div>
                    </div>
                    <div class="driver-rating">
                        <div class="rating-stars">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star-half-alt"></i>
                        </div>
                        <div class="rating-value">4.5</div>
                    </div>
                    <div class="rating-categories">
                        <div class="category-item">
                            <span class="category-label">Punctuality</span>
                            <div class="category-bar">
                                <div class="category-fill" style="width: 88%"></div>
                            </div>
                            <span class="category-value">4.4</span>
                        </div>
                        <div class="category-item">
                            <span class="category-label">Safety</span>
                            <div class="category-bar">
                                <div class="category-fill" style="width: 92%"></div>
                            </div>
                            <span class="category-value">4.6</span>
                        </div>
                        <div class="category-item">
                            <span class="category-label">Professionalism</span>
                            <div class="category-bar">
                                <div class="category-fill" style="width: 90%"></div>
                            </div>
                            <span class="category-value">4.5</span>
                        </div>
                    </div>
                    <div class="former-driver-note">
                        No longer with Safiri by Citrus
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Set content to container
    container.innerHTML = driversHTML;
}

// =================
// Chart Initializers
// =================
function initCharts() {
    initTimelineChart();
    initAttendanceChart();
    initComparisonChart();
    
    // These will be initialized when their tabs are activated
    // initCalendarChart();
    // initRouteMap();
}

function initTimelineChart() {
    const container = document.getElementById('timelineChart');
    if (!container) return;
    
    // Clear any existing content
    container.innerHTML = '';
    
    // Create timeline chart (for demo using a simple HTML structure)
    const timelineHTML = `
        <div class="timeline-chart">
            <div class="chart-legend">
                <div class="legend-item">
                    <span class="legend-color" style="background-color: var(--primary-color);"></span>
                    <span class="legend-label">Morning Pickup</span>
                </div>
                <div class="legend-item">
                    <span class="legend-color" style="background-color: var(--accent-color);"></span>
                    <span class="legend-label">Afternoon Drop-off</span>
                </div>
                <div class="legend-item">
                    <span class="legend-color" style="background-color: var(--secondary-color);"></span>
                    <span class="legend-label">Special Trips</span>
                </div>
            </div>
            <div class="timeline-wrapper">
                <!-- Timeline days -->
                <div class="timeline-days">
                    <div class="timeline-day">Mon</div>
                    <div class="timeline-day">Tue</div>
                    <div class="timeline-day">Wed</div>
                    <div class="timeline-day">Thu</div>
                    <div class="timeline-day">Fri</div>
                    <div class="timeline-day weekend">Sat</div>
                    <div class="timeline-day weekend">Sun</div>
                </div>
                
                <!-- Timeline grid -->
                <div class="timeline-grid">
                    <div class="timeline-row">
                        <div class="timeline-cell">
                            <div class="timeline-event pickup">
                                <div class="event-time">7:45 AM</div>
                                <div class="event-title">Morning Pickup</div>
                            </div>
                            <div class="timeline-event dropoff">
                                <div class="event-time">4:00 PM</div>
                                <div class="event-title">Afternoon Drop-off</div>
                            </div>
                        </div>
                        <div class="timeline-cell">
                            <div class="timeline-event pickup">
                                <div class="event-time">7:45 AM</div>
                                <div class="event-title">Morning Pickup</div>
                            </div>
                            <div class="timeline-event dropoff">
                                <div class="event-time">4:00 PM</div>
                                <div class="event-title">Afternoon Drop-off</div>
                            </div>
                        </div>
                        <div class="timeline-cell">
                            <div class="timeline-event pickup">
                                <div class="event-time">7:45 AM</div>
                                <div class="event-title">Morning Pickup</div>
                            </div>
                            <div class="timeline-event dropoff">
                                <div class="event-time">4:00 PM</div>
                                <div class="event-title">Afternoon Drop-off</div>
                            </div>
                        </div>
                        <div class="timeline-cell">
                            <div class="timeline-event pickup">
                                <div class="event-time">7:45 AM</div>
                                <div class="event-title">Morning Pickup</div>
                            </div>
                            <div class="timeline-event dropoff">
                                <div class="event-time">4:00 PM</div>
                                <div class="event-title">Afternoon Drop-off</div>
                            </div>
                        </div>
                        <div class="timeline-cell">
                            <div class="timeline-event pickup">
                                <div class="event-time">7:45 AM</div>
                                <div class="event-title">Morning Pickup</div>
                            </div>
                            <div class="timeline-event dropoff">
                                <div class="event-time">4:00 PM</div>
                                <div class="event-title">Afternoon Drop-off</div>
                            </div>
                        </div>
                        <div class="timeline-cell weekend">
                            <div class="timeline-event special">
                                <div class="event-time">10:00 AM</div>
                                <div class="event-title">Field Trip</div>
                            </div>
                        </div>
                        <div class="timeline-cell weekend"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    container.innerHTML = timelineHTML;
    
    // Add event listeners to timeline events for details
    const timelineEvents = container.querySelectorAll('.timeline-event');
    timelineEvents.forEach(event => {
        event.addEventListener('click', function() {
            showRideDetails(this.getAttribute('data-ride-id') || 'demo-ride');
        });
    });
}

function initCalendarChart() {
    const container = document.getElementById('calendarChart');
    if (!container) return;
    
    // Clear any existing content
    container.innerHTML = '';
    
    // Create a simple calendar view
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    
    const calendarHTML = generateCalendarHTML(currentMonth, currentYear);
    container.innerHTML = calendarHTML;
    
    // Add event listeners to calendar dates with events
    const calendarEvents = container.querySelectorAll('.calendar-event');
    calendarEvents.forEach(event => {
        event.addEventListener('click', function() {
            showRideDetails(this.getAttribute('data-ride-id') || 'demo-ride');
        });
    });
}

function generateCalendarHTML(month, year) {
    const monthNames = ["January", "February", "March", "April", "May", "June",
                        "July", "August", "September", "October", "November", "December"];
    
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    
    let html = `
        <div class="calendar">
            <div class="calendar-header">
                <button class="calendar-nav prev-month">&laquo;</button>
                <h4>${monthNames[month]} ${year}</h4>
                <button class="calendar-nav next-month">&raquo;</button>
            </div>
            <div class="calendar-grid">
                <div class="calendar-day-header">Sun</div>
                <div class="calendar-day-header">Mon</div>
                <div class="calendar-day-header">Tue</div>
                <div class="calendar-day-header">Wed</div>
                <div class="calendar-day-header">Thu</div>
                <div class="calendar-day-header">Fri</div>
                <div class="calendar-day-header">Sat</div>
    `;
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
        html += `<div class="calendar-day empty"></div>`;
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const currentDay = new Date();
        const isToday = day === currentDay.getDate() && 
                        month === currentDay.getMonth() && 
                        year === currentDay.getFullYear();
        
        // Add some example events
        let eventsHTML = '';
        if (day % 5 === 0) {
            eventsHTML = `
                <div class="calendar-event pickup" data-ride-id="cal-${day}-1">
                    <span class="event-dot"></span> Morning Pickup
                </div>
                <div class="calendar-event dropoff" data-ride-id="cal-${day}-2">
                    <span class="event-dot"></span> Afternoon Drop-off
                </div>
            `;
        } else if (day % 7 === 0) {
            eventsHTML = `
                <div class="calendar-event special" data-ride-id="cal-${day}-3">
                    <span class="event-dot"></span> Special Trip
                </div>
            `;
        } else if (day % 2 === 0) {
            eventsHTML = `
                <div class="calendar-event pickup" data-ride-id="cal-${day}-1">
                    <span class="event-dot"></span> Morning Pickup
                </div>
                <div class="calendar-event dropoff" data-ride-id="cal-${day}-2">
                    <span class="event-dot"></span> Afternoon Drop-off
                </div>
            `;
        }
        
        html += `
            <div class="calendar-day ${isToday ? 'today' : ''}">
                <div class="day-number">${day}</div>
                <div class="day-events">
                    ${eventsHTML}
                </div>
            </div>
        `;
    }
    
    html += `
            </div>
        </div>
    `;
    
    return html;
}

function initRouteMap() {
    const container = document.getElementById('routeMap');
    if (!container) return;
    
    // Clear any existing content
    container.innerHTML = '';
    
    // For demonstration, create a simple route map visualization
    const mapHTML = `
        <div class="route-map-container">
            <div class="map-controls">
                <button class="map-control-btn zoom-in"><i class="fas fa-plus"></i></button>
                <button class="map-control-btn zoom-out"><i class="fas fa-minus"></i></button>
                <button class="map-control-btn reset-view"><i class="fas fa-home"></i></button>
            </div>
            <div class="map-legend">
                <div class="legend-item">
                    <span class="legend-marker home"></span>
                    <span class="legend-label">Home</span>
                </div>
                <div class="legend-item">
                    <span class="legend-marker school"></span>
                    <span class="legend-label">School</span>
                </div>
                <div class="legend-item">
                    <span class="legend-marker route"></span>
                    <span class="legend-label">Route</span>
                </div>
                <div class="legend-item">
                    <span class="legend-marker stop"></span>
                    <span class="legend-label">Bus Stop</span>
                </div>
            </div>
            <div class="route-map">
                <!-- This would be replaced with an actual map implementation -->
                <div class="map-placeholder">
                    <div class="route-visualization">
                        <div class="map-marker home" style="top: 60%; left: 20%;" data-label="Home"></div>
                        <div class="map-marker school" style="top: 30%; left: 70%;" data-label="Green Valley Academy"></div>
                        <div class="map-marker stop" style="top: 55%; left: 35%;" data-label="Stop #1"></div>
                        <div class="map-marker stop" style="top: 40%; left: 50%;" data-label="Stop #2"></div>
                        
                        <svg class="route-path" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                            <path d="M20,60 C30,55 35,55 35,55 L50,40 L70,30" stroke="#1A73E8" stroke-width="3" fill="none" stroke-dasharray="5,3" />
                        </svg>
                    </div>
                    <div class="map-info-overlay">
                        <h4>Route #103 - East Route</h4>
                        <p>Distance: 4.5 km</p>
                        <p>Estimated Time: 25 minutes</p>
                        <p>Driver: David Smith</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    container.innerHTML = mapHTML;
    
    // Add interactivity to the map markers
    const mapMarkers = container.querySelectorAll('.map-marker');
    mapMarkers.forEach(marker => {
        marker.addEventListener('mouseover', function() {
            const label = this.getAttribute('data-label');
            showMapTooltip(this, label);
        });
        
        marker.addEventListener('mouseout', function() {
            hideMapTooltip();
        });
    });
    
    // Map control buttons functionality
    const zoomInBtn = container.querySelector('.zoom-in');
    const zoomOutBtn = container.querySelector('.zoom-out');
    const resetBtn = container.querySelector('.reset-view');
    
    if (zoomInBtn && zoomOutBtn && resetBtn) {
        let zoomLevel = 1;
        const mapElement = container.querySelector('.route-visualization');
        
        zoomInBtn.addEventListener('click', function() {
            zoomLevel += 0.1;
            if (zoomLevel > 2) zoomLevel = 2;
            mapElement.style.transform = `scale(${zoomLevel})`;
        });
        
        zoomOutBtn.addEventListener('click', function() {
            zoomLevel -= 0.1;
            if (zoomLevel < 0.5) zoomLevel = 0.5;
            mapElement.style.transform = `scale(${zoomLevel})`;
        });
        
        resetBtn.addEventListener('click', function() {
            zoomLevel = 1;
            mapElement.style.transform = `scale(${zoomLevel})`;
            mapElement.style.transformOrigin = 'center center';
        });
        
        // Allow panning the map
        let isDragging = false;
        let startX, startY, startLeft, startTop;
        
        mapElement.addEventListener('mousedown', function(e) {
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            startLeft = parseInt(window.getComputedStyle(mapElement).left) || 0;
            startTop = parseInt(window.getComputedStyle(mapElement).top) || 0;
            mapElement.style.cursor = 'grabbing';
        });
        
        document.addEventListener('mousemove', function(e) {
            if (!isDragging) return;
            
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            
            mapElement.style.left = `${startLeft + dx}px`;
            mapElement.style.top = `${startTop + dy}px`;
        });
        
        document.addEventListener('mouseup', function() {
            isDragging = false;
            mapElement.style.cursor = 'grab';
        });
    }
}

function showMapTooltip(element, text) {
    // Remove any existing tooltip
    hideMapTooltip();
    
    // Create tooltip element
    const tooltip = document.createElement('div');
    tooltip.className = 'map-tooltip';
    tooltip.textContent = text;
    
    // Position tooltip above the marker
    const rect = element.getBoundingClientRect();
    tooltip.style.top = `${rect.top - 30}px`;
    tooltip.style.left = `${rect.left + (rect.width / 2)}px`;
    
    // Add to document
    document.body.appendChild(tooltip);
}

function hideMapTooltip() {
    const existingTooltip = document.querySelector('.map-tooltip');
    if (existingTooltip) {
        existingTooltip.remove();
    }
}

function initAttendanceChart() {
    const container = document.getElementById('attendanceChart');
    if (!container) return;
    
    // Clear any existing content
    container.innerHTML = '';
    
    // Create a simple attendance chart visualization
    const chartHTML = `
        <div class="attendance-chart-container">
            <div class="chart-legend">
                <div class="legend-item">
                    <span class="legend-color" style="background-color: var(--success-color);"></span>
                    <span class="legend-label">Present</span>
                </div>
                <div class="legend-item">
                    <span class="legend-color" style="background-color: var(--danger-color);"></span>
                    <span class="legend-label">Absent</span>
                </div>
                <div class="legend-item">
                    <span class="legend-color" style="background-color: var(--warning-color);"></span>
                    <span class="legend-label">Late</span>
                </div>
            </div>
            <div class="chart-container">
                <div class="chart-labels">
                    <div class="chart-y-axis">
                        <div class="y-label">Status</div>
                    </div>
                    <div class="chart-x-axis">
                        <div class="x-label">Date (March 2025)</div>
                    </div>
                </div>
                <div class="chart-data">
                    <div class="x-ticks">
                        <div class="x-tick">1</div>
                        <div class="x-tick">2</div>
                        <div class="x-tick">3</div>
                        <div class="x-tick">4</div>
                        <div class="x-tick">5</div>
                        <div class="x-tick">6</div>
                        <div class="x-tick">7</div>
                        <div class="x-tick">8</div>
                        <div class="x-tick">9</div>
                        <div class="x-tick">10</div>
                        <div class="x-tick">11</div>
                        <div class="x-tick">12</div>
                        <div class="x-tick">13</div>
                        <div class="x-tick">14</div>
                        <div class="x-tick">15</div>
                    </div>
                    <div class="attendance-bars">
                        <div class="attendance-day">
                            <div class="attendance-bar present"></div>
                        </div>
                        <div class="attendance-day">
                            <div class="attendance-bar present"></div>
                        </div>
                        <div class="attendance-day">
                            <div class="attendance-bar late"></div>
                        </div>
                        <div class="attendance-day">
                            <div class="attendance-bar present"></div>
                        </div>
                        <div class="attendance-day">
                            <div class="attendance-bar present"></div>
                        </div>
                        <div class="attendance-day weekend">
                            <div class="attendance-bar"></div>
                        </div>
                        <div class="attendance-day weekend">
                            <div class="attendance-bar"></div>
                        </div>
                        <div class="attendance-day">
                            <div class="attendance-bar present"></div>
                        </div>
                        <div class="attendance-day">
                            <div class="attendance-bar present"></div>
                        </div>
                        <div class="attendance-day">
                            <div class="attendance-bar present"></div>
                        </div>
                        <div class="attendance-day">
                            <div class="attendance-bar absent"></div>
                        </div>
                        <div class="attendance-day">
                            <div class="attendance-bar present"></div>
                        </div>
                        <div class="attendance-day weekend">
                            <div class="attendance-bar"></div>
                        </div>
                        <div class="attendance-day weekend">
                            <div class="attendance-bar"></div>
                        </div>
                        <div class="attendance-day">
                            <div class="attendance-bar late"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    container.innerHTML = chartHTML;
}

function initComparisonChart() {
    const container = document.getElementById('comparisonChart');
    if (!container) return;
    
    // Clear any existing content
    container.innerHTML = '';
    
    // Create comparison chart visualization (demo only - would be generated based on selected students)
    const chartHTML = `
        <div class="comparison-chart-container">
            <div class="chart-header">
                <h4>Student Comparison</h4>
                <div class="chart-legend">
                    <div class="legend-item">
                        <span class="legend-color" style="background-color: #4285F4;"></span>
                        <span class="legend-label">Jane Doe</span>
                    </div>
                    <div class="legend-item">
                        <span class="legend-color" style="background-color: #34A853;"></span>
                        <span class="legend-label">John Doe Jr.</span>
                    </div>
                    <div class="legend-item">
                        <span class="legend-color" style="background-color: #FBBC05;"></span>
                        <span class="legend-label">Emma Doe</span>
                    </div>
                </div>
            </div>
            <div class="chart-grid">
                <div class="chart-category">
                    <div class="category-label">Trips Completed</div>
                    <div class="comparison-bars">
                        <div class="bar-group">
                            <div class="comp-bar" style="height: 80%; background-color: #4285F4;" data-value="40"></div>
                            <div class="comp-bar" style="height: 90%; background-color: #34A853;" data-value="42"></div>
                            <div class="comp-bar" style="height: 70%; background-color: #FBBC05;" data-value="35"></div>
                        </div>
                    </div>
                </div>
                <div class="chart-category">
                    <div class="category-label">Distance (km)</div>
                    <div class="comparison-bars">
                        <div class="bar-group">
                            <div class="comp-bar" style="height: 95%; background-color: #4285F4;" data-value="285"></div>
                            <div class="comp-bar" style="height: 90%; background-color: #34A853;" data-value="270"></div>
                            <div class="comp-bar" style="height: 100%; background-color: #FBBC05;" data-value="300"></div>
                        </div>
                    </div>
                </div>
                <div class="chart-category">
                    <div class="category-label">Avg. Trip Time (min)</div>
                    <div class="comparison-bars">
                        <div class="bar-group">
                            <div class="comp-bar" style="height: 95%; background-color: #4285F4;" data-value="28.5"></div>
                            <div class="comp-bar" style="height: 100%; background-color: #34A853;" data-value="30"></div>
                            <div class="comp-bar" style="height: 80%; background-color: #FBBC05;" data-value="24"></div>
                        </div>
                    </div>
                </div>
                <div class="chart-category">
                    <div class="category-label">Punctuality (%)</div>
                    <div class="comparison-bars">
                        <div class="bar-group">
                            <div class="comp-bar" style="height: 90%; background-color: #4285F4;" data-value="95"></div>
                            <div class="comp-bar" style="height: 95%; background-color: #34A853;" data-value="97"></div>
                            <div class="comp-bar" style="height: 100%; background-color: #FBBC05;" data-value="98"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    container.innerHTML = chartHTML;
    
    // Add value tooltips to bars
    const bars = container.querySelectorAll('.comp-bar');
    bars.forEach(bar => {
        bar.addEventListener('mouseover', function() {
            const value = this.getAttribute('data-value');
            showBarTooltip(this, value);
        });
        
        bar.addEventListener('mouseout', function() {
            hideBarTooltip();
        });
    });
}

function showBarTooltip(element, value) {
    // Remove any existing tooltip
    hideBarTooltip();
    
    // Create tooltip element
    const tooltip = document.createElement('div');
    tooltip.className = 'bar-tooltip';
    tooltip.textContent = value;
    
    // Position tooltip above the bar
    const rect = element.getBoundingClientRect();
    tooltip.style.top = `${rect.top - 25}px`;
    tooltip.style.left = `${rect.left + (rect.width / 2)}px`;
    
    // Add to document
    document.body.appendChild(tooltip);
}

function hideBarTooltip() {
    const existingTooltip = document.querySelector('.bar-tooltip');
    if (existingTooltip) {
        existingTooltip.remove();
    }
}

// =================
// Filter Functions
// =================

function applyTransportFilters() {
    // Get filter values
    const student = document.getElementById('studentSelect').value;
    const period = document.getElementById('timePeriod').value;
    
    // Get date range if custom period is selected
    let startDate = null;
    let endDate = null;
    
    if (period === 'custom') {
        startDate = document.getElementById('dateRangeStart').value;
        endDate = document.getElementById('dateRangeEnd').value;
    }
    
    // Show loading state
    const metricsContainer = document.querySelector('.metrics-grid');
    if (metricsContainer) {
        metricsContainer.classList.add('loading');
    }
    
    // Simulate API call with timeout
    setTimeout(() => {
        // Update metrics based on filters (demo only)
        updateMetricsForFilters(student, period, startDate, endDate);
        
        // Update visualizations
        initTimelineChart();
        
        // Remove loading state
        if (metricsContainer) {
            metricsContainer.classList.remove('loading');
        }
        
        // Show success notification
        showNotification('Filters applied successfully!', 'success');
    }, 800);
}

function resetTransportFilters() {
    // Reset select elements to default values
    document.getElementById('studentSelect').value = 'all';
    document.getElementById('timePeriod').value = 'monthly';
    
    // Hide date range
    const dateRangeGroup = document.getElementById('dateRangeGroup');
    if (dateRangeGroup) {
        dateRangeGroup.style.display = 'none';
    }
    
    // Reset date inputs
    const startDate = document.getElementById('dateRangeStart');
    const endDate = document.getElementById('dateRangeEnd');
    
    if (startDate && endDate) {
        startDate.value = '';
        endDate.value = '';
    }
    
    // Apply default filters
    applyTransportFilters();
    
    // Show notification
    showNotification('Filters have been reset', 'info');
}

function updateMetricsForFilters(student, period, startDate, endDate) {
    // Get metric elements
    const tripsMetric = document.querySelector('.metric-content:nth-child(1) .metric-value');
    const distanceMetric = document.querySelector('.metric-content:nth-child(2) .metric-value');
    const timeMetric = document.querySelector('.metric-content:nth-child(3) .metric-value');
    const punctualityMetric = document.querySelector('.metric-content:nth-child(4) .metric-value');
    
    // Demo values based on filters
    let tripsValue = 42;
    let distanceValue = 287.5;
    let timeValue = 28.5;
    let punctualityValue = 96.8;
    
    // Adjust values based on selected student
    if (student === 'jane') {
        tripsValue = 38;
        distanceValue = 265.2;
        timeValue = 26.3;
        punctualityValue = 97.5;
    } else if (student === 'john') {
        tripsValue = 42;
        distanceValue = 290.1;
        timeValue = 29.8;
        punctualityValue = 95.2;
    } else if (student === 'emma') {
        tripsValue = 39;
        distanceValue = 272.6;
        timeValue = 27.4;
        punctualityValue = 98.1;
    }
    
    // Adjust values based on time period
    if (period === 'daily') {
        tripsValue = 2;
        distanceValue = (distanceValue / 20).toFixed(1);
        punctualityValue = punctualityValue + (Math.random() * 2 - 1);
    } else if (period === 'weekly') {
        tripsValue = 10;
        distanceValue = (distanceValue / 4).toFixed(1);
        punctualityValue = punctualityValue + (Math.random() * 1.5 - 0.75);
    } else if (period === 'term') {
        tripsValue = tripsValue * 3;
        distanceValue = distanceValue * 3;
        punctualityValue = ((punctualityValue * 2 + 100) / 3).toFixed(1);
    }
    
    // Update the metrics on the page
    if (tripsMetric) tripsMetric.textContent = tripsValue;
    if (distanceMetric) distanceMetric.textContent = `${distanceValue} km`;
    if (timeMetric) timeMetric.textContent = `${timeValue} min`;
    if (punctualityMetric) punctualityMetric.textContent = `${punctualityValue}%`;
}

function applyRideLogFilters() {
    // Get filter values
    const date = document.getElementById('logDateFilter').value;
    const driver = document.getElementById('logDriverFilter').value;
    const route = document.getElementById('logRouteFilter').value;
    const status = document.getElementById('logStatusFilter').value;
    
    // Show loading state
    const rideTabContent = document.querySelector('.tab-content.active');
    if (rideTabContent) {
        rideTabContent.classList.add('loading');
    }
    
    // Simulate API call with timeout
    setTimeout(() => {
        // Update table rows based on filters (demo - no actual filtering in demo)
        
        // Remove loading state
        if (rideTabContent) {
            rideTabContent.classList.remove('loading');
        }
        
        // Show success notification
        showNotification('Ride log filters applied!', 'success');
    }, 800);
}

function resetRideLogFilters() {
    // Reset filter inputs to default values
    document.getElementById('logDateFilter').value = '2025-03-13';
    document.getElementById('logDriverFilter').value = 'all';
    document.getElementById('logRouteFilter').value = 'all';
    document.getElementById('logStatusFilter').value = 'all';
    
    // Apply default filters
    applyRideLogFilters();
    
    // Show notification
    showNotification('Ride log filters have been reset', 'info');
}

function generateStudentComparison() {
    // Get selected students
    const selectedStudents = [];
    const studentCheckboxes = document.querySelectorAll('input[name="compareStudents"]:checked');
    
    studentCheckboxes.forEach(checkbox => {
        selectedStudents.push(checkbox.value);
    });
    
    // Get selected metrics
    const selectedMetrics = [];
    const metricCheckboxes = document.querySelectorAll('input[name="compareMetrics"]:checked');
    
    metricCheckboxes.forEach(checkbox => {
        selectedMetrics.push(checkbox.value);
    });
    
    // Validate selections
    if (selectedStudents.length === 0) {
        showNotification('Please select at least one student for comparison', 'error');
        return;
    }
    
    if (selectedMetrics.length === 0) {
        showNotification('Please select at least one metric for comparison', 'error');
        return;
    }
    
    // Show loading state
    const chartContainer = document.getElementById('comparisonChart');
    if (chartContainer) {
        chartContainer.innerHTML = '<div class="loading-spinner"></div>';
    }
    
    // Simulate API call with timeout
    setTimeout(() => {
        // Generate comparison chart
        initComparisonChart();
        
        // Show success notification
        showNotification('Comparison generated successfully!', 'success');
    }, 1200);
}
function initFilters() {
    // Transport History Filters
    const timePeriod = document.getElementById('timePeriod');
    const dateRangeGroup = document.getElementById('dateRangeGroup');
    const applyFiltersBtn = document.getElementById('applyFiltersBtn');
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');
    
    if (timePeriod) {
        timePeriod.addEventListener('change', function() {
            if (this.value === 'custom' && dateRangeGroup) {
                dateRangeGroup.style.display = 'block';
            } else if (dateRangeGroup) {
                dateRangeGroup.style.display = 'none';
            }
        });
    }
    
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', function() {
            applyTransportFilters();
        });
    }
    
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', function() {
            resetTransportFilters();
        });
    }
    
    // Ride Logs Filters
    const applyLogFiltersBtn = document.getElementById('applyLogFiltersBtn');
    const resetLogFiltersBtn = document.getElementById('resetLogFiltersBtn');
    
    if (applyLogFiltersBtn) {
        applyLogFiltersBtn.addEventListener('click', function() {
            applyRideLogFilters();
        });
    }
    
    if (resetLogFiltersBtn) {
        resetLogFiltersBtn.addEventListener('click', function() {
            resetRideLogFilters();
        });
    }
    
    // Export Options
    const exportDateRange = document.getElementById('exportDateRange');
    const exportReportType = document.getElementById('exportReportType');
    
    if (exportDateRange) {
        exportDateRange.addEventListener('change', function() {
            // Show custom date range picker if "Custom Range" is selected
            // This would typically show an additional input for date selection
        });
    }
    
    // Multi-student comparison
    const generateComparisonBtn = document.getElementById('generateComparisonBtn');
    
    if (generateComparisonBtn) {
        generateComparisonBtn.addEventListener('click', function() {
            generateStudentComparison();
        });
    }
}