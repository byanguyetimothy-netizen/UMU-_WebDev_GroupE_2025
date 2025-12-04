
document.addEventListener('DOMContentLoaded', () => {
    // Safe element getters
    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => Array.from(document.querySelectorAll(sel));

    // Modal elements
    const modal = $('#detailsModal');
    const modalTitle = $('#modalTitle');
    const modalDetails = $('#modalDetails');
    const closeBtn = $('#closeModalBtn');

    function showDetails(title, details) {
        if (!modal || !modalTitle || !modalDetails) return;
        modalTitle.textContent = title;
        modalDetails.textContent = details;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        if (closeBtn) closeBtn.focus();
    }

    function hideDetails() {
        if (!modal) return;
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }

    // Close handlers
    if (closeBtn) closeBtn.addEventListener('click', hideDetails);
    if (modal) modal.addEventListener('click', (e) => {
        if (e.target === modal) hideDetails();
    });
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') hideDetails();
    });

    // Details map
    const detailsMap = {
        'Reserve a Table': {
            title: 'Reserve a Table',
            details: 'To reserve a table, call 0778400853 or email urbanflamesrestaurant@gmail.com. Provide date, time and number of guests.'
        },
        'Order Online': {
            title: 'Order Online',
            details: 'Order online for pickup or delivery via our menu page. Call us for special requests or quick pickup.'
        },
        'Catering Inquiry': {
            title: 'Catering Inquiry',
            details: 'For catering, email urbanflamesrestaurant@gmail.com or call 0778400853. Include event date, guest count and menu preferences.'
        }
    };

    // Event delegation on document body for all links
    document.addEventListener('click', (e) => {
        if (e.target.tagName !== 'A') return;
        
        const linkText = (e.target.innerText || e.target.textContent || '').trim();
        
        if (detailsMap[linkText]) {
            e.preventDefault();
            const action = detailsMap[linkText];
            showDetails(action.title, action.details);
        }
    });

    // Mobile menu toggle
    const navToggle = $('#navToggle');
    const navMenu = $('#navMenu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Sign-in form handlers
    const signinForm = $('#signinForm');
    const signedInInfo = $('#signedInInfo');
    const userNameDisplay = $('#userNameDisplay');
    const signOutBtn = $('#signOutBtn');

    if (signinForm && signedInInfo && userNameDisplay && signOutBtn) {
        signinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const first = (document.getElementById('firstName') || {}).value || '';
            const last = (document.getElementById('lastName') || {}).value || '';
            if (!first.trim() || !last.trim()) { alert('Please enter both first and last name'); return; }
            const name = (first.trim() + ' ' + last.trim());
            userNameDisplay.textContent = name;
            signinForm.style.display = 'none';
            signedInInfo.style.display = 'block';
            localStorage.setItem('userName', name);
        });

        signOutBtn.addEventListener('click', () => {
            signinForm.style.display = 'block';
            signedInInfo.style.display = 'none';
            signinForm.reset();
            localStorage.removeItem('userName');
        });

        const saved = localStorage.getItem('userName');
        if (saved) {
            userNameDisplay.textContent = saved;
            signinForm.style.display = 'none';
            signedInInfo.style.display = 'block';
        }
    }

});