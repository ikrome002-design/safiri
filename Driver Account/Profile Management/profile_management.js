/**
 * Safiri by Citrus - Profile Management JavaScript
 * Provides interactivity for the profile management functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    initializeTabNavigation();
    initializePopups();
    initializeMobileMenu();
    initializeContactForm();
    initializeProfilePictureHandling();
    initializeEmergencyContactsManagement();
    initializePasswordManagement();
    initializeTwoFactorAuthentication();
    initializeIdentityVerification();
    initializeToastNotificationSystem();
});

/**
 * Initializes the tab navigation system
 */
function initializeTabNavigation() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Show corresponding tab pane
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
            
            // Save active tab to session storage
            sessionStorage.setItem('activeProfileTab', tabId);
        });
    });
    
    // Check if there's a saved active tab in session storage
    const savedTab = sessionStorage.getItem('activeProfileTab');
    if (savedTab) {
        const savedTabButton = document.querySelector(`[data-tab="${savedTab}"]`);
        if (savedTabButton) {
            savedTabButton.click();
        }
    }
}

/**
 * Initializes the header popups (user profile and notifications)
 */
function initializePopups() {
    const userProfileBtn = document.getElementById('userProfileBtn');
    const profilePopup = document.getElementById('profilePopup');
    const notificationsBtn = document.getElementById('notificationsBtn');
    const notificationsPopup = document.getElementById('notificationsPopup');
    
    if (userProfileBtn && profilePopup && notificationsBtn && notificationsPopup) {
        // User Profile Popup Toggle
        userProfileBtn.addEventListener('click', function(event) {
            event.stopPropagation();
            profilePopup.classList.toggle('active');
            // Close notifications popup if open
            if (notificationsPopup.classList.contains('active')) {
                notificationsPopup.classList.remove('active');
            }
        });
        
        // Notifications Popup Toggle
        notificationsBtn.addEventListener('click', function(event) {
            event.stopPropagation();
            notificationsPopup.classList.toggle('active');
            // Close profile popup if open
            if (profilePopup.classList.contains('active')) {
                profilePopup.classList.remove('active');
            }
        });
        
        // Close popups when clicking outside
        document.addEventListener('click', function(event) {
            if (!profilePopup.contains(event.target) && !userProfileBtn.contains(event.target)) {
                profilePopup.classList.remove('active');
            }
            
            if (!notificationsPopup.contains(event.target) && !notificationsBtn.contains(event.target)) {
                notificationsPopup.classList.remove('active');
            }
        });
    }
}

/**
 * Initializes the mobile menu toggle functionality
 */
function initializeMobileMenu() {
    const toggleMenu = document.querySelector('.toggle-menu');
    const sidebar = document.querySelector('.sidebar');
    
    if (toggleMenu && sidebar) {
        toggleMenu.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
}

/**
 * Initializes the contact information form
 */
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // In a real app, this would send data to a server
            // For demo purposes, we'll show a success message
            showToast('Contact information updated successfully', 'success');
            
            // Update last updated date
            updateLastUpdated();
        });
    }
}

/**
 * Initializes profile picture upload and management
 */
