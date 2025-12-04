// script.js

// Function to highlight the active section in the navbar
function highlightSection() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  let currentSection = null;

  // Loop through each section and check if it's in the viewport
  sections.forEach((section, index) => {
    const rect = section.getBoundingClientRect();
    // If section is in the viewport, set it as the current section
    if (rect.top <= window.innerHeight && rect.bottom >= 0) {
      currentSection = index; // Store the index of the visible section
    }
  });

  // Remove the "active" class from all nav links
  navLinks.forEach(link => link.classList.remove('active'));

  // If there's a visible section, add the "active" class to the corresponding nav link
  if (currentSection !== null) {
    navLinks[currentSection].classList.add('active');
  }
}

// Call the highlightSection function on scroll and load events
window.addEventListener('scroll', highlightSection);
window.addEventListener('load', highlightSection); // start script


// Administrator Data
const administrators = [
  {
    id: 1,
    name: "BYANGUYE TIMOTHY SSIMBWA",
    role: "HOME PAGE :2025-B221-12317",
    department: "Operations & Reservations",
    email: "timothy.ssimbwa@urbanflamesrestaurant.com",
    extension: "101",
    availability: "Mon-Fri, 9AM-6PM",
    initials: "TIM",
    color: "#6c0102"
  },
  {
    id: 2,
    name: "NASUUNA ZAFULAH",
    role: "MENUE PAGE: 2025-B071-12536",
    department: "Kitchen",
    email: "zafulah.nasuuna@urbanflamesrestaurant.com",
    phone: "(555) 123-4002",
    extension: "102",
    availability: "Tue-Sat, 10AM-8PM",
    initials: "ZAF",
    color: "#c0d6ff"
  },
  {
    id: 3,
    name: "AINEBYONA HILARY",
    role: "CONTACT ",
    department: "Service",
    email: "hilary.ainebyona@urbanflamesrestaurant.com",
    phone: "(555) 123-4003",
    extension: "103",
    availability: "Mon-Sun, 11AM-9PM",
    initials: "JONS",
    color: "#e94e77"
  },
  {
    id: 4,
    name: "KEMBABAZI JULIET",
    role: "LOCATION PAGE",
    department: "Catering",
    email: "juliet.kembabazi@urbanflamesrestaurant.com",
    phone: "(555) 123-4004",
    extension: "104",
    availability: "Mon-Fri, 10AM-7PM",
    initials: "KEM",
    color: "#37bc9b"
  },
  {
    id: 5,
    name: "KALINZI BRASSIO",
    role: "ABOUT US PAGE",
    department: "Marketing",
    email: "brassio.kalanzi@urbanflamesrestaurant.com",
    phone: "2025-B",
    extension: "105",
    availability: "Mon-Fri, 9AM-5PM",
    initials: "RASS",
    color: "#8e44ad"
  },
];

// DOM Elements
const adminCardsContainer = document.getElementById('adminCards');
const contactForm = document.getElementById('contactForm');
const recipientField = document.getElementById('recipient');
const formHeader = document.getElementById('formHeader');
const adminSearch = document.getElementById('adminSearch');
const searchButton = document.getElementById('searchButton');

// Initialize with General Inquiry
let selectedAdmin = null;

// Render Administrator Cards
function renderAdminCards(filter = '') {
  adminCardsContainer.innerHTML = '';

  const filteredAdmins = administrators.filter(admin =>
    admin.name.toLowerCase().includes(filter.toLowerCase()) ||
    admin.role.toLowerCase().includes(filter.toLowerCase()) ||
    admin.department.toLowerCase().includes(filter.toLowerCase())
  );

  if (filteredAdmins.length === 0) {
    adminCardsContainer.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #777;">
                        <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 15px;"></i>
                        <h3>No administrators found</h3>
                        <p>Try a different search term</p>
                    </div>
                `;
    return;
  }

  filteredAdmins.forEach(admin => {
    const card = document.createElement('div');
    card.className = `admin-card ${selectedAdmin?.id === admin.id ? 'selected-admin' : ''}`;
    card.innerHTML = `
                    <div class="admin-avatar" style="background-color: ${admin.color}">
                        ${admin.initials}
                    </div>
                    <div class="admin-name">${admin.name}</div>
                    <div class="admin-role">${admin.role}</div>
                    <div class="admin-details">
                        <strong>Department:</strong> ${admin.department}<br>
                        <strong>Available:</strong> ${admin.availability}
                    </div>
                    <div class="admin-contact">
                        <div class="contact-item">
                            <i class="fas fa-envelope"></i>
                            <span>${admin.email}</span>
                        </div>
                        <div class="contact-item">
                            <i class="fas fa-phone"></i>
                            <span>${admin.phone} ext. ${admin.extension}</span>
                        </div>
                    </div>
                    <button class="search-btn" style="position: static; margin-top: 15px; width: 100%; border-radius: 6px;" 
                            onclick="selectAdmin(${admin.id})" title="Contact ${admin.name}">
                        <i class="fas fa-paper-plane"></i> Contact ${admin.name.split(' ')[0]}
                    </button>
                `;
    adminCardsContainer.appendChild(card);
  });
}

// Select Administrator and Update Form
window.selectAdmin = function (adminId) {
  selectedAdmin = administrators.find(admin => admin.id === adminId);

  // Update form fields
  recipientField.value = `${selectedAdmin.name} (${selectedAdmin.role})`;
  formHeader.innerHTML = `Send a message directly to <strong>${selectedAdmin.name}</strong>, our ${selectedAdmin.role}. They'll respond personally within their availability.`;

  // Update subject placeholder
  document.getElementById('subject').placeholder = `Message for ${selectedAdmin.name.split(' ')[0]} regarding...`;

  // Re-render cards to highlight selected
  renderAdminCards(adminSearch.value);

  // Scroll to form smoothly
  document.querySelector('.form-section').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });

  // Focus on name field for user convenience
  document.getElementById('name').focus();
};

// Search Functionality
function handleSearch() {
  renderAdminCards(adminSearch.value);
}

// Form Submission
contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  // Get form values
  const formData = {
    recipient: recipientField.value,
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    subject: document.getElementById('subject').value,
    message: document.getElementById('message').value,
    timestamp: new Date().toLocaleString()
  };

  // In a real application, you would send this data to a server
  // For demo purposes, we'll just show an alert
  const adminName = selectedAdmin ? selectedAdmin.name : 'General Inquiry';

  alert(`Thank you, ${formData.name}!\n\nYour message to ${adminName} has been sent successfully.\n\nWe'll respond to ${formData.email} within 24 hours.`);

  // Reset form (but keep recipient)
  contactForm.reset();
  recipientField.value = selectedAdmin ?
    `${selectedAdmin.name} (${selectedAdmin.role})` :
    'General Inquiry';

  // Reset to general inquiry
  selectedAdmin = null;
  formHeader.innerHTML = "Send a message to our team. We'll respond within 24 hours.";
  renderAdminCards(adminSearch.value);
});

// Event Listeners
adminSearch.addEventListener('input', handleSearch);
searchButton.addEventListener('click', handleSearch);

// Allow Enter key in search
adminSearch.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    handleSearch();
  }
});

// Initialize the page
document.addEventListener('DOMContentLoaded', function () {
  renderAdminCards();
});

// Add some animation to form submission
contactForm.addEventListener('submit', function () {
  const submitBtn = this.querySelector('.submit-btn');
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    submitBtn.disabled = false;
  }, 1500);
});

