// Communication Management JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNotifications();
    initUserProfile();
    initTabs();
    initAnnouncements();
    initMessagingOversight();
    initSmsManagement();
    initEmergencyComms();
    initReports();
    initCharts();
});

// ====== HEADER INTERACTIONS ======
function initNotifications() {
    const notificationsBtn = document.getElementById('notificationsBtn');
    const closeNotificationsBtn = document.getElementById('closeNotificationsBtn');
    const notificationsPopup = document.getElementById('notificationsPopup');
    const markReadBtns = document.querySelectorAll('.mark-read-btn');

    // Toggle notifications popup
    notificationsBtn.addEventListener('click', function() {
        notificationsPopup.classList.toggle('active');
        // Close profile popup if open
        document.getElementById('userProfilePopup').classList.remove('active');
    });

    // Close notifications popup
    closeNotificationsBtn.addEventListener('click', function() {
        notificationsPopup.classList.remove('active');
    });

    // Mark notifications as read
    markReadBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const notificationItem = this.closest('.notification-item');
            notificationItem.classList.remove('unread');
            
            // Update notification count
            updateNotificationCount();
        });
    });

    // Click outside to close
    document.addEventListener('click', function(e) {
        if (!notificationsPopup.contains(e.target) && e.target !== notificationsBtn) {
            notificationsPopup.classList.remove('active');
        }
    });

    // Function to update notification count
    function updateNotificationCount() {
        const unreadCount = document.querySelectorAll('.notification-item.unread').length;
        const badge = document.querySelector('.notification-badge');
        
        if (unreadCount > 0) {
            badge.textContent = unreadCount;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    }
}

function initUserProfile() {
    const userProfileBtn = document.getElementById('userProfileBtn');
    const closeProfileBtn = document.getElementById('closeProfileBtn');
    const userProfilePopup = document.getElementById('userProfilePopup');

    // Toggle user profile popup
    userProfileBtn.addEventListener('click', function() {
        userProfilePopup.classList.toggle('active');
        // Close notifications popup if open
        document.getElementById('notificationsPopup').classList.remove('active');
    });

    // Close user profile popup
    closeProfileBtn.addEventListener('click', function() {
        userProfilePopup.classList.remove('active');
    });

    // Click outside to close
    document.addEventListener('click', function(e) {
        if (!userProfilePopup.contains(e.target) && e.target !== userProfileBtn) {
            userProfilePopup.classList.remove('active');
        }
    });
}

// ====== TABS MANAGEMENT ======
function initTabs() {
    // Main Panel Tabs
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and content
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Sub Tabs (within each main tab)
    initSubTabs('.sub-tab-btn', '.messaging-section');
    initSubTabs('.sub-tab-btn', '.sms-section');
    initSubTabs('.sub-tab-btn', '.emergency-section');
    initSubTabs('.sub-tab-btn', '.reports-section');
}

function initSubTabs(btnSelector, contentSelector) {
    const subTabButtons = document.querySelectorAll(btnSelector);
    
    subTabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const subtabId = this.getAttribute('data-subtab');
            const parentTab = this.closest('.tab-content');
            
            // Remove active class from all buttons and content within this tab
            parentTab.querySelectorAll(btnSelector).forEach(btn => btn.classList.remove('active'));
            parentTab.querySelectorAll(contentSelector).forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(subtabId).classList.add('active');
        });
    });
}