function initializeProfilePictureHandling() {
    const uploadPhoto = document.getElementById('uploadPhoto');
    const photoPreview = document.getElementById('photoPreview');
    const previewImage = document.getElementById('previewImage');
    const savePhotoBtn = document.getElementById('savePhotoBtn');
    const cancelPhotoBtn = document.getElementById('cancelPhotoBtn');
    const removePhotoBtn = document.getElementById('removePhotoBtn');
    
    if (uploadPhoto && photoPreview && previewImage) {
        // Handle file selection
        uploadPhoto.addEventListener('change', function(event) {
            const file = event.target.files[0];
            if (file) {
                // Validate file
                if (!validateProfilePicture(file)) {
                    return;
                }
                
                // Show preview
                const reader = new FileReader();
                reader.onload = function(e) {
                    previewImage.src = e.target.result;
                    photoPreview.style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    if (savePhotoBtn) {
        // Save profile picture
        savePhotoBtn.addEventListener('click', function() {
            // In a real app, this would upload the image to a server
            // For demo purposes, we'll update the profile pictures on the page
            updateAllProfilePictures(previewImage.src);
            photoPreview.style.display = 'none';
            showToast('Profile picture updated successfully', 'success');
            updateLastUpdated();
        });
    }
    
    if (cancelPhotoBtn) {
        // Cancel upload
        cancelPhotoBtn.addEventListener('click', function() {
            photoPreview.style.display = 'none';
            uploadPhoto.value = '';
        });
    }
    
    if (removePhotoBtn) {
        // Remove profile picture
        removePhotoBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to remove your profile picture?')) {
                const defaultProfilePic = 'C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Technical Writings\\Images\\Icons\\icons8-profile-picture-48.png';
                updateAllProfilePictures(defaultProfilePic);
                showToast('Profile picture removed', 'info');
                updateLastUpdated();
            }
        });
    }
}

/**
 * Validates profile picture file
 * @param {File} file - The file to validate
 * @returns {boolean} - Whether the file is valid
 */
function validateProfilePicture(file) {
    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        showToast('File size exceeds 5MB limit', 'error');
        return false;
    }
    
    // Check file type
    if (!file.type.match('image/jpeg') && !file.type.match('image/png')) {
        showToast('Please upload JPG or PNG image', 'error');
        return false;
    }
    
    return true;
}

/**
 * Updates all profile pictures on the page
 * @param {string} src - The image source URL
 */
function updateAllProfilePictures(src) {
    const profilePictures = document.querySelectorAll('.large-profile-picture, .current-picture img, .user-avatar, .popup-avatar');
    profilePictures.forEach(img => {
        img.src = src;
    });
}

/**
 * Initializes emergency contacts management
 */
function initializeEmergencyContactsManagement() {
    const addContactBtn = document.getElementById('addContactBtn');
    const emergencyContactForm = document.getElementById('emergencyContactForm');
    const cancelContactBtn = document.getElementById('cancelContactBtn');
    
    if (addContactBtn && emergencyContactForm) {
        // Show new contact form
        addContactBtn.addEventListener('click', function() {
            // Reset form for a new contact
            emergencyContactForm.reset();
            document.getElementById('contactId').value = '';
            emergencyContactForm.style.display = 'block';
            this.style.display = 'none';
        });
    }
    
    if (cancelContactBtn) {
        // Cancel contact form
        cancelContactBtn.addEventListener('click', function() {
            emergencyContactForm.style.display = 'none';
            addContactBtn.style.display = 'block';
        });
    }
    
    if (emergencyContactForm) {
        // Handle form submission
        emergencyContactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Get form data
            const contactId = document.getElementById('contactId').value;
            const name = document.getElementById('contactName').value;
            const relationship = document.getElementById('contactRelationship').value;
            const phone = document.getElementById('contactPhone').value;
            
            if (contactId) {
                // Editing existing contact - in a real app this would update a database
                showToast(`Contact "${name}" updated successfully`, 'success');
            } else {
                // Adding new contact - create a new contact item in the UI
                addNewEmergencyContact(name, relationship, phone);
                showToast(`Contact "${name}" added successfully`, 'success');
            }
            
            // Reset and hide the form
            emergencyContactForm.reset();
            emergencyContactForm.style.display = 'none';
            addContactBtn.style.display = 'block';
            updateLastUpdated();
        });
    }
    
    // Initialize existing contact buttons
    initializeContactButtons();
}

/**
 * Adds a new emergency contact to the UI
 * @param {string} name - Contact name
 * @param {string} relationship - Relationship to user
 * @param {string} phone - Contact phone number
 */
function addNewEmergencyContact(name, relationship, phone) {
    const contactsList = document.querySelector('.emergency-contacts-list');
    if (!contactsList) return;
    
    const newContact = document.createElement('div');
    newContact.className = 'emergency-contact-item';
    newContact.innerHTML = `
        <div class="contact-info">
            <h4>Additional Contact</h4>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Relationship:</strong> ${relationship}</p>
            <p><strong>Phone:</strong> ${phone}</p>
        </div>
        <div class="contact-actions">
            <button class="btn edit-contact-btn" data-id="new">
                <i class="fas fa-edit"></i> Edit
            </button>
            <button class="btn remove-contact-btn" data-id="new">
                <i class="fas fa-trash-alt"></i> Remove
            </button>
        </div>
    `;
    contactsList.appendChild(newContact);
    
    // Add event listeners to new buttons
    initializeContactButtons();
}

/**
 * Initializes edit and remove buttons for emergency contacts
 */
function initializeContactButtons() {
    // Edit Emergency Contact
    const editContactBtns = document.querySelectorAll('.edit-contact-btn');
    editContactBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const contactId = this.getAttribute('data-id');
            const contactItem = this.closest('.emergency-contact-item');
            const contactName = contactItem.querySelector('p:nth-child(1)').textContent.replace('Name:', '').trim();
            const contactRelationship = contactItem.querySelector('p:nth-child(2)').textContent.replace('Relationship:', '').trim();
            const contactPhone = contactItem.querySelector('p:nth-child(3)').textContent.replace('Phone:', '').trim();
            
            // Fill the form with contact data
            document.getElementById('contactId').value = contactId;
            document.getElementById('contactName').value = contactName;
            document.getElementById('contactRelationship').value = contactRelationship;
            document.getElementById('contactPhone').value = contactPhone;
            
            // Show the form and hide the add button
            const emergencyContactForm = document.getElementById('emergencyContactForm');
            const addContactBtn = document.getElementById('addContactBtn');
            if (emergencyContactForm && addContactBtn) {
                emergencyContactForm.style.display = 'block';
                addContactBtn.style.display = 'none';
            }
        });
    });
    
    // Remove Emergency Contact
    const removeContactBtns = document.querySelectorAll('.remove-contact-btn');
    removeContactBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (confirm('Are you sure you want to remove this emergency contact?')) {
                const contactItem = this.closest('.emergency-contact-item');
                contactItem.remove();
                showToast('Emergency contact removed', 'info');
                updateLastUpdated();
            }
        });
    });
}

