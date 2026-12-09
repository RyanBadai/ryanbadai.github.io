document.addEventListener('DOMContentLoaded', function () {
  // --- Navigation & Mobile Drawer ---
  const menuToggle = document.getElementById('menu-toggle');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section');
  const topAppBar = document.querySelector('.m3-top-app-bar');

  function closeMenu() {
    sidebar.classList.add('-translate-x-full');
    backdrop.classList.add('hidden');
    backdrop.classList.remove('opacity-100');
    backdrop.classList.add('opacity-0');
    if (menuIconOpen && menuIconClose) {
      menuIconOpen.classList.remove('hidden');
      menuIconClose.classList.add('hidden');
    }
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
    }
    document.body.style.overflow = '';
  }

  function openMenu() {
    sidebar.classList.remove('-translate-x-full');
    backdrop.classList.remove('hidden');
    requestAnimationFrame(() => {
      backdrop.classList.remove('opacity-0');
      backdrop.classList.add('opacity-100');
    });
    if (menuIconOpen && menuIconClose) {
      menuIconOpen.classList.add('hidden');
      menuIconClose.classList.remove('hidden');
    }
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'true');
    }
    // Prevent scrolling behind drawer on mobile
    if (window.innerWidth < 1024) {
      document.body.style.overflow = 'hidden';
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      if (sidebar.classList.contains('-translate-x-full')) {
        openMenu();
      } else {
        closeMenu();
      }
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', closeMenu);
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 1024) {
        closeMenu();
      }
    });
  });

  // Top App Bar elevation on scroll
  window.addEventListener('scroll', () => {
    if (topAppBar) {
      if (window.scrollY > 16) {
        topAppBar.classList.add('scrolled');
      } else {
        topAppBar.classList.remove('scrolled');
      }
    }
  }, { passive: true });

  // Active link on scroll (Scrollspy)
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -50% 0px',
    threshold: 0,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.remove('active');
          link.removeAttribute('aria-current');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => {
    observer.observe(section);
  });

  // Project Filtering using M3 Filter Chips
  const filterChips = document.querySelectorAll('.m3-filter-chip');
  const projectCards = document.querySelectorAll('.project-card');

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      filterChips.forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      });
      chip.classList.add('active');
      chip.setAttribute('aria-pressed', 'true');

      const filter = chip.getAttribute('data-filter');

      projectCards.forEach((card) => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Typed.js initialization
  if (document.getElementById('typing-animation') && typeof Typed !== 'undefined') {
    new Typed('#typing-animation', {
      strings: ['Ryan Badai A.', 'a Data Scientist', 'a Data Analyst', 'a Data Engineer'],
      typeSpeed: 100,
      backSpeed: 60,
      loop: true,
    });
  }
});

// --- Material 3 Project Dialog Logic ---
const projectModal = document.getElementById('project-modal');
const projectModalCard = document.getElementById('project-modal-card');
const projectModalClose = document.getElementById('project-modal-close');
const projectModalBackdrop = document.getElementById('project-modal-backdrop');
const projectModalImg = document.getElementById('project-modal-img');
const projectModalMeta = document.getElementById('project-modal-meta');
const projectModalTitle = document.getElementById('project-modal-title');
const projectModalDesc = document.getElementById('project-modal-desc');
const projectModalLink = document.getElementById('project-modal-link');

function openProjectModal(card) {
  if (!projectModal) return;

  // Populate modal content from data attributes
  projectModalImg.src = card.dataset.img || '';
  projectModalImg.alt = card.dataset.title || '';
  projectModalMeta.textContent = card.dataset.meta || '';
  projectModalTitle.textContent = card.dataset.title || '';
  projectModalDesc.textContent = card.dataset.desc || '';
  projectModalLink.href = card.dataset.link || '#';

  // Show modal container
  projectModal.classList.remove('hidden');
  projectModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  // Trigger M3 Dialog entrance animation
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (projectModalCard) {
        projectModalCard.style.opacity = '1';
        projectModalCard.style.transform = 'scale(1) translateY(0)';
      }
    });
  });
}

