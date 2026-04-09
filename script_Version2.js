// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close menu when link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scroll to booking
function scrollToBooking() {
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

// Handle booking form submission
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            pickupDate: document.getElementById('pickup-date').value,
            pickupTime: document.getElementById('pickup-time').value,
            service: document.getElementById('service').value,
            address: document.getElementById('address').value,
            notes: document.getElementById('notes').value,
            timestamp: new Date().toISOString()
        };

        // Store booking data
        let bookings = JSON.parse(localStorage.getItem('laundryBookings')) || [];
        bookings.push(formData);
        localStorage.setItem('laundryBookings', JSON.stringify(bookings));

        // Show success message
        showSuccessMessage();

        // Reset form
        this.reset();
    });
}

// Success message function
function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <div class="success-content">
            <i class="fas fa-check-circle"></i>
            <h3>Booking Confirmed! 🎉</h3>
            <p>Thank you for booking with The Laundry Lounge Coorg.</p>
            <p>We will call you on <strong>+91 9108265504</strong></p>
            <p>Or WhatsApp <strong>+91 9108265504</strong> to confirm.</p>
            <p style="margin-top: 1.5rem; font-size: 0.95rem;">📍 Location: Kudlur Industrial Area, Kushalnagar</p>
            <p style="margin-top: 0.5rem; font-size: 0.9rem; font-weight: 600;">✨ FREE Delivery to your doorstep!</p>
        </div>
    `;
    
    document.body.appendChild(successDiv);

    // Style the success message
    const style = document.createElement('style');
    style.textContent = `
        .success-message {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 2.5rem;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            z-index: 2000;
            text-align: center;
            animation: popIn 0.5s ease-out;
            max-width: 90%;
        }

        .success-content i {
            font-size: 3.5rem;
            color: #43e97b;
            margin-bottom: 1rem;
        }

        .success-content h3 {
            color: #2d3561;
            margin-bottom: 0.5rem;
            font-size: 1.6rem;
        }

        .success-content p {
            color: #666;
            margin: 0.7rem 0;
            font-size: 0.95rem;
        }

        @keyframes popIn {
            from {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.8);
            }
            to {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
        }

        .success-message::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            z-index: -1;
        }
    `;
    document.head.appendChild(style);

    // Remove success message after 6 seconds
    setTimeout(() => {
        successDiv.style.animation = 'popOut 0.5s ease-out forwards';
        setTimeout(() => successDiv.remove(), 500);
    }, 6000);
}

// Smooth scrolling for all nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Add scroll animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature, service and contact cards
document.querySelectorAll('.feature-card, .service-card, .contact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// Set minimum date to today
const dateInput = document.getElementById('pickup-date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// WhatsApp quick booking button
document.addEventListener('DOMContentLoaded', function() {
    // Phone numbers
    const phone1 = '919108265504';
    const phone2 = '919845482707';
    
    // You can add additional functionality here
    console.log('The Laundry Lounge Coorg - Website loaded successfully!');
});