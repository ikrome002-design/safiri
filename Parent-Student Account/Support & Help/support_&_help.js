/**
 * Support & Help JavaScript
 * Safiri by Citrus
 */

document.addEventListener('DOMContentLoaded', function() {
    // Update current time
    updateCurrentTime();
    setInterval(updateCurrentTime, 60000); // Update every minute
    
    // Initialize the header popup functionality
    initializePopups();
    
    // Initialize the tab switching functionality
    initializeTabs();
    
    // Initialize form event handlers
    initializeFormHandlers();
    
    // Initialize chat functionality
    initializeChat();
    
    // Initialize accordion functionality
    initializeAccordions();
});

/**
 * Updates the current time displayed in the header
 */
function updateCurrentTime() {
    const currentTimeElement = document.getElementById('currentTime');
    const now = new Date();
    
    // Format time based on user preference (default to 12-hour format)
    const timeFormat = localStorage.getItem('timeFormat') || '12';
    
    let hours = now.getHours();
    let timeString = '';
    
    if (timeFormat === '12') {
        const period = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12; // Convert to 12-hour format
        timeString = `${hours}:${String(now.getMinutes()).padStart(2, '0')} ${period}`;
    } else {
        timeString = `${String(hours).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    }
    
    if (currentTimeElement) {
        currentTimeElement.textContent = timeString;
    }
}

/**
 * Initialize popups for user profile and notifications
 */
function initializePopups() {
    const userProfile = document.getElementById('userProfile');
    const profilePopup = document.getElementById('profilePopup');
    const notificationIcon = document.getElementById('notificationIcon');
    const notificationsPopup = document.getElementById('notificationsPopup');
    
    // Toggle profile popup
    if (userProfile && profilePopup) {
        userProfile.addEventListener('click', function(e) {
            e.stopPropagation();
            profilePopup.classList.toggle('show');
            
            // Close notifications if open
            if (notificationsPopup && notificationsPopup.classList.contains('show')) {
                notificationsPopup.classList.remove('show');
            }
        });
    }
    
    // Toggle notifications popup
    if (notificationIcon && notificationsPopup) {
        notificationIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            notificationsPopup.classList.toggle('show');
            
            // Close profile if open
            if (profilePopup && profilePopup.classList.contains('show')) {
                profilePopup.classList.remove('show');
            }
        });
    }
    
    // Close popups when clicking elsewhere
    document.addEventListener('click', function() {
        if (profilePopup && profilePopup.classList.contains('show')) {
            profilePopup.classList.remove('show');
        }
        
        if (notificationsPopup && notificationsPopup.classList.contains('show')) {
            notificationsPopup.classList.remove('show');
        }
    });
    
    // Prevent closing popups when clicking inside them
    if (profilePopup) {
        profilePopup.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
    
    if (notificationsPopup) {
        notificationsPopup.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
}

/**
 * Initialize tab switching functionality
 */
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabButtons.length && tabContents.length) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons and contents
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Add active class to the clicked button
                this.classList.add('active');
                
                // Show the corresponding content
                const tabId = this.getAttribute('data-tab');
                const activeContent = document.getElementById(tabId);
                
                if (activeContent) {
                    activeContent.classList.add('active');
                }
            });
        });
    }
    
    // Chat tabs
    const chatOptionButtons = document.querySelectorAll('.chat-option-button');
    if (chatOptionButtons.length) {
        chatOptionButtons.forEach(button => {
            button.addEventListener('click', function() {
                chatOptionButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // In a real application, this would switch between chat views
                // For demonstration, we'll just show a toast notification
                const option = this.getAttribute('data-option');
                showToast(`Switched to ${option.replace('-', ' ')}`);
            });
        });
    }
    
    // Feedback option tabs
    const feedbackOptions = document.querySelectorAll('.feedback-option');
    const feedbackForms = document.querySelectorAll('.feedback-form');
    
    if (feedbackOptions.length && feedbackForms.length) {
        feedbackOptions.forEach(option => {
            option.addEventListener('click', function() {
                feedbackOptions.forEach(opt => opt.classList.remove('active'));
                feedbackForms.forEach(form => form.classList.remove('active'));
                
                this.classList.add('active');
                
                const formId = this.getAttribute('data-form') + '-form';
                const activeForm = document.getElementById(formId);
                
                if (activeForm) {
                    activeForm.classList.add('active');
                }
            });
        });
    }
    
    // Ticket filters
    const filterButtons = document.querySelectorAll('.filter-button');
    if (filterButtons.length) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // In a real application, this would filter the tickets
                // For demonstration, we'll just show a toast notification
                const filter = this.getAttribute('data-filter');
                showToast(`Filtering tickets: ${filter}`);
            });
        });
    }
}

/**
 * Initialize form event handlers
 */
function initializeFormHandlers() {
    // Contact method change
    const contactMethod = document.getElementById('contactMethod');
    const phoneGroup = document.getElementById('phoneGroup');
    
    if (contactMethod && phoneGroup) {
        contactMethod.addEventListener('change', function() {
            if (this.value === 'phone') {
                phoneGroup.style.display = 'block';
            } else {
                phoneGroup.style.display = 'none';
            }
        });
    }
    
    // File upload preview
    const fileInput = document.getElementById('ticketAttachments');
    const attachedFiles = document.getElementById('attachedFiles');
    const fileUploadBox = document.querySelector('.file-upload-box');
    
    if (fileInput && attachedFiles && fileUploadBox) {
        fileUploadBox.addEventListener('click', function() {
            fileInput.click();
        });
        
        fileInput.addEventListener('change', function() {
            attachedFiles.innerHTML = '';
            
            if (this.files.length > 0) {
                for (let i = 0; i < this.files.length; i++) {
                    const file = this.files[i];
                    const fileSize = (file.size / 1024).toFixed(2);
                    
                    const fileElement = document.createElement('div');
                    fileElement.className = 'attached-file';
                    fileElement.innerHTML = `
                        <i class="fa-solid fa-file"></i>
                        <span class="file-name">${file.name}</span>
                        <span class="file-size">${fileSize} KB</span>
                        <button type="button" class="file-remove" data-index="${i}">
                            <i class="fa-solid fa-times"></i>
                        </button>
                    `;
                    
                    attachedFiles.appendChild(fileElement);
                }
                
                // Add event listeners for remove buttons
                const removeButtons = document.querySelectorAll('.file-remove');
                removeButtons.forEach(button => {
                    button.addEventListener('click', function(e) {
                        e.preventDefault();
                        this.parentElement.remove();
                    });
                });
            }
        });
    }
    
    // Form submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('Form submitted successfully!');
        });
    });
}

/**
 * Initialize chat functionality
 */
function initializeChat() {
    const chatInput = document.querySelector('.message-input');
    const sendButton = document.querySelector('.send-button');
    const chatMessages = document.querySelector('.chat-messages');
    
    if (chatInput && sendButton && chatMessages) {
        // Send message on Enter key
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
        
        // Send message on button click
        sendButton.addEventListener('click', function() {
            sendMessage();
        });
        
        // Function to send a message
        function sendMessage() {
            const message = chatInput.value.trim();
            
            if (message !== '') {
                // Create message element
                const messageElement = document.createElement('div');
                messageElement.className = 'message user';
                
                const currentTime = new Date();
                const hours = currentTime.getHours() % 12 || 12;
                const minutes = String(currentTime.getMinutes()).padStart(2, '0');
                const ampm = currentTime.getHours() >= 12 ? 'PM' : 'AM';
                
                messageElement.innerHTML = `
                    <div class="message-content">
                        <p>${message}</p>
                    </div>
                    <div class="message-time">${hours}:${minutes} ${ampm}</div>
                `;
                
                // Add message to chat
                chatMessages.appendChild(messageElement);
                
                // Clear input
                chatInput.value = '';
                
                // Scroll to bottom
                chatMessages.scrollTop = chatMessages.scrollHeight;
                
                // Simulate agent typing after a short delay
                setTimeout(() => {
                    const typingElement = document.createElement('div');
                    typingElement.className = 'message agent typing';
                    typingElement.innerHTML = `
                        <div class="message-avatar">
                            <i class="fa-solid fa-headset"></i>
                        </div>
                        <div class="message-content">
                            <div class="typing-indicator">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    `;
                    
                    chatMessages.appendChild(typingElement);
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                    
                    // Simulate agent response after typing
                    setTimeout(() => {
                        chatMessages.removeChild(typingElement);
                        
                        const responseElement = document.createElement('div');
                        responseElement.className = 'message agent';
                        
                        const responses = [
                            "I understand your concern. Let me check that for you right away.",
                            "Thank you for the information. I'm looking into this issue now.",
                            "I see what's happening here. Let me suggest a solution for you.",
                            "That's a good question. Here's what you need to know about that."
                        ];
                        
                        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                        
                        responseElement.innerHTML = `
                            <div class="message-avatar">
                                <i class="fa-solid fa-headset"></i>
                            </div>
                            <div class="message-content">
                                <div class="message-sender">Support Agent (Daniel)</div>
                                <p>${randomResponse}</p>
                            </div>
                            <div class="message-time">${hours}:${minutes} ${ampm}</div>
                        `;
                        
                        chatMessages.appendChild(responseElement);
                        chatMessages.scrollTop = chatMessages.scrollHeight;
                    }, 2000);
                }, 500);
            }
        }
    }
}

/**
 * Initialize accordion functionality
 */
function initializeAccordions() {
    // FAQ accordions
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    if (faqQuestions.length) {
        faqQuestions.forEach(question => {
            question.addEventListener('click', function() {
                const faqItem = this.parentElement;
                
                if (faqItem.classList.contains('active')) {
                    faqItem.classList.remove('active');
                } else {
                    // Close other open items
                    document.querySelectorAll('.faq-item.active').forEach(item => {
                        item.classList.remove('active');
                    });
                    
                    faqItem.classList.add('active');
                }
            });
        });
    }
}

/**
 * Show a toast notification
 * @param {string} message - Message to display in toast
 */
function showToast(message) {
    // Check if a toast container already exists
    let toastContainer = document.querySelector('.toast-container');
    
    // If not, create one
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
        
        // Add styles for the toast container
        toastContainer.style.position = 'fixed';
        toastContainer.style.bottom = '80px';
        toastContainer.style.right = '20px';
        toastContainer.style.zIndex = '9999';
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    // Style the toast
    toast.style.backgroundColor = 'var(--primary-color)';
    toast.style.color = 'white';
    toast.style.padding = '12px 20px';
    toast.style.borderRadius = '4px';
    toast.style.marginTop = '10px';
    toast.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    
    // Add the toast to the container
    toastContainer.appendChild(toast);
    
    // Trigger reflow to enable the transition
    void toast.offsetWidth;
    
    // Show the toast
    toast.style.opacity = '1';
    
    // Remove the toast after 3 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        
        // Remove from DOM after fade out
        setTimeout(() => {
            toast.remove();
            
            // Remove container if it's empty
            if (toastContainer.children.length === 0) {
                toastContainer.remove();
            }
        }, 300);
    }, 3000);
}