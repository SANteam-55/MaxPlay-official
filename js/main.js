/**
 * MAXPLAY OFFICIAL WEBSITE — MASTER JAVASCRIPT
 * Lightweight, Vanilla JS, Zero Dependencies
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Header Sticky Effect
  const header = document.querySelector('.site-header');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 2. Mobile Menu Drawer
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('active');
      mobileToggle.innerHTML = isOpen 
        ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>'
        : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (mobileToggle) {
          mobileToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
        }
        document.body.style.overflow = '';
      });
    });
  }

  // 3. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (questionBtn && answer) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close other items
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherAns = otherItem.querySelector('.faq-answer');
            if (otherAns) otherAns.style.maxHeight = null;
          }
        });

        // Toggle current item
        if (isActive) {
          item.classList.remove('active');
          answer.style.maxHeight = null;
        } else {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    }
  });

  // Open first FAQ by default
  if (faqItems.length > 0) {
    const firstItem = faqItems[0];
    const firstAns = firstItem.querySelector('.faq-answer');
    firstItem.classList.add('active');
    if (firstAns) {
      firstAns.style.maxHeight = firstAns.scrollHeight + 'px';
    }
  }

  // 4. Subtle Interactive 3D Tilt on Phone Mockup (Desktop only)
  const phoneWrapper = document.querySelector('.phone-mockup-wrapper');
  const mockupContainer = document.querySelector('.mockup-container');

  if (phoneWrapper && mockupContainer && window.innerWidth > 992) {
    mockupContainer.addEventListener('mousemove', (e) => {
      const rect = mockupContainer.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const tiltX = (y / (rect.height / 2)) * -10;
      const tiltY = (x / (rect.width / 2)) * 10;

      phoneWrapper.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-8px)`;
      phoneWrapper.style.animation = 'none';
    });

    mockupContainer.addEventListener('mouseleave', () => {
      phoneWrapper.style.transform = '';
      phoneWrapper.style.animation = 'floatPhone 6s ease-in-out infinite';
    });
  }

  // 5. Modals (About, Privacy, Terms, Support, Download)
  const aboutTrigger = document.querySelector('[data-modal-trigger="about"]');
  const privacyTrigger = document.querySelector('[data-modal-trigger="privacy"]');
  const termsTrigger = document.querySelector('[data-modal-trigger="terms"]');
  const supportTriggers = document.querySelectorAll('[data-modal-trigger="support"]');

  const aboutModal = document.getElementById('about-modal');
  const privacyModal = document.getElementById('privacy-modal');
  const termsModal = document.getElementById('terms-modal');
  const supportModal = document.getElementById('support-modal');
  const downloadModal = document.getElementById('download-progress-modal');
  
  const allModals = [aboutModal, privacyModal, termsModal, supportModal, downloadModal];
  const closeModals = document.querySelectorAll('.modal-close, .modal-backdrop, .js-modal-dismiss');

  const openModal = (modal) => {
    if (!modal) return;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = (modal) => {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  aboutTrigger?.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(aboutModal);
  });

  privacyTrigger?.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(privacyModal);
  });

  termsTrigger?.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(termsModal);
  });

  supportTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(supportModal);
    });
  });

  closeModals.forEach(closeEl => {
    closeEl.addEventListener('click', (e) => {
      if (e.target === closeEl || e.target.closest('.modal-close') || e.target.closest('.js-modal-dismiss')) {
        allModals.forEach(closeModal);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      allModals.forEach(closeModal);
    }
  });

  // 6. Category Chips Toggle for Support Desk
  const categoryChips = document.querySelectorAll('.category-chip');
  let selectedCategory = 'playback';
  let selectedCategoryLabel = '🎬 Video Playback';

  categoryChips.forEach(chip => {
    chip.addEventListener('click', () => {
      categoryChips.forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      selectedCategory = chip.getAttribute('data-cat') || 'playback';
      selectedCategoryLabel = chip.getAttribute('data-label') || '🎬 Video Playback';
    });
  });

  // 7. Live Support & Complaint Submission to MaxPlay Admin (Firestore)
  const supportForm = document.getElementById('support-complaint-form');
  const supSubmitBtn = document.getElementById('sup-submit-btn');
  const supStatusMsg = document.getElementById('sup-status-msg');

  supportForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = (document.getElementById('sup-name')?.value || '').trim();
    const email = (document.getElementById('sup-email')?.value || '').trim();
    const topic = (document.getElementById('sup-topic')?.value || '').trim();
    const details = (document.getElementById('sup-details')?.value || '').trim();

    if (!details) return;

    if (supSubmitBtn) {
      supSubmitBtn.disabled = true;
      supSubmitBtn.innerHTML = '<span>Routing Ticket to Admin...</span>';
    }

    const devInfo = `${navigator.platform || 'Desktop/Mobile'} • ${window.innerWidth}x${window.innerHeight}`;
    const payload = {
      fields: {
        userName: { stringValue: name || "Website Visitor" },
        userEmail: { stringValue: email || "website-visitor@maxplay.app" },
        category: { stringValue: selectedCategory },
        categoryLabel: { stringValue: selectedCategoryLabel },
        customTopic: { stringValue: topic || "Website Ticket" },
        details: { stringValue: details },
        source: { stringValue: "website" },
        isWebsiteComplaint: { booleanValue: true },
        badge: { stringValue: "Complaint from Website" },
        deviceInfo: { stringValue: `Website Visitor • ${devInfo}` },
        status: { stringValue: "pending" },
        createdAt: { stringValue: new Date().toISOString() },
        appVersion: { stringValue: "MaxPlay Official Website v2.6.0" }
      }
    };

    try {
      const response = await fetch('https://firestore.googleapis.com/v1/projects/gen-lang-client-0291911037/databases/ai-studio-maxplay-e5163e97-7cd5-4a42-875c-8b5dce9fd72d/documents/feedbacks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        if (supStatusMsg) {
          supStatusMsg.style.display = 'block';
          supStatusMsg.style.color = '#34D399';
          supStatusMsg.textContent = '✅ Ticket Submitted! MaxPlay Admin team has received your complaint.';
        }
        supportForm.reset();
        setTimeout(() => {
          closeModal(supportModal);
          if (supStatusMsg) supStatusMsg.style.display = 'none';
        }, 2200);
      } else {
        throw new Error('Server returned ' + response.status);
      }
    } catch (err) {
      console.error('Error submitting complaint to admin:', err);
      if (supStatusMsg) {
        supStatusMsg.style.display = 'block';
        supStatusMsg.style.color = '#EF4444';
        supStatusMsg.textContent = 'Failed to submit. Please check your connection and try again.';
      }
    } finally {
      if (supSubmitBtn) {
        supSubmitBtn.disabled = false;
        supSubmitBtn.innerHTML = '<span>Submit Complaint to Admin</span>';
      }
    }
  });

  // 8. Seamless Background APK Download (Zero Page Redirects)
  const OFFICIAL_APK_URL = 'https://www.mediafire.com/file/lcd98exxoirevkv/MaxPlay(v2.6.0).apk?dkey=t3gw034xfng&r=1314';
  const downloadButtons = document.querySelectorAll('.js-download-apk');
  const progressBar = document.getElementById('dl-progress-bar');
  const statusText = document.getElementById('dl-status-text');

  const executeBackgroundDownload = () => {
    // 1. Open background progress modal
    openModal(downloadModal);
    if (progressBar) progressBar.style.width = '0%';
    if (statusText) statusText.textContent = 'Connecting to official CDN mirror...';

    // 2. Trigger download window in background & refocus current page
    try {
      const dlWin = window.open(OFFICIAL_APK_URL, '_blank');
      if (dlWin) window.focus();
    } catch (e) {
      console.warn('Window popup handler caught:', e);
    }

    // 3. Animate progress bar smoothly
    setTimeout(() => {
      if (progressBar) progressBar.style.width = '65%';
      if (statusText) statusText.textContent = 'Allocating APK package stream...';
    }, 400);

    setTimeout(() => {
      if (progressBar) progressBar.style.width = '100%';
      if (statusText) statusText.textContent = '🚀 Download Started in Background!';
    }, 1100);
  };

  downloadButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      executeBackgroundDownload();
    });
  });

  // 9. Scroll Reveal Observer
  if ('IntersectionObserver' in window) {
    const revealElements = document.querySelectorAll('.feature-card, .preview-card, .step-card, .faq-item, .banner-glass, .download-hero-card');
    
    revealElements.forEach(el => {
      el.classList.add('reveal-ready');
    });

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  }

  console.log('🎬 MaxPlay Official Website initialized — v2.6.0 (New Era)');
});
