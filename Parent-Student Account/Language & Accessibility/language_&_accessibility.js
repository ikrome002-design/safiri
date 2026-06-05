/**
 * Language & Accessibility JavaScript
 * Safiri by Citrus
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the current date/time display
    updateDateTime();
    
    // Update date/time every minute
    setInterval(updateDateTime, 60000);
    
    // Initialize popups (Profile and Notifications)
    initializePopups();
    
    // Initialize language settings
    initializeLanguageSettings();
    
    // Initialize accessibility settings
    initializeAccessibilitySettings();
    
    // Initialize theme selection
    initializeThemeSelection();
    
    // Initialize form submission
    initializeFormSubmission();
});

/**
 * Updates the current date and time display
 */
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
    
    const dateTimeStr = now.toLocaleDateString('en-US', options);
    document.getElementById('currentDateTime').textContent = dateTimeStr;
}

/**
 * Initialize popup functionality for user profile and notifications
 */
function initializePopups() {
    // User Profile Popup
    const userProfile = document.getElementById('userProfile');
    const profilePopup = document.getElementById('profilePopup');
    
    if (userProfile && profilePopup) {
        userProfile.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Close notifications popup if open
            if (notificationsPopup.classList.contains('show')) {
                notificationsPopup.classList.remove('show');
            }
            
            // Toggle profile popup
            profilePopup.classList.toggle('show');
        });
    }
    
    // Notifications Popup
    const notificationIcon = document.getElementById('notificationIcon');
    const notificationsPopup = document.getElementById('notificationsPopup');
    
    if (notificationIcon && notificationsPopup) {
        notificationIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Close profile popup if open
            if (profilePopup.classList.contains('show')) {
                profilePopup.classList.remove('show');
            }
            
            // Toggle notifications popup
            notificationsPopup.classList.toggle('show');
        });
    }
    
    // Close popups when clicking outside
    document.addEventListener('click', function(e) {
        if (profilePopup && !profilePopup.contains(e.target) && e.target !== userProfile) {
            profilePopup.classList.remove('show');
        }
        
        if (notificationsPopup && !notificationsPopup.contains(e.target) && e.target !== notificationIcon) {
            notificationsPopup.classList.remove('show');
        }
    });
}

/**
 * Initialize language settings functionality
 */
function initializeLanguageSettings() {
    const appLanguage = document.getElementById('appLanguage');
    
    if (appLanguage) {
        // Load saved language if exists
        const savedLanguage = localStorage.getItem('appLanguage');
        if (savedLanguage) {
            appLanguage.value = savedLanguage;
        }
        
        // Listen for language changes
        appLanguage.addEventListener('change', function() {
            const selectedLanguage = this.value;
            
            // Save to local storage
            localStorage.setItem('appLanguage', selectedLanguage);
            
            // Show feedback to user
            showToast(`Language changed to ${getLanguageName(selectedLanguage)}`, 'success');
            
            // In a real application, this would trigger the language change
            // For demo purposes, we're just showing a toast notification
        });
    }
}

/**
 * Get language full name from code
 */
function getLanguageName(code) {
    const languages = {
        'en': 'English',
        'sw': 'Swahili',
        'fr': 'French',
        'ar': 'Arabic',
        'es': 'Spanish',
        'de': 'German',
        'zh': 'Chinese'
    };
    
    return languages[code] || code;
}

/**
 * Initialize accessibility settings functionality
 */
