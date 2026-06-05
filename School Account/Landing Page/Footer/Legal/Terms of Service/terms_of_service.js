/**
 * Safiri by Citrus - Terms of Service JavaScript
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
    
    // Table of Contents active link tracking
    const sections = document.querySelectorAll('.terms-section');
    const tocLinks = document.querySelectorAll('.toc-link');
    
    // Intersection Observer for sections
    const observerOptions = {
        root: null,
        rootMargin: '-100px 0px -70% 0px',
        threshold: 0
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                setActiveTocLink(id);
            }
        });
    }, observerOptions);
    
    // Observe all sections
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    // Set active ToC link
    function setActiveTocLink(id) {
        tocLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Smooth scroll for ToC links
    tocLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Close mobile menu if open
                if (mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                    document.body.classList.remove('menu-open');
                }
                
                // Calculate scrolling position (accounting for fixed header)
                const headerHeight = document.querySelector('.site-header').offsetHeight;
                const termsNavHeight = document.querySelector('.terms-navigation').offsetHeight;
                const scrollPosition = targetSection.offsetTop - headerHeight - termsNavHeight;
                
                window.scrollTo({
                    top: scrollPosition,
                    behavior: 'smooth'
                });
                
                // Update URL hash without jumping
                history.pushState(null, null, `#${targetId}`);
                
                // Set active link
                setActiveTocLink(targetId);
            }
        });
    });
    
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
    
    // Handle initial hash in URL
    if (window.location.hash) {
        const initialId = window.location.hash.substring(1);
        const initialSection = document.getElementById(initialId);
        
        if (initialSection) {
            // Small delay to ensure page is fully loaded
            setTimeout(() => {
                const headerHeight = document.querySelector('.site-header').offsetHeight;
                const termsNavHeight = document.querySelector('.terms-navigation').offsetHeight;
                const scrollPosition = initialSection.offsetTop - headerHeight - termsNavHeight;
                
                window.scrollTo({
                    top: scrollPosition,
                    behavior: 'smooth'
                });
                
                setActiveTocLink(initialId);
            }, 100);
        }
    }
    
    // Highlight section on direct link visit
    window.addEventListener('hashchange', function() {
        const sectionId = window.location.hash.substring(1);
        if (sectionId) {
            setActiveTocLink(sectionId);
        }
    });
    
    // Make terms navigation sticky only after scrolling past hero section
    const termsNav = document.querySelector('.terms-navigation');
    const heroSection = document.querySelector('.hero-section');
    
    if (termsNav && heroSection) {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        
        window.addEventListener('scroll', function() {
            if (window.pageYOffset >= heroBottom) {
                termsNav.classList.add('sticky');
            } else {
                termsNav.classList.remove('sticky');
            }
        });
    }
});