/**
 * Initializes password management functionality
 */
function initializePasswordManagement() {
    const newPassword = document.getElementById('newPassword');
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');
    
    if (newPassword && strengthBar && strengthText) {
        // Password strength meter
        newPassword.addEventListener('input', function() {
            const password = this.value;
            const strength = checkPasswordStrength(password);
            
            // Update strength meter
            strengthBar.style.width = `${strength.percentage}%`;
            strengthText.textContent = strength.label;
            
            // Set color based on strength
            if (strength.percentage < 40) {
                strengthBar.style.backgroundColor = '#F44336';
            } else if (strength.percentage < 70) {
                strengthBar.style.backgroundColor = '#FF9800';
            } else {
                strengthBar.style.backgroundColor = '#4CAF50';
            }
            
            // Update password rules
            updatePasswordRules(password);
        });
    }
    
    // Password visibility toggle
    const togglePasswordBtns = document.querySelectorAll('.toggle-password');
    togglePasswordBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const passwordField = this.parentElement.querySelector('input');
            const type = passwordField.getAttribute('type');
            
            if (type === 'password') {
                passwordField.setAttribute('type', 'text');
                this.innerHTML = '<i class="fas fa-eye-slash"></i>';
            } else {
                passwordField.setAttribute('type', 'password');
                this.innerHTML = '<i class="fas fa-eye"></i>';
            }
        });
    });
    
    // Password form submission
    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            if (!validatePasswordForm()) {
                return;
            }
            
            // In a real app, this would send the password change request to a server
            showToast('Password changed successfully', 'success');
            
            // Reset the form and UI
            resetPasswordForm();
            updateLastUpdated();
        });
    }
}

/**
 * Validates the password change form
 * @returns {boolean} - Whether the form is valid
 */
function validatePasswordForm() {
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Simple validation
    if (!currentPassword) {
        showToast('Please enter your current password', 'error');
        return false;
    }
    
    if (newPassword !== confirmPassword) {
        showToast('New passwords do not match', 'error');
        return false;
    }
    
    const strength = checkPasswordStrength(newPassword);
    if (strength.percentage < 60) {
        if (!confirm('Your password is weak. Are you sure you want to use it?')) {
            return false;
        }
    }
    
    return true;
}

/**
 * Resets the password form and related UI elements
 */
function resetPasswordForm() {
    const passwordForm = document.getElementById('passwordForm');
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');
    
    if (passwordForm) {
        passwordForm.reset();
    }
    
    if (strengthBar) {
        strengthBar.style.width = '20%';
        strengthBar.style.backgroundColor = '#F44336';
    }
    
    if (strengthText) {
        strengthText.textContent = 'Weak';
    }
    
    // Reset password rules
    document.querySelectorAll('.password-rules .rule').forEach(rule => {
        rule.classList.remove('valid');
    });
}

/**
 * Checks the strength of a password
 * @param {string} password - The password to check
 * @returns {Object} - Object containing percentage and label
 */
function checkPasswordStrength(password) {
    // Initialize result
    let strength = {
        percentage: 0,
        label: 'Very Weak'
    };
    
    // No password
    if (!password) {
        return strength;
    }
    
    // Calculate score based on various criteria
    let score = 0;
    
    // Length
    if (password.length >= 8) score += 20;
    if (password.length >= 12) score += 10;
    
    // Complexity
    if (/[A-Z]/.test(password)) score += 15; // Uppercase
    if (/[a-z]/.test(password)) score += 15; // Lowercase
    if (/[0-9]/.test(password)) score += 15; // Number
    if (/[^A-Za-z0-9]/.test(password)) score += 15; // Special character
    
    // Variety
    if (/[A-Z].*[A-Z]/.test(password)) score += 5; // Multiple uppercase
    if (/[a-z].*[a-z]/.test(password)) score += 5; // Multiple lowercase
    if (/[0-9].*[0-9]/.test(password)) score += 5; // Multiple numbers
    if (/[^A-Za-z0-9].*[^A-Za-z0-9]/.test(password)) score += 5; // Multiple special chars
    
    // Cap the score at 100
    score = Math.min(score, 100);
    
    // Assign label based on score
    if (score < 30) {
        strength.label = 'Very Weak';
    } else if (score < 50) {
        strength.label = 'Weak';
    } else if (score < 70) {
        strength.label = 'Moderate';
    } else if (score < 85) {
        strength.label = 'Strong';
    } else {
        strength.label = 'Very Strong';
    }
    
    strength.percentage = score;
    
    return strength;
}

