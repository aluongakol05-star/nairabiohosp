/* ===================================================================
   COMMUNITY YOUTH EDUCATION & DIGITAL SKILLS CENTER
   Global Interactive Scripts (Full Feature Edition)
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        navMenu.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      }
    });
  }

  // Universal Live Page Search & Filter
  const searchInput = document.getElementById('globalSearchInput');
  const searchClearBtn = document.getElementById('searchClearBtn');
  const searchAlert = document.getElementById('searchAlert');
  const searchAlertText = document.getElementById('searchAlertText');
  const searchableCards = document.querySelectorAll('.card, .partner-card, .progress-card, .box');

  if (searchInput && searchableCards.length > 0) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();
      
      if (searchClearBtn) {
        searchClearBtn.style.display = query ? 'block' : 'none';
      }

      if (!query) {
        searchableCards.forEach(card => card.style.display = '');
        if (searchAlert) searchAlert.style.display = 'none';
        return;
      }

      let matchCount = 0;
      searchableCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(query)) {
          card.style.display = '';
          matchCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (searchAlert && searchAlertText) {
        searchAlert.style.display = 'flex';
        searchAlertText.innerHTML = `Found <strong>${matchCount}</strong> match${matchCount === 1 ? '' : 'es'} for "<strong>${escapeHtml(query)}</strong>" on this page.`;
      }
    });

    if (searchClearBtn) {
      searchClearBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input'));
        searchInput.focus();
      });
    }
  }

  // Interactive Category Filter Tabs (e.g., on Activities page)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterCards = document.querySelectorAll('[data-category]');

  if (filterBtns.length > 0 && filterCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');
        filterCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = '';
            card.style.opacity = '1';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // Interactive Lightbox for Gallery Images
  const galleryImgs = document.querySelectorAll('.gallery-trigger-img');
  let lightbox = document.getElementById('imageLightboxModal');

  if (galleryImgs.length > 0) {
    if (!lightbox) {
      lightbox = document.createElement('div');
      lightbox.id = 'imageLightboxModal';
      lightbox.className = 'lightbox-modal';
      lightbox.innerHTML = `
        <div class="lightbox-content-wrap">
          <button type="button" class="lightbox-close-btn" id="lightboxCloseBtn" aria-label="Close image popup">&times;</button>
          <img class="lightbox-img" id="lightboxActiveImg" src="" alt="Enlarged photo">
          <p class="lightbox-caption" id="lightboxActiveCaption"></p>
        </div>
      `;
      document.body.appendChild(lightbox);

      const closeBtn = document.getElementById('lightboxCloseBtn');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => lightbox.classList.remove('open'));
      }

      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) lightbox.classList.remove('open');
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('open')) {
          lightbox.classList.remove('open');
        }
      });
    }

    galleryImgs.forEach(img => {
      img.style.cursor = 'pointer';
      img.addEventListener('click', () => {
        const activeImg = document.getElementById('lightboxActiveImg');
        const activeCaption = document.getElementById('lightboxActiveCaption');
        if (activeImg) activeImg.src = img.src;
        if (activeCaption) activeCaption.textContent = img.getAttribute('data-caption') || img.alt || '';
        lightbox.classList.add('open');
      });
    });
  }

  // Back to Top Button
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Contact Form Submission (for Contact page)
  const contactForm = document.getElementById('projectContactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('fullName')?.value.trim();
      const email = document.getElementById('emailAddress')?.value.trim();
      const interest = document.getElementById('interestType')?.value;
      const message = document.getElementById('messageText')?.value.trim();

      if (!name || !email || !message) {
        formStatus.style.display = 'block';
        formStatus.className = 'story-highlight';
        formStatus.style.backgroundColor = '#fef2f2';
        formStatus.style.borderColor = '#ef4444';
        formStatus.style.color = '#991b1b';
        formStatus.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Please fill in all required fields (Name, Email, and Message).';
        return;
      }

      // Success Feedback
      formStatus.style.display = 'block';
      formStatus.className = 'story-highlight';
      formStatus.style.backgroundColor = '#f0fdf4';
      formStatus.style.borderColor = '#16a34a';
      formStatus.style.color = '#166534';
      formStatus.innerHTML = `<strong>Thank you, ${escapeHtml(name)}!</strong> Your message regarding <em>"${escapeHtml(interest || 'General Inquiry')}"</em> has been received. Our team in Eldoret will get in touch with you shortly.`;
      
      contactForm.reset();

      setTimeout(() => {
        formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 100);
    });
  }

  // Helper function to escape HTML
  function escapeHtml(string) {
    const div = document.createElement('div');
    div.textContent = string;
    return div.innerHTML;
  }
});
