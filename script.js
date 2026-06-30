document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Interactive Tabs Switching Logic
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // Remove active classes from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Hide all tab components
            tabContents.forEach(content => content.classList.remove('active'));

            // Set current tab button to active
            button.classList.add('active');
            // Show current target content view
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // 2. Responsive Mobile Navbar Drawer Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('mobile-active');
        
        // Dynamic switching between standard bars and close cross icon
        const icon = hamburger.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu immediately if user selects any section link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if(navMenu.classList.contains('mobile-active')) {
                navMenu.classList.remove('mobile-active');
                hamburger.querySelector('i').className = "fa-solid fa-bars";
            }
        });
    });
});
// Add this to your existing script.js file

// Select the buttons
const loginBtn = document.querySelector('.btn-secondary');
const signupBtns = document.querySelectorAll('.btn-primary'); // Selects navbar and hero buttons

// Sign Up Handler
signupBtns.forEach(btn => {
    btn.addEventListener('click', async () => {
        const email = prompt("Enter your email to sign up:");
        const password = prompt("Create a password:");

        if (!email || !password) return alert("Fields cannot be empty!");

        try {
            const response = await fetch('/api/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await response.json();
            alert(data.message);
        } catch (error) {
            alert("Error connecting to server.");
        }
    });
});

// Log In Handler
loginBtn.addEventListener('click', async () => {
    const email = prompt("Enter your email:");
    const password = prompt("Enter your password:");

    if (!email || !password) return alert("Fields cannot be empty!");

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
            
        });
        const data = await response.json();
        alert(data.message);
    } catch (error) {
        alert("Error connecting to server.");
    }
});