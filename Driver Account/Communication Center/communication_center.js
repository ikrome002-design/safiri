/**
 * Safiri by Citrus - Communication Center JavaScript
 * Main functionality for the communication center page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Update current date and time
    updateDateTime();
    
    // Initialize all event listeners
    initializeEventListeners();
});

/**
 * Updates the current date and time display
 */
function updateDateTime() {
    const currentDateTimeElement = document.getElementById('currentDateTime');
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
    
    // Update every minute
    setTimeout(updateDateTime, 60000);
}

/**
 * Initialize all event listeners for the page
 */
function initializeEventListeners() {
    // Toggle notifications popup
    const notificationsToggle = document.getElementById('notificationsToggle');
    const notificationsPopup = document.getElementById('notificationsPopup');
    
    if (notificationsToggle && notificationsPopup) {
        notificationsToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            notificationsPopup.classList.toggle('active');
            // Close profile popup if open
            if (profilePopup.classList.contains('active')) {
                profilePopup.classList.remove('active');
            }
        });
    }
    
    // Toggle user profile popup
    const userProfileToggle = document.getElementById('userProfileToggle');
    const profilePopup = document.getElementById('profilePopup');
    
    if (userProfileToggle && profilePopup) {
        userProfileToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            profilePopup.classList.toggle('active');
            // Close notifications popup if open
            if (notificationsPopup.classList.contains('active')) {
                notificationsPopup.classList.remove('active');
            }
        });
    }
    
    // Close popups when clicking outside
    document.addEventListener('click', function(e) {
        if (notificationsPopup && !notificationsPopup.contains(e.target) && !notificationsToggle.contains(e.target)) {
            notificationsPopup.classList.remove('active');
        }
        
        if (profilePopup && !profilePopup.contains(e.target) && !userProfileToggle.contains(e.target)) {
            profilePopup.classList.remove('active');
        }
    });
    
    // Chat tabs navigation
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Hide all contact lists
            const contactLists = document.querySelectorAll('.contact-list');
            contactLists.forEach(list => list.classList.remove('active'));
            
            // Show the corresponding contact list
            const tabId = this.getAttribute('data-tab');
            const targetList = document.getElementById(tabId + '-list');
            if (targetList) {
                targetList.classList.add('active');
            }
        });
    });
    
    // Handle contact selection
    const contactItems = document.querySelectorAll('.contact-item');
    
    contactItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all contacts
            contactItems.forEach(contact => contact.classList.remove('active'));
            // Add active class to clicked contact
            this.classList.add('active');
            
            // Mark as read if unread
            if (this.classList.contains('unread')) {
                this.classList.remove('unread');
                const unreadBadge = this.querySelector('.unread-badge');
                if (unreadBadge) {
                    unreadBadge.remove();
                }
                
                // Update unread message count in stats
                updateUnreadCount();
            }
            
            // In a real app, this would load the conversation for the selected contact
            // For demo, we'll just update the chat header info
            const contactName = this.querySelector('.contact-name').textContent.split(' ')[0] + ' ' + this.querySelector('.contact-name').textContent.split(' ')[1];
            const contactType = this.querySelector('.contact-tag').textContent;
            
            updateChatHeader(contactName, contactType);
            
            // For parent contacts, show child details button
            const viewChildBtn = document.getElementById('viewChildBtn');
            if (viewChildBtn) {
                if (contactType.trim() === 'Parent') {
                    viewChildBtn.style.display = 'flex';
                } else {
                    viewChildBtn.style.display = 'none';
                }
            }
        });
    });
    
    // View child details
    const viewChildBtn = document.getElementById('viewChildBtn');
    const childDetailsPanel = document.getElementById('childDetailsPanel');
    const closeChildDetailsBtn = document.getElementById('closeChildDetailsBtn');
    
    if (viewChildBtn && childDetailsPanel) {
        viewChildBtn.addEventListener('click', function() {
            childDetailsPanel.classList.add('active');
        });
    }
    
    if (closeChildDetailsBtn) {
        closeChildDetailsBtn.addEventListener('click', function() {
            childDetailsPanel.classList.remove('active');
        });
    }
    
    // Send message functionality
    const messageInput = document.getElementById('messageInput');
    const sendMessageBtn = document.getElementById('sendMessageBtn');
    
    if (messageInput && sendMessageBtn) {
        // Send on button click
        sendMessageBtn.addEventListener('click', function() {
            sendMessage();
        });
        
        // Send on Enter key (but allow Shift+Enter for new line)
        messageInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
    }
    
    // Message templates
    const templateItems = document.querySelectorAll('.template-item');
    
    templateItems.forEach(item => {
        item.addEventListener('click', function() {
            const template = this.getAttribute('data-template');
            if (messageInput) {
                messageInput.value = template;
                messageInput.focus();
            }
        });
    });
    
    // SOS button functionality
    const sosButton = document.getElementById('sosButton');
    const sosConfirmModal = document.getElementById('sosConfirmModal');
    const closeSosConfirmBtn = document.getElementById('closeSosConfirmBtn');
    const cancelSosBtn = document.getElementById('cancelSosBtn');
    const confirmSosBtn = document.getElementById('confirmSosBtn');
    
    if (sosButton && sosConfirmModal) {
        sosButton.addEventListener('click', function() {
            sosConfirmModal.style.display = 'flex';
        });
    }
    
    if (closeSosConfirmBtn) {
        closeSosConfirmBtn.addEventListener('click', function() {
            sosConfirmModal.style.display = 'none';
        });
    }
    
    if (cancelSosBtn) {
        cancelSosBtn.addEventListener('click', function() {
            sosConfirmModal.style.display = 'none';
        });
    }
    
    // Emergency options selection
    const emergencyOptions = document.querySelectorAll('.emergency-option');
    
    emergencyOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove selected class from all options
            emergencyOptions.forEach(opt => opt.classList.remove('selected'));
            // Add selected class to clicked option
            this.classList.add('selected');
        });
    });
    
    // Confirm SOS
    if (confirmSosBtn) {
        confirmSosBtn.addEventListener('click', function() {
            const selectedOption = document.querySelector('.emergency-option.selected');
            let emergencyType = 'general';
            
            if (selectedOption) {
                emergencyType = selectedOption.getAttribute('data-type');
            }
            
            // In a real app, this would send the emergency alert to the server
            showToast(`Emergency ${emergencyType} alert sent! Help is on the way.`, 'error');
            
            sosConfirmModal.style.display = 'none';
            
            // Simulate response after 3 seconds
            setTimeout(() => {
                addSystemMessage('Emergency response team has been notified. Stay where you are, help is on the way.');
                
                // Simulate call notification after another 2 seconds
                setTimeout(() => {
                    showToast('Incoming call from Emergency Support', 'error');
                }, 2000);
            }, 3000);
        });
    }
    
    // Emergency call buttons
    const emergencyCallBtns = document.querySelectorAll('.emergency-call-btn');
    
    emergencyCallBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const contactName = this.parentElement.querySelector('h4').textContent;
            const phoneNumber = this.parentElement.querySelector('p').textContent;
            
            // In a real app, this would initiate a call
            showToast(`Calling ${contactName}: ${phoneNumber}...`, 'info');
        });
    });
    
    // Route info button
    const routeInfoBtn = document.getElementById('routeInfoBtn');
    
    if (routeInfoBtn) {
        routeInfoBtn.addEventListener('click', function() {
            showToast('Route information not available in this demo', 'info');
        });
    }
    
    // Call button
    const callBtn = document.getElementById('callBtn');
    
    if (callBtn) {
        callBtn.addEventListener('click', function() {
            showToast('Calling feature not available in this demo', 'info');
        });
    }
    
    // More options button
    const moreOptionsBtn = document.getElementById('moreOptionsBtn');
    const messageSettingsModal = document.getElementById('messageSettingsModal');
    const closeMessageSettingsBtn = document.getElementById('closeMessageSettingsBtn');
    
    if (moreOptionsBtn && messageSettingsModal) {
        moreOptionsBtn.addEventListener('click', function() {
            messageSettingsModal.style.display = 'flex';
        });
    }
    
    if (closeMessageSettingsBtn) {
        closeMessageSettingsBtn.addEventListener('click', function() {
            messageSettingsModal.style.display = 'none';
        });
    }
    
    // Template management
    const editTemplateBtns = document.querySelectorAll('.edit-template-btn');
    const deleteTemplateBtns = document.querySelectorAll('.delete-template-btn');
    const addTemplateBtn = document.querySelector('.add-template-btn');
    
    editTemplateBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const templateItem = this.closest('.template-item-editable');
            const templateContent = templateItem.querySelector('.template-content p').textContent;
            
            // Simple edit implementation for demo
            const newContent = prompt('Edit template:', templateContent);
            
            if (newContent && newContent.trim() !== '') {
                templateItem.querySelector('.template-content p').textContent = newContent;
                showToast('Template updated', 'success');
            }
        });
    });
    
    deleteTemplateBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const templateItem = this.closest('.template-item-editable');
            
            if (confirm('Are you sure you want to delete this template?')) {
                templateItem.remove();
                showToast('Template deleted', 'success');
            }
        });
    });
    
    if (addTemplateBtn) {
        addTemplateBtn.addEventListener('click', function() {
            const newContent = prompt('Enter new template:');
            
            if (newContent && newContent.trim() !== '') {
                const templateManagement = document.querySelector('.template-management');
                const newTemplate = document.createElement('div');
                newTemplate.className = 'template-item-editable';
                newTemplate.innerHTML = `
                    <div class="template-content">
                        <p>${newContent}</p>
                    </div>
                    <div class="template-actions">
                        <button class="edit-template-btn"><i class="fas fa-edit"></i></button>
                        <button class="delete-template-btn"><i class="fas fa-trash"></i></button>
                    </div>
                `;
                
                // Insert before add button
                templateManagement.insertBefore(newTemplate, addTemplateBtn);
                
                // Add event listeners to new buttons
                newTemplate.querySelector('.edit-template-btn').addEventListener('click', function() {
                    const templateContent = this.closest('.template-item-editable').querySelector('.template-content p').textContent;
                    const newContent = prompt('Edit template:', templateContent);
                    
                    if (newContent && newContent.trim() !== '') {
                        this.closest('.template-item-editable').querySelector('.template-content p').textContent = newContent;
                        showToast('Template updated', 'success');
                    }
                });
                
                newTemplate.querySelector('.delete-template-btn').addEventListener('click', function() {
                    if (confirm('Are you sure you want to delete this template?')) {
                        this.closest('.template-item-editable').remove();
                        showToast('Template deleted', 'success');
                    }
                });
                
                showToast('New template added', 'success');
            }
        });
    }
    
    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === messageSettingsModal) {
            messageSettingsModal.style.display = 'none';
        }
        
        if (e.target === sosConfirmModal) {
            sosConfirmModal.style.display = 'none';
        }
    });
    
    // Toggle mobile sidebar
    const toggleMenu = document.querySelector('.toggle-menu');
    const sidebar = document.querySelector('.sidebar');
    
    if (toggleMenu && sidebar) {
        toggleMenu.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
}

