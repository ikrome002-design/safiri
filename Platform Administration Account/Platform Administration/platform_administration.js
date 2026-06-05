/**
 * platform_administration.js
 * JavaScript for Safiri by Citrus Platform Administration Page
 */

// Wait for the DOM to be fully loaded before executing scripts
document.addEventListener('DOMContentLoaded', function() {
    // ====== Notifications Popup ======
    const notificationsBtn = document.getElementById('notificationsBtn');
    const notificationsPopup = document.getElementById('notificationsPopup');
    const closeNotificationsBtn = document.getElementById('closeNotificationsBtn');
    
    // Toggle notifications popup
    notificationsBtn.addEventListener('click', function(event) {
        event.stopPropagation();
        notificationsPopup.classList.toggle('active');
        
        // Close user profile popup if open
        userProfilePopup.classList.remove('active');
    });
    
    // Close notifications popup when close button is clicked
    closeNotificationsBtn.addEventListener('click', function() {
        notificationsPopup.classList.remove('active');
    });
    
    // Mark notification as read
    const markReadBtns = document.querySelectorAll('.mark-read-btn');
    markReadBtns.forEach(function(btn) {
        btn.addEventListener('click', function(event) {
            event.stopPropagation();
            const notificationItem = this.closest('.notification-item');
            notificationItem.classList.remove('unread');
            
            // Update notification badge count
            updateNotificationBadge();
        });
    });
    
    // Function to update notification badge count
    function updateNotificationBadge() {
        const unreadNotifications = document.querySelectorAll('.notification-item.unread').length;
        const notificationBadge = document.querySelector('.notification-badge');
        
        if (unreadNotifications > 0) {
            notificationBadge.textContent = unreadNotifications;
            notificationBadge.style.display = 'flex';
        } else {
            notificationBadge.style.display = 'none';
        }
    }
    
    // ====== User Profile Popup ======
    const userProfileBtn = document.getElementById('userProfileBtn');
    const userProfilePopup = document.getElementById('userProfilePopup');
    const closeProfileBtn = document.getElementById('closeProfileBtn');
    
    // Toggle user profile popup
    userProfileBtn.addEventListener('click', function(event) {
        event.stopPropagation();
        userProfilePopup.classList.toggle('active');
        
        // Close notifications popup if open
        notificationsPopup.classList.remove('active');
    });
    
    // Close user profile popup when close button is clicked
    closeProfileBtn.addEventListener('click', function() {
        userProfilePopup.classList.remove('active');
    });
    
    // Close popups when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.notifications-popup') && 
            !event.target.closest('.notifications-btn') && 
            !event.target.closest('.user-profile-popup') && 
            !event.target.closest('.user-profile-btn')) {
            notificationsPopup.classList.remove('active');
            userProfilePopup.classList.remove('active');
        }
    });
    
    // ====== Tab Switching ======
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            // Remove active class from all tab buttons
            tabBtns.forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked tab button
            this.classList.add('active');
            
            // Get tab ID
            const tabId = this.getAttribute('data-tab');
            
            // Hide all tab contents
            tabContents.forEach(function(content) {
                content.classList.remove('active');
            });
            
            // Show selected tab content
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // ====== Data Table Functionality ======
    // School onboarding actions
    const approveButtons = document.querySelectorAll('.icon-btn.approve');
    const rejectButtons = document.querySelectorAll('.icon-btn.reject');
    
    approveButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            const schoolName = row.cells[0].textContent;
            
            if (confirm(`Are you sure you want to approve ${schoolName}?`)) {
                // Here you would typically make an API call to approve the school
                // For demo purposes, we'll just show an alert
                alert(`${schoolName} has been approved.`);
                
                // Update status badge
                const statusCell = row.cells[3];
                statusCell.innerHTML = '<span class="status-badge active">Approved</span>';
            }
        });
    });
    
    rejectButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            const schoolName = row.cells[0].textContent;
            
            // Show rejection confirmation dialog
            if (confirm(`Are you sure you want to reject ${schoolName}?`)) {
                // Here you would typically make an API call to reject the school
                // For demo purposes, we'll just show an alert
                alert(`${schoolName} has been rejected.`);
                
                // Update status badge
                const statusCell = row.cells[3];
                statusCell.innerHTML = '<span class="status-badge inactive">Rejected</span>';
            }
        });
    });
    
    // ====== Search Functionality ======
    const searchInputs = document.querySelectorAll('.search-input');
    
    searchInputs.forEach(function(input) {
        input.addEventListener('keyup', function() {
            const searchValue = this.value.toLowerCase();
            const tableRows = this.closest('.panel-content').querySelectorAll('tbody tr');
            
            tableRows.forEach(function(row) {
                const text = row.textContent.toLowerCase();
                if (text.includes(searchValue)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    });
    
    // ====== Pagination Functionality ======
    const paginationBtns = document.querySelectorAll('.pagination-btn.page-number');
    const prevBtn = document.querySelector('.pagination-btn.prev');
    const nextBtn = document.querySelector('.pagination-btn.next');
    
    // Set up pagination buttons
    paginationBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            // Remove active class from all pagination buttons
            paginationBtns.forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked pagination button
            this.classList.add('active');
            
            // Enable/disable prev and next buttons
            const currentPage = parseInt(this.textContent);
            const totalPages = paginationBtns.length;
            
            if (currentPage === 1) {
                prevBtn.classList.add('disabled');
            } else {
                prevBtn.classList.remove('disabled');
            }
            
            if (currentPage === totalPages) {
                nextBtn.classList.add('disabled');
            } else {
                nextBtn.classList.remove('disabled');
            }
            
            // Here you would typically make an API call to fetch the data for the selected page
            // For demo purposes, we'll just show a message
            console.log(`Loading page ${currentPage} data...`);
        });
    });
    
    // Previous page button
    prevBtn.addEventListener('click', function() {
        if (!this.classList.contains('disabled')) {
            const activeBtn = document.querySelector('.pagination-btn.page-number.active');
            const currentPage = parseInt(activeBtn.textContent);
            
            if (currentPage > 1) {
                const prevPageBtn = document.querySelector(`.pagination-btn.page-number:nth-child(${currentPage})`);
                prevPageBtn.click();
            }
        }
    });
    
    // Next page button
    nextBtn.addEventListener('click', function() {
        if (!this.classList.contains('disabled')) {
            const activeBtn = document.querySelector('.pagination-btn.page-number.active');
            const currentPage = parseInt(activeBtn.textContent);
            const totalPages = document.querySelectorAll('.pagination-btn.page-number').length;
            
            if (currentPage < totalPages) {
                const nextPageBtn = document.querySelector(`.pagination-btn.page-number:nth-child(${currentPage + 2})`);
                nextPageBtn.click();
            }
        }
    });
    
    // ====== Filter Dropdown Functionality ======
    const filterOptions = document.querySelectorAll('.filter-option input');
    
    filterOptions.forEach(function(option) {
        option.addEventListener('change', function() {
            const filterValue = this.parentNode.textContent.trim().toLowerCase();
            const tableRows = this.closest('.panel-content').querySelectorAll('tbody tr');
            
            tableRows.forEach(function(row) {
                const statusCell = row.cells[3];
                const statusText = statusCell.textContent.trim().toLowerCase();
                
                if (!option.checked && statusText.includes(filterValue)) {
                    row.style.display = 'none';
                } else if (option.checked && statusText.includes(filterValue)) {
                    row.style.display = '';
                }
            });
        });
    });
    
    // ====== View School Details Functionality ======
    const viewDetailsBtns = document.querySelectorAll('.action-btn.view-btn');
    
    viewDetailsBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const schoolCard = this.closest('.school-card');
            const schoolName = schoolCard.querySelector('h4').textContent;
            
            // Here you would typically make an API call to fetch the school details
            // For demo purposes, we'll just show an alert
            alert(`Viewing details for ${schoolName}`);
        });
    });
    
    // ====== Settings Edit Functionality ======
    const editSettingsBtns = document.querySelectorAll('.settings-header .icon-btn');
    
    editSettingsBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const settingsCard = this.closest('.settings-card');
            const settingsTitle = settingsCard.querySelector('h3').textContent;
            
            // Here you would typically show a modal or navigate to a settings edit page
            // For demo purposes, we'll just show an alert
            alert(`Editing ${settingsTitle}`);
        });
    });
    
    // ====== Initialize the Page ======
    // Update notification badge count on page load
    updateNotificationBadge();
});