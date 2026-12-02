// Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Project Category Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const selectedCategory = button.getAttribute('data-filter');

    projectCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category');
      if (selectedCategory === 'all' || cardCategory === selectedCategory) {
        card.classList.remove('hide');
      } else {
        card.classList.add('hide');
      }
    });
  });
});

// Inquiry Form Submission Feedback
const inquiryForm = document.getElementById('inquiryForm');
const formFeedback = document.getElementById('formFeedback');

inquiryForm.addEventListener('submit', event => {
  event.preventDefault();

  const fullName = document.getElementById('fullName').value.trim();
  const interest = document.getElementById('interest').value;

  formFeedback.textContent = `Thank you, ${fullName}! Your inquiry regarding "${interest}" has been received. Our team will contact you shortly.`;
  inquiryForm.reset();
});

// Dynamic Copyright Year
document.getElementById('year').textContent = new Date().getFullYear();