/**
 * Updates the chat header with contact information
 * @param {string} name - Contact name
 * @param {string} type - Contact type (Parent, School, Group, etc.)
 */
function updateChatHeader(name, type) {
    const chatHeaderTitle = document.querySelector('.chat-header h3');
    const contactTag = document.querySelector('.chat-header .contact-tag');
    const contactAvatar = document.querySelector('.chat-header .contact-avatar i');
    
    if (chatHeaderTitle) {
        chatHeaderTitle.textContent = name;
    }
    
    if (contactTag) {
        contactTag.textContent = type;
        
        // Update tag class based on contact type
        contactTag.className = 'contact-tag';
        
        if (type.trim() === 'Parent') {
            contactTag.classList.add('parent-tag');
        } else if (type.trim() === 'School' || type.trim() === 'Principal') {
            contactTag.classList.add('school-tag');
        } else if (type.trim() === 'Group') {
            contactTag.classList.add('group-tag');
        } else if (type.trim() === 'Support') {
            contactTag.classList.add('support-tag');
        }
    }
    
    if (contactAvatar) {
        // Update avatar icon based on contact type
        contactAvatar.className = '';
        
        if (type.trim() === 'Parent') {
            contactAvatar.classList.add('fas', 'fa-user');
        } else if (type.trim() === 'School') {
            contactAvatar.classList.add('fas', 'fa-school');
        } else if (type.trim() === 'Principal') {
            contactAvatar.classList.add('fas', 'fa-user-tie');
        } else if (type.trim() === 'Group') {
            contactAvatar.classList.add('fas', 'fa-users');
        } else if (type.trim() === 'Support') {
            contactAvatar.classList.add('fas', 'fa-headset');
        }
    }
}

