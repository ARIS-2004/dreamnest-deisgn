document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const dropdownItems = document.querySelectorAll('.has-dropdown');

    // 1. Toggle Main Mobile Menu Canvas
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Switch between hamburger and close icon
        const icon = menuToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
            
            // Collapse any open submenus when closing the main menu
            dropdownItems.forEach(item => {
                item.classList.remove('active-drop');
                item.querySelector('.submenu').classList.remove('open');
            });
        }
    });

    // 2. Handle Submenus on Mobile Devices (Click to expand)
    dropdownItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        
        link.addEventListener('click', (e) => {
            // Apply logic only if window screen width is touch/mobile layout
            if (window.innerWidth <= 991) {
                e.preventDefault(); // Stop default hyperlink jump behavior
                
                const submenu = item.querySelector('.submenu');
                
                // Toggle active states
                item.classList.toggle('active-drop');
                submenu.classList.toggle('open');
            }
        });
    });
});

// Background Slider Automation
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.hero-slideshow .slide');
    let currentSlideIndex = 0;
    const slideIntervalTime = 5000; // 5000 milliseconds = 5 seconds

    function nextBackgroundSlide() {
        // Remove active visibility class from current slide
        slides[currentSlideIndex].classList.remove('active');
        
        // Calculate next slide index position looping back safely to zero
        currentSlideIndex = (currentSlideIndex + 1) % slides.length;
        
        // Append active class to trigger clean CSS fade-in
        slides[currentSlideIndex].classList.add('active');
    }

    // Only initiate interval loop if slideshow elements exist on the page
    if (slides.length > 0) {
        setInterval(nextBackgroundSlide, slideIntervalTime);
    }
});

// Company Profile Expandable Text Handler Logic
document.addEventListener('DOMContentLoaded', () => {
    const missionBtn = document.querySelector('.id-mission-toggle-btn');
    const missionContainer = document.querySelector('.mission-expandable-container');

    if (missionBtn && missionContainer) {
        missionBtn.addEventListener('click', function() {
            // Toggle the expanded class state
            missionContainer.classList.toggle('is-expanded');
            
            // Swap button text dynamically depending on active states
            if (missionContainer.classList.contains('is-expanded')) {
                this.textContent = 'Read Less';
            } else {
                this.textContent = 'Read More';
                
                // Smoothly scroll back up to the section header if they close it
                document.querySelector('.company-mission').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
});

// Owl Carousel Initialization for Partner Logos
$(document).ready(function(){
    $(".developer-logos-slider").owlCarousel({
        loop: true,
        margin: 30,
        autoplay: true,
        autoplayTimeout: 3000, /* Slides to the next logo item every 3 seconds */
        autoplayHoverPause: true, /* Suspends scrolling loop if customer hovers cursor over logo */
        nav: false,
        dots: true,
        responsive: {
            0: {
                items: 2 /* Displays 2 developer labels simultaneously on small mobile touch views */
            },
            768: {
                items: 3 /* 3 logos on mid-tier tablet configurations */
            },
            1000: {
                items: 5 /* Displays all 5 partner items sequentially inside one line on laptops */
            }
        }
    });
});