function initializeAccessibilitySettings() {
    // Text Size Controls
    const textSizeRadios = document.querySelectorAll('input[name="textSize"]');
    textSizeRadios.forEach(radio => {
        // Load saved setting if exists
        if (localStorage.getItem('textSize') === radio.value) {
            radio.checked = true;
            applyTextSize(radio.value);
        }
        
        // Listen for changes
        radio.addEventListener('change', function() {
            if (this.checked) {
                applyTextSize(this.value);
                localStorage.setItem('textSize', this.value);
            }
        });
    });
    
    // Contrast Settings
    const contrastRadios = document.querySelectorAll('input[name="contrast"]');
    contrastRadios.forEach(radio => {
        // Load saved setting if exists
        if (localStorage.getItem('contrast') === radio.value) {
            radio.checked = true;
            applyContrast(radio.value);
        }
        
        // Listen for changes
        radio.addEventListener('change', function() {
            if (this.checked) {
                applyContrast(this.value);
                localStorage.setItem('contrast', this.value);
            }
        });
    });
    
    // Color Blindness Support
    const colorBlindnessSelect = document.getElementById('colorBlindnessSelect');
    if (colorBlindnessSelect) {
        // Load saved setting if exists
        const savedColorBlindness = localStorage.getItem('colorBlindness');
        if (savedColorBlindness) {
            colorBlindnessSelect.value = savedColorBlindness;
            applyColorBlindnessMode(savedColorBlindness);
        }
        
        // Listen for changes
        colorBlindnessSelect.addEventListener('change', function() {
            const selectedMode = this.value;
            applyColorBlindnessMode(selectedMode);
            localStorage.setItem('colorBlindness', selectedMode);
        });
    }
    
    // Toggle Switches for Boolean Settings
    const toggleSwitches = [
        { id: 'reduceAnimations', key: 'reduceAnimations', handler: applyReduceAnimations },
        { id: 'screenReader', key: 'screenReader', handler: toggleScreenReaderSupport },
        { id: 'voiceCommands', key: 'voiceCommands', handler: toggleVoiceCommands },
        { id: 'altNavigation', key: 'altNavigation', handler: toggleAltNavigation },
        { id: 'simplifiedInterface', key: 'simplifiedInterface', handler: toggleSimplifiedInterface }
    ];
    
    toggleSwitches.forEach(toggle => {
        const element = document.getElementById(toggle.id);
        if (element) {
            // Load saved setting
            const savedValue = localStorage.getItem(toggle.key);
            if (savedValue === 'true') {
                element.checked = true;
                toggle.handler(true);
            }
            
            // Listen for changes
            element.addEventListener('change', function() {
                toggle.handler(this.checked);
                localStorage.setItem(toggle.key, this.checked);
            });
        }
    });
}

/**
 * Apply text size changes
 */
function applyTextSize(size) {
    // Remove existing size classes
    document.body.classList.remove('text-small', 'text-medium', 'text-large', 'text-xlarge');
    
    // Add the selected size class
    document.body.classList.add(`text-${size}`);
    
    // For extra large text, also add a class that can be used for layout adjustments
    if (size === 'xlarge') {
        document.body.classList.add('large-text');
    } else {
        document.body.classList.remove('large-text');
    }
    
    showToast(`Text size changed to ${size}`, 'info');
}

/**
 * Apply contrast settings
 */
function applyContrast(level) {
    // Remove existing contrast classes
    document.body.classList.remove('standard-contrast', 'high-contrast', 'custom-contrast');
    
    // Add the selected contrast class
    document.body.classList.add(`${level}-contrast`);
    
    if (level === 'high') {
        document.body.classList.add('high-contrast');
    } else {
        document.body.classList.remove('high-contrast');
    }
    
    showToast(`Contrast set to ${level}`, 'info');
}

/**
 * Apply color blindness mode
 */
function applyColorBlindnessMode(mode) {
    // Remove existing color blindness classes
    document.body.classList.remove('deuteranopia', 'protanopia', 'tritanopia');
    
    // If a specific mode is selected, add the class
    if (mode !== 'none') {
        document.body.classList.add(mode);
        showToast(`Color blindness support set to ${mode}`, 'info');
    } else {
        showToast('Color blindness support disabled', 'info');
    }
}

/**
 * Toggle reduce animations setting
 */
function applyReduceAnimations(enabled) {
    if (enabled) {
        document.body.classList.add('reduce-animations');
        showToast('Animations reduced', 'info');
    } else {
        document.body.classList.remove('reduce-animations');
        showToast('Animations enabled', 'info');
    }
}