// ====== ANNOUNCEMENTS TAB ======
function initAnnouncements() {
    // Type navigation
    const typeButtons = document.querySelectorAll('.type-btn');
    
    typeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const typeId = this.getAttribute('data-type');
            
            // Remove active class from all buttons and sections
            document.querySelectorAll('.type-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.announcement-section').forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked button and corresponding section
            this.classList.add('active');
            document.getElementById(typeId).classList.add('active');
        });
    });

    // Create announcement form toggle
    const createUpdateBtn = document.querySelector('.section-actions .action-btn');
    const createForm = document.querySelector('.create-announcement');
    
    if (createUpdateBtn && createForm) {
        createUpdateBtn.addEventListener('click', function() {
            createForm.style.display = createForm.style.display === 'block' ? 'none' : 'block';
            this.innerHTML = createForm.style.display === 'block' ? 
                '<i class="fas fa-times"></i> Cancel' : 
                '<i class="fas fa-plus"></i> Create Update';
        });
    }

    // Cancel button in form
    const cancelUpdateBtn = document.getElementById('cancelUpdate');
    
    if (cancelUpdateBtn) {
        cancelUpdateBtn.addEventListener('click', function() {
            document.querySelector('.create-announcement').style.display = 'none';
            document.querySelector('.section-actions .action-btn').innerHTML = '<i class="fas fa-plus"></i> Create Update';
        });
    }

    // Character counter for announcement
    const updateDescription = document.getElementById('updateDescription');
    const charCount = document.getElementById('charCount');
    
    if (updateDescription && charCount) {
        updateDescription.addEventListener('input', function() {
            charCount.textContent = this.value.length;
        });
    }

    // Schedule/Send buttons
    const scheduleUpdateBtn = document.getElementById('scheduleUpdate');
    const sendUpdateBtn = document.getElementById('sendUpdate');
    
    if (scheduleUpdateBtn) {
        scheduleUpdateBtn.addEventListener('click', function() {
            validateAndSubmitForm('schedule');
        });
    }
    
    if (sendUpdateBtn) {
        sendUpdateBtn.addEventListener('click', function() {
            validateAndSubmitForm('send');
        });
    }

    function validateAndSubmitForm(action) {
        // Get form values
        const title = document.getElementById('updateTitle').value;
        const description = document.getElementById('updateDescription').value;
        
        // Basic validation
        if (!title || !description) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Mock form submission - in a real app, this would send data to the server
        alert(`Announcement ${action === 'schedule' ? 'scheduled' : 'sent'} successfully!`);
        
        // Reset form and hide it
        document.getElementById('updateTitle').value = '';
        document.getElementById('updateDescription').value = '';
        document.querySelector('.create-announcement').style.display = 'none';
        document.querySelector('.section-actions .action-btn').innerHTML = '<i class="fas fa-plus"></i> Create Update';
        
        // In a real app, you would refresh the scheduled/sent lists
    }
}

// ====== MESSAGING OVERSIGHT TAB ======
function initMessagingOversight() {
    // Conversation detail view
    const viewConversationBtns = document.querySelectorAll('[title="View Conversation"]');
    const conversationDetail = document.getElementById('conversation-detail');
    const closeDetailBtn = document.querySelector('.close-detail-btn');
    
    if (viewConversationBtns.length && conversationDetail) {
        viewConversationBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Show conversation detail
                conversationDetail.style.display = 'block';
                
                // In a real app, you would load the specific conversation data
                // For this demo, we're just showing the static HTML
                
                // Scroll to conversation detail
                conversationDetail.scrollIntoView({ behavior: 'smooth' });
            });
        });
    }
    
    if (closeDetailBtn) {
        closeDetailBtn.addEventListener('click', function() {
            conversationDetail.style.display = 'none';
        });
    }

    // Message restriction UI
    const addRestrictionBtn = document.querySelector('#message-restriction .section-actions .action-btn');
    
    if (addRestrictionBtn) {
        addRestrictionBtn.addEventListener('click', function() {
            // In a real app, you would show a form to add restrictions
            alert('Add restriction form would appear here.');
        });
    }

    // Run sentiment analysis button
    const runAnalysisBtn = document.querySelector('#sentiment-analysis .section-actions .action-btn');
    
    if (runAnalysisBtn) {
        runAnalysisBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
            
            // Simulate analysis delay
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-sync-alt"></i> Run Analysis';
                alert('Sentiment analysis completed successfully!');
            }, 2000);
        });
    }
}

