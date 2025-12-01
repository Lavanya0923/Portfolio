let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

// Toggle the menu icon and the 'active' class on the navbar when the icon is clicked
menuIcon.onclick = () => {
    // Assuming 'fa-xmark' is the class for the close icon
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
};

/*===================== Scroll Section Active Link =====================*/ 
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');
let header = document.querySelector('.header'); // Get the header element for the sticky effect

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight; // CORRECTED: Changed offsetHeights to offsetHeight
        let id = sec.getAttribute('id'); // CORRECTED: Changed getAttributes to getAttribute

        if (top >= offset && top < offset + height) {
            // Remove 'active' class from all navigation links
            navLinks.forEach(link => { // CORRECTED: Changed forEach.apply(...) to standard forEach loop
                link.classList.remove('active');
            });

            // Add 'active' class to the link corresponding to the current section
            // The link is selected using its href attribute, which should match the section's id
            const currentLink = document.querySelector('header nav a[href*=' + id + ']');
            if (currentLink) {
                currentLink.classList.add('active');
            }
        }
    });


    /*===================== Sticky Navbar =====================*/ 
    // Toggles the 'sticky' class on the header when the scroll position is greater than 100px
    if (header) {
        header.classList.toggle('sticky', window.scrollY > 100); // CORRECTED: Changed window.scrolly to window.scrollY
    }


    /*===================== Remove Toggle Icon and Navbar on Scroll =====================*/ 
    // This closes the mobile menu whenever the user scrolls
    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');

};


/*===================== Scroll Reveal Initialization =====================*/ 
// Note: The ScrollReveal library must be included in your HTML
ScrollReveal({
    distance: '80px',
    duration: 2000,
    delay: 200,
    reset: true // Added 'reset: true' so animations replay when scrolling up/down
});


// Corrected selectors to match standard class naming conventions
ScrollReveal().reveal('.home-content, .heading', { origin: 'top' }); // CORRECTED: Added '.' to '.heading' selector
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', { origin: 'bottom' }); // CORRECTED: Changed 'button' origin to 'bottom'
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' }); // CORRECTED: Changed '.home-contact' to '.home-content'
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' }); // CORRECTED: Changed '.home-contact' to '.home-content'


/*===================== Typed.js Initialization =====================*/ 
// Note: The Typed.js library must be included in your HTML
const typed = new Typed('.multiple-text', {
    strings: ['Frontend Developer', 'Web Designer', 'Backend Developer'],
    typeSpeed: 70,
    backSpeed: 70,
    backDelay: 1000,
    loop: true,
});

