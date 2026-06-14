/* -------------------------------------------------------------
 * Custom JavaScript - Tanaya Joshi Portfolio
 * Core logic: Interactive styling, active tab switching, scroll events
 * ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Active Tab Switcher
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Remove active class from all navigation links
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked navigation link
            item.classList.add('active');
            
            // Note: Since tabs will be activated later, we can prevent default anchor jumps 
            // if the href is currently just a placeholder or keep it simple.
            // Let's allow normal anchor behavior but log for future development.
            console.log(`Navigating to section: ${item.getAttribute('href')}`);
        });
    });

    // 2. Navbar Compact Mode on Scroll
    const navbar = document.querySelector('.navbar-container');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '0.5rem 0';
            navbar.style.backgroundColor = 'rgba(3, 7, 18, 0.9)';
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
        } else {
            navbar.style.padding = '0';
            navbar.style.backgroundColor = 'hsla(224, 71%, 4%, 0.75)';
            navbar.style.boxShadow = 'none';
        }
    });

    // 3. Dynamic Cursor-Following Ambient Light (Spotlight Effect)
    // We can create a lightweight mouse tracker that moves a subtle radial glow
    const spotlight = document.createElement('div');
    spotlight.classList.add('spotlight-glow');
    document.body.appendChild(spotlight);

    // Apply spotlight styles dynamically
    Object.assign(spotlight.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(6, 182, 212, 0.04) 0%, rgba(16, 185, 129, 0.02) 40%, rgba(0,0,0,0) 70%)',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: '-1',
        opacity: '0',
        transition: 'opacity 0.6s ease',
        willChange: 'transform'
    });

    // Update position on mousemove
    window.addEventListener('mousemove', (e) => {
        spotlight.style.opacity = '1';
        spotlight.style.transform = `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`;
    });

    // Hide when mouse leaves the viewport
    document.addEventListener('mouseleave', () => {
        spotlight.style.opacity = '0';
    });
});