/**
 * Toggle screen reader support
 */
function toggleScreenReaderSupport(enabled) {
    // In a real application, this would add ARIA attributes and other
    // screen reader enhancements. For this demo, we just show a notification.
    showToast(enabled ? 'Screen reader support enabled' : 'Screen reader support disabled', 'info');
}

/**
 * Toggle voice commands
 */
function toggleVoiceCommands(enabled) {
    // In a real application, this would initialize voice command listeners
    showToast(enabled ? 'Voice commands enabled' : 'Voice commands disabled', 'info');
}

/**
 * Toggle alternative navigation
 */
function toggleAltNavigation(enabled) {
    // In a real application, this would enable keyboard navigation enhancements
    showToast(enabled ? 'Alternative navigation enabled' : 'Alternative navigation disabled', 'info');
}

/**
 * Toggle simplified interface
 */
function toggleSimplifiedInterface(enabled) {
    if (enabled) {
        document.body.classList.add('simplified-interface');
        showToast('Simplified interface enabled', 'info');
    } else {
        document.body.classList.remove('simplified-interface');
        showToast('Standard interface enabled', 'info');
    }
}

/**
 * Initialize theme selection functionality
 */
function initializeThemeSelection() {
    const themeOptions = document.querySelectorAll('.theme-option');
    
    // Load saved theme if exists
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        applyTheme(savedTheme);
        // Highlight the selected theme option
        themeOptions.forEach(option => {
            if (option.dataset.theme === savedTheme) {
                option.classList.add('active');
            }
        });
    }
    
    // Add click event to theme options
    themeOptions.forEach(option => {
        option.addEventListener('click', function() {
            const theme = this.dataset.theme;
            
            // Remove active class from all options
            themeOptions.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to selected option
            this.classList.add('active');
            
            // Apply the selected theme
            applyTheme(theme);
            
            // Save to local storage
            localStorage.setItem('theme', theme);
        });
    });
    
    // Handle system preference changes for "system" theme
    if (window.matchMedia) {
        const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
        
        prefersDarkScheme.addEventListener('change', e => {
            if (localStorage.getItem('theme') === 'system') {
                applyTheme('system');
            }
        });
    }
}

/**
 * Apply theme to the document
 */
function applyTheme(theme) {
    // Remove existing theme classes
    document.body.classList.remove('light-mode', 'dark-mode');
    
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        showToast('Dark mode applied', 'info');
    } else if (theme === 'light') {
        document.body.classList.add('light-mode');
        showToast('Light mode applied', 'info');
    } else if (theme === 'system') {
        // Check system preference
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.add('light-mode');
        }
        showToast('System theme preference applied', 'info');
    }
}

/**
 * Initialize form submission handlers
 */
