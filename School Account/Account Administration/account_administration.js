/**
 * Safiri by Citrus - School Admin Dashboard
 * Account Administration JavaScript
 * 
 * This file contains all the interactive functionality for the account administration page,
 * including tab navigation, form handling, popup management, and user management features.
 */

document.addEventListener('DOMContentLoaded', function() {
    // ========== SIDEBAR TOGGLE ==========
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const sidebar = document.querySelector('.sidebar');
    const content = document.querySelector('.content');

    hamburgerMenu.addEventListener('click', function() {
        sidebar.classList.toggle('expanded');
        content.classList.toggle('expanded');
    });

    // ========== TAB NAVIGATION ==========
    // Main tab navigation
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons and panes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Add active class to clicked button and corresponding pane
            this.classList.add('active');
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Sub tab navigation
    const subTabBtns = document.querySelectorAll('.sub-tab-btn');
    const subTabPanes = document.querySelectorAll('.sub-tab-pane');

    subTabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Find the closest sub-tab-navigation to get context
            const parentNav = this.closest('.sub-tab-navigation');
            const siblingBtns = parentNav.querySelectorAll('.sub-tab-btn');
            
            // Remove active class from sibling buttons
            siblingBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Find all sibling panes and remove active class
            const subTabId = this.getAttribute('data-subtab');
            const tabPane = parentNav.closest('.tab-pane');
            const siblingPanes = tabPane.querySelectorAll('.sub-tab-pane');
            siblingPanes.forEach(p => p.classList.remove('active'));
            
            // Add active class to corresponding pane
            document.getElementById(subTabId).classList.add('active');
        });
    });

    // Tabs within cards (for Access Control)
    const tabsInCard = document.querySelectorAll('.tab-in-card');
    const tabInCardContents = document.querySelectorAll('.tab-in-card-content');

    tabsInCard.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs and contents
            tabsInCard.forEach(t => t.classList.remove('active'));
            tabInCardContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            const contentId = this.getAttribute('data-tab') + '-content';
            document.getElementById(contentId).classList.add('active');
        });
    });

    // ========== FORM HANDLING ==========
    // School Details Form
    const editSchoolDetailsBtn = document.getElementById('editSchoolDetailsBtn');
    const cancelSchoolDetailsBtn = document.getElementById('cancelSchoolDetailsBtn');
    const schoolDetailsForm = document.getElementById('schoolDetailsForm');

    if (editSchoolDetailsBtn) {
        editSchoolDetailsBtn.addEventListener('click', function() {
            // Enable all form inputs
            const inputs = schoolDetailsForm.querySelectorAll('input');
            inputs.forEach(input => {
                input.disabled = false;
            });

            // Show form actions
            schoolDetailsForm.querySelector('.form-actions').style.display = 'flex';
            
            // Hide edit button
            editSchoolDetailsBtn.style.display = 'none';
        });
    }

    if (cancelSchoolDetailsBtn) {
        cancelSchoolDetailsBtn.addEventListener('click', function() {
            // Disable all form inputs and reset to original values
            const inputs = schoolDetailsForm.querySelectorAll('input');
            inputs.forEach(input => {
                input.disabled = true;
                // If we had original values stored, we would reset them here
            });

            // Hide form actions
            schoolDetailsForm.querySelector('.form-actions').style.display = 'none';
            
            // Show edit button
            editSchoolDetailsBtn.style.display = 'inline-flex';
        });
    }

    if (schoolDetailsForm) {
        schoolDetailsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Here you would typically send the form data to the server
            
            // For demo purposes, we'll just simulate success and reset the form
            // Disable all form inputs
            const inputs = schoolDetailsForm.querySelectorAll('input');
            inputs.forEach(input => {
                input.disabled = true;
            });

            // Hide form actions
            schoolDetailsForm.querySelector('.form-actions').style.display = 'none';
            
            // Show edit button
            editSchoolDetailsBtn.style.display = 'inline-flex';
            
            // Show success message
            showNotification('School details updated successfully', 'success');
        });
    }

    // Transport Services Form
    const editTransportServicesBtn = document.getElementById('editTransportServicesBtn');
    const cancelTransportServicesBtn = document.getElementById('cancelTransportServicesBtn');
    const transportServicesForm = document.getElementById('transportServicesForm');

    if (editTransportServicesBtn) {
        editTransportServicesBtn.addEventListener('click', function() {
            // Show fee edit sections
            const feeEdits = document.querySelectorAll('.fee-edit');
            feeEdits.forEach(edit => {
                edit.style.display = 'block';
            });

            // Show fee actions
            document.querySelector('.fee-actions').style.display = 'block';
            
            // Show map controls
            document.querySelector('.map-controls').style.display = 'flex';
            
            // Show form actions
            transportServicesForm.querySelector('.form-actions').style.display = 'flex';
            
            // Hide edit button
            editTransportServicesBtn.style.display = 'none';
        });
    }

    if (cancelTransportServicesBtn) {
        cancelTransportServicesBtn.addEventListener('click', function() {
            // Hide fee edit sections
            const feeEdits = document.querySelectorAll('.fee-edit');
            feeEdits.forEach(edit => {
                edit.style.display = 'none';
            });

            // Hide fee actions
            document.querySelector('.fee-actions').style.display = 'none';
            
            // Hide map controls
            document.querySelector('.map-controls').style.display = 'none';
            
            // Hide form actions
            transportServicesForm.querySelector('.form-actions').style.display = 'none';
            
            // Show edit button
            editTransportServicesBtn.style.display = 'inline-flex';
        });
    }

    if (transportServicesForm) {
        transportServicesForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Here you would typically send the form data to the server
            
            // For demo purposes, we'll just simulate success and reset the form
            // Hide fee edit sections
            const feeEdits = document.querySelectorAll('.fee-edit');
            feeEdits.forEach(edit => {
                edit.style.display = 'none';
            });

            // Hide fee actions
            document.querySelector('.fee-actions').style.display = 'none';
            
            // Hide map controls
            document.querySelector('.map-controls').style.display = 'none';
            
            // Hide form actions
            transportServicesForm.querySelector('.form-actions').style.display = 'none';
            
            // Show edit button
            editTransportServicesBtn.style.display = 'inline-flex';
            
            // Show success message
            showNotification('Transport services updated successfully', 'success');
        });
    }

    // Payment Preferences Form
    const editPaymentPreferencesBtn = document.getElementById('editPaymentPreferencesBtn');
    const cancelPaymentPreferencesBtn = document.getElementById('cancelPaymentPreferencesBtn');
    const paymentPreferencesForm = document.getElementById('paymentPreferencesForm');

    if (editPaymentPreferencesBtn) {
        editPaymentPreferencesBtn.addEventListener('click', function() {
            // Enable radio buttons
            const radios = paymentPreferencesForm.querySelectorAll('input[type="radio"]');
            radios.forEach(radio => {
                radio.disabled = false;
            });

            // Enable bank detail inputs
            const bankInputs = document.querySelectorAll('.bank-details input');
            bankInputs.forEach(input => {
                input.disabled = false;
            });
            
            // Show form actions
            paymentPreferencesForm.querySelector('.form-actions').style.display = 'flex';
            
            // Hide edit button
            editPaymentPreferencesBtn.style.display = 'none';
        });
    }

    if (cancelPaymentPreferencesBtn) {
        cancelPaymentPreferencesBtn.addEventListener('click', function() {
            // Disable radio buttons
            const radios = paymentPreferencesForm.querySelectorAll('input[type="radio"]');
            radios.forEach(radio => {
                radio.disabled = true;
            });

            // Disable bank detail inputs
            const bankInputs = document.querySelectorAll('.bank-details input');
            bankInputs.forEach(input => {
                input.disabled = true;
            });
            
            // Hide form actions
            paymentPreferencesForm.querySelector('.form-actions').style.display = 'none';
            
            // Show edit button
            editPaymentPreferencesBtn.style.display = 'inline-flex';
        });
    }

    if (paymentPreferencesForm) {
        paymentPreferencesForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Here you would typically send the form data to the server
            
            // For demo purposes, we'll just simulate success and reset the form
            // Disable radio buttons
            const radios = paymentPreferencesForm.querySelectorAll('input[type="radio"]');
            radios.forEach(radio => {
                radio.disabled = true;
            });

            // Disable bank detail inputs
            const bankInputs = document.querySelectorAll('.bank-details input');
            bankInputs.forEach(input => {
                input.disabled = true;
            });
            
            // Hide form actions
            paymentPreferencesForm.querySelector('.form-actions').style.display = 'none';
            
            // Show edit button
            editPaymentPreferencesBtn.style.display = 'inline-flex';
            
            // Show success message
            showNotification('Payment preferences updated successfully', 'success');
        });
    }

    // ========== POPUP MANAGEMENT ==========
    const overlay = document.getElementById('overlay');
    
    // Notification Popup
    const notificationIcon = document.getElementById('notificationIcon');
    const notificationsPopup = document.getElementById('notificationsPopup');
    const closeNotifications = document.getElementById('closeNotifications');
    
    if (notificationIcon && notificationsPopup && closeNotifications) {
        notificationIcon.addEventListener('click', function() {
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
                
                // Update notification count
                updateNotificationCount();
            });
        });
    }
    
    // User Profile Popup
    const userProfileIcon = document.getElementById('userProfileIcon');
    const userProfilePopup = document.getElementById('userProfilePopup');
    const closeUserProfile = document.getElementById('closeUserProfile');
    
    if (userProfileIcon && userProfilePopup && closeUserProfile) {
        userProfileIcon.addEventListener('click', function() {
            userProfilePopup.style.display = 'block';
            overlay.style.display = 'block';
        });
        
        closeUserProfile.addEventListener('click', function() {
            userProfilePopup.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // My Profile Section
    const myProfileOption = document.getElementById('myProfileOption');
    const myProfileSection = document.getElementById('myProfileSection');
    const closeMyProfile = document.getElementById('closeMyProfile');
    
    if (myProfileOption && myProfileSection && closeMyProfile) {
        myProfileOption.addEventListener('click', function() {
            userProfilePopup.style.display = 'none';
            myProfileSection.style.display = 'block';
        });
        
        closeMyProfile.addEventListener('click', function() {
            myProfileSection.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // Settings Section
    const settingsOption = document.getElementById('settingsOption');
    const settingsSection = document.getElementById('settingsSection');
    const closeSettings = document.getElementById('closeSettings');
    
    if (settingsOption && settingsSection && closeSettings) {
        settingsOption.addEventListener('click', function() {
            userProfilePopup.style.display = 'none';
            settingsSection.style.display = 'block';
        });
        
        closeSettings.addEventListener('click', function() {
            settingsSection.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // Activity History Section
    const activityHistoryOption = document.getElementById('activityHistoryOption');
    const activityHistorySection = document.getElementById('activityHistorySection');
    const closeActivityHistory = document.getElementById('closeActivityHistory');
    
    if (activityHistoryOption && activityHistorySection && closeActivityHistory) {
        activityHistoryOption.addEventListener('click', function() {
            userProfilePopup.style.display = 'none';
            activityHistorySection.style.display = 'block';
        });
        
        closeActivityHistory.addEventListener('click', function() {
            activityHistorySection.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // Subscriptions Section
    const subscriptionsOption = document.getElementById('subscriptionsOption');
    const subscriptionsSection = document.getElementById('subscriptionsSection');
    const closeSubscriptions = document.getElementById('closeSubscriptions');
    
    if (subscriptionsOption && subscriptionsSection && closeSubscriptions) {
        subscriptionsOption.addEventListener('click', function() {
            userProfilePopup.style.display = 'none';
            subscriptionsSection.style.display = 'block';
        });
        
        closeSubscriptions.addEventListener('click', function() {
            subscriptionsSection.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    // Close all popups when clicking on overlay
    if (overlay) {
        overlay.addEventListener('click', function() {
            const popups = document.querySelectorAll('.notifications-popup, .user-profile-popup, .profile-section, .modal');
            popups.forEach(popup => {
                popup.style.display = 'none';
            });
            overlay.style.display = 'none';
        });
    }
    
    // ========== USER MANAGEMENT ==========
    // Add Sub-Admin Modal
    const addSubAdminBtn = document.getElementById('addSubAdminBtn');
    const addSubAdminModal = document.getElementById('addSubAdminModal');
    const closeModal = document.querySelector('.close-modal');
    const cancelAddSubAdmin = document.getElementById('cancelAddSubAdmin');
    const addSubAdminForm = document.getElementById('addSubAdminForm');
    
    if (addSubAdminBtn && addSubAdminModal) {
        addSubAdminBtn.addEventListener('click', function() {
            addSubAdminModal.style.display = 'block';
            overlay.style.display = 'block';
        });
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                modal.style.display = 'none';
            });
            overlay.style.display = 'none';
        });
    }
    
    if (cancelAddSubAdmin) {
        cancelAddSubAdmin.addEventListener('click', function() {
            addSubAdminModal.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    if (addSubAdminForm) {
        addSubAdminForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Here you would typically send the form data to the server
            
            // For demo purposes, we'll just simulate success and close the modal
            addSubAdminModal.style.display = 'none';
            overlay.style.display = 'none';
            
            // Show success message
            showNotification('Sub-admin added successfully', 'success');
        });
    }
    
    // Table actions for sub-admins
    const editButtons = document.querySelectorAll('.action-icon.edit');
    const deleteButtons = document.querySelectorAll('.action-icon.delete');
    
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const row = this.closest('tr');
            const userName = row.querySelector('.user-info span').textContent;
            
            // Here you would typically open an edit modal with user details
            
            // For demo purposes, we'll just show a notification
            showNotification(`Editing ${userName}`, 'info');
        });
    });
    
    deleteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const row = this.closest('tr');
            const userName = row.querySelector('.user-info span').textContent;
            
            // Here you would typically confirm deletion and send a request to the server
            
            // For demo purposes, we'll simulate a confirmation dialog
            if (confirm(`Are you sure you want to delete ${userName}?`)) {
                // Simulate row removal
                row.remove();
                
                // Show success message
                showNotification(`${userName} removed successfully`, 'success');
            }
        });
    });
    
    // Quick actions for access control
    const quickActionBtns = document.querySelectorAll('.quick-action-btn');
    
    quickActionBtns.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            
            // For demo purposes, we'll just show a notification
            showNotification(`Please select users to ${action.replace('-', ' ')}`, 'info');
        });
    });
    
    // Select all users checkbox
    const selectAllUsers = document.getElementById('selectAllUsers');
    
    if (selectAllUsers) {
        selectAllUsers.addEventListener('change', function() {
            const userSelects = document.querySelectorAll('.user-select');
            userSelects.forEach(checkbox => {
                checkbox.checked = this.checked;
            });
        });
    }
    
    // Dropdown in user status table
    const dropdownBtns = document.querySelectorAll('.dropdown-btn');
    
    dropdownBtns.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const dropdown = this.nextElementSibling;
            
            // Close all other dropdowns
            const allDropdowns = document.querySelectorAll('.dropdown-content');
            allDropdowns.forEach(d => {
                if (d !== dropdown) {
                    d.classList.remove('show');
                }
            });
            
            // Toggle current dropdown
            dropdown.classList.toggle('show');
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function() {
        const dropdowns = document.querySelectorAll('.dropdown-content');
        dropdowns.forEach(dropdown => {
            dropdown.classList.remove('show');
        });
    });
    
    // Dropdown actions
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.textContent.trim();
            const row = this.closest('tr');
            const userName = row.querySelector('.user-name').textContent;
            
            // For demo purposes, we'll just show a notification
            showNotification(`${action} for ${userName}`, 'info');
        });
    });
    
    // Role actions
    const editRoleBtns = document.querySelectorAll('.edit-role-btn');
    
    editRoleBtns.forEach(button => {
        button.addEventListener('click', function() {
            const roleItem = this.closest('.role-item');
            const roleName = roleItem.querySelector('h3').textContent;
            
            // For demo purposes, we'll just show a notification
            showNotification(`Editing ${roleName} role`, 'info');
        });
    });
    
    // Add role button
    const addRoleBtn = document.querySelector('.add-role-btn');
    
    if (addRoleBtn) {
        addRoleBtn.addEventListener('click', function() {
            // For demo purposes, we'll just show a notification
            showNotification('Creating new role', 'info');
        });
    }
    
    // ========== SCHOOL PROFILE IMAGE HANDLING ==========
    const schoolProfileImage = document.getElementById('schoolProfileImage');
    const imageOverlay = document.getElementById('imageOverlay');
    const uploadImageBtn = document.getElementById('uploadImageBtn');
    const removeImageBtn = document.getElementById('removeImageBtn');
    const profileImageInput = document.getElementById('profileImageInput');
    const cropImageModal = document.getElementById('cropImageModal');
    const cropImage = document.getElementById('cropImage');
    const closeCropModal = document.getElementById('closeCropModal');
    const cancelCrop = document.getElementById('cancelCrop');
    const applyCrop = document.getElementById('applyCrop');
    
    if (schoolProfileImage && imageOverlay) {
        schoolProfileImage.addEventListener('mouseenter', function() {
            imageOverlay.style.opacity = '1';
        });
        
        schoolProfileImage.addEventListener('mouseleave', function() {
            imageOverlay.style.opacity = '0';
        });
    }
    
    if (uploadImageBtn && profileImageInput) {
        uploadImageBtn.addEventListener('click', function() {
            profileImageInput.click();
        });
    }
    
    if (profileImageInput && cropImageModal && cropImage) {
        profileImageInput.addEventListener('change', function(e) {
            if (e.target.files && e.target.files[0]) {
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    cropImage.src = e.target.result;
                    cropImageModal.style.display = 'block';
                    overlay.style.display = 'block';
                };
                
                reader.readAsDataURL(e.target.files[0]);
            }
        });
    }
    
    if (closeCropModal) {
        closeCropModal.addEventListener('click', function() {
            cropImageModal.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    if (cancelCrop) {
        cancelCrop.addEventListener('click', function() {
            cropImageModal.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
    
    if (applyCrop && schoolProfileImage) {
        applyCrop.addEventListener('click', function() {
            // Here you would typically apply the crop and upload the image
            
            // For demo purposes, we'll just set the image and close the modal
            schoolProfileImage.src = cropImage.src;
            cropImageModal.style.display = 'none';
            overlay.style.display = 'none';
            
            // Show success message
            showNotification('Profile image updated successfully', 'success');
        });
    }
    
    if (removeImageBtn && schoolProfileImage) {
        removeImageBtn.addEventListener('click', function() {
            // For demo purposes, we'll reset to the default image
            schoolProfileImage.src = 'C:\\Users\\nderu\\Documents\\Development\\Product\\Safiri by Citrus\\Technical Writings\\Images\\Icons\\icons8-profile-picture-150.png';
            
            // Show success message
            showNotification('Profile image removed', 'success');
        });
    }
    
    // ========== HELPER FUNCTIONS ==========
    // Update notification count
    function updateNotificationCount() {
        const unreadCount = document.querySelectorAll('.notification-item.unread').length;
        const notificationBadge = document.querySelector('.notification-badge');
        
        if (notificationBadge) {
            notificationBadge.textContent = unreadCount;
            
            // Hide badge if no unread notifications
            if (unreadCount === 0) {
                notificationBadge.style.display = 'none';
            } else {
                notificationBadge.style.display = 'flex';
            }
        }
    }
    
    // Show notification
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification-toast ${type}`;
        
        // Add icon based on type
        let icon = '';
        switch (type) {
            case 'success':
                icon = '<i class="fas fa-check-circle"></i>';
                break;
            case 'error':
                icon = '<i class="fas fa-exclamation-circle"></i>';
                break;
            case 'warning':
                icon = '<i class="fas fa-exclamation-triangle"></i>';
                break;
            default:
                icon = '<i class="fas fa-info-circle"></i>';
        }
        
        // Set content
        notification.innerHTML = `
            <div class="notification-toast-icon">${icon}</div>
            <div class="notification-toast-content">${message}</div>
            <button class="notification-toast-close"><i class="fas fa-times"></i></button>
        `;
        
        // Add to document
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Add close button event
        const closeBtn = notification.querySelector('.notification-toast-close');
        closeBtn.addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        });
        
        // Auto-close after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }
    
    // Add toast notification styles if not already in CSS
    const style = document.createElement('style');
    style.textContent = `
        .notification-toast {
            position: fixed;
            top: 20px;
            right: 20px;
            width: 350px;
            background-color: white;
            border-radius: var(--border-radius-md);
            box-shadow: var(--shadow-lg);
            display: flex;
            align-items: center;
            padding: 1rem;
            transform: translateX(400px);
            opacity: 0;
            transition: all 0.3s ease;
            z-index: 2000;
        }
        
        .notification-toast.show {
            transform: translateX(0);
            opacity: 1;
        }
        
        .notification-toast-icon {
            margin-right: 1rem;
            font-size: 1.5rem;
        }
        
        .notification-toast.success .notification-toast-icon {
            color: var(--success-color);
        }
        
        .notification-toast.error .notification-toast-icon {
            color: var(--danger-color);
        }
        
        .notification-toast.warning .notification-toast-icon {
            color: var(--warning-color);
        }
        
        .notification-toast.info .notification-toast-icon {
            color: var(--primary-color);
        }
        
        .notification-toast-content {
            flex: 1;
        }
        
        .notification-toast-close {
            background: transparent;
            border: none;
            color: var(--text-secondary);
            cursor: pointer;
        }
        
        .notification-toast-close:hover {
            color: var(--text-primary);
        }
    `;
    document.head.appendChild(style);
    
    // Add dropdown styles if not already in CSS
    const dropdownStyle = document.createElement('style');
    dropdownStyle.textContent = `
        .dropdown {
            position: relative;
            display: inline-block;
        }
        
        .dropdown-content {
            display: none;
            position: absolute;
            right: 0;
            background-color: white;
            min-width: 180px;
            box-shadow: var(--shadow-md);
            border-radius: var(--border-radius-sm);
            z-index: 1;
        }
        
        .dropdown-content.show {
            display: block;
        }
        
        .dropdown-item {
            padding: 0.75rem 1rem;
            display: flex;
            align-items: center;
            color: var(--text-primary);
            transition: background-color var(--transition-speed);
        }
        
        .dropdown-item:hover {
            background-color: var(--neutral-color);
        }
        
        .dropdown-item i {
            margin-right: 0.75rem;
            width: 16px;
            color: var(--text-secondary);
        }
    `;
    document.head.appendChild(dropdownStyle);
});