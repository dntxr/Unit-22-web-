// script.js – basic navigation helpers

document.addEventListener('DOMContentLoaded', () => {
    // Highlight active nav link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'Home.html';
    const links = document.querySelectorAll('nav a');

    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }

        // Smooth scroll for any internal # anchors (if used later)
        link.addEventListener('click', e => {
            if (href.startsWith('#')) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});