/**
 * Updates the password rules UI based on password
 * @param {string} password - The password to check
 */
function updatePasswordRules(password) {
    // Check each rule
    const rule1 = document.getElementById('rule1'); // Length
    const rule2 = document.getElementById('rule2'); // Uppercase
    const rule3 = document.getElementById('rule3'); // Lowercase
    const rule4 = document.getElementById('rule4'); // Number
    const rule5 = document.getElementById('rule5'); // Special char
    
    // Apply valid class if rule is met
    if (rule1) rule1.classList.toggle('valid', password.length >= 8);
    if (rule2) rule2.classList.toggle('valid', /[A-Z]/.test(password));
    if (rule3) rule3.classList.toggle('valid', /[a-z]/.test(password));
    if (rule4) rule4.classList.toggle('valid', /[0-9]/.test(password));
    if (rule5) rule5.classList.toggle('valid', /[^A-Za-z0-9]/.test(password));
}

/**
 * Initializes the two-factor authentication toggle
 */
function initializeTwoFactorAuthentication() {
    const twoFactorToggle = document.getElementById('twoFactorToggle');
    if (twoFactorToggle) {
        twoFactorToggle.addEventListener('change', function() {
            const toggleLabel = this.closest('.toggle-switch').querySelector('.toggle-label span');
            
            if (this.checked) {
                toggleLabel.textContent = 'Two-Factor Authentication is Enabled';
                showToast('Two-factor authentication enabled', 'success');
            } else {
                toggleLabel.textContent = 'Two-Factor Authentication is Disabled';
                showToast('Two-factor authentication disabled', 'info');
            }
            
            updateLastUpdated();
        });
    }
}

/**
 * Initializes the identity verification functionality
 */
function initializeIdentityVerification() {
    const reVerifyBtn = document.getElementById('reVerifyBtn');
    if (reVerifyBtn) {
        reVerifyBtn.addEventListener('click', function() {
            showToast('Identity re-verification requested. Check your email for instructions.', 'info');
        });
    }
}

/**
 * Updates the last updated date on the profile
 */
function updateLastUpdated() {
    const lastUpdated = document.getElementById('lastUpdated');
    if (lastUpdated) {
        const now = new Date();
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        lastUpdated.textContent = now.toLocaleDateString('en-US', options);
    }
}

/**
 * Initializes the toast notification system
 */
function initializeToastNotificationSystem() {
    // Add CSS for toast notifications
    const style = document.createElement('style');
    style.textContent = `
        .toast {
            position: fixed;
            bottom: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 5px;
            display: flex;
            align-items: center;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
            transform: translateY(100px);
            opacity: 0;
            transition: all 0.3s ease;
            z-index: 1000;
            color: white;
        }
        
        .toast.show {
            transform: translateY(0);
            opacity: 1;
        }
        
        .toast i {
            margin-right: 10px;
            font-size: 18px;
        }
        
        .toast.success {
            background-color: rgba(76, 175, 80, 0.9);
        }
        
        .toast.error {
            background-color: rgba(244, 67, 54, 0.9);
        }
        
        .toast.info {
            background-color: rgba(26, 115, 232, 0.9);
        }
        
        .close-toast {
            background: none;
            border: none;
            color: white;
            margin-left: 10px;
            cursor: pointer;
        }
    `;
    
    document.head.appendChild(style);
}

/**
 * Shows a toast notification message
 * @param {string} message - The message to display
 * @param {string} type - The type of toast (success, error, info)
 */
function showToast(message, type) {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Set icon based on type
    let icon = '';
    switch (type) {
        case 'success':
            icon = '<i class="fas fa-check-circle"></i>';
            break;
        case 'error':
            icon = '<i class="fas fa-exclamation-circle"></i>';
            break;
        case 'info':
            icon = '<i class="fas fa-info-circle"></i>';
            break;
        default:
            icon = '<i class="fas fa-bell"></i>';
    }
    
    toast.innerHTML = `
        ${icon}
        <span>${message}</span>
        <button class="close-toast"><i class="fas fa-times"></i></button>
    `;
    
    // Add to the document
    document.body.appendChild(toast);
    
    // Show the toast
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Auto-close after 5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 5000);
    
    // Close button
    toast.querySelector('.close-toast').addEventListener('click', () => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    });
}