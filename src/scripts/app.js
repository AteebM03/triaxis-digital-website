// Main JavaScript file for the Freelance Data Analytics website
// This file handles interactivity and dynamic content on the webpage

import { createNavbar } from '../components/navbar.js';

document.addEventListener('DOMContentLoaded', () => {
    // Initialize the navigation bar
    const navbar = createNavbar();
    document.body.prepend(navbar);

    // Additional interactivity can be added here
});