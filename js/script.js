/* ============================================================
   PORTFOLIO — script.js

   JavaScript adds interactivity ("behaviour") to the page.
   Each block below does ONE job — read the comments!

   1. Mobile menu            6. Skill bars animate
   2. Header shadow          7. Contact form validation
   3. Active nav link        8. Back-to-top button
   4. Scroll reveal          9. Auto year in footer
   5. Typing effect in hero
   ============================================================ */

/* ---------- Small helpers so we don't repeat document.querySelector --- */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* ---------- 1. MOBILE MENU ---------- */
const navMenu = $('#nav-menu');
const navToggle = $('#nav-toggle');
const navClose = $('#nav-close');

// Open menu when the hamburger is clicked
if (navToggle) {
  navToggle.addEventListener('click', () => navMenu.classList.add('show'));
}

// Close menu when the X button is clicked
if (navClose) {
  navClose.addEventListener('click', () => navMenu.classList.remove('show'));
}

// Also close the menu after tapping any link inside it
$$('.nav__link').forEach((link) => {
  link.addEventListener('click', () => navMenu.classList.remove('show'));
});

/* ---------- 2. HEADER SHADOW ON SCROLL ---------- */
const header = $('#header');

function updateHeader() {
  if (window.scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', updateHeader);
updateHeader(); // run once immediately so the state is correct on load

/* ---------- 3. ACTIVE NAV LINK (which section is on screen?) ----------
   IntersectionObserver watches elements and tells us when they enter
   the viewport. Much better than firing scroll events constantly. */
const sections = $$('main section[id]');
const navLinks = $$('.nav__link');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // remove .active from every link, then add it to the current one
        navLinks.forEach((link) => link.classList.remove('active'));
        const activeLink = document.querySelector(
          `.nav__link[href="#${entry.target.id}"]`
        );
        if (activeLink) activeLink.classList.add('active');
      }
    });
  },
  // trigger when a section crosses the middle band of the screen
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach((section) => sectionObserver.observe(section));

/* ---------- 4. SCROLL-REVEAL ANIMATIONS ---------- */
// Everything with class="reveal" fades up the first time it becomes visible.
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // animate only once
      }
    });
  },
  { threshold: 0.15 }
);

$$('.reveal').forEach((el) => revealObserver.observe(el));

/* ---------- 5. TYPING EFFECT IN HERO ---------- */
const typingEl = $('#typing');
const words = ['a Student.', 'a Web Developer.', 'a Lifelong Learner.'];

// a tiny promise-based pause we can `await`
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function typeLoop() {
  if (!typingEl) return;

  // infinite loop: type each word, then delete it, then the next one
  while (true) {
    for (const word of words) {
      // type letter by letter
      for (let i = 0; i <= word.length; i++) {
        typingEl.textContent = word.slice(0, i);
        await sleep(90);
      }
      await sleep(1400); // hold the finished word

      // delete letter by letter
      for (let i = word.length; i >= 0; i--) {
        typingEl.textContent = word.slice(0, i);
        await sleep(45);
      }
      await sleep(350);
    }
  }
}

typeLoop();

/* ---------- 6. SKILL BARS FILL WHEN VISIBLE ---------- */
// Each bar reads its target width from data-level in the HTML.
const skillBars = $$('.skill-bar__fill');

const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = bar.dataset.level; // e.g. "90%"
        barObserver.unobserve(bar);
      }
    });
  },
  { threshold: 0.4 }
);

skillBars.forEach((bar) => barObserver.observe(bar));

/* ---------- 7. CONTACT FORM VALIDATION ---------- */
const form = $('#contact-form');
const formMessage = $('#form-message');

function showError(input, message) {
  const group = input.closest('.form__group');
  const errorText = group.querySelector('.form__error');
  input.classList.add('invalid');
  errorText.textContent = message;
}

function clearError(input) {
  const group = input.closest('.form__group');
  const errorText = group.querySelector('.form__error');
  input.classList.remove('invalid');
  errorText.textContent = '';
}

function isValidEmail(value) {
  // simple pattern check: something@something.something
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault(); // stop the page from reloading

    const name = $('#name');
    const email = $('#email');
    const message = $('#message');
    let valid = true;

    if (name.value.trim().length < 2) {
      showError(name, 'Please enter your name (at least 2 characters).');
      valid = false;
    } else {
      clearError(name);
    }

    if (!isValidEmail(email.value.trim())) {
      showError(email, 'Please enter a valid email address.');
      valid = false;
    } else {
      clearError(email);
    }

    if (message.value.trim().length < 10) {
      showError(message, 'Please write a message (at least 10 characters).');
      valid = false;
    } else {
      clearError(message);
    }

    if (!valid) return;

    // No backend yet — show a friendly note (later you can connect a
    // service like Formspree or EmailJS to really send the message).
    formMessage.textContent =
      '✅ Thanks, ' + name.value.trim() + '! This demo form has no backend yet — please email me directly at nikhil@example.com.';
    formMessage.className = 'form__message success';
    form.reset();
  });

  // clear a field's error as soon as the visitor starts fixing it
  $$('#contact-form input, #contact-form textarea').forEach((input) => {
    input.addEventListener('input', () => clearError(input));
  });
}

/* ---------- 8. BACK-TO-TOP BUTTON ---------- */
const backToTop = $('#back-to-top');

if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------- 9. AUTOMATIC YEAR IN FOOTER ---------- */
const yearEl = $('#year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
