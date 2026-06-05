/*
   Safiri by Citrus - Support & Help JavaScript
   Script for support and help functionality
*/

document.addEventListener('DOMContentLoaded', function() {
    // Initialize date and time display
    updateDateTime();
    setInterval(updateDateTime, 60000); // Update every minute

    // Initialize UI elements
    initializeTabs();
    initializePopups();
    initializeLiveChat();
    initializeFAQs();
    initializeIssueReport();
    initializeModals();
});

/**
 * Updates the current date and time display
 */
function updateDateTime() {
    const dateTimeElement = document.getElementById('currentDateTime');
    if (dateTimeElement) {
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
}

/**
 * Initializes the tab navigation
 */
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Add active class to current button
            button.classList.add('active');

            // Show corresponding tab content
            const tabId = button.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

/**
 * Initializes header popups (notifications and user profile)
 */
function initializePopups() {
    // Notifications popup
    const notificationsToggle = document.getElementById('notificationsToggle');
    const notificationsPopup = document.getElementById('notificationsPopup');

    if (notificationsToggle && notificationsPopup) {
        notificationsToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            notificationsPopup.classList.toggle('active');
            // Close profile popup if open
            if (profilePopup.classList.contains('active')) {
                profilePopup.classList.remove('active');
            }
        });
    }

    // User profile popup
    const userProfileToggle = document.getElementById('userProfileToggle');
    const profilePopup = document.getElementById('profilePopup');

    if (userProfileToggle && profilePopup) {
        userProfileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            profilePopup.classList.toggle('active');
            // Close notifications popup if open
            if (notificationsPopup.classList.contains('active')) {
                notificationsPopup.classList.remove('active');
            }
        });
    }

    // Close popups when clicking elsewhere
    document.addEventListener('click', (e) => {
        if (notificationsPopup && !notificationsPopup.contains(e.target) && e.target !== notificationsToggle) {
            notificationsPopup.classList.remove('active');
        }
        if (profilePopup && !profilePopup.contains(e.target) && e.target !== userProfileToggle) {
            profilePopup.classList.remove('active');
        }
    });

    // Prevent popup closing when clicking inside popups
    if (notificationsPopup) {
        notificationsPopup.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
    if (profilePopup) {
        profilePopup.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
}

/**
 * Initializes the Live Chat section
 */
function initializeLiveChat() {
    // Quick Support Buttons
    const startChatBtn = document.getElementById('startChatBtn');
    if (startChatBtn) {
        startChatBtn.addEventListener('click', () => {
            // Switch to the Live Chat tab
            document.querySelector('.tab-btn[data-tab="live-chat"]').click();
        });
    }

    // Chat Option Selection
    const chatOptions = document.querySelectorAll('.chat-option');
    if (chatOptions.length) {
        chatOptions.forEach(option => {
            option.addEventListener('click', () => {
                // Remove active class from all options
                chatOptions.forEach(opt => opt.classList.remove('active'));
                
                // Add active class to clicked option
                option.classList.add('active');
                
                // Update chat header based on selected option
                const chatType = option.getAttribute('data-chat');
                updateChatHeader(chatType);
            });
        });
    }

    // Previous Chats Button
    const previousChatsBtn = document.getElementById('previousChatsBtn');
    const previousChats = document.getElementById('previousChats');
    const closePreviousChats = document.getElementById('closePreviousChats');

    if (previousChatsBtn && previousChats && closePreviousChats) {
        previousChatsBtn.addEventListener('click', () => {
            previousChats.classList.add('active');
        });

        closePreviousChats.addEventListener('click', () => {
            previousChats.classList.remove('active');
        });
    }

    // End Chat Button
    const endChatBtn = document.getElementById('endChatBtn');
    if (endChatBtn) {
        endChatBtn.addEventListener('click', () => {
            // In a real application, this would end the current chat session
            alert('Chat session ended. How would you rate your support experience?');
        });
    }

    // Send Message Functionality
    const messageInput = document.getElementById('messageInput');
    const sendMessageBtn = document.getElementById('sendMessageBtn');
    const chatMessages = document.getElementById('chatMessages');

    if (messageInput && sendMessageBtn && chatMessages) {
        // Send message on button click
        sendMessageBtn.addEventListener('click', () => {
            sendMessage();
        });

        // Send message on Enter key press
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendMessage();
            }
        });
    }

    // View History Buttons
    const viewHistoryBtns = document.querySelectorAll('.view-history-btn');
    if (viewHistoryBtns.length) {
        viewHistoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // In a real application, this would load the selected chat history
                alert('Chat history would be loaded here');
                previousChats.classList.remove('active');
            });
        });
    }
}

/**
 * Updates the chat header based on the selected chat option
 * @param {string} chatType - The type of chat selected
 */
