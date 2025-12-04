// ==================== MODAL FUNCTIONALITY ====================

// Get modal elements
const modal = document.getElementById('modal');
const closeBtn = document.querySelector('.close-btn');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const modalImage = document.getElementById('modal-image');
const modalForm = document.getElementById('modal-form');
const modalSubmit = document.getElementById('modal-submit');
const modalEmail = document.getElementById('modal-email');
const modalPassword = document.getElementById('modal-password');

// Close modal when clicking the close button
if (closeBtn) {
  closeBtn.addEventListener('click', closeModal);
}

// Close modal when clicking outside of it
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
}

// Function to open modal
function openModal(title, text, image = null) {
  if (modal) {
    modalTitle.textContent = title;
    modalText.textContent = text;
    if (image) {
      modalImage.src = image;
      modalImage.style.display = 'block';
    } else {
      modalImage.style.display = 'none';
    }
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
  }
}

// Function to close modal
function closeModal() {
  if (modal) {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    modalForm.style.display = 'none';
  }
}

// ==================== CARD FUNCTIONALITY ====================

// Get all cards
const cards = document.querySelectorAll('.card');

// Add click event to each card
cards.forEach((card) => {
  card.addEventListener('click', () => {
    const title = card.querySelector('h3')?.textContent || 'Details';
    const description = card.querySelector('p')?.textContent || '';
    const image = card.querySelector('img')?.src || null;
    
    openModal(title, description, image);
  });
});

// Get "see more details" buttons
const learnMoreBtns = document.querySelectorAll('.learn-more');

learnMoreBtns.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent card click from firing
    const card = btn.closest('.card');
    const title = card.querySelector('h3')?.textContent || 'Details';
    const description = card.querySelector('p')?.textContent || '';
    const image = card.querySelector('img')?.src || null;
    
    openModal(title, description, image);
  });
});

// ==================== SIGN IN / SIGN UP ====================

// Get sign in and sign up buttons
const signInBtn = document.querySelector('.signin');
const signUpBtn = document.querySelector('.signup');

// Handle sign in
if (signInBtn) {
  signInBtn.addEventListener('click', () => {
    openModal('Sign In', 'Enter your credentials to sign in');
    modalForm.style.display = 'block';
    modalEmail.placeholder = 'Email';
    modalPassword.placeholder = 'Password';
    modalSubmit.textContent = 'Sign In';
  });
}

// Handle sign up
if (signUpBtn) {
  signUpBtn.addEventListener('click', () => {
    openModal('Sign Up', 'Create a new account');
    modalForm.style.display = 'block';
    modalEmail.placeholder = 'Email';
    modalPassword.placeholder = 'Password';
    modalSubmit.textContent = 'Sign Up';
  });
}

// Handle form submission
if (modalSubmit) {
  modalSubmit.addEventListener('click', () => {
    const email = modalEmail.value.trim();
    const password = modalPassword.value.trim();

    if (!email || !password) {
      alert('Please fill in all fields');
      return;
    }

    if (!isValidEmail(email)) {
      alert('Please enter a valid email');
      return;
    }

    alert(`${modalSubmit.textContent} successful!`);
    modalEmail.value = '';
    modalPassword.value = '';
    closeModal();
  });
}

// Email validation function
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ==================== NAVIGATION ACTIVE LINK ====================

// Get all navigation links
const navLinks = document.querySelectorAll('.nav a');

navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Remove active class from all links
    navLinks.forEach((l) => l.classList.remove('active'));
    
    // Add active class to clicked link
    link.classList.add('active');
    
    // Handle navigation (optional - add scroll behavior here)
    const target = link.getAttribute('href');
    if (target && target.startsWith('#')) {
      const element = document.querySelector(target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

// ==================== PAGE LOAD ====================

document.addEventListener('DOMContentLoaded', () => {
  console.log('About Us page loaded successfully');
  // Set the first nav link as active by default
  if (navLinks.length > 0) {
    navLinks[0].classList.add('active');
  }
});
