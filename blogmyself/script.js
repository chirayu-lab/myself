// script.js
document.getElementById('theme-toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
});

// Set current year in footer
document.getElementById('current-year').textContent = new Date().getFullYear();
