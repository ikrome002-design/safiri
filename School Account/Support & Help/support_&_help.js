/**
 * Safiri by Citrus - Support & Help JavaScript
 * 
 * This file contains JavaScript functionality for the Support & Help page.
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ========== SIDEBAR TOGGLE ==========
    const sidebar = document.getElementById('sidebar');
    const content = document.getElementById('content');
    const toggleSidebar = document.getElementById('toggle-sidebar');
    
    toggleSidebar.addEventListener('click', function() {
        sidebar.classList.toggle('collapsed');
        content.classList.toggle('expanded');
    });
    
    // Handle responsive sidebar for smaller screens
    function handleResponsiveSidebar() {
        if (window.innerWidth <= 768) {
            sidebar.classList.add('collapsed');
            content.classList.add('expanded');
        } else if (window.innerWidth > 1200) {
            sidebar.classList.remove('collapsed');
            content.classList.remove('expanded');
        }
    }
    
    // Initial call for sidebar setup
    handleResponsiveSidebar();
    
    // Update on window resize
    window.addEventListener('resize', handleResponsiveSidebar);
    
    // ========== POPUP FUNCTIONALITY ==========
    const overlay = document.getElementById('overlay');
    
    // Notifications Popup
    const notificationTrigger = document.getElementById('notification-trigger');
    const notificationsPopup = document.getElementById('notifications-popup');
    const closeNotifications = document.getElementById('close-notifications');
    
    notificationTrigger.addEventListener('click', function() {
        notificationsPopup.style.display = 'block';
        overlay.style.display = 'block';
    });
    
    closeNotifications.addEventListener('click', function() {
        notificationsPopup.style.display = 'none';
        overlay.style.display = 'none';
    });
    
    // Mark notifications as read
    const markReadButtons = document.querySelectorAll('.mark-read');
    markReadButtons.forEach(button => {
        button.addEventListener('click', function() {
            const notificationItem = this.closest('.notification-item');
            notificationItem.classList.remove('unread');
            
            // Update notification badge count
            updateNotificationBadge();
        });
    });
    
    // Update notification badge count
    function updateNotificationBadge() {
        const unreadNotifications = document.querySelectorAll('.notification-item.unread').length;
        const badge = document.querySelector('.notification-badge');
        
        if (unreadNotifications > 0) {
            badge.style.display = 'flex';
            badge.textContent = unreadNotifications;
        } else {
            badge.style.display = 'none';
        }
    }
    
    // User Profile Popup
    const profileTrigger = document.getElementById('profile-trigger');
    const userProfilePopup = document.getElementById('user-profile-popup');
    const closeProfile = document.getElementById('close-profile');
    
    profileTrigger.addEventListener('click', function() {
        userProfilePopup.style.display = 'block';
        overlay.style.display = 'block';
    });
    
    closeProfile.addEventListener('click', function() {
        userProfilePopup.style.display = 'none';
        overlay.style.display = 'none';
    });
    
    // My Profile Section
    const myProfileLink = document.getElementById('my-profile-link');
    const myProfileSection = document.getElementById('my-profile-section');
    const closeMyProfile = document.getElementById('close-my-profile');
    
    myProfileLink.addEventListener('click', function(e) {
        e.preventDefault();
        userProfilePopup.style.display = 'none';
        myProfileSection.style.display = 'block';
    });
    
    closeMyProfile.addEventListener('click', function() {
        myProfileSection.style.display = 'none';
        overlay.style.display = 'none';
    });
    
    // Settings Section
    const settingsLink = document.getElementById('settings-link');
    const settingsSection = document.getElementById('settings-section');
    const closeSettings = document.getElementById('close-settings');
    
    settingsLink.addEventListener('click', function(e) {
        e.preventDefault();
        userProfilePopup.style.display = 'none';
        settingsSection.style.display = 'block';
    });
    
    closeSettings.addEventListener('click', function() {
        settingsSection.style.display = 'none';
        overlay.style.display = 'none';
    });
    
    // Activity History Section
    const activityHistoryLink = document.getElementById('activity-history-link');
    const activityHistorySection = document.getElementById('activity-history-section');
    const closeActivityHistory = document.getElementById('close-activity-history');
    
    activityHistoryLink.addEventListener('click', function(e) {
        e.preventDefault();
        userProfilePopup.style.display = 'none';
        activityHistorySection.style.display = 'block';
    });
    
    closeActivityHistory.addEventListener('click', function() {
        activityHistorySection.style.display = 'none';
        overlay.style.display = 'none';
    });
    
    // Subscriptions Section
    const subscriptionsLink = document.getElementById('subscriptions-link');
    const subscriptionsSection = document.getElementById('subscriptions-section');
    const closeSubscriptions = document.getElementById('close-subscriptions');
    
    subscriptionsLink.addEventListener('click', function(e) {
        e.preventDefault();
        userProfilePopup.style.display = 'none';
        subscriptionsSection.style.display = 'block';
    });
    
    closeSubscriptions.addEventListener('click', function() {
        subscriptionsSection.style.display = 'none';
        overlay.style.display = 'none';
    });
    
    // Close overlay when clicking outside popups
    overlay.addEventListener('click', function() {
        notificationsPopup.style.display = 'none';
        userProfilePopup.style.display = 'none';
        myProfileSection.style.display = 'none';
        settingsSection.style.display = 'none';
        activityHistorySection.style.display = 'none';
        subscriptionsSection.style.display = 'none';
        ticketDetailModal.style.display = 'none';
        overlay.style.display = 'none';
    });
    
    // ========== SUPPORT & HELP FUNCTIONALITY ==========
    
    // Tab Navigation
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs and content
            tabs.forEach(item => item.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            const tabId = this.getAttribute('data-tab');
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Filter Active Tickets
    const priorityFilter = document.getElementById('priority-filter');
    const statusFilter = document.getElementById('status-filter');
    const ticketCards = document.querySelectorAll('.ticket-card');
    
    function filterTickets() {
        const priorityValue = priorityFilter.value;
        const statusValue = statusFilter.value;
        
        ticketCards.forEach(card => {
            const cardPriority = card.getAttribute('data-priority');
            const cardStatus = card.getAttribute('data-status');
            
            const priorityMatch = priorityValue === 'all' || cardPriority === priorityValue;
            const statusMatch = statusValue === 'all' || cardStatus === statusValue;
            
            if (priorityMatch && statusMatch) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    if (priorityFilter && statusFilter) {
        priorityFilter.addEventListener('change', filterTickets);
        statusFilter.addEventListener('change', filterTickets);
    }
    
    // File Upload Handling
    const ticketAttachments = document.getElementById('ticket-attachments');
    const fileListPreview = document.getElementById('file-list-preview');
    const fileUploadInfo = document.querySelector('.file-upload-info');
    
    if (ticketAttachments) {
        ticketAttachments.addEventListener('change', function() {
            const files = Array.from(this.files);
            
            if (files.length > 0) {
                fileUploadInfo.textContent = `${files.length} file(s) selected`;
                
                // Clear previous preview
                fileListPreview.innerHTML = '';
                
                // Add file preview items
                files.forEach(file => {
                    const fileItem = document.createElement('div');
                    fileItem.className = 'file-item';
                    
                    let fileIcon = 'fa-file';
                    if (file.type.startsWith('image/')) {
                        fileIcon = 'fa-file-image';
                    } else if (file.type === 'application/pdf') {
                        fileIcon = 'fa-file-pdf';
                    } else if (file.type.includes('word')) {
                        fileIcon = 'fa-file-word';
                    } else if (file.type.includes('excel') || file.type.includes('sheet')) {
                        fileIcon = 'fa-file-excel';
                    }
                    
                    fileItem.innerHTML = `
                        <i class="fas ${fileIcon}"></i>
                        <span class="file-name">${file.name}</span>
                        <button class="remove-file" data-name="${file.name}">
                            <i class="fas fa-times"></i>
                        </button>
                    `;
                    
                    fileListPreview.appendChild(fileItem);
                });
                
                // Add remove file functionality
                const removeButtons = document.querySelectorAll('.remove-file');
                removeButtons.forEach(button => {
                    button.addEventListener('click', function() {
                        const fileName = this.getAttribute('data-name');
                        this.closest('.file-item').remove();
                        
                        // Update file upload info
                        const remainingItems = fileListPreview.querySelectorAll('.file-item').length;
                        if (remainingItems === 0) {
                            fileUploadInfo.textContent = 'No files selected';
                        } else {
                            fileUploadInfo.textContent = `${remainingItems} file(s) selected`;
                        }
                    });
                });
            } else {
                fileUploadInfo.textContent = 'No files selected';
                fileListPreview.innerHTML = '';
            }
        });
    }
    
    // Form Submission
    const ticketForm = document.getElementById('ticket-form');
    
    if (ticketForm) {
        ticketForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const category = document.getElementById('ticket-category').value;
            const priority = document.getElementById('ticket-priority').value;
            const subject = document.getElementById('ticket-subject').value;
            const description = document.getElementById('ticket-description').value;
            
            // Show success message
            alert('Ticket submitted successfully!');
            
            // Reset form
            this.reset();
            fileListPreview.innerHTML = '';
            fileUploadInfo.textContent = 'No files selected';
            
            // Switch to active tickets tab
            document.querySelector('[data-tab="active-tickets"]').click();
        });
    }
    
    // FAQ Accordion
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const accordionItem = this.parentElement;
            
            // Check if current item is active
            const isActive = accordionItem.classList.contains('active');
            
            // Close all accordion items
            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // If current item wasn't active, open it
            if (!isActive) {
                accordionItem.classList.add('active');
            }
        });
    });
    
    // Live Chat Modal
    const startChatBtn = document.getElementById('start-chat-btn');
    const liveChatModal = document.getElementById('live-chat-modal');
    const closeChat = document.getElementById('close-chat');
    const chatInput = document.getElementById('chat-input');
    const sendMessage = document.querySelector('.send-message');
    const chatBody = document.querySelector('.chat-body');
    
    // Open chat modal
    if (startChatBtn) {
        startChatBtn.addEventListener('click', function() {
            liveChatModal.style.display = 'flex';
        });
    }
    
    // Close chat modal
    if (closeChat) {
        closeChat.addEventListener('click', function() {
            liveChatModal.style.display = 'none';
        });
    }
    
    // Minimize chat (toggle)
    const minimizeChat = document.querySelector('.minimize-chat');
    if (minimizeChat) {
        minimizeChat.addEventListener('click', function() {
            chatBody.classList.toggle('minimized');
            document.querySelector('.chat-footer').classList.toggle('minimized');
            
            if (chatBody.classList.contains('minimized')) {
                liveChatModal.style.height = '65px';
            } else {
                liveChatModal.style.height = '450px';
            }
        });
    }
    
    // Send chat message
    if (sendMessage && chatInput) {
        sendMessage.addEventListener('click', sendChatMessage);
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
    
    function sendChatMessage() {
        const message = chatInput.value.trim();
        
        if (message) {
            // Create user message element
            const messageElement = document.createElement('div');
            messageElement.className = 'chat-message user';
            
            // Get current time
            const now = new Date();
            const hours = now.getHours().toString().padStart(2, '0');
            const minutes = now.getMinutes().toString().padStart(2, '0');
            const timeString = `${hours}:${minutes}`;
            
            messageElement.innerHTML = `
                <p>${message}</p>
                <span class="message-time">${timeString}</span>
            `;
            
            // Add message to chat
            chatBody.appendChild(messageElement);
            
            // Clear input
            chatInput.value = '';
            
            // Scroll to bottom of chat
            chatBody.scrollTop = chatBody.scrollHeight;
            
            // Simulate agent response after 1 second
            setTimeout(function() {
                // Create agent message element
                const agentMessage = document.createElement('div');
                agentMessage.className = 'chat-message agent';
                
                // Sample responses
                const responses = [
                    "Thank you for your message. Let me check that for you.",
                    "I understand your concern. Could you provide more details about your issue?",
                    "I'll be happy to help you with setting up a new route. Do you have specific locations in mind?",
                    "Let me connect you with our route management specialist for more detailed assistance.",
                    "Is there anything else you'd like to know about our transport management features?"
                ];
                
                // Select random response
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                
                agentMessage.innerHTML = `
                    <p>${randomResponse}</p>
                    <span class="message-time">${timeString}</span>
                `;
                
                // Add agent message to chat
                chatBody.appendChild(agentMessage);
                
                // Scroll to bottom of chat
                chatBody.scrollTop = chatBody.scrollHeight;
            }, 1000);
        }
    }
    
    // ========== TICKET DETAIL MODAL ==========
    const viewButtons = document.querySelectorAll('.view-btn');
    const ticketDetailModal = document.getElementById('ticket-detail-modal');
    const closeTicketModal = document.getElementById('close-ticket-modal');
    
    // Open ticket detail modal
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const ticketId = this.getAttribute('data-id');
            
            // Here you would normally fetch ticket details from the server
            // For demo purposes, we're using the hardcoded details in the HTML
            
            // Show the ticket-id in the modal
            document.getElementById('modal-ticket-id').textContent = ticketId;
            
            // Display modal
            ticketDetailModal.style.display = 'flex';
            overlay.style.display = 'block';
        });
    });
    
    // Close ticket detail modal
    if (closeTicketModal) {
        closeTicketModal.addEventListener('click', function() {
            ticketDetailModal.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // Send reply in ticket detail modal
    const sendReplyBtn = document.querySelector('.send-reply-btn');
    const replyMessage = document.getElementById('reply-message');
    
    if (sendReplyBtn && replyMessage) {
        sendReplyBtn.addEventListener('click', function() {
            const message = replyMessage.value.trim();
            
            if (message) {
                // Here you would normally send the reply to the server
                // For demo purposes, we'll just show a success alert
                
                alert('Reply sent successfully!');
                
                // Clear textarea
                replyMessage.value = '';
            } else {
                alert('Please enter a message before sending.');
            }
        });
    }
    
    // Resolve ticket
    const resolveTicketBtn = document.getElementById('resolve-ticket');
    
    if (resolveTicketBtn) {
        resolveTicketBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to mark this ticket as resolved?')) {
                // Here you would normally update the ticket status on the server
                // For demo purposes, we'll just show a success alert
                
                alert('Ticket marked as resolved successfully!');
                
                // Close modal
                ticketDetailModal.style.display = 'none';
                overlay.style.display = 'none';
                
                // Refresh tickets (in a real app, this might reload the ticket list)
                // For demo, we'll just switch to the Resolved Tickets tab
                document.querySelector('[data-tab="resolved-tickets"]').click();
            }
        });
    }
    
    // Escalate ticket
    const escalateTicketBtn = document.getElementById('escalate-ticket');
    
    if (escalateTicketBtn) {
        escalateTicketBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to escalate this ticket to a higher support tier?')) {
                // Here you would normally update the ticket priority on the server
                // For demo purposes, we'll just show a success alert
                
                alert('Ticket has been escalated successfully!');
                
                // Update ticket status in modal (for demo purposes)
                document.getElementById('modal-ticket-status').textContent = 'Escalated';
                document.getElementById('modal-ticket-status').className = 'ticket-status-badge high';
            }
        });
    }
    
    // Help Category Selection
    const helpCategories = document.querySelectorAll('.help-category');
    
    helpCategories.forEach(category => {
        category.addEventListener('click', function() {
            const categoryValue = this.getAttribute('data-category');
            
            // Switch to create ticket tab
            document.querySelector('[data-tab="create-ticket"]').click();
            
            // Set the category in the dropdown
            const categorySelect = document.getElementById('ticket-category');
            if (categorySelect) {
                // Find the option with matching value
                const options = Array.from(categorySelect.options);
                const option = options.find(opt => opt.value === categoryValue);
                
                if (option) {
                    categorySelect.value = categoryValue;
                }
            }
            
            // Scroll to form
            document.getElementById('ticket-form').scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // Help Search
    const searchInput = document.getElementById('help-search');
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const searchTerm = this.value.trim().toLowerCase();
                
                if (searchTerm) {
                    // In a real application, this would search the knowledge base
                    // For demo purposes, we'll just check if the search term matches any FAQ
                    
                    let found = false;
                    
                    // Check FAQs
                    const accordionItems = document.querySelectorAll('.accordion-item');
                    accordionItems.forEach(item => {
                        const heading = item.querySelector('.accordion-header span').textContent.toLowerCase();
                        const content = item.querySelector('.accordion-content').textContent.toLowerCase();
                        
                        if (heading.includes(searchTerm) || content.includes(searchTerm)) {
                            // Scroll to this FAQ
                            item.scrollIntoView({ behavior: 'smooth' });
                            
                            // Open this FAQ
                            item.classList.add('active');
                            
                            // Mark as found
                            found = true;
                            
                            // Exit after finding the first match
                            return;
                        }
                    });
                    
                    if (!found) {
                        // If no match found, suggest creating a ticket
                        alert('No direct matches found for your search. Would you like to create a support ticket instead?');
                        
                        // Switch to create ticket tab
                        document.querySelector('[data-tab="create-ticket"]').click();
                    }
                }
            }
        });
    }
    
    // Initialize the page
    function init() {
        // Activate first accordion item
        if (document.querySelector('.accordion-item')) {
            document.querySelector('.accordion-item').classList.add('active');
        }
        
        // Set current date for ticket form
        const today = new Date();
        const dateString = today.toISOString().split('T')[0];
        
        // Set form dates if elements exist
        const startDateInput = document.getElementById('start-date');
        const endDateInput = document.getElementById('end-date');
        
        if (startDateInput) {
            startDateInput.value = dateString;
        }
        
        if (endDateInput) {
            endDateInput.value = dateString;
        }
    }
    
    // Call initialization
    init();
});