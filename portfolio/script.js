// Messages storage
let messages = JSON.parse(localStorage.getItem('clientMessages')) || [];

// DOM elements
const contactForm = document.getElementById('contactForm');

// Form submission handler
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        id: Date.now(),
        name: document.getElementById('clientName').value,
        email: document.getElementById('clientEmail').value,
        phone: document.getElementById('clientPhone').value,
        company: document.getElementById('clientCompany').value,
        service: document.getElementById('serviceType').value,
        message: document.getElementById('clientMessage').value,
        timestamp: new Date().toLocaleString()
    };
    
    // Save message
    messages.push(formData);
    localStorage.setItem('clientMessages', JSON.stringify(messages));
    
    // Show success message with animation
    showSuccessMessage('Thank you! Your message has been sent successfully. We will contact you within 24 hours.');
    
    // Reset form
    contactForm.reset();
});

// Success message function
function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #27ae60, #2ecc71);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(39, 174, 96, 0.3);
            z-index: 10000;
            animation: slideIn 0.5s ease;
        ">
            <i class="fas fa-check-circle" style="margin-right: 10px;"></i>
            ${message}
        </div>
        <style>
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        </style>
    `;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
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

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 30px rgba(0,0,0,0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    }
});

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.service-card, .portfolio-item, .contact-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize animations
document.addEventListener('DOMContentLoaded', function() {
    // Set initial state for animated elements
    const elements = document.querySelectorAll('.service-card, .portfolio-item, .contact-card');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
    });
    
    // Animate on scroll
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Initial check
});

// Admin panel functionality
function openAdminPanel() {
    const adminPanel = document.getElementById('adminPanel');
    if (adminPanel) {
        adminPanel.style.display = 'block';
        loadMessages();
    }
}

function closeAdminPanel() {
    const adminPanel = document.getElementById('adminPanel');
    if (adminPanel) {
        adminPanel.style.display = 'none';
    }
}

function loadMessages() {
    const messagesList = document.getElementById('messagesList');
    if (!messagesList) return;
    
    const messages = JSON.parse(localStorage.getItem('clientMessages')) || [];
    
    if (messages.length === 0) {
        messagesList.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: #666;">
                <i class="fas fa-inbox" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p style="font-size: 1.2rem;">No messages yet.</p>
                <p>Client messages will appear here when they contact you.</p>
            </div>
        `;
        return;
    }
    
    messagesList.innerHTML = messages.map(msg => `
        <div class="message-item">
            <div class="message-header">
                <span><strong>${msg.name}</strong> (${msg.email})</span>
                <span style="font-size: 0.9rem; color: #666;">${msg.timestamp}</span>
            </div>
            <div class="message-service">Service: ${getServiceName(msg.service)}</div>
            <div class="message-phone">Phone: ${msg.phone || 'Not provided'}</div>
            ${msg.company ? `<div class="message-phone">Company: ${msg.company}</div>` : ''}
            <div class="message-text">${msg.message}</div>
            <button onclick="deleteMessage(${msg.id})" style="
                background: linear-gradient(135deg, #e74c3c, #c0392b);
                color: white;
                border: none;
                padding: 8px 15px;
                border-radius: 20px;
                margin-top: 10px;
                cursor: pointer;
                font-size: 0.9rem;
                transition: all 0.3s ease;
            " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 5px 15px rgba(231, 76, 60, 0.3)'" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none'">
                <i class="fas fa-trash"></i> Delete
            </button>
        </div>
    `).join('');
}

function getServiceName(value) {
    const services = {
        'web-development': 'Web Development',
        'app-development': 'Mobile App Development',
        'social-media': 'Social Media Management',
        'graphic-design': 'Graphic Designing',
        'pos-software': 'POS Software',
        'custom-software': 'Custom Software'
    };
    return services[value] || value;
}

function deleteMessage(id) {
    if (confirm('Are you sure you want to delete this message?')) {
        messages = messages.filter(msg => msg.id !== id);
        localStorage.setItem('clientMessages', JSON.stringify(messages));
        loadMessages();
        
        // Show delete confirmation
        showSuccessMessage('Message deleted successfully!');
    }
}

// Admin access (simple password protection)
function adminLogin() {
    const password = prompt('Enter admin password:');
    if (password === 'admin123') {
        openAdminPanel();
    } else if (password !== null) {
        alert('Incorrect password! Contact administrator for access.');
    }
}

// Add admin access button (hidden, accessible via console or direct call)
document.addEventListener('DOMContentLoaded', function() {
    // Create admin panel HTML
    const adminPanelHTML = `
        <div id="adminPanel" class="admin-panel">
            <div class="admin-content">
                <div class="admin-header">
                    <h2><i class="fas fa-shield-alt"></i> Admin Panel - Client Messages</h2>
                    <button class="close-admin" onclick="closeAdminPanel()">&times;</button>
                </div>
                <div class="admin-body">
                    <div id="messagesList"></div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', adminPanelHTML);
    
    // Add secret admin access (triple click on logo)
    let clickCount = 0;
    const logo = document.querySelector('.logo-container');
    logo.addEventListener('click', function() {
        clickCount++;
        setTimeout(() => clickCount = 0, 1000);
        if (clickCount === 3) {
            adminLogin();
            clickCount = 0;
        }
    });
});

// Mobile menu toggle
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Add mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
});

// Export functions for global access
window.openAdminPanel = openAdminPanel;
window.closeAdminPanel = closeAdminPanel;
window.adminLogin = adminLogin;
window.deleteMessage = deleteMessage;
window.showReplyForm = showReplyForm;
window.hideReplyForm = hideReplyForm;
window.saveReply = saveReply;
window.copyClientEmail = copyClientEmail;

// Reply system functions
function showReplyForm(id) {
    const replyForm = document.getElementById(`replyForm${id}`);
    if (replyForm) {
        replyForm.style.display = replyForm.style.display === 'none' ? 'block' : 'none';
        if (replyForm.style.display === 'block') {
            document.getElementById(`replyText${id}`).focus();
        }
    }
}

function hideReplyForm(id) {
    const replyForm = document.getElementById(`replyForm${id}`);
    if (replyForm) {
        replyForm.style.display = 'none';
    }
}

function saveReply(id) {
    const replyText = document.getElementById(`replyText${id}`).value.trim();
    
    if (!replyText) {
        showSuccessMessage('Please enter a reply message.', 'error');
        return;
    }

    let messages = JSON.parse(localStorage.getItem('clientMessages')) || [];
    const messageIndex = messages.findIndex(msg => msg.id === id);
    
    if (messageIndex !== -1) {
        messages[messageIndex].reply = replyText;
        messages[messageIndex].replyTimestamp = new Date().toLocaleString();
        localStorage.setItem('clientMessages', JSON.stringify(messages));
        
        showSuccessMessage('Reply saved successfully! You can now copy the client\'s email and send your response.');
        
        hideReplyForm(id);
        loadMessages();
    }
}

function copyClientEmail(email) {
    navigator.clipboard.writeText(email).then(() => {
        showSuccessMessage(`Email address "${email}" copied to clipboard!`);
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = email;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showSuccessMessage(`Email address "${email}" copied to clipboard!`);
    });
}