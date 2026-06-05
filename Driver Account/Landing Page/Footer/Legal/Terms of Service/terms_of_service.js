/**
 * Terms and Conditions - Safiri by Citrus
 * JavaScript Functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburgerMenu.classList.toggle('active');
        });
    }
    
    // Table of Contents Active Link
    const sections = document.querySelectorAll('.terms-section');
    const tocLinks = document.querySelectorAll('.toc-link');
    
    // Intersection Observer for terms sections
    const observerOptions = {
        root: null,
        rootMargin: '-100px 0px -80% 0px',
        threshold: 0
    };
    
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.id;
                setActiveTocLink(activeId);
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    function setActiveTocLink(activeId) {
        tocLinks.forEach(link => {
            const href = link.getAttribute('href').substring(1);
            if (href === activeId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    // Smooth Scroll for TOC links
    tocLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 90,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Download Terms and Conditions as PDF
    const downloadTermsBtn = document.getElementById('download-terms');
    
    if (downloadTermsBtn) {
        downloadTermsBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // In a real implementation, this would generate and download a PDF
            alert('Your download is starting. The Terms and Conditions will be downloaded as a PDF file.');
        });
    }
    
    // Mobile Navigation Functionality
    if (window.innerWidth <= 768) {
        // Make header navigation links close the mobile menu when clicked
        const navLinksItems = document.querySelectorAll('.nav-links li a');
        
        navLinksItems.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                hamburgerMenu.classList.remove('active');
            });
        });
    }
    
    // Add smooth scrolling to CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-buttons a');
    
    ctaButtons.forEach(button => {
        if (button.getAttribute('href').startsWith('#')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 90,
                        behavior: 'smooth'
                    });
                }
            });
        }
    });
    
    // Print Terms and Conditions
    // This creates a 'Print' button and functionality dynamically
    const downloadSection = document.querySelector('.download-section');
    
    if (downloadSection) {
        const printButton = document.createElement('button');
        printButton.className = 'btn-secondary';
        printButton.style.marginLeft = '10px';
        printButton.innerHTML = '<i class="fas fa-print"></i> Print Terms and Conditions';
        
        printButton.addEventListener('click', function() {
            window.print();
        });
        
        downloadSection.appendChild(printButton);
    }
    
    // Expand/Collapse functionality for mobile view
    if (window.innerWidth <= 768) {
        const sectionHeadings = document.querySelectorAll('.terms-section h2');
        
        sectionHeadings.forEach(heading => {
            heading.addEventListener('click', function() {
                const content = this.nextElementSibling;
                
                if (content.style.display === 'none' || content.style.display === '') {
                    content.style.display = 'block';
                    this.classList.add('expanded');
                } else {
                    content.style.display = 'none';
                    this.classList.remove('expanded');
                }
            });
        });
    }
});