function initializeFormSubmission() {
    // Save Settings Button
    const saveSettingsBtn = document.getElementById('saveSettings');
    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', function() {
            // In a real application, this would send the settings to a server
            // For this demo, we're just showing a success message since we're
            // already saving individual settings to localStorage as they change
            showToast('All settings have been saved successfully!', 'success');
            
            // Simulate saving delay
            this.disabled = true;
            this.textContent = 'Saving...';
            
            setTimeout(() => {
                this.disabled = false;
                this.textContent = 'Save All Settings';
            }, 1500);
        });
    }
    
    // Reset Settings Button
    const resetSettingsBtn = document.getElementById('resetSettings');
    if (resetSettingsBtn) {
        resetSettingsBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to reset all settings to their defaults?')) {
                // Clear all language & accessibility settings from localStorage
                const settingsKeys = [
                    'appLanguage', 'textSize', 'contrast', 'colorBlindness',
                    'reduceAnimations', 'screenReader', 'voiceCommands',
                    'altNavigation', 'simplifiedInterface', 'theme',
                    'fontFamily', 'fontWeight'
                ];
                
                settingsKeys.forEach(key => localStorage.removeItem(key));
                
                // Show success message
                showToast('All settings have been reset to defaults', 'success');
                
                // Reload the page to apply default settings
                setTimeout(() => {
                    window.location.reload();
                }, 1500);
            }
        });
    }
    
    // Font Family Selection
    const fontFamilySelect = document.getElementById('fontFamily');
    if (fontFamilySelect) {
        // Load saved setting
        const savedFont = localStorage.getItem('fontFamily');
        if (savedFont) {
            fontFamilySelect.value = savedFont;
            applyFontFamily(savedFont);
        }
        
        // Listen for changes
        fontFamilySelect.addEventListener('change', function() {
            const selectedFont = this.value;
            applyFontFamily(selectedFont);
            localStorage.setItem('fontFamily', selectedFont);
        });
    }
    
    // Font Weight Selection
    const fontWeightSelect = document.getElementById('fontWeight');
    if (fontWeightSelect) {
        // Load saved setting
        const savedWeight = localStorage.getItem('fontWeight');
        if (savedWeight) {
            fontWeightSelect.value = savedWeight;
            applyFontWeight(savedWeight);
        }
        
        // Listen for changes
        fontWeightSelect.addEventListener('change', function() {
            const selectedWeight = this.value;
            applyFontWeight(selectedWeight);
            localStorage.setItem('fontWeight', selectedWeight);
        });
    }
}

/**
 * Apply font family to the document
 */
function applyFontFamily(family) {
    // Remove existing font family classes
    document.body.classList.remove('font-inter', 'font-montserrat', 'font-poppins', 'font-opensans');
    
    // Add the selected font family class
    document.body.classList.add(`font-${family}`);
    
    showToast(`Font family changed to ${family}`, 'info');
}

/**
 * Apply font weight to the document
 */
function applyFontWeight(weight) {
    // Remove existing font weight classes
    document.body.classList.remove('font-normal', 'font-medium', 'font-semibold', 'font-bold');
    
    // Add the selected font weight class
    document.body.classList.add(`font-${weight}`);
    
    showToast(`Font weight changed to ${weight}`, 'info');
}

/**
 * Show toast notification
 * @param {string} message - The message to display
 * @param {string} type - The type of toast (success, error, warning, info)
 */
function showToast(message, type = 'info') {
    // Check if toast container exists, if not create it
    let toastContainer = document.querySelector('.toast-container');
    
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
        
        // Style the toast container
        toastContainer.style.position = 'fixed';
        toastContainer.style.bottom = '20px';
        toastContainer.style.right = '20px';
        toastContainer.style.zIndex = '9999';
        toastContainer.style.display = 'flex';
        toastContainer.style.flexDirection = 'column';
        toastContainer.style.gap = '10px';
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    // Style the toast
    toast.style.padding = '12px 16px';
    toast.style.borderRadius = '4px';
    toast.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.2)';
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s, transform 0.3s';
    toast.style.transform = 'translateY(20px)';
    
    // Set color based on type
    switch(type) {
        case 'success':
            toast.style.backgroundColor = '#4CAF50';
            toast.style.color = '#FFFFFF';
            break;
        case 'error':
            toast.style.backgroundColor = '#F44336';
            toast.style.color = '#FFFFFF';
            break;
        case 'warning':
            toast.style.backgroundColor = '#FFC107';
            toast.style.color = '#333333';
            break;
        case 'info':
        default:
            toast.style.backgroundColor = '#2196F3';
            toast.style.color = '#FFFFFF';
    }
    
    // Add the toast to the container
    toastContainer.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    }, 10);
    
    // Remove toast after delay
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            if (toast.parentNode === toastContainer) {
                toastContainer.removeChild(toast);
            }
            
            // Remove container if empty
            if (toastContainer.children.length === 0) {
                document.body.removeChild(toastContainer);
            }
        }, 300);
    }, 3000);
}