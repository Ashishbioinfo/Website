// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    const mobileNavLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
}

// Module Tab Switching
const tabButtons = document.querySelectorAll('.tab-button');
const modulePanels = document.querySelectorAll('.module-panel');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const moduleId = button.getAttribute('data-module');
        
        // Remove active class from all buttons and panels
        tabButtons.forEach(btn => btn.classList.remove('active'));
        modulePanels.forEach(panel => panel.classList.remove('active'));
        
        // Add active class to clicked button and corresponding panel
        button.classList.add('active');
        const activePanel = document.querySelector(`.module-panel[data-module="${moduleId}"]`);
        if (activePanel) {
            activePanel.classList.add('active');
        }
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Add animation to elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe product cards and solution cards
document.querySelectorAll('.product-card, .solution-card, .video-box').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Demo button handlers
document.querySelectorAll('button').forEach(button => {
    if (button.textContent.includes('Get Started') || button.textContent.includes('Start') || button.textContent.includes('Started')) {
        button.addEventListener('click', () => {
            showDemoModal();
        });
    }
});

// Demo modal
function showDemoModal() {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        padding: 20px;
    `;

    const content = document.createElement('div');
    content.style.cssText = `
        background: white;
        border-radius: 12px;
        padding: 40px;
        max-width: 500px;
        width: 100%;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    `;

    content.innerHTML = `
        <h2 style="font-size: 28px; margin-bottom: 16px; color: #1A1D23;">Get Started Today</h2>
        <p style="color: #666666; margin-bottom: 24px;">Get a personalized walkthrough of our solution</p>
        
        <form id="demoForm" style="display: flex; flex-direction: column; gap: 16px;">
            <input type="text" placeholder="Your Name" required style="
                padding: 12px;
                border: 1px solid #E0E5EB;
                border-radius: 8px;
                font-size: 14px;
            ">
            <input type="email" placeholder="Your Email" required style="
                padding: 12px;
                border: 1px solid #E0E5EB;
                border-radius: 8px;
                font-size: 14px;
            ">
            <input type="text" placeholder="Company Name" required style="
                padding: 12px;
                border: 1px solid #E0E5EB;
                border-radius: 8px;
                font-size: 14px;
            ">
            <textarea placeholder="Tell us about your needs" rows="4" style="
                padding: 12px;
                border: 1px solid #E0E5EB;
                border-radius: 8px;
                font-size: 14px;
                font-family: inherit;
            "></textarea>
            <button type="submit" style="
                background: #0066CC;
                color: white;
                padding: 12px;
                border: none;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                transition: background 0.3s ease;
            ">Submit</button>
            <button type="button" onclick="this.closest('div').parentElement.parentElement.remove()" style="
                background: #F5F7FA;
                color: #666666;
                padding: 12px;
                border: none;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                transition: background 0.3s ease;
            ">Close</button>
        </form>
    `;

    modal.appendChild(content);
    document.body.appendChild(modal);

    // Handle form submission
    const form = content.querySelector('#demoForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show success message
        const successMsg = document.createElement('div');
        successMsg.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #00AA44;
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 3000;
            animation: slideIn 0.3s ease;
        `;
        successMsg.textContent = '✓ Thank you! We will be in touch soon.';
        document.body.appendChild(successMsg);
        
        // Remove modal
        modal.remove();
        
        // Remove success message after 3 seconds
        setTimeout(() => successMsg.remove(), 3000);
    });

    // Close modal on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Add keyframe animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Header scroll effect
let lastScrollTop = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    let scrollTop = window.scrollY;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scrolling down
        header.style.transform = 'translateY(-100%)';
        header.style.transition = 'transform 0.3s ease';
    } else {
        // Scrolling up
        header.style.transform = 'translateY(0)';
        header.style.transition = 'transform 0.3s ease';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    
    // Update water wave animation based on scroll position
    updateWaterWaveOnScroll(scrollTop);
});

// Water wave animation sync with scroll
function updateWaterWaveOnScroll(scrollTop) {
    const bodyBefore = document.querySelector('body::before');
    if (bodyBefore) {
        // Calculate animation delay based on scroll position for dynamic wave effect
        const scrollFactor = (scrollTop % 100) / 100;
        const animationDelay = -(scrollFactor * 15) + 's';
        document.documentElement.style.setProperty('--scroll-animation-delay', animationDelay);
    }
}

// Add CSS for menu toggle animation
const menuStyle = document.createElement('style');
menuStyle.textContent = `
    .menu-toggle.active span:nth-child(1) {
        transform: rotate(-45deg) translate(-8px, 8px);
    }
    
    .menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .menu-toggle.active span:nth-child(3) {
        transform: rotate(45deg) translate(-8px, -8px);
    }
`;
document.head.appendChild(menuStyle);
