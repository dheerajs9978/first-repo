document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initScrollAnimations();
  initActiveNavHighlight();
});

/* -------------------------------------------------------------------------- */
/* 1. THEME MANAGEMENT (DARK / LIGHT MODE)                                    */
/* -------------------------------------------------------------------------- */

function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (!themeToggleBtn) return;

  // Retrieve saved preference or check system scheme
  const getPreferredTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;

    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return systemPrefersDark ? 'dark' : 'light';
  };

  const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateToggleIcon(theme);
  };

  const updateToggleIcon = (theme) => {
    // We update the inline SVG path for sun/moon based on selected theme
    const path = themeToggleBtn.querySelector('path');
    if (!path) return;

    if (theme === 'dark') {
      // Sun Icon Path
      path.setAttribute('d', 'M8 12a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0 1A5 5 0 1 0 8 3a5 5 0 0 0 0 10zm0-12.5a.5.5 0 0 1 .5.5v1.5a.5.5 0 0 1-1 0V1a.5.5 0 0 1 .5-.5zM8 14a.5.5 0 0 1 .5.5v1.5a.5.5 0 0 1-1 0v-1.5a.5.5 0 0 1 .5-.5zm-6-6a.5.5 0 0 1 .5-.5h1.5a.5.5 0 0 1 0 1H2.5A.5.5 0 0 1 2 8zm10 0a.5.5 0 0 1 .5-.5h1.5a.5.5 0 0 1 0 1h-1.5a.5.5 0 0 1-.5-.5zM3.646 4.354a.5.5 0 0 1 0-.707l1.06-1.06a.5.5 0 0 1 .707.708L4.354 4.354a.5.5 0 0 1-.707 0zM10.586 11.293a.5.5 0 0 1 0-.707l1.06-1.06a.5.5 0 0 1 .707.708l-1.06 1.06a.5.5 0 0 1-.707 0zm-7.072 7.072a.5.5 0 0 1 0-.707l1.06-1.06a.5.5 0 0 1 .707.708l-1.06 1.06a.5.5 0 0 1-.707 0zm7.072-7.072a.5.5 0 0 1 0-.707l1.06-1.06a.5.5 0 0 1 .707.708l-1.06 1.06a.5.5 0 0 1-.707 0z');
      themeToggleBtn.setAttribute('aria-label', 'Switch to light mode');
    } else {
      // Moon Icon Path
      path.setAttribute('d', 'M6 .278a.768.768 0 0 1 .08.858 7.208 7.208 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277.527 0 1.04-.055 1.533-.16a.787.787 0 0 1 .81.316.733.733 0 0 1-.031.893A8.349 8.349 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.752.752 0 0 1 6 .278z');
      themeToggleBtn.setAttribute('aria-label', 'Switch to dark mode');
    }
  };

  // Set initial theme
  const currentTheme = getPreferredTheme();
  setTheme(currentTheme);

  // Add click listener to button
  themeToggleBtn.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });

  // Listen to system theme updates
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });
}

/* -------------------------------------------------------------------------- */
/* 2. SCROLL ENTER ANIMATIONS (REPLICATING FRAMER MOTION)                     */
/* -------------------------------------------------------------------------- */

function initScrollAnimations() {
  // Apply staggered transition delays dynamically to children of stagger-containers
  const staggerContainers = document.querySelectorAll('.stagger-container');
  staggerContainers.forEach((container) => {
    const animatableChildren = container.querySelectorAll('.animate-on-scroll');
    animatableChildren.forEach((child, index) => {
      // Add incremental delay (80ms multiplier)
      child.style.transitionDelay = `${index * 0.08}s`;
    });
  });

  // Set up the IntersectionObserver
  const observerOptions = {
    root: null, // Viewport
    rootMargin: '0px 0px -8% 0px', // Trigger slightly before element is centered
    threshold: 0.06 // Run when 6% is visible
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-show');
        // Once animated, stop observing this element
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all animatable elements
  const animatableElements = document.querySelectorAll('.animate-on-scroll');
  animatableElements.forEach((el) => observer.observe(el));
}

/* -------------------------------------------------------------------------- */
/* 3. ACTIVE NAV LINK HIGHLIGHTING ON SCROLL                                  */
/* -------------------------------------------------------------------------- */

function initActiveNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  if (sections.length === 0 || navLinks.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Narrow vertical band in middle-upper viewport
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const activeId = entry.target.getAttribute('id');
        
        navLinks.forEach((link) => {
          const href = link.getAttribute('href');
          if (href === `#${activeId}`) {
            link.style.color = 'var(--text-primary)';
            link.style.fontWeight = '500';
          } else {
            link.style.color = 'var(--text-secondary)';
            link.style.fontWeight = '400';
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));

  // Reset highlight if scrolled to the very top (Hero section has no active nav highlight ID)
  window.addEventListener('scroll', () => {
    if (window.scrollY < 120) {
      navLinks.forEach((link) => {
        link.style.color = 'var(--text-secondary)';
        link.style.fontWeight = '400';
      });
    }
  });
}
