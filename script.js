// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', mobileMenu.classList.contains('active'));
    });

    // Close mobile menu when a link is clicked
    const mobileNavLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuToggle.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

const contactDialog = document.getElementById('contact');
if (contactDialog) {
    document.querySelectorAll('a[href="#contact"]').forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            if (!contactDialog.open) {
                contactDialog.showModal();
            }
        });
    });
    document.getElementById('contactClose').addEventListener('click', () => contactDialog.close());
    contactDialog.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            event.preventDefault();
            contactDialog.close();
        }
    });
}

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(contactForm);
        const body = [
            `Name: ${data.get('name')}`,
            `Email: ${data.get('email')}`,
            `Contact number: ${data.get('phone')}`,
            '',
            'Query:',
            data.get('query')
        ].join('\r\n');
        const mailLink = document.createElement('a');
        mailLink.href = `mailto:knowrithmintelligence@gmail.com?subject=${encodeURIComponent('Website enquiry')}&body=${encodeURIComponent(body)}`;
        mailLink.click();
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && !(href === '#contact' && contactDialog) && document.querySelector(href)) {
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

// Observe feature cards and solution cards
document.querySelectorAll('.feature-card, .solution-card, .stat-card, .video-box').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Rotate Geospatial Intelligence modules
const geospatialModule = document.getElementById('geospatialModule');
if (geospatialModule) {
    const modules = [
        ['Automated Urban Encroachment Monitoring', 'Detect unauthorized building expansions, land clearing, and boundary violations across municipal zones.', 'Usage: 30cm–50cm optical change detection and automated alerts.'],
        ['Smart Town', 'Combine urban growth, zoning, transport, canopy, drainage, heat, and rapid disaster assessment in one city-scale view.', 'Usage: 3D city mapping, SAR flood mapping, and infrastructure monitoring.'],
        ['Automated Property & Footprint Auditing', 'Cross-verify municipal tax records against rooftop footprints and floor-area changes.', 'Usage: Property footprint and GIS reconciliation.'],
        ['Regional Pollution & Aerosol Surveillance', 'Monitor pollutants, industrial plumes, and particulate dispersion across urban and industrial belts.', 'Usage: Atmospheric and industrial plume analytics.'],
        ['Hazardous Assets', 'Identify ground deformation and structural instability in buildings, bridges, dams, and critical assets.', 'Usage: Millimeter-scale InSAR ground-motion monitoring.'],
        ['Right-of-Way & Leak Detection', 'Safeguard pipelines against encroachment, soil anomalies, and unauthorized excavation.', 'Usage: Automated RoW and soil-moisture alerts.'],
        ['Forest Monitoring', 'Track deforestation, illegal logging, wildfire scars, canopy health, and forest biodiversity pressure.', 'Usage: NDVI, canopy, and fire-scar analytics.'],
        ['Farm & Precision Agriculture', 'Monitor crop health, soil moisture, irrigation patterns, and land-use changes for better farm planning.', 'Usage: Crop-health, soil-moisture, and yield analytics.']
    ];
    let moduleIndex = 0;

    const showModule = () => {
        geospatialModule.classList.add('fade-out');
        setTimeout(() => {
            const [headline, description, usage] = modules[moduleIndex];
            document.getElementById('moduleNumber').textContent = `${String(moduleIndex + 1).padStart(2, '0')} / ${modules.length}`;
            document.getElementById('moduleHeadline').textContent = headline;
            document.getElementById('moduleDescription').textContent = description;
            document.getElementById('moduleUsage').textContent = usage;
            geospatialModule.classList.remove('fade-out');
            moduleIndex = (moduleIndex + 1) % modules.length;
        }, 450);
    };

    setInterval(showModule, 4000);
}

// Demo button handlers
document.querySelectorAll('button').forEach(button => {
    if (button.textContent.includes('demo') || button.textContent.includes('Demo')) {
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
        <h2 style="font-size: 28px; margin-bottom: 16px; color: #1A1D23;">Book Your Demo</h2>
        <p style="color: #666666; margin-bottom: 24px;">Get a personalized walkthrough of Knowrithm Intelligence</p>
        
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
            ">Schedule Demo</button>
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
        const formData = new FormData(form);
        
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
        successMsg.textContent = '✓ Demo scheduled! Check your email for details.';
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
