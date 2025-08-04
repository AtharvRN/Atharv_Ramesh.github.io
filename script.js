// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Simple active navigation highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Print page functionality
function printPage() {
    window.print();
}

// Simple email contact
function contactEmail() {
    window.location.href = 'mailto:atharv.ramesh2003@gmail.com';
}

// Jekyll-like functionality
document.addEventListener('DOMContentLoaded', () => {
    // Add "last updated" timestamp
    const now = new Date();
    const lastUpdated = now.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    // Add to footer if it exists
    const footer = document.querySelector('.footer');
    if (footer) {
        const updateInfo = document.createElement('p');
        updateInfo.textContent = `Last updated: ${lastUpdated}`;
        updateInfo.style.fontSize = '0.7em';
        updateInfo.style.color = '#999';
        updateInfo.style.marginTop = '1em';
        footer.appendChild(updateInfo);
    }

    // Simple analytics (page view counter using localStorage)
    let pageViews = localStorage.getItem('pageViews') || 0;
    pageViews++;
    localStorage.setItem('pageViews', pageViews);

    // Add print stylesheet support
    const printStyles = document.createElement('style');
    printStyles.textContent = `
        @media print {
            .navbar, .hamburger, .social-links { display: none !important; }
            body { font-size: 12pt; line-height: 1.4; }
            .section { page-break-inside: avoid; }
            a { color: #000 !important; text-decoration: none !important; }
        }
    `;
    document.head.appendChild(printStyles);
});
