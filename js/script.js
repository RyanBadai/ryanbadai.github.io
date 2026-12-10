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
  const moreProjectsWrap = document.getElementById('projects-more');
  const lessProjectsWrap = document.getElementById('projects-less');
  const moreProjectsBtn = document.getElementById('more-projects');
  const showLessBtn = document.getElementById('show-less-projects');
  let projectsExpanded = false;

  function gridColumns() {
    if (window.innerWidth >= 1024) return 4;
    if (window.innerWidth >= 640) return 2;
    return 1;
  }

  // Two full rows + a faded preview row; the toggle only exists when there is more
  function renderProjects() {
    const activeChip = document.querySelector('.m3-filter-chip.active');
    const filter = activeChip ? activeChip.getAttribute('data-filter') : 'all';
    const columns = gridColumns();
    const limit = columns * 2;
    let matchIndex = 0;

    projectCards.forEach((card) => {
      const isMatch = filter === 'all' || card.getAttribute('data-category') === filter;
      card.classList.remove('project-hidden', 'project-peek');
      card.style.display = isMatch ? '' : 'none';
      if (!isMatch) return;

      if (!projectsExpanded) {
        if (matchIndex >= limit + columns) card.classList.add('project-hidden');
        else if (matchIndex >= limit) card.classList.add('project-peek');
      }
      matchIndex += 1;
    });

    const hasMore = matchIndex > limit;
    moreProjectsWrap?.classList.toggle('hidden', !hasMore || projectsExpanded);
    lessProjectsWrap?.classList.toggle('hidden', !hasMore || !projectsExpanded);
  }

  if (moreProjectsBtn) moreProjectsBtn.addEventListener('click', () => {
    projectsExpanded = true;
    renderProjects();
  });

  if (showLessBtn) showLessBtn.addEventListener('click', () => {
    projectsExpanded = false;
    renderProjects();
  });

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      filterChips.forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      });
      chip.classList.add('active');
      chip.setAttribute('aria-pressed', 'true');
      renderProjects();
    });
  });

  renderProjects();
  window.addEventListener('resize', renderProjects);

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
const projectModalCategory = document.getElementById('project-modal-category');
const projectModalDate = document.getElementById('project-modal-date');
const projectModalTitle = document.getElementById('project-modal-title');
const projectModalDesc = document.getElementById('project-modal-desc');
const projectModalLink = document.getElementById('project-modal-link');

function openProjectModal(card) {
  if (!projectModal) return;

  // Populate modal content from data attributes
  const [date, category] = (card.dataset.meta || '').split('|').map((part) => part.trim());
  projectModalImg.src = card.dataset.img || '';
  projectModalImg.alt = card.dataset.title || '';
  projectModalCategory.textContent = category || 'Project';
  projectModalDate.textContent = date || '';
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
const experienceModalIcon = document.getElementById('experience-modal-icon');
const experienceModalTitle = document.getElementById('experience-modal-title');
const experienceModalBody = document.getElementById('experience-modal-body');

const EXP_CHECK_ICON = '<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>';
const EXP_CALENDAR_ICON = '<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>';
const EXP_CATEGORY_ICONS = {
  work: '<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>',
  training: '<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5z"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>',
};

function openExperienceModal(type, index) {
  const template = document.getElementById('tpl-' + type);
  const item = template && template.content.querySelectorAll('.timeline-item')[index];
  const trigger = document.querySelector(`[data-exp="${type}"][data-index="${index}"]`);
  if (!experienceModal || !item || !trigger) return;

  const card = item.querySelector('.m3-card-elevated');
  const title = card.querySelector('h3').textContent.trim();
  const [period, org = ''] = card.querySelector('p').textContent.split('|').map((part) => part.trim());
  const bullets = [...card.querySelectorAll('li')].map((li) => li.textContent.trim());
  const images = [...card.querySelectorAll('.equal-img')].map((img) => ({
    src: img.getAttribute('src'),
    alt: img.getAttribute('alt'),
  }));
  const tags = [...trigger.querySelectorAll('.exp-tag')].map((tag) => tag.textContent.trim());
  const subtitle = trigger.querySelector('.exp-org')?.textContent.trim() || '';
  const icon = trigger.querySelector('.exp-card-icon')?.innerHTML || '';

  experienceModalTitle.textContent = type === 'work' ? 'Work' : 'Training';
  experienceModalIcon.innerHTML = EXP_CATEGORY_ICONS[type] || '';

  experienceModalBody.innerHTML = `
    <div class="m3-card-outlined bg-white p-5 flex flex-col sm:flex-row sm:items-center gap-4">
      <span class="exp-card-icon" style="width:64px;height:64px;">${icon}</span>
      <div class="min-w-0">
        <h4 class="text-lg font-bold text-gray-900 leading-snug">${title}</h4>
        ${org || subtitle ? `<p class="text-sm text-gray-500 mt-0.5">${org || subtitle}</p>` : ''}
        <p class="text-sm text-gray-500 mt-1 flex items-center gap-1.5">${EXP_CALENDAR_ICON}<span>${period}</span></p>
      </div>
    </div>
    ${tags.length ? `<div class="flex flex-wrap gap-2 mt-4">${tags.map((tag) => `<span class="exp-tag">${tag}</span>`).join('')}</div>` : ''}
    ${bullets.length ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">${bullets.map((bullet) => `<div class="m3-card-outlined bg-white p-4 flex gap-3"><span class="exp-card-icon flex-shrink-0" style="width:36px;height:36px;">${EXP_CHECK_ICON}</span><p class="text-sm text-gray-600 leading-relaxed">${bullet}</p></div>`).join('')}</div>` : ''}
    ${images.length ? `<div class="mt-6"><h4 class="font-bold text-gray-900">${type === 'training' ? 'Earned Certificates & Transcripts' : 'Documentation'} (${images.length} ${type === 'training' ? 'Documents' : 'Photos'})</h4><div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">${images.map((img) => `<img src="${img.src}" alt="${img.alt}" class="equal-img" tabindex="0" role="button" />`).join('')}</div></div>` : ''}
  `;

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

// --- Copy email to clipboard ---
const copyEmailBtn = document.getElementById('copy-email');
const copyEmailFeedback = document.getElementById('copy-email-feedback');

if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.copy;
    let copied = false;
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      copied = document.execCommand('copy');
      textarea.remove();
    }
    if (copied && copyEmailFeedback) {
      copyEmailFeedback.classList.remove('hidden');
      setTimeout(() => copyEmailFeedback.classList.add('hidden'), 1800);
    }
  });
}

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
