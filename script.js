// DOM Elements
const contactBtn = document.getElementById('contactBtn');
const contactModal = document.getElementById('contactModal');
const closeModal = document.getElementById('closeModal');

// VPN Modal Elements
const vpnModal = document.getElementById('vpnModal');
const vpnDisabledBtn = document.getElementById('vpnDisabledBtn');
const vpnContactBtn = document.getElementById('vpnContactBtn');

// Open modal function
function openModal() {
    contactModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Close modal function
function closeModalFunc() {
    contactModal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Open VPN modal function
function openVpnModal() {
    vpnModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Close VPN modal function
function closeVpnModal() {
    vpnModal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Event listeners
contactBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
});

closeModal.addEventListener('click', closeModalFunc);

// VPN Modal Event listeners
vpnDisabledBtn.addEventListener('click', (e) => {
    e.preventDefault();
    // Redirect to jerktok.me when VPN is disabled
    window.location.href = 'https://jerktok.me/';
});

vpnContactBtn.addEventListener('click', (e) => {
    e.preventDefault();
    closeVpnModal();
    // Open contact modal instead
    openModal();
});

// Close modal when clicking outside of it
contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) {
        closeModalFunc();
    }
});

vpnModal.addEventListener('click', (e) => {
    if (e.target === vpnModal) {
        closeVpnModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (contactModal.classList.contains('active')) {
            closeModalFunc();
        }
        if (vpnModal.classList.contains('active')) {
            closeVpnModal();
        }
    }
});

// Smooth scroll for navigation links (if needed)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    
    // Add hover effects to navigation items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
    
    // Login button is now non-clickable
    // const loginBtn = document.querySelector('.login-btn');
    // loginBtn.addEventListener('click', function() {
    //     this.style.transform = 'scale(0.95)';
    //     setTimeout(() => {
    //         this.style.transform = 'scale(1)';
    //     }, 150);
    // });
});
