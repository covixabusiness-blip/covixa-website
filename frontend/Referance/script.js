/* =============================================================
   COVIXA — Homepage Script (Vanilla JS, no dependencies)
   Modules: Header scroll state, Mobile nav, Scroll reveal,
   FAQ accordion, Contact form (Firebase-ready stub)
============================================================= */
(function () {
  'use strict';

  /* -----------------------------------------------------------
     1. Sticky header — shrink + solidify on scroll
  ----------------------------------------------------------- */
  const header = document.getElementById('siteHeader');
  function onScroll() {
    if (window.scrollY > 24) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* -----------------------------------------------------------
     2. Mobile navigation toggle
  ----------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  navToggle.addEventListener('click', function () {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  mainNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mainNav.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* -----------------------------------------------------------
     3. Scroll-reveal animation (IntersectionObserver)
  ----------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* -----------------------------------------------------------
     4. FAQ accordion
  ----------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', function () {
      const isOpen = item.classList.contains('open');

      faqItems.forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        question.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 40 + 'px';
      }
    });
  });

  /* -----------------------------------------------------------
     5. Contact form — validation + Firebase-ready submission
  ----------------------------------------------------------- */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  function setError(fieldId, message) {
    const errorEl = document.getElementById('err-' + fieldId);
    const field = document.getElementById(fieldId);
    if (errorEl) errorEl.textContent = message;
    if (field) field.closest('.form-field').classList.toggle('invalid', Boolean(message));
  }

  function validateForm(data) {
    let valid = true;

    if (!data.fullName.trim()) {
      setError('fullName', 'Please enter your name.');
      valid = false;
    } else {
      setError('fullName', '');
    }

    const phoneClean = data.phone.replace(/[\s\-]/g, '');
    if (!/^\+?[0-9]{10,13}$/.test(phoneClean)) {
      setError('phone', 'Enter a valid phone number.');
      valid = false;
    } else {
      setError('phone', '');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setError('email', 'Enter a valid email address.');
      valid = false;
    } else {
      setError('email', '');
    }

    if (!data.interest) {
      setError('interest', 'Please select a service.');
      valid = false;
    } else {
      setError('interest', '');
    }

    return valid;
  }

  /* ---------------------------------------------------------
     FIREBASE INTEGRATION POINT (not yet connected)
     -----------------------------------------------------------
     This function is the single place a real backend needs to
     be wired in. To activate Firebase (Firestore) once the
     project is provisioned:

     1. Add the Firebase SDK, e.g. in index.html <head>:
          <script type="module">
            import { initializeApp } from "https://www.gstatic.com/firebasejs/10.x.x/firebase-app.js";
            import { getFirestore, collection, addDoc, serverTimestamp }
              from "https://www.gstatic.com/firebasejs/10.x.x/firebase-firestore.js";
            window.__covixaFirebase = { initializeApp, getFirestore, collection, addDoc, serverTimestamp };
          </script>

     2. Initialize with your project's firebaseConfig and replace
        the body of submitLead() below with something like:

          const app = initializeApp(firebaseConfig);
          const db = getFirestore(app);
          await addDoc(collection(db, form.dataset.firebaseCollection), {
            ...data,
            createdAt: serverTimestamp(),
            source: 'homepage_contact_form'
          });

     Until then, submissions are safely logged to the console so
     the UI/UX and validation can be tested end-to-end.
  --------------------------------------------------------- */
  async function submitLead(data) {
    // TODO: Replace this stub with a real Firestore addDoc() call.
    console.log('[COVIXA] Lead captured (Firebase integration pending):', {
      ...data,
      source: 'homepage_contact_form',
      submittedAt: new Date().toISOString()
    });
    return Promise.resolve({ success: true });
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Honeypot check — if this hidden field has a value, silently drop it.
      if (form.companyWebsite && form.companyWebsite.value) {
        form.reset();
        return;
      }

      const data = {
        fullName: form.fullName.value,
        phone: form.phone.value,
        email: form.email.value,
        interest: form.interest.value,
        message: form.message.value
      };

      if (!validateForm(data)) {
        formNote.style.color = '#C0392B';
        formNote.textContent = 'Please fix the highlighted fields.';
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const btnText = submitBtn.querySelector('.btn-text');
      const originalText = btnText.textContent;
      submitBtn.disabled = true;
      btnText.textContent = 'Sending…';

      submitLead(data)
        .then(function () {
          formNote.style.color = 'var(--green-trust)';
          formNote.textContent = "Thank you! We've received your details and will be in touch personally.";
          form.reset();
        })
        .catch(function () {
          formNote.style.color = '#C0392B';
          formNote.textContent = 'Something went wrong. Please try again in a moment.';
        })
        .finally(function () {
          submitBtn.disabled = false;
          btnText.textContent = originalText;
        });
    });
  }

  /* -----------------------------------------------------------
     6. Footer year
  ----------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
