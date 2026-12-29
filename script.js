
// Smooth navigation when clicking menu links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function () {
        document.querySelectorAll('.nav-links a').forEach(item => {
            item.classList.remove('active');
        });

        this.classList.add('active');
    });
});

// Display current year in footer
const footer = document.querySelector('footer');

if (footer) {
    footer.innerHTML = `
        <p>© ${new Date().getFullYear()} Rajeshwari.
        All Rights Reserved.</p>
    `;
}
