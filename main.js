// --- Page Navigation System ---
function showProject(projectId) {
    // Hide home page and show project pages container
    document.getElementById('home-page').style.display = 'none';
    document.getElementById('project-pages').style.display = 'block';
    
    // Hide all project pages and show the selected one
    document.querySelectorAll('.project-page').forEach(page => page.style.display = 'none');
    document.getElementById(projectId).style.display = 'block';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showHomePage() {
    document.getElementById('home-page').style.display = 'block';
    document.getElementById('project-pages').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- Modern Carousel Logic ---
const carousel = document.getElementById('project-carousel');
if (carousel) {
    const items = carousel.querySelectorAll('.carousel-item');
    const navContainer = document.getElementById('carousel-nav');
    let currentIndex = 0;
    
    // 1. Create Navigation Dots
    items.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => moveTo(index));
        navContainer.appendChild(dot);
    });
    
    const dots = navContainer.querySelectorAll('.dot');
    
    // 2. Movement Logic
    function moveTo(index) {
        if (index < 0) {
            currentIndex = items.length - 1;
        } else if (index >= items.length) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }

        const offset = -currentIndex * 100; // 100% per slide
        carousel.style.transform = `translateX(${offset}%)`;

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    // 3. Auto-Advance
    let autoScrollInterval = setInterval(() => {
        moveTo(currentIndex + 1);
    }, 4000); // Change slide every 4 seconds

    // 4. Pause on Hover/Focus for better UX
    const pauseCarousel = () => clearInterval(autoScrollInterval);
    const resumeCarousel = () => {
        clearInterval(autoScrollInterval);
        autoScrollInterval = setInterval(() => { moveTo(currentIndex + 1); }, 4000);
    };

    carousel.addEventListener('mouseenter', pauseCarousel);
    carousel.addEventListener('focusin', pauseCarousel);
    carousel.addEventListener('mouseleave', resumeCarousel);
    carousel.addEventListener('focusout', resumeCarousel);

    moveTo(0); // Initialize carousel position
}