// ====== SMS MANAGEMENT TAB ======
function initSmsManagement() {
    // Date filter change
    const smsDateFilter = document.getElementById('smsDateFilter');
    
    if (smsDateFilter) {
        smsDateFilter.addEventListener('change', function() {
            // In a real app, you would update the SMS data based on the selected date range
            alert(`Data updated for ${this.options[this.selectedIndex].text}`);
        });
    }

    // Export SMS data button
    const exportDataBtn = document.querySelector('#sms-expenses .action-btn');
    
    if (exportDataBtn) {
        exportDataBtn.addEventListener('click', function() {
            // In a real app, you would generate and download a report
            alert('SMS usage data would be exported here.');
        });
    }

    // Invoice filters
    const applyFiltersBtn = document.querySelector('.filter-actions .action-btn');
    
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', function() {
            // In a real app, you would filter invoice data
            alert('Filters applied to invoice data.');
        });
    }

    // Generate all invoices button
    const generateInvoicesBtn = document.querySelector('#sms-invoice .section-actions .action-btn');
    
    if (generateInvoicesBtn) {
        generateInvoicesBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
            
            // Simulate generation delay
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-file-invoice-dollar"></i> Generate All Invoices';
                alert('All invoices generated successfully!');
            }, 2000);
        });
    }

    // SMS settings save button
    const saveSettingsBtn = document.querySelector('#sms-settings .section-actions .action-btn');
    
    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', function() {
            // In a real app, you would save the settings
            alert('SMS service settings saved successfully!');
        });
    }
}

// ====== EMERGENCY COMMUNICATIONS TAB ======
function initEmergencyComms() {
    // Create new broadcast button
    const createBroadcastBtn = document.querySelector('#emergency-broadcast .section-actions .action-btn');
    
    if (createBroadcastBtn) {
        createBroadcastBtn.addEventListener('click', function() {
            // Show the emergency alert form
            document.querySelector('.emergency-alert-form').style.display = 'block';
            
            // In a real app, you might scroll to the form or show a modal
            document.querySelector('.emergency-alert-form').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Character counter for alert message
    const alertMessage = document.getElementById('alertMessage');
    const charCount = document.getElementById('charCount');
    
    if (alertMessage && charCount) {
        alertMessage.addEventListener('input', function() {
            charCount.textContent = this.value.length;
        });
    }

    // Alert type selector
    const alertType = document.getElementById('alertType');
    
    if (alertType) {
        alertType.addEventListener('change', function() {
            // In a real app, you might update the form or suggested content based on type
            const selectedType = this.options[this.selectedIndex].text;
            document.getElementById('alertTitle').placeholder = `Enter a title for ${selectedType}`;
        });
    }

    // Alert buttons
    const cancelAlertBtn = document.querySelector('.form-actions.emergency .action-btn.secondary');
    const previewAlertBtn = document.querySelector('.form-actions.emergency .action-btn:not(.secondary):not(.danger)');
    const sendAlertBtn = document.querySelector('.form-actions.emergency .action-btn.danger');
    
    if (cancelAlertBtn) {
        cancelAlertBtn.addEventListener('click', function() {
            // Hide the form and reset fields
            document.querySelector('.emergency-alert-form').style.display = 'none';
            document.getElementById('alertTitle').value = '';
            document.getElementById('alertMessage').value = '';
            charCount.textContent = '0';
        });
    }
    
    if (previewAlertBtn) {
        previewAlertBtn.addEventListener('click', function() {
            const title = document.getElementById('alertTitle').value;
            const message = document.getElementById('alertMessage').value;
            
            if (!title || !message) {
                alert('Please fill in both the title and message fields.');
                return;
            }
            
            // Show preview (in a real app, this would be a proper preview modal)
            alert(`PREVIEW - ${title}: ${message}`);
        });
    }
    
    if (sendAlertBtn) {
        sendAlertBtn.addEventListener('click', function() {
            const title = document.getElementById('alertTitle').value;
            const message = document.getElementById('alertMessage').value;
            
            if (!title || !message) {
                alert('Please fill in both the title and message fields.');
                return;
            }
            
            // Confirm before sending
            if (confirm('WARNING: This will send an emergency alert to all selected recipients. Are you sure you want to proceed?')) {
                // In a real app, you would send the emergency alert
                alert('Emergency alert sent successfully!');
                
                // Hide the form and reset fields
                document.querySelector('.emergency-alert-form').style.display = 'none';
                document.getElementById('alertTitle').value = '';
                document.getElementById('alertMessage').value = '';
                charCount.textContent = '0';
            }
        });
    }

    // Critical notifications management
    const createCriticalBtn = document.querySelector('#critical-notifications .section-actions .action-btn');
    
    if (createCriticalBtn) {
        createCriticalBtn.addEventListener('click', function() {
            // In a real app, you would show a form to create critical notice
            alert('Create critical notification form would appear here.');
        });
    }
}

// ====== COMMUNICATION REPORTS TAB ======
function initReports() {
    // Time period selector for message analytics
    const messageAnalyticsRange = document.getElementById('messageAnalyticsRange');
    
    if (messageAnalyticsRange) {
        messageAnalyticsRange.addEventListener('change', function() {
            // In a real app, you would update the report data
            updateCharts(this.value);
        });
    }

    // Export report buttons
    const exportReportBtns = document.querySelectorAll('#reports .action-btn');
    
    exportReportBtns.forEach(btn => {
        if (btn.innerHTML.includes('Export Report')) {
            btn.addEventListener('click', function() {
                // In a real app, you would generate and download a report
                alert('Communication report would be exported here.');
            });
        }
    });

    // Apply recommendations
    const applyRecommendationBtns = document.querySelectorAll('.recommendation-action .action-btn');
    
    applyRecommendationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const recommendationText = this.closest('.recommendation-item').querySelector('h5').textContent;
            
            // In a real app, you would apply the recommendation
            alert(`Applied recommendation: ${recommendationText}`);
            
            // Update button to show applied
            this.textContent = 'Applied';
            this.classList.add('secondary');
            this.disabled = true;
        });
    });
}