function closeProjectModal() {
  if (!projectModal) return;

  // Reverse the animation
  if (projectModalCard) {
    projectModalCard.style.opacity = '0';
    projectModalCard.style.transform = 'scale(0.94) translateY(12px)';
  }

  setTimeout(() => {
    projectModal.style.display = 'none';
    projectModal.classList.add('hidden');
    document.body.style.overflow = '';
  }, 250);
}

// Attach click listeners to all project cards
document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('click', () => openProjectModal(card));
  // Keyboard accessible activation (Enter or Space)
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openProjectModal(card);
    }
  });
});

// Close on button, backdrop, or Escape key
if (projectModalClose) projectModalClose.addEventListener('click', closeProjectModal);
if (projectModalBackdrop) projectModalBackdrop.addEventListener('click', closeProjectModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && projectModal && projectModal.style.display === 'flex') {
    closeProjectModal();
  }
});

// --- Experience Detail Dialog Logic ---
const experienceModal = document.getElementById('experience-modal');
const experienceModalTitle = document.getElementById('experience-modal-title');
const experienceModalBody = document.getElementById('experience-modal-body');

function openExperienceModal(type, index) {
  const template = document.getElementById('tpl-' + type);
  const item = template && template.content.querySelectorAll('.timeline-item')[index];
  const card = item && item.querySelector('.m3-card-elevated');
  if (!experienceModal || !card) return;

  experienceModalTitle.textContent = type === 'work' ? 'Work Experience' : 'Training Experience';
  experienceModalBody.replaceChildren(card.cloneNode(true));
  experienceModalBody.querySelectorAll('.equal-img').forEach((img) => {
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
  });

  experienceModal.classList.remove('hidden');
  experienceModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeExperienceModal() {
  if (!experienceModal) return;
  experienceModal.style.display = 'none';
  experienceModal.classList.add('hidden');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-exp]').forEach((button) => {
  button.addEventListener('click', () => openExperienceModal(button.dataset.exp, Number(button.dataset.index)));
});

document.getElementById('experience-modal-close')?.addEventListener('click', closeExperienceModal);
document.getElementById('experience-modal-backdrop')?.addEventListener('click', closeExperienceModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && experienceModal && experienceModal.style.display === 'flex' &&
    (!lightbox || lightbox.classList.contains('hidden'))) {
    closeExperienceModal();
  }
});

// --- Lightbox Logic ---
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('lightbox-close');
const prevBtn = document.getElementById('lightbox-prev');
const nextBtn = document.getElementById('lightbox-next');

let currentGallery = [];
let currentIndex = 0;

function openLightbox(imgElement, gallery) {
  if (!lightbox) return;
  currentGallery = Array.from(gallery);
  currentIndex = currentGallery.indexOf(imgElement);
  updateLightbox();
  lightbox.classList.remove('hidden');
  lightbox.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function updateLightbox() {
  if (!currentGallery[currentIndex]) return;
  const targetImg = currentGallery[currentIndex];
  lightboxImg.src = targetImg.src;
  const captionEl = document.getElementById('lightbox-caption');
  if (captionEl) {
    captionEl.textContent = targetImg.alt || `Photo ${currentIndex + 1}`;
  }
}

// Event delegation for images in the Experience dialog (templates are injected on demand)
function galleryOf(img) {
  const parentGrid = img.closest('.grid');
  return parentGrid ? parentGrid.querySelectorAll('.equal-img') : [img];
}

document.addEventListener('click', (e) => {
  const img = e.target.closest('.equal-img');
  if (img) openLightbox(img, galleryOf(img));
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const img = e.target.closest && e.target.closest('.equal-img');
  if (!img) return;
  e.preventDefault();
  openLightbox(img, galleryOf(img));
});

if (prevBtn) {
  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
    updateLightbox();
  });
}

if (nextBtn) {
  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % currentGallery.length;
    updateLightbox();
  });
}

const closeLightbox = () => {
  if (!lightbox) return;
  lightbox.classList.add('hidden');
  lightbox.style.display = 'none';
  const dialogOpen = experienceModal?.style.display === 'flex' || projectModal?.style.display === 'flex';
  document.body.style.overflow = dialogOpen ? 'hidden' : '';
};

if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}

document.addEventListener('keydown', (e) => {
  if (!lightbox || lightbox.classList.contains('hidden')) return;
  if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
  if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
  if (e.key === 'Escape') closeLightbox();
});
