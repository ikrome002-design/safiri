document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle functionality
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (mobileMenuToggle && navList) {
        mobileMenuToggle.addEventListener('click', function() {
            navList.classList.toggle('active');
        });
    }
    
    // Navigation highlighting and smooth scrolling
    const policyNavItems = document.querySelectorAll('.policy-nav-item');
    const policySections = document.querySelectorAll('.policy-section');
    
    // Add click event listeners for smooth scrolling
    policyNavItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all nav items
            policyNavItems.forEach(navItem => {
                navItem.classList.remove('active');
            });
            
            // Add active class to the clicked item
            this.classList.add('active');
            
            // Get the target section ID from the href attribute
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Smooth scroll to the target section
                window.scrollTo({
                    top: targetSection.offsetTop - 170, // Adjust offset to account for sticky header
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Highlight the current section in the navigation as user scrolls
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        
        // Find the current section in view
        policySections.forEach((section, index) => {
            const sectionTop = section.offsetTop - 180; // Adjust for sticky header
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all nav items
                policyNavItems.forEach(navItem => {
                    navItem.classList.remove('active');
                });
                
                // Add active class to the corresponding nav item
                if (policyNavItems[index]) {
                    policyNavItems[index].classList.add('active');
                }
            }
        });
    });
    
    // Automatically highlight the first nav item on page load
    if (policyNavItems.length > 0) {
        policyNavItems[0].classList.add('active');
    }
    
    // Back to top functionality
    const scrollToTopButton = document.createElement('button');
    scrollToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopButton.className = 'scroll-to-top';
    scrollToTopButton.style.position = 'fixed';
    scrollToTopButton.style.bottom = '20px';
    scrollToTopButton.style.right = '20px';
    scrollToTopButton.style.width = '50px';
    scrollToTopButton.style.height = '50px';
    scrollToTopButton.style.borderRadius = '50%';
    scrollToTopButton.style.backgroundColor = '#ff6b00';
    scrollToTopButton.style.color = 'white';
    scrollToTopButton.style.border = 'none';
    scrollToTopButton.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
    scrollToTopButton.style.cursor = 'pointer';
    scrollToTopButton.style.display = 'none';
    scrollToTopButton.style.zIndex = '999';
    scrollToTopButton.style.transition = 'opacity 0.3s, transform 0.3s';
    
    document.body.appendChild(scrollToTopButton);
    
    // Show or hide the button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollToTopButton.style.display = 'block';
            scrollToTopButton.style.opacity = '1';
        } else {
            scrollToTopButton.style.opacity = '0';
            setTimeout(() => {
                if (window.scrollY <= 500) {
                    scrollToTopButton.style.display = 'none';
                }
            }, 300);
        }
    });
    
    // Scroll to top when the button is clicked
    scrollToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Add hover effect
    scrollToTopButton.addEventListener('mouseover', function() {
        this.style.transform = 'translateY(-5px)';
    });
    
    scrollToTopButton.addEventListener('mouseout', function() {
        this.style.transform = 'translateY(0)';
    });
    
    // Handle hash links in URL for direct navigation to sections
    if (window.location.hash) {
        const targetId = window.location.hash.substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            // Wait for page to fully load before scrolling
            setTimeout(() => {
                window.scrollTo({
                    top: targetSection.offsetTop - 170,
                    behavior: 'smooth'
                });
                
                // Highlight the corresponding navigation item
                const targetNavItem = document.querySelector(`.policy-nav-item[href="#${targetId}"]`);
                if (targetNavItem) {
                    policyNavItems.forEach(navItem => {
                        navItem.classList.remove('active');
                    });
                    targetNavItem.classList.add('active');
                }
            }, 100);
        }
    }
    
    // Add interactive features to policy content sections
    const definitionItems = document.querySelectorAll('.definition-item');
    if (definitionItems.length > 0) {
        definitionItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px)';
                this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.08)';
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'none';
            });
        });
    }
    
    // Add animation to security measures
    const securityMeasures = document.querySelectorAll('.security-measure');
    if (securityMeasures.length > 0) {
        securityMeasures.forEach(measure => {
            measure.addEventListener('mouseenter', function() {
                this.style.backgroundColor = '#f0f0f0';
            });
            
            measure.addEventListener('mouseleave', function() {
                this.style.backgroundColor = '#f8f9fa';
            });
        });
    }
    
    // Add a progress indicator
    const createProgressIndicator = () => {
        const progressContainer = document.createElement('div');
        progressContainer.className = 'reading-progress-container';
        progressContainer.style.position = 'fixed';
        progressContainer.style.top = '71px'; // Below the header
        progressContainer.style.left = '0';
        progressContainer.style.width = '100%';
        progressContainer.style.height = '4px';
        progressContainer.style.backgroundColor = '#f0f0f0';
        progressContainer.style.zIndex = '1000';
        
        const progressBar = document.createElement('div');
        progressBar.className = 'reading-progress-bar';
        progressBar.style.height = '100%';
        progressBar.style.backgroundColor = '#ff6b00';
        progressBar.style.width = '0%';
        progressBar.style.transition = 'width 0.1s';
        
        progressContainer.appendChild(progressBar);
        document.body.appendChild(progressContainer);
        
        // Update progress as user scrolls
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.body.offsetHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    };
    
    createProgressIndicator();
    
    // Add estimated reading time
    const addReadingTime = () => {
        const policyContent = document.querySelector('.policy-content');
        if (!policyContent) return;
        
        const text = policyContent.textContent;
        // Average reading speed: 200 words per minute
        const wordsPerMinute = 200;
        const wordCount = text.trim().split(/\s+/).length;
        const readingTime = Math.ceil(wordCount / wordsPerMinute);
        
        const readingTimeElement = document.createElement('div');
        readingTimeElement.className = 'reading-time';
        readingTimeElement.innerHTML = `<i class="fas fa-clock"></i> Estimated reading time: ${readingTime} minute${readingTime !== 1 ? 's' : ''}`;
        readingTimeElement.style.textAlign = 'center';
        readingTimeElement.style.padding = '10px';
        readingTimeElement.style.backgroundColor = '#f8f9fa';
        readingTimeElement.style.borderRadius = '8px';
        readingTimeElement.style.marginTop = '20px';
        readingTimeElement.style.marginBottom = '40px';
        readingTimeElement.style.color = '#666';
        readingTimeElement.style.fontStyle = 'italic';
        
        const firstSection = policySections[0];
        if (firstSection) {
            const sectionContent = firstSection.querySelector('.section-content');
            if (sectionContent) {
                sectionContent.insertBefore(readingTimeElement, sectionContent.firstChild);
            }
        }
    };
    
    addReadingTime();
    
    // Print functionality
    const addPrintButton = () => {
        const printButton = document.createElement('button');
        printButton.innerHTML = '<i class="fas fa-print"></i> Print Data Policy';
        printButton.className = 'print-button';
        printButton.style.position = 'fixed';
        printButton.style.bottom = '80px';
        printButton.style.right = '20px';
        printButton.style.padding = '10px 15px';
        printButton.style.borderRadius = '50px';
        printButton.style.backgroundColor = '#fff';
        printButton.style.color = '#ff6b00';
        printButton.style.border = '2px solid #ff6b00';
        printButton.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        printButton.style.cursor = 'pointer';
        printButton.style.zIndex = '999';
        printButton.style.fontFamily = "'Montserrat', sans-serif";
        printButton.style.fontWeight = '600';
        printButton.style.display = 'flex';
        printButton.style.alignItems = 'center';
        printButton.style.gap = '8px';
        printButton.style.transition = 'all 0.3s';
        
        printButton.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#ff6b00';
            this.style.color = '#fff';
        });
        
        printButton.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '#fff';
            this.style.color = '#ff6b00';
        });
        
        printButton.addEventListener('click', function() {
            window.print();
        });
        
        document.body.appendChild(printButton);
    };
    
    addPrintButton();
    
    // Add copy link to section functionality
    const addCopyLinkButtons = () => {
        policySections.forEach(section => {
            const sectionHeader = section.querySelector('.section-header');
            const sectionId = section.getAttribute('id');
            
            if (sectionHeader && sectionId) {
                const copyButton = document.createElement('button');
                copyButton.innerHTML = '<i class="fas fa-link"></i>';
                copyButton.className = 'copy-link-button';
                copyButton.setAttribute('title', 'Copy link to this section');
                copyButton.style.backgroundColor = 'transparent';
                copyButton.style.border = 'none';
                copyButton.style.color = '#aaa';
                copyButton.style.cursor = 'pointer';
                copyButton.style.marginLeft = '10px';
                copyButton.style.fontSize = '0.9rem';
                copyButton.style.transition = 'color 0.3s';
                
                copyButton.addEventListener('mouseenter', function() {
                    this.style.color = '#ff6b00';
                });
                
                copyButton.addEventListener('mouseleave', function() {
                    this.style.color = '#aaa';
                });
                
                copyButton.addEventListener('click', function(e) {
                    e.preventDefault();
                    const url = `${window.location.origin}${window.location.pathname}#${sectionId}`;
                    
                    // Create a temporary input element
                    const tempInput = document.createElement('input');
                    tempInput.value = url;
                    document.body.appendChild(tempInput);
                    tempInput.select();
                    document.execCommand('copy');
                    document.body.removeChild(tempInput);
                    
                    // Provide feedback
                    const originalHTML = this.innerHTML;
                    this.innerHTML = '<i class="fas fa-check"></i>';
                    this.style.color = '#28a745';
                    
                    setTimeout(() => {
                        this.innerHTML = originalHTML;
                        this.style.color = '#aaa';
                    }, 2000);
                });
                
                sectionHeader.appendChild(copyButton);
            }
        });
    };
    
    addCopyLinkButtons();
    
    // Add collapse/expand all sections functionality
    const addCollapseExpandButtons = () => {
        const controlsContainer = document.createElement('div');
        controlsContainer.className = 'section-controls';
        controlsContainer.style.display = 'flex';
        controlsContainer.style.justifyContent = 'flex-end';
        controlsContainer.style.marginBottom = '20px';
        controlsContainer.style.gap = '10px';
        
        const expandAllButton = document.createElement('button');
        expandAllButton.innerHTML = '<i class="fas fa-expand-alt"></i> Expand All';
        expandAllButton.className = 'expand-all-button control-button';
        
        const collapseAllButton = document.createElement('button');
        collapseAllButton.innerHTML = '<i class="fas fa-compress-alt"></i> Collapse All';
        collapseAllButton.className = 'collapse-all-button control-button';
        
        // Style buttons
        [expandAllButton, collapseAllButton].forEach(button => {
            button.style.padding = '8px 15px';
            button.style.borderRadius = '4px';
            button.style.border = '1px solid #e0e0e0';
            button.style.backgroundColor = '#f8f9fa';
            button.style.cursor = 'pointer';
            button.style.display = 'flex';
            button.style.alignItems = 'center';
            button.style.gap = '8px';
            button.style.transition = 'all 0.3s';
            button.style.color = '#555';
            button.style.fontFamily = "'Montserrat', sans-serif";
            button.style.fontWeight = '500';
            button.style.fontSize = '0.9rem';
        });
        
        // Hover effects
        expandAllButton.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#e0e0e0';
        });
        
        expandAllButton.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '#f8f9fa';
        });
        
        collapseAllButton.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#e0e0e0';
        });
        
        collapseAllButton.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '#f8f9fa';
        });
        
        controlsContainer.appendChild(expandAllButton);
        controlsContainer.appendChild(collapseAllButton);
        
        // Functionality not implemented since the sections aren't collapsible in the original design
        // This is just UI preparation in case you want to implement collapsible sections later
        
        const policyContent = document.querySelector('.policy-content');
        if (policyContent) {
            policyContent.insertBefore(controlsContainer, policyContent.firstChild);
        }
    };
    
    // Uncomment the line below if you want to add collapse/expand functionality
    // addCollapseExpandButtons();
});