/**
 * Updates the unread message count in the stats
 */
function updateUnreadCount() {
    // Count unread messages
    const unreadItems = document.querySelectorAll('.contact-item.unread');
    const unreadCount = unreadItems.length;
    
    // Update stat
    const unreadStat = document.querySelector('.stat-number');
    if (unreadStat) {
        unreadStat.textContent = unreadCount;
    }
}

/**
 * Sends a message from the input field
 */
function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (messageInput && chatMessages && messageInput.value.trim() !== '') {
        const messageText = messageInput.value.trim();
        
        // Create message element
        const messageElement = document.createElement('div');
        messageElement.className = 'message-item sent';
        
        // Get current time
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const timeString = `${hours}:${minutes}`;
        
        messageElement.innerHTML = `
            <div class="message-content">
                <div class="message-info">
                    <span class="message-time">${timeString}</span>
                </div>
                <div class="message-text">
                    ${messageText}
                </div>
            </div>
        `;
        
        // Add to chat
        chatMessages.appendChild(messageElement);
        
        // Clear input
        messageInput.value = '';
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Simulate response for demo
        simulateResponse();
    }
}

/**
 * Adds a system message to the chat
 * @param {string} text - Message text
 */
function addSystemMessage(text) {
    const chatMessages = document.getElementById('chatMessages');
    
    if (chatMessages) {
        // Create message element
        const messageElement = document.createElement('div');
        messageElement.className = 'message-date-separator';
        
        messageElement.innerHTML = `
            <span>SYSTEM ALERT</span>
        `;
        
        // Add system message
        const systemMessage = document.createElement('div');
        systemMessage.className = 'message-item received';
        
        // Get current time
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const timeString = `${hours}:${minutes}`;
        
        systemMessage.innerHTML = `
            <div class="message-avatar support">
                <i class="fas fa-exclamation-triangle"></i>
            </div>
            <div class="message-content">
                <div class="message-info">
                    <span class="message-sender">SYSTEM</span>
                    <span class="message-time">${timeString}</span>
                </div>
                <div class="message-text">
                    ${text}
                </div>
            </div>
        `;
        
        // Add to chat
        chatMessages.appendChild(messageElement);
        chatMessages.appendChild(systemMessage);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

/**
 * Simulates a response for demo purposes
 */
function simulateResponse() {
    // Get active contact
    const activeContact = document.querySelector('.contact-item.active');
    
    if (!activeContact) {
        return;
    }
    
    const contactName = activeContact.querySelector('.contact-name').textContent.split(' ')[0] + ' ' + activeContact.querySelector('.contact-name').textContent.split(' ')[1];
    const contactType = activeContact.querySelector('.contact-tag').textContent.trim();
    
    // Wait 1-3 seconds before responding
    const responseTime = Math.floor(Math.random() * 2000) + 1000;
    
    setTimeout(() => {
        // Show typing indicator (could be implemented in a real app)
        
        // Generate response based on contact type
        let response = '';
        
        if (contactType === 'Parent') {
            const responses = [
                'Thank you for letting me know!',
                'I understand, we will make the necessary arrangements.',
                'Your child will be picked up on time.',
                'We will ensure your childs safety throughout the journey.',
                'Thank you for your prompt response.'
            ];
            response = responses[Math.floor(Math.random() * responses.length)];
        } else if (contactType === 'School' || contactType === 'Principal') {
            const responses = [
                'Thank you for the update.',
                'We will make the necessary arrangements.',
                'The information has been noted.',
                'We appreciate your cooperation.',
                'This has been confirmed.'
            ];
            response = responses[Math.floor(Math.random() * responses.length)];
        } else if (contactType === 'Group') {
            const responses = [
                'Thank you for the update to all parents.',
                'This information will be shared with all parents.',
                'All parents have been notified.',
                'Thank you for keeping everyone informed.',
                'The group has received your message.'
            ];
            response = responses[Math.floor(Math.random() * responses.length)];
        } else if (contactType === 'Support') {
            const responses = [
                'How can we assist you further?',
                'We are here to help with any issues.',
                'Your request has been logged and will be addressed promptly.',
                'Thank you for bringing this to our attention.',
                'Is there anything else you need help with?'
            ];
            response = responses[Math.floor(Math.random() * responses.length)];
        }
        
        // Create message element
        const chatMessages = document.getElementById('chatMessages');
        
        if (chatMessages) {
            const messageElement = document.createElement('div');
            messageElement.className = 'message-item received';
            
            // Get avatar icon based on contact type
            let avatarIcon = 'fa-user';
            if (contactType === 'School') {
                avatarIcon = 'fa-school';
            } else if (contactType === 'Principal') {
                avatarIcon = 'fa-user-tie';
            } else if (contactType === 'Group') {
                avatarIcon = 'fa-users';
            } else if (contactType === 'Support') {
                avatarIcon = 'fa-headset';
            }
            
            // Get current time
            const now = new Date();
            const hours = now.getHours().toString().padStart(2, '0');
            const minutes = now.getMinutes().toString().padStart(2, '0');
            const timeString = `${hours}:${minutes}`;
            
            messageElement.innerHTML = `
                <div class="message-avatar">
                    <i class="fas ${avatarIcon}"></i>
                </div>
                <div class="message-content">
                    <div class="message-info">
                        <span class="message-sender">${contactName}</span>
                        <span class="message-time">${timeString}</span>
                    </div>
                    <div class="message-text">
                        ${response}
                    </div>
                </div>
            `;
            
            // Add to chat
            chatMessages.appendChild(messageElement);
            
            // Scroll to bottom
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }, responseTime);
}

/**
 * Shows a toast notification
 * @param {string} message - The message to display
 * @param {string} type - The type of toast ('success', 'error', 'info')
 */
function showToast(message, type = 'info') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    
    // Add icon based on type
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'exclamation-circle';
    
    toast.innerHTML = `<i class="fas fa-${icon}"></i>${message}`;
    
    // Append to body
    document.body.appendChild(toast);
    
    // Add show class after a small delay (for animation)
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

/**
 * Add CSS for toast notifications
 */
const toastStyle = document.createElement('style');
toastStyle.textContent = `
.toast {
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 12px 20px;
    border-radius: 5px;
    background-color: #333;
    color: white;
    display: flex;
    align-items: center;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
    transform: translateY(100px);
    opacity: 0;
    transition: all 0.3s ease;
    z-index: 1001;
    font-family: 'Inter', sans-serif;
    font-size: 14px;
    max-width: 300px;
}

.toast.show {
    transform: translateY(0);
    opacity: 1;
}

.toast i {
    margin-right: 10px;
    font-size: 16px;
}

.toast.success {
    background-color: #4CAF50;
    color: white;
}

.toast.error {
    background-color: #F44336;
    color: white;
}

.toast.info {
    background-color: #2196F3;
    color: white;
}
`;

document.head.appendChild(toastStyle);