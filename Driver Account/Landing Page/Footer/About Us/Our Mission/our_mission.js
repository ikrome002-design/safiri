/**
 * Safiri by Citrus - Driver Account Our Mission Page
 * JavaScript functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            mainNav.classList.toggle('active');
        });
    }
    
    // Back to top button functionality
    const backToTopButton = document.getElementById('back-to-top');
    
    if (backToTopButton) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        });
        
        // Smooth scroll to top when clicked
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Animate mission pillars on scroll
    const missionPillars = document.querySelectorAll('.mission-pillar');
    
    // Set up Intersection Observer options
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.15 // trigger when 15% of the element is visible
    };
    
    // Create observer
    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                // Stop observing after animation is triggered
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Add initial hidden styles
    missionPillars.forEach(pillar => {
        pillar.style.opacity = '0';
        observer.observe(pillar);
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (mainNav.classList.contains('active')) {
                    menuToggle.classList.remove('active');
                    mainNav.classList.remove('active');
                }
            }
        });
    });
    
    // Add hover effect to sub-pillars
    const subPillars = document.querySelectorAll('.sub-pillar');
    
    subPillars.forEach(pillar => {
        pillar.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'rgba(26, 115, 232, 0.05)';
            this.style.borderLeft = '3px solid var(--primary-color)';
        });
        
        pillar.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'var(--neutral-color)';
            this.style.borderLeft = 'none';
        });
    });
    
    // Add pillar navigation
    const navigationHTML = `
        <div class="pillar-navigation">
            <ul>
                <li><a href="#safety" class="nav-dot" data-pillar="safety" title="Ensuring Student Safety"></a></li>
                <li><a href="#efficiency" class="nav-dot" data-pillar="efficiency" title="Optimizing Transport Efficiency"></a></li>
                <li><a href="#communication" class="nav-dot" data-pillar="communication" title="Streamlining Communication"></a></li>
                <li><a href="#transparency" class="nav-dot" data-pillar="transparency" title="Promoting Transparency"></a></li>
                <li><a href="#support" class="nav-dot" data-pillar="support" title="Providing Driver Support"></a></li>
            </ul>
        </div>
    `;
    
    // Create element and append to body
    const navElement = document.createElement('div');
    navElement.innerHTML = navigationHTML;
    document.body.appendChild(navElement.firstElementChild);
    
    // Add styles for pillar navigation
    const style = document.createElement('style');
    style.textContent = `
        .pillar-navigation {
            position: fixed;
            right: 20px;
            top: 50%;
            transform: translateY(-50%);
            z-index: 100;
        }
        
        .pillar-navigation ul {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        
        .nav-dot {
            display: block;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background-color: #ddd;
            position: relative;
            transition: all 0.3s ease;
        }
        
        .nav-dot:hover, .nav-dot.active {
            background-color: var(--primary-color);
            transform: scale(1.2);
        }
        
        .nav-dot::after {
            content: attr(title);
            position: absolute;
            right: 20px;
            top: -5px;
            background-color: var(--primary-color);
            color: white;
            padding: 5px 10px;
            border-radius: 4px;
            font-size: 12px;
            white-space: nowrap;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            font-family: 'Montserrat', sans-serif;
        }
        
        .nav-dot:hover::after {
            opacity: 1;
            visibility: visible;
            right: 25px;
        }
        
        @media (max-width: 768px) {
            .pillar-navigation {
                display: none;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Update active dot based on scroll position
    const navDots = document.querySelectorAll('.nav-dot');
    
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        const windowHeight = window.innerHeight;
        
        missionPillars.forEach((pillar, index) => {
            const pillarTop = pillar.offsetTop;
            const pillarHeight = pillar.offsetHeight;
            
            if (scrollPosition >= pillarTop - windowHeight/2 && 
                scrollPosition < pillarTop + pillarHeight - windowHeight/2) {
                navDots.forEach(dot => dot.classList.remove('active'));
                navDots[index].classList.add('active');
            }
        });
    });
});