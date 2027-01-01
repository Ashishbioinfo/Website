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
    // Allow other pages to link straight to the contact window
    if (location.hash === '#contact') {
        contactDialog.showModal();
    }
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

        // Close the pop-up and tell the visitor what happens next
        contactDialog.close();
        const notice = document.createElement('p');
        notice.className = 'notice';
        notice.setAttribute('role', 'status');
        document.body.appendChild(notice);
        notice.textContent = 'Your email app is opening. Press Send there to deliver your message.';
        setTimeout(() => notice.remove(), 8000);
    });
}

// Product menu
const productMenu = document.getElementById('productMenu');
const productToggle = document.getElementById('productToggle');
if (productMenu && productToggle) {
    const setOpen = (open) => {
        productMenu.classList.toggle('open', open);
        productToggle.setAttribute('aria-expanded', open);
    };
    productToggle.addEventListener('click', () => setOpen(!productMenu.classList.contains('open')));
    document.addEventListener('click', (event) => {
        if (!productMenu.contains(event.target)) setOpen(false);
    });
    productMenu.addEventListener('focusout', (event) => {
        if (event.relatedTarget && !productMenu.contains(event.relatedTarget)) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && productMenu.classList.contains('open')) {
            setOpen(false);
            productToggle.focus();
        }
    });
}

// Background videos stay still for visitors who prefer reduced motion
const film = document.getElementById('film');
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.bg-video, #film').forEach((video) => {
        video.autoplay = false;
        video.pause();
    });
}

// Video box: rolls through one short silent reel per product
const filmFull = document.getElementById('filmFull');
const filmTabs = [...document.querySelectorAll('#filmTabs button')];
if (film && filmFull) {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = 0;
    let fullFilm = false;

    const showReel = (index, play) => {
        current = index % filmTabs.length;
        const name = filmTabs[current].dataset.reel;
        fullFilm = false;
        filmTabs.forEach((tab, i) => tab.setAttribute('aria-pressed', i === current));
        film.controls = false;
        film.muted = true;
        film.poster = `assets/reel-${name}.jpg`;
        film.src = `assets/reel-${name}.mp4`;
        filmFull.hidden = false;
        if (play) film.play().catch(() => {});
    };

    filmTabs.forEach((tab, i) => tab.addEventListener('click', () => showReel(i, true)));
    film.addEventListener('ended', () => {
        if (still && !fullFilm) return;
        showReel(fullFilm ? 0 : current + 1, !still);
    });
    filmFull.addEventListener('click', () => {
        fullFilm = true;
        filmTabs.forEach((tab, i) => tab.setAttribute('aria-pressed', i === 0));
        film.src = matchMedia('(max-width: 900px)').matches ? 'assets/knowrithm-film-720.mp4' : 'assets/knowrithm-film-1080.mp4';
        film.muted = false;
        film.controls = true;
        film.play().catch(() => {});
        film.focus();
        filmFull.hidden = true;
    });
}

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
    let moduleIndex = 1;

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

    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setInterval(showModule, 4000);
    }
}
