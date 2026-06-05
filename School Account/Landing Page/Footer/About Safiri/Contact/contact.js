/**
 * Safiri by Citrus - Contact Page JavaScript
 * Created: March 2025
 */

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle functionality
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
    }
    
    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get submit button and spinner
            const submitBtn = this.querySelector('.submit-btn');
            const btnText = submitBtn.querySelector('.btn-text');
            const spinner = submitBtn.querySelector('.spinner');
            
            // Show loading spinner
            btnText.textContent = 'Sending...';
            spinner.classList.remove('hidden');
            submitBtn.disabled = true;
            
            // Simulating form submission with a delay
            setTimeout(function() {
                // In a real implementation, you would send the form data to your server here
                
                // Hide spinner and show success message
                spinner.classList.add('hidden');
                btnText.textContent = 'Message Sent!';
                
                // Reset form after a delay
                setTimeout(function() {
                    contactForm.reset();
                    btnText.textContent = 'Submit';
                    submitBtn.disabled = false;
                    
                    // Show success message
                    showNotification('Your message has been sent successfully. We will get back to you shortly.', 'success');
                }, 1500);
            }, 2000);
        });
    }
    
    // FAQ accordion functionality
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (faqItems.length) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            
            question.addEventListener('click', () => {
                // Close all other FAQ items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle active class on clicked item
                item.classList.toggle('active');
            });
        });
    }
    
    // Live chat functionality
    const chatButton = document.getElementById('chatButton');
    const liveChatWidget = document.getElementById('liveChatWidget');
    const closeChatBtn = document.getElementById('closeChatBtn');
    const openLiveChat = document.getElementById('openLiveChat');
    
    // Functions to open and close the chat widget
    function openChat() {
        liveChatWidget.classList.remove('hidden');
        chatButton.classList.add('hidden');
    }
    
    function closeChat() {
        liveChatWidget.classList.add('hidden');
        chatButton.classList.remove('hidden');
    }
    
    // Event listeners for chat buttons
    if (chatButton && liveChatWidget && closeChatBtn) {
        chatButton.addEventListener('click', openChat);
        closeChatBtn.addEventListener('click', closeChat);
        
        if (openLiveChat) {
            openLiveChat.addEventListener('click', openChat);
        }
        
        // Chat input functionality
        const chatInput = liveChatWidget.querySelector('textarea');
        const sendBtn = liveChatWidget.querySelector('.send-btn');
        const chatMessages = liveChatWidget.querySelector('.chat-messages');
        
        function sendMessage() {
            const message = chatInput.value.trim();
            
            if (message) {
                // Add user message
                const userMessageEl = document.createElement('div');
                userMessageEl.className = 'message user';
                userMessageEl.innerHTML = `<p>${message}</p>`;
                chatMessages.appendChild(userMessageEl);
                
                // Clear input
                chatInput.value = '';
                
                // Scroll to bottom
                chatMessages.scrollTop = chatMessages.scrollHeight;
                
                // Simulate response after a delay
                setTimeout(() => {
                    // Add system message (simulated response)
                    const systemMessageEl = document.createElement('div');
                    systemMessageEl.className = 'message system';
                    systemMessageEl.innerHTML = `<p>Thank you for your message. One of our support agents will respond shortly. In the meantime, can I help you with anything else?</p>`;
                    chatMessages.appendChild(systemMessageEl);
                    
                    // Scroll to bottom
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                }, 1000);
            }
        }
        
        // Send message on button click
        if (sendBtn) {
            sendBtn.addEventListener('click', sendMessage);
        }
        
        // Send message on Enter key (but allow Shift+Enter for new line)
        if (chatInput) {
            chatInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                }
            });
        }
    }
    
    // Callback request modal
    const requestCallback = document.getElementById('requestCallback');
    const callbackModal = document.getElementById('callbackModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalOverlay = document.getElementById('modalOverlay');
    const requestDemoBtn = document.getElementById('requestDemoBtn');
    
    function openModal() {
        callbackModal.classList.remove('hidden');
        modalOverlay.classList.remove('hidden');
    }
    
    function closeModal() {
        callbackModal.classList.add('hidden');
        modalOverlay.classList.add('hidden');
    }
    
    if (requestCallback && callbackModal && closeModalBtn && modalOverlay) {
        requestCallback.addEventListener('click', openModal);
        closeModalBtn.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', closeModal);
        
        // Also open modal from Request Demo button in CTA section
        if (requestDemoBtn) {
            requestDemoBtn.addEventListener('click', function() {
                // Pre-select "Request Demo" in the inquiry type dropdown on the main form
                const inquiryType = document.getElementById('inquiryType');
                if (inquiryType) {
                    inquiryType.value = 'Request Demo';
                }
                
                // Scroll to contact form
                const contactForm = document.getElementById('contact-form');
                if (contactForm) {
                    contactForm.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }
        
        // Callback form submission
        const callbackForm = document.getElementById('callbackForm');
        
        if (callbackForm) {
            callbackForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // In a real implementation, you would send the form data to your server here
                
                // Show success message
                showNotification('Your callback request has been submitted. We will call you at your preferred time.', 'success');
                
                // Close modal and reset form
                closeModal();
                callbackForm.reset();
            });
        }
    }
    
    // Back to top button functionality
    const backToTopBtn = document.getElementById('back-to-top');
    
    if (backToTopBtn) {
        // Show/hide back to top button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
        
        // Smooth scroll to top when clicked
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Notification system
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <p>${message}</p>
                <button class="notification-close">×</button>
            </div>
        `;
        
        // Apply styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            maxWidth: '350px',
            zIndex: '9999',
            borderRadius: '4px',
            overflow: 'hidden',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            transform: 'translateX(400px)',
            transition: 'transform 0.3s ease-out'
        });
        
        // Set background color based on type
        let bgColor = '#4285F4'; // info (default)
        if (type === 'success') bgColor = '#34A853';
        if (type === 'warning') bgColor = '#FBBC05';
        if (type === 'error') bgColor = '#EA4335';
        
        // Apply styles to notification content
        Object.assign(notification.querySelector('.notification-content').style, {
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: bgColor,
            color: 'white'
        });
        
        // Apply styles to notification close button
        Object.assign(notification.querySelector('.notification-close').style, {
            background: 'none',
            border: 'none',
            color: 'white',
            fontSize: '20px',
            cursor: 'pointer',
            marginLeft: '10px'
        });
        
        // Add to document
        document.body.appendChild(notification);
        
        // Slide in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Add close button functionality
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);
    }
    
    // Map directions button functionality
    const mapDirectionsBtn = document.querySelector('.map-directions-btn');
    
    if (mapDirectionsBtn) {
        mapDirectionsBtn.addEventListener('click', function() {
            // In a real implementation, this would open Google Maps with directions
            // For this example, we'll open Google Maps with a sample location
            window.open('https://www.google.com/maps/dir/?api=1&destination=Nairobi+Kenya', '_blank');
        });
    }
    
    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Close mobile menu if open
                if (mainNav && mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                    document.body.classList.remove('menu-open');
                }
                
                // Calculate position accounting for fixed header
                const headerHeight = document.querySelector('.site-header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});