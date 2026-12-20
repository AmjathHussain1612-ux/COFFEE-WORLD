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

// Send footer enquiries through Web3Forms without navigating away from the website.
const contactForm = document.querySelector('#contact-form');
const contactFormMessage = document.querySelector('#contact-form-message');
const contactSubmitButton = contactForm.querySelector('button[type="submit"]');
contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    contactFormMessage.textContent = 'Please complete all fields with a valid email address.';
    contactFormMessage.classList.add('error');
    contactForm.querySelector(':invalid').focus();
    return;
  }
  contactFormMessage.textContent = 'Sending your message...';
  contactFormMessage.classList.remove('error');
  contactSubmitButton.disabled = true;

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { Accept: 'application/json' }
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message || 'Unable to send your message.');
    contactFormMessage.textContent = 'Thanks for your message — we will be in touch soon.';
    contactForm.reset();
  } catch (error) {
    contactFormMessage.textContent = error.message || 'Something went wrong. Please email us instead.';
    contactFormMessage.classList.add('error');
  } finally {
    contactSubmitButton.disabled = false;
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();
