/**
 * Communication Center JavaScript
 * Safiri by Citrus
 */

// DOM Elements
const notificationToggle = document.getElementById('notification-toggle');
const notificationsPopup = document.getElementById('notifications-popup');
const profileToggle = document.getElementById('profile-toggle');
const profilePopup = document.getElementById('profile-popup');
const currentDateTimeElement = document.getElementById('current-date-time');
const contactTabs = document.querySelectorAll('.tab-btn');
const contactLists = document.querySelectorAll('.contact-list');
const contactItems = document.querySelectorAll('.contact-item');
const chatMessages = document.getElementById('chat-messages');
const mediaTabs = document.querySelectorAll('.media-tab');
const mediaContents = document.querySelectorAll('.media-content');
const closeDetailsBtn = document.querySelector('.close-details-btn');
const detailsPanel = document.querySelector('.details-panel');
const chatInputTextarea = document.querySelector('.input-field textarea');
const sendBtn = document.querySelector('.send-btn');

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Update date and time
    updateDateTime();
    
    // Initialize event listeners
    initEventListeners();
    
    // Auto-resize textarea
    setupTextareaAutoResize();
    
    // Scroll to bottom of chat messages
    scrollToBottom();
});

// Initialize event listeners
function initEventListeners() {
    // Notification toggle
    if (notificationToggle) {
        notificationToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            notificationsPopup.classList.toggle('show');
            profilePopup.classList.remove('show');
        });
    }
    
    // Profile toggle
    if (profileToggle) {
        profileToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            profilePopup.classList.toggle('show');
            notificationsPopup.classList.remove('show');
        });
    }
    
    // Close popups when clicking outside
    document.addEventListener('click', function(event) {
        if (!notificationToggle?.contains(event.target) && 
            !notificationsPopup?.contains(event.target) &&
            !profileToggle?.contains(event.target) && 
            !profilePopup?.contains(event.target)) {
            notificationsPopup?.classList.remove('show');
            profilePopup?.classList.remove('show');
        }
    });
    
    // Contact tabs
    contactTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.getAttribute('data-tab');
            
            // Remove active class from all tabs and lists
            contactTabs.forEach(t => t.classList.remove('active'));
            contactLists.forEach(list => list.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding list
            tab.classList.add('active');
            document.getElementById(`${tabId}-list`).classList.add('active');
        });
    });
    
    // Contact items
    contactItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all contact items
            contactItems.forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked item
            item.classList.add('active');
            
            // In a real app, this would load the conversation for the selected contact
            // For demo purposes, we're just showing the same conversation
        });
    });
    
    // Media tabs
    mediaTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const mediaId = tab.getAttribute('data-media');
            
            // Remove active class from all media tabs and contents
            mediaTabs.forEach(t => t.classList.remove('active'));
            mediaContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            tab.classList.add('active');
            document.getElementById(`${mediaId}-content`).classList.add('active');
        });
    });
    
    // Close details panel on smaller screens
    if (closeDetailsBtn) {
        closeDetailsBtn.addEventListener('click', () => {
            detailsPanel.style.display = 'none';
        });
    }
    
    // Send message
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }
    
    // Send message on Enter (but allow Shift+Enter for new line)
    if (chatInputTextarea) {
        chatInputTextarea.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
    }
    
    // Make notification items clickable
    const notificationItems = document.querySelectorAll('.notification-item');
    notificationItems.forEach(item => {
        item.addEventListener('click', () => {
            // In a real app, this would navigate to the related content
            notificationsPopup.classList.remove('show');
        });
    });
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
    if (currentDateTimeElement) {
        currentDateTimeElement.textContent = now.toLocaleDateString('en-US', options);
    }
    
    // Update every minute
    setTimeout(updateDateTime, 60000);
}

// Auto-resize textarea as user types
function setupTextareaAutoResize() {
    if (chatInputTextarea) {
        chatInputTextarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });
    }
}

// Scroll to bottom of chat messages
function scrollToBottom() {
    if (chatMessages) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// Send a new message
function sendMessage() {
    if (!chatInputTextarea || chatInputTextarea.value.trim() === '') return;
    
    const messageText = chatInputTextarea.value.trim();
    
    // Create new message element
    const messageElement = document.createElement('div');
    messageElement.className = 'message sent';
    
    const currentTime = new Date();
    const timeString = `${currentTime.getHours()}:${String(currentTime.getMinutes()).padStart(2, '0')}`;
    
    messageElement.innerHTML = `
        <div class="message-content">
            <div class="message-header">
                <span class="message-time">${timeString}</span>
                <span class="message-status">
                    <i class="fas fa-check"></i>
                </span>
            </div>
            <div class="message-bubble">
                <p>${messageText}</p>
            </div>
        </div>
    `;
    
    // Add message to chat
    chatMessages.appendChild(messageElement);
    
    // Clear input
    chatInputTextarea.value = '';
    chatInputTextarea.style.height = 'auto';
    
    // Scroll to bottom
    scrollToBottom();
    
    // Simulate received message after a delay (for demo purposes)
    setTimeout(() => {
        simulateReceivedMessage();
    }, 1000);
}

// Simulate receiving a message (for demo purposes)
function simulateReceivedMessage() {
    const responses = [
        "The drop-off time will remain the same at 4:00 PM.",
        "Yes, all buses on this route will follow the new schedule.",
        "You're welcome! I'll send you a reminder on Sunday evening as well.",
        "Please let me know if you have any other questions about the new route.",
        "I've notified the driver about your concern."
    ];
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    // Create new message element
    const messageElement = document.createElement('div');
    messageElement.className = 'message received';
    
    const currentTime = new Date();
    const timeString = `${currentTime.getHours()}:${String(currentTime.getMinutes()).padStart(2, '0')}`;
    
    messageElement.innerHTML = `
        <div class="message-avatar">
            <img src="/api/placeholder/32/32" alt="Transport Manager">
        </div>
        <div class="message-content">
            <div class="message-header">
                <span class="message-sender">Transport Manager</span>
                <span class="message-time">${timeString}</span>
            </div>
            <div class="message-bubble">
                <p>${randomResponse}</p>
            </div>
        </div>
    `;
    
    // Add message to chat
    chatMessages.appendChild(messageElement);
    
    // Update last message in contact list
    const activeContact = document.querySelector('.contact-item.active .contact-info p');
    if (activeContact) {
        activeContact.textContent = randomResponse;
    }
    
    // Scroll to bottom
    scrollToBottom();
}

// Handle window resize for responsive layout
window.addEventListener('resize', function() {
    // Check window width and adjust layout if needed
    if (window.innerWidth > 1200 && detailsPanel) {
        detailsPanel.style.display = 'flex';
    }
});