// Function to update charts based on time period
function updateCharts(period) {
    // In a real app, this would fetch new data and update all charts
    console.log(`Updating charts for period: ${period}`);
    
    // For demonstration, we'll show a loading state
    const chartCanvases = document.querySelectorAll('canvas');
    chartCanvases.forEach(canvas => {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.font = '14px Inter';
        ctx.textAlign = 'center';
        ctx.fillText('Loading data...', canvas.width / 2, canvas.height / 2);
    });
    
    // Then reinitialize charts with new data after a delay
    setTimeout(() => {
        initCharts(period);
        alert('Report data updated successfully!');
    }, 1000);
}

// ====== CHARTS ======
function initCharts(period = '30days') {
    // Set up chart color schemes
    const primaryColor = '#1A73E8';
    const secondaryColor = '#FFC107';
    const accentColor = '#4CAF50';
    const dangerColor = '#F44336';
    const neutralColor = '#9E9E9E';
    
    const colorPalette = [
        primaryColor,
        secondaryColor,
        accentColor,
        dangerColor,
        neutralColor,
        '#2196F3', // Additional colors for variety
        '#FF9800',
        '#9C27B0',
        '#00BCD4',
        '#795548'
    ];

    // Common chart options
    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom'
            }
        }
    };

    // Create a function to get month names for labels
    function getMonthLabels(count = 6) {
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                        'July', 'August', 'September', 'October', 'November', 'December'];
        const currentMonth = new Date().getMonth();
        const labels = [];
        
        for (let i = count - 1; i >= 0; i--) {
            const monthIndex = (currentMonth - i + 12) % 12;
            labels.push(months[monthIndex]);
        }
        
        return labels;
    }

    // 1. SMS Monthly Chart
    const smsMonthlyCtx = document.getElementById('smsMonthlyChart');
    if (smsMonthlyCtx) {
        new Chart(smsMonthlyCtx, {
            type: 'bar',
            data: {
                labels: getMonthLabels(),
                datasets: [{
                    label: 'SMS Volume',
                    data: [38500, 42100, 45800, 43200, 47500, 45872],
                    backgroundColor: primaryColor
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of SMS'
                        }
                    }
                }
            }
        });
    }

    // 2. SMS Usage Chart
    const smsUsageCtx = document.getElementById('smsUsageChart');
    if (smsUsageCtx) {
        new Chart(smsUsageCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'SMS Count',
                    data: [10200, 12500, 11800, 11372],
                    borderColor: primaryColor,
                    backgroundColor: 'rgba(26, 115, 232, 0.1)',
                    tension: 0.3,
                    fill: true
                }, {
                    label: 'Cost (KES)',
                    data: [15300, 18750, 17700, 17058],
                    borderColor: secondaryColor,
                    backgroundColor: 'rgba(255, 193, 7, 0.1)',
                    tension: 0.3,
                    fill: true,
                    yAxisID: 'y1'
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    y: {
                        beginAtZero: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'SMS Count'
                        }
                    },
                    y1: {
                        beginAtZero: true,
                        position: 'right',
                        grid: {
                            drawOnChartArea: false
                        },
                        title: {
                            display: true,
                            text: 'Cost (KES)'
                        }
                    }
                }
            }
        });
    }

    // 3. Sentiment Trend Chart
    const sentimentTrendCtx = document.getElementById('sentimentTrendChart');
    if (sentimentTrendCtx) {
        new Chart(sentimentTrendCtx, {
            type: 'line',
            data: {
                labels: getMonthLabels(),
                datasets: [{
                    label: 'Positive',
                    data: [68, 70, 65, 69, 73, 72],
                    borderColor: accentColor,
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    tension: 0.3,
                    fill: true
                }, {
                    label: 'Neutral',
                    data: [22, 20, 23, 21, 17, 18],
                    borderColor: neutralColor,
                    backgroundColor: 'rgba(158, 158, 158, 0.1)',
                    tension: 0.3,
                    fill: true
                }, {
                    label: 'Negative',
                    data: [10, 10, 12, 10, 10, 10],
                    borderColor: dangerColor,
                    backgroundColor: 'rgba(244, 67, 54, 0.1)',
                    tension: 0.3,
                    fill: true
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    y: {
                        beginAtZero: true,
                        min: 0,
                        max: 100,
                        title: {
                            display: true,
                            text: 'Percentage (%)'
                        }
                    }
                }
            }
        });
    }

    // 4. Sentiment By School Chart
    const sentimentBySchoolCtx = document.getElementById('sentimentBySchoolChart');
    if (sentimentBySchoolCtx) {
        new Chart(sentimentBySchoolCtx, {
            type: 'bar',
            data: {
                labels: ['Brookside School', 'Highland Academy', 'Victory Preparatory', 'Greenfield Elementary', 'Sunshine Academy'],
                datasets: [{
                    label: 'Positive',
                    data: [75, 68, 70, 85, 78],
                    backgroundColor: accentColor
                }, {
                    label: 'Neutral',
                    data: [15, 22, 20, 10, 15],
                    backgroundColor: neutralColor
                }, {
                    label: 'Negative',
                    data: [10, 10, 10, 5, 7],
                    backgroundColor: dangerColor
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    x: {
                        stacked: true
                    },
                    y: {
                        stacked: true,
                        beginAtZero: true,
                        max: 100,
                        title: {
                            display: true,
                            text: 'Percentage (%)'
                        }
                    }
                }
            }
        });
    }

    // 5. Message Volume Chart
    const messageVolumeCtx = document.getElementById('messageVolumeChart');
    if (messageVolumeCtx) {
        new Chart(messageVolumeCtx, {
            type: 'line',
            data: {
                labels: getMonthLabels(),
                datasets: [{
                    label: 'Total Messages',
                    data: [45200, 48500, 52100, 55800, 57200, 58472],
                    borderColor: primaryColor,
                    backgroundColor: 'rgba(26, 115, 232, 0.1)',
                    tension: 0.3,
                    fill: true
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Messages'
                        }
                    }
                }
            }
        });
    }

    // 6. Message Type Chart
    const messageTypeCtx = document.getElementById('messageTypeChart');
    if (messageTypeCtx) {
        new Chart(messageTypeCtx, {
            type: 'pie',
            data: {
                labels: ['SMS', 'In-App Messages', 'Announcements'],
                datasets: [{
                    data: [45872, 8341, 4259],
                    backgroundColor: [primaryColor, secondaryColor, accentColor]
                }]
            },
            options: commonOptions
        });
    }

    // 7. Peak Usage Chart
    const peakUsageCtx = document.getElementById('peakUsageChart');
    if (peakUsageCtx) {
        new Chart(peakUsageCtx, {
            type: 'bar',
            data: {
                labels: ['6-8 AM', '8-10 AM', '10-12 PM', '12-2 PM', '2-4 PM', '4-6 PM', '6-8 PM', '8-10 PM'],
                datasets: [{
                    label: 'Message Volume',
                    data: [12500, 8200, 5300, 4100, 6800, 11200, 9300, 1072],
                    backgroundColor: primaryColor
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of Messages'
                        }
                    }
                }
            }
        });
    }

    // 8. Read Rates Chart
    const readRatesCtx = document.getElementById('readRatesChart');
    if (readRatesCtx) {
        new Chart(readRatesCtx, {
            type: 'line',
            data: {
                labels: getMonthLabels(),
                datasets: [{
                    label: 'Emergency Alerts',
                    data: [90.2, 91.5, 92.0, 91.8, 93.1, 92.5],
                    borderColor: dangerColor,
                    backgroundColor: 'rgba(244, 67, 54, 0.0)',
                    borderWidth: 3
                }, {
                    label: 'System Updates',
                    data: [85.3, 87.8, 88.1, 87.5, 89.2, 88.7],
                    borderColor: primaryColor,
                    backgroundColor: 'rgba(26, 115, 232, 0.0)',
                    borderWidth: 3
                }, {
                    label: 'Policy Changes',
                    data: [72.1, 75.8, 74.3, 76.5, 78.2, 76.3],
                    borderColor: secondaryColor,
                    backgroundColor: 'rgba(255, 193, 7, 0.0)',
                    borderWidth: 3
                }, {
                    label: 'Feature Announcements',
                    data: [65.3, 67.2, 68.5, 67.1, 69.8, 68.9],
                    borderColor: accentColor,
                    backgroundColor: 'rgba(76, 175, 80, 0.0)',
                    borderWidth: 3
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 60,
                        max: 100,
                        title: {
                            display: true,
                            text: 'Read Rate (%)'
                        }
                    }
                }
            }
        });
    }

    // 9. Title Performance Chart
    const titlePerformanceCtx = document.getElementById('titlePerformanceChart');
    if (titlePerformanceCtx) {
        new Chart(titlePerformanceCtx, {
            type: 'bar',
            data: {
                labels: ['Urgent:', 'Alert:', 'New:', 'Action Required:', 'Important:'],
                datasets: [{
                    label: 'Open Rate (%)',
                    data: [94.5, 92.3, 85.7, 88.9, 90.2],
                    backgroundColor: colorPalette.slice(0, 5)
                }]
            },
            options: {
                ...commonOptions,
                indexAxis: 'y',
                scales: {
                    x: {
                        beginAtZero: true,
                        max: 100,
                        title: {
                            display: true,
                            text: 'Open Rate (%)'
                        }
                    }
                }
            }
        });
    }

    // 10. Sending Time Chart
    const sendingTimeCtx = document.getElementById('sendingTimeChart');
    if (sendingTimeCtx) {
        new Chart(sendingTimeCtx, {
            type: 'bar',
            data: {
                labels: ['6-8 AM', '8-10 AM', '10-12 PM', '12-2 PM', '2-4 PM', '4-6 PM', '6-8 PM'],
                datasets: [{
                    label: 'Response Rate (%)',
                    data: [32.5, 28.7, 18.3, 15.2, 22.8, 35.2, 26.1],
                    backgroundColor: primaryColor
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 40,
                        title: {
                            display: true,
                            text: 'Response Rate (%)'
                        }
                    }
                }
            }
        });
    }
}