function updateChatHeader(chatType) {
    const chatHeaderInfo = document.querySelector('.chat-header-info');
    const statusIndicator = document.querySelector('.status-indicator');
    
    if (chatHeaderInfo && statusIndicator) {
        let title, status;
        
        switch(chatType) {
            case 'citrus-support':
                title = 'Citrus Support Team';
                status = 'online';
                break;
            case 'transport-coordinator':
                title = 'Transport Coordinator';
                status = 'online';
                break;
            case 'technical-support':
                title = 'Technical Support';
                status = 'away';
                break;
            default:
                title = 'Citrus Support Team';
                status = 'online';
        }
        
        chatHeaderInfo.querySelector('h3').textContent = title;
        statusIndicator.className = 'status-indicator ' + status;
    }
}

/**
 * Sends a message in the chat interface
 */
function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (messageInput.value.trim() !== '') {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        // Create outgoing message element
        const messageEl = document.createElement('div');
        messageEl.className = 'message outgoing';
        messageEl.innerHTML = `
            <div class="message-content">
                <p>${messageInput.value}</p>
            </div>
            <div class="message-time">${timeString}</div>
        `;
        
        // Add message to chat
        chatMessages.appendChild(messageEl);
        
        // Clear input field
        messageInput.value = '';
        
        // Scroll to bottom of chat
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // In a real application, we would send the message to the server here
        // and wait for a response from the support agent
        
        // Simulate response after a short delay (for demo purposes only)
        setTimeout(() => {
            simulateResponse();
        }, 2000);
    }
}

/**
 * Simulates a response from the support agent (for demo purposes only)
 */
function simulateResponse() {
    const chatMessages = document.getElementById('chatMessages');
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    
    // Create incoming message element
    const messageEl = document.createElement('div');
    messageEl.className = 'message incoming';
    messageEl.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-headset"></i>
        </div>
        <div class="message-content">
            <p>Thank you for your message. Our team is reviewing your inquiry and will respond shortly.</p>
        </div>
        <div class="message-time">${timeString}</div>
    `;
    
    // Add message to chat
    chatMessages.appendChild(messageEl);
    
    // Scroll to bottom of chat
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

/**
 * Initializes the FAQs & Tutorials section
 */
function initializeFAQs() {
    // FAQ Category Selection
    const categoryBtns = document.querySelectorAll('.category-btn');
    const categoryContents = document.querySelectorAll('.category-content');

    if (categoryBtns.length && categoryContents.length) {
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons and contents
                categoryBtns.forEach(b => b.classList.remove('active'));
                categoryContents.forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked button
                btn.classList.add('active');
                
                // Show corresponding content
                const categoryId = btn.getAttribute('data-category');
                document.getElementById(categoryId).classList.add('active');
            });
        });
    }

    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    if (faqQuestions.length) {
        faqQuestions.forEach(question => {
            question.addEventListener('click', () => {
                const faqItem = question.parentElement;
                faqItem.classList.toggle('active');
            });
        });
    }

    // Video Tutorial Buttons
    const watchBtns = document.querySelectorAll('.watch-btn');
    const videoTutorialModal = document.getElementById('videoTutorialModal');
    const videoTitle = document.getElementById('videoTitle');
    const videoDescription = document.getElementById('videoDescription');
    
    if (watchBtns.length && videoTutorialModal && videoTitle && videoDescription) {
        watchBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const title = btn.closest('.video-card').querySelector('h3').textContent;
                const desc = btn.closest('.video-card').querySelector('p').textContent;
                
                videoTitle.textContent = title;
                videoDescription.textContent = desc;
                videoTutorialModal.classList.add('active');
            });
        });
    }
}

/**
 * Initializes the Issue Report section
 */
function initializeIssueReport() {
    // Report Issue Button in Quick Support
    const reportIssueBtn = document.getElementById('reportIssueBtn');
    if (reportIssueBtn) {
        reportIssueBtn.addEventListener('click', () => {
            // Switch to the Report Issue tab
            document.querySelector('.tab-btn[data-tab="report-issue"]').click();
        });
    }

    // Emergency Contact Button
    const emergencyContactBtn = document.getElementById('emergencyContactBtn');
    if (emergencyContactBtn) {
        emergencyContactBtn.addEventListener('click', () => {
            // In a real application, this would initiate a phone call
            alert('Calling support at +254 711 222 333...');
        });
    }

    // Issue Type Selection
    const issueType = document.getElementById('issueType');
    const issueSubtype = document.getElementById('issueSubtype');
    
    if (issueType && issueSubtype) {
        issueType.addEventListener('change', () => {
            // Enable subtype dropdown
            issueSubtype.disabled = false;
            
            // Clear current options
            issueSubtype.innerHTML = '';
            
            // Get selected issue type
            const selectedType = issueType.value;
            
            // Populate subtype options based on selected type
            let options = [];
            
            switch(selectedType) {
                case 'app-func':
                    options = [
                        { value: 'login', text: 'Login/Authentication Issues' },
                        { value: 'scanning', text: 'QR Code Scanning Problems' },
                        { value: 'verification', text: 'Student Verification Issues' },
                        { value: 'navigation', text: 'Navigation Problems' },
                        { value: 'crashes', text: 'App Crashes/Freezes' }
                    ];
                    break;
                case 'gps':
                    options = [
                        { value: 'location', text: 'Inaccurate Location' },
                        { value: 'tracking', text: 'Tracking Issues' },
                        { value: 'navigation', text: 'Navigation Guidance Problems' },
                        { value: 'connectivity', text: 'GPS Connectivity Issues' }
                    ];
                    break;
                case 'login':
                    options = [
                        { value: 'password', text: 'Password Issues' },
                        { value: 'account', text: 'Account Access' },
                        { value: 'mfa', text: '2FA/Verification Problems' },
                        { value: 'session', text: 'Session Expiry/Timeouts' }
                    ];
                    break;
                case 'other':
                    options = [
                        { value: 'performance', text: 'Performance Issues' },
                        { value: 'ui', text: 'UI/Display Problems' },
                        { value: 'data', text: 'Data Synchronization Issues' },
                        { value: 'other', text: 'Other Technical Issues' }
                    ];
                    break;
                default:
                    options = [{ value: '', text: 'Select issue type first' }];
            }
            
            // Add default first option
            const defaultOption = document.createElement('option');
            defaultOption.value = '';
            defaultOption.textContent = 'Select subtype';
            defaultOption.selected = true;
            defaultOption.disabled = true;
            issueSubtype.appendChild(defaultOption);
            
            // Add options to subtype dropdown
            options.forEach(option => {
                const optionEl = document.createElement('option');
                optionEl.value = option.value;
                optionEl.textContent = option.text;
                issueSubtype.appendChild(optionEl);
            });
        });
    }

    // File Upload Preview
    const issueScreenshots = document.getElementById('issueScreenshots');
    const selectedFiles = document.getElementById('selectedFiles');
    
    if (issueScreenshots && selectedFiles) {
        issueScreenshots.addEventListener('change', () => {
            selectedFiles.innerHTML = '';
            
            for (let i = 0; i < Math.min(issueScreenshots.files.length, 3); i++) {
                const file = issueScreenshots.files[i];
                const fileSize = (file.size / 1024 / 1024).toFixed(2); // Size in MB
                
                const filePreview = document.createElement('div');
                filePreview.className = 'file-preview';
                filePreview.innerHTML = `
                    <i class="fas fa-file-image"></i>
                    <span>${file.name} (${fileSize} MB)</span>
                `;
                
                selectedFiles.appendChild(filePreview);
            }
        });
    }

    // Issue Report Form Submission
    const issueReportForm = document.getElementById('issueReportForm');
    if (issueReportForm) {
        issueReportForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // In a real application, this would submit the form data to the server
            alert('Your issue report has been submitted. You will receive updates via notifications.');
            issueReportForm.reset();
        });
    }

    // Status Filter Buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns.length) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                
                // Add active class to clicked button
                btn.classList.add('active');
                
                // In a real application, this would filter the issues table based on the selected status
                const filterValue = btn.getAttribute('data-filter');
                console.log(`Filtering issues by status: ${filterValue}`);
            });
        });
    }

    // View Issue Buttons
    const viewIssueBtns = document.querySelectorAll('.view-issue-btn');
    const issueDetailsModal = document.getElementById('issueDetailsModal');
    
    if (viewIssueBtns.length && issueDetailsModal) {
        viewIssueBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const issueId = btn.getAttribute('data-id');
                
                // In a real application, this would load the issue details based on the ID
                console.log(`Loading issue details for ${issueId}`);
                
                // Show the modal
                issueDetailsModal.classList.add('active');
            });
        });
    }
}

/**
 * Initializes the modals
 */
function initializeModals() {
    // Get all modals and close buttons
    const modals = document.querySelectorAll('.modal');
    const closeBtns = document.querySelectorAll('.close-modal');

    // Close modal functionality
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
            }
        });
    });

    // Close modal when clicking outside content
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
}

/**
 * Toggle sidebar for mobile view
 */
document.addEventListener('DOMContentLoaded', function() {
    const toggleMenu = document.querySelector('.toggle-menu');
    const sidebar = document.querySelector('.sidebar');
    
    if (toggleMenu && sidebar) {
        toggleMenu.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
});