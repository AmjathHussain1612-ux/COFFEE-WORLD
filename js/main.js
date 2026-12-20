// Small, dependency-free interactions keep the page fast and GitHub Pages compatible.
const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.primary-nav');
const navLinks = nav.querySelectorAll('a');

function closeNavigation() {
  nav.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.querySelector('.sr-only').textContent = 'Open navigation';
}

navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.querySelector('.sr-only').textContent = isOpen ? 'Close navigation' : 'Open navigation';
});
navLinks.forEach((link) => link.addEventListener('click', closeNavigation));

window.addEventListener('scroll', () => header.classList.toggle('is-scrolled', window.scrollY > 12), { passive: true });

// Filter buttons avoid duplicating pages while keeping all menu content in the HTML.
const filters = document.querySelectorAll('.filter-button');
const menuItems = document.querySelectorAll('.menu-item');
filters.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    menuItems.forEach((item) => item.classList.toggle('is-hidden', filter !== 'all' && item.dataset.category !== filter));
  });
});

// This is a front-end demonstration only: no email or personal data is sent anywhere.
const signupForm = document.querySelector('#signup-form');
const email = document.querySelector('#email');
const formMessage = document.querySelector('#form-message');
signupForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!email.validity.valid) {
    formMessage.textContent = 'Please enter a valid email address.';
    formMessage.classList.add('error');
    email.focus();
    return;
  }
  formMessage.textContent = 'Thank you — you are on the list!';
  formMessage.classList.remove('error');
  signupForm.reset();
});

document.querySelector('#year').textContent = new Date().getFullYear();
