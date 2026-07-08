// ============================================
// PORTFOLIO — Mohammad Osama Khan
// JavaScript — Interactions & Animations
// ============================================

// === WHAT IS THIS FILE? ===
// CSS handles how things LOOK.
// JavaScript handles how things BEHAVE.
// This file adds: scroll animations, mobile menu, navbar behavior.


// === 1. WAIT FOR THE PAGE TO LOAD ===
// Everything inside here runs AFTER the HTML is fully loaded.
// If we didn't do this, JavaScript might try to find elements
// that don't exist yet and crash.
document.addEventListener('DOMContentLoaded', function () {


  // ============================================
  // SCROLL ANIMATIONS
  // ============================================
  // This makes elements fade in as you scroll down.
  // How it works:
  // 1. We add class "fade-up" to elements in HTML
  // 2. CSS makes those elements invisible (opacity: 0)
  // 3. JavaScript watches as you scroll
  // 4. When an element enters the screen, JavaScript adds class "visible"
  // 5. CSS then makes it appear with a smooth animation

  // IntersectionObserver watches elements and tells us when they enter the screen
  const observer = new IntersectionObserver(
    function (entries) {
      // "entries" is a list of all the elements being watched
      entries.forEach(function (entry) {
        // entry.isIntersecting is true when the element is visible on screen
        if (entry.isIntersecting) {
          // Add the "visible" class — CSS will animate it in
          entry.target.classList.add('visible');
          // Stop watching this element after it's appeared
          // (so it doesn't disappear if you scroll back up)
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12, // Element must be 12% visible before triggering
      rootMargin: '0px 0px -40px 0px' // Trigger slightly before it enters the viewport
    }
  );

  // Find all elements with class "fade-up" and start watching them
  // querySelectorAll finds ALL matching elements (like a list)
  const fadeElements = document.querySelectorAll('.fade-up');
  fadeElements.forEach(function (el) {
    observer.observe(el); // Start watching each element
  });


  // ============================================
  // ADD FADE-UP TO SECTIONS AUTOMATICALLY
  // ============================================
  // Instead of adding "fade-up" manually to every element in HTML,
  // we let JavaScript add it to the important elements automatically.

  // These are the elements we want to animate in
  const animatables = document.querySelectorAll(
    '.project-card, .timeline-item, .skill-group, .edu-card, .about-grid, .stat'
  );

  animatables.forEach(function (el, index) {
    // Add the fade-up class
    el.classList.add('fade-up');

    // Add a staggered delay based on position
    // So the first item appears, then the second slightly after, etc.
    const delayClass = 'delay-' + ((index % 4) + 1); // Cycles through delay-1, delay-2, delay-3, delay-4
    el.classList.add(delayClass);

    // Start watching it with our observer
    observer.observe(el);
  });


  // ============================================
  // NAVBAR — SHRINK ON SCROLL
  // ============================================
  // When you scroll down, the navbar gets slightly smaller.
  // This is a common modern website effect.

  const navbar = document.querySelector('.navbar'); // Find the navbar element

  window.addEventListener('scroll', function () {
    // window.scrollY is how many pixels you've scrolled from the top
    if (window.scrollY > 60) {
      // Add a CSS class that makes the navbar smaller
      navbar.style.padding = '12px 40px';
      navbar.style.boxShadow = '0 2px 20px rgba(30, 58, 138, 0.08)';
    } else {
      // Restore original size when at top of page
      navbar.style.padding = '20px 40px';
      navbar.style.boxShadow = 'none';
    }
  });


  // ============================================
  // MOBILE HAMBURGER MENU
  // ============================================
  // On mobile screens, the nav links are hidden.
  // Clicking the hamburger icon shows/hides them.

  const navToggle = document.querySelector('.nav-toggle'); // The hamburger button
  const navLinks = document.querySelector('.nav-links');   // The links container

  // When the hamburger button is clicked...
  navToggle.addEventListener('click', function () {
    // Toggle means: if it has "open" class, remove it; if it doesn't, add it
    navLinks.classList.toggle('open');

    // Animate the hamburger icon into an X shape when menu is open
    const spans = navToggle.querySelectorAll('span'); // The 3 lines

    if (navLinks.classList.contains('open')) {
      // Rotate top and bottom lines to form an X
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0'; // Hide middle line
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      // Reset back to 3 lines
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });

  // Close the mobile menu when a nav link is clicked
  // (so after clicking "Projects", the menu closes)
  const navLinkItems = document.querySelectorAll('.nav-links a');
  navLinkItems.forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      // Reset hamburger icon
      const spans = navToggle.querySelectorAll('span');
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    });
  });


  // ============================================
  // ACTIVE NAV LINK HIGHLIGHT
  // ============================================
  // As you scroll through sections, the matching nav link
  // turns ink blue to show where you are on the page.

  const sections = document.querySelectorAll('section[id]'); // All sections with an id
  const allNavLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', function () {
    let currentSection = ''; // Which section we're currently in

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 100; // Top position of section
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute('id'); // Get section name like "about"
      }
    });

    // Update nav link styles
    allNavLinks.forEach(function (link) {
      link.style.color = ''; // Reset all to default

      // If this link points to the current section, highlight it
      if (link.getAttribute('href') === '#' + currentSection) {
        link.style.color = '#1e3a8a'; // Ink blue
        link.style.fontWeight = '600';
      } else {
        link.style.fontWeight = '500';
      }
    });
  });


  // ============================================
  // HERO SECTION — TYPEWRITER EFFECT
  // ============================================
  // The subtitle text under your name types itself out
  // letter by letter when the page loads.

  const heroSub = document.querySelector('.hero-sub');

  if (heroSub) {
    const originalText = heroSub.textContent; // Save the original text
    heroSub.textContent = '';                  // Clear it first
    heroSub.style.opacity = '1';              // Make it visible

    let charIndex = 0; // Which character we're currently typing

    // setInterval runs a function repeatedly at a set time interval
    // Here: type one character every 40 milliseconds
    const typeInterval = setInterval(function () {
      // Add the next character
      heroSub.textContent += originalText[charIndex];
      charIndex++;

      // When all characters are typed, stop the interval
      if (charIndex >= originalText.length) {
        clearInterval(typeInterval);
      }
    }, 40); // 40ms between each character
  }


  // ============================================
  // HERO PHOTO — FADE IN FROM RIGHT
  // ============================================
  const heroPhoto = document.querySelector('.hero-photo img');
  if (heroPhoto) {
    gsap.from(heroPhoto, {
      opacity: 0,
      x: 80,
      duration: 1.5,
      delay: 0.3,
      ease: 'power2.out'
    });
  }


  // ============================================
  // PROJECT CARDS — CLICK TO DETAIL PAGE
  // ============================================

  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach(function (card) {
    card.style.cursor = 'pointer';

    card.addEventListener('mouseenter', function () {
      card.style.borderLeft = '3px solid #1e3a8a';
    });
    card.addEventListener('mouseleave', function () {
      card.style.borderLeft = '';
    });

    card.addEventListener('click', function (e) {
      if (e.target.closest('.project-link')) return;
      const id = card.dataset.projectId;
      if (id) window.open('project.html?id=' + id, '_blank');
    });
  });


  // ============================================
  // BITMOJI IMAGE — GSAP SCROLL + FLOAT + TILT
  // ============================================
  // Three-layer animation:
  // 1. Scroll entrance: slides up + fades in when about section enters view
  // 2. Continuous float: gentle bob up and down after entrance
  // 3. 3D tilt: image leans toward the mouse while hovering the section

  gsap.registerPlugin(ScrollTrigger);

  const bitmojiImg = document.querySelector('.about-image img');
  const aboutSection = document.querySelector('.about');

  if (bitmojiImg && aboutSection) {
    // Start: invisible, full horizontal spin on own axis
    gsap.set(bitmojiImg, { opacity: 0, rotationY: 360, transformPerspective: 900, scale: 0.9 });

    // Entrance: 360° horizontal spin on its own axis, slow
    ScrollTrigger.create({
      trigger: aboutSection,
      start: 'top 65%',
      once: true,
      onEnter: () => {
        gsap.to(bitmojiImg, {
          opacity: 1,
          rotationY: 0,
          scale: 1,
          duration: 2.8,
          ease: 'power2.out',
          onComplete: () => {
            // After entrance, start the infinite float
            gsap.to(bitmojiImg, {
              y: -22,
              duration: 3.2,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: -1
            });
          }
        });
      }
    });

    // 3D tilt: image leans toward the mouse cursor
    aboutSection.addEventListener('mousemove', (e) => {
      const rect = aboutSection.getBoundingClientRect();
      const dx = ((e.clientX - rect.left) / rect.width  - 0.5) * 2; // -1 to 1
      const dy = ((e.clientY - rect.top)  / rect.height - 0.5) * 2;

      gsap.to(bitmojiImg, {
        rotationY:  dx * 14,
        rotationX: -dy * 10,
        transformPerspective: 900,
        duration: 0.55,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    });

    // Reset tilt with a springy bounce when the mouse leaves
    aboutSection.addEventListener('mouseleave', () => {
      gsap.to(bitmojiImg, {
        rotationY: 0,
        rotationX: 0,
        duration: 0.9,
        ease: 'elastic.out(1, 0.4)',
        overwrite: 'auto'
      });
    });
  }


  // ============================================
  // PROJECTS GRID — HOVER TO SCROLL
  // ============================================
  // Mouse near left edge scrolls left, near right edge scrolls right.
  // Uses requestAnimationFrame — never touches the wheel event so
  // vertical page scroll is always unaffected.

  const projectsGrid = document.querySelector('.projects-grid');

  if (projectsGrid) {
    let rafId = null;

    projectsGrid.addEventListener('mousemove', function (e) {
      const rect  = projectsGrid.getBoundingClientRect();
      const x     = e.clientX - rect.left;
      const w     = rect.width;
      const edge  = w * 0.6;

      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }

      if (x < edge) {
        const speed = ((edge - x) / edge) * 6;
        const step  = function () {
          projectsGrid.scrollLeft -= speed;
          rafId = requestAnimationFrame(step);
        };
        rafId = requestAnimationFrame(step);
      } else if (x > w - edge) {
        const speed = ((x - (w - edge)) / edge) * 6;
        const step  = function () {
          projectsGrid.scrollLeft += speed;
          rafId = requestAnimationFrame(step);
        };
        rafId = requestAnimationFrame(step);
      }
    });

    projectsGrid.addEventListener('mouseleave', function () {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    });
  }




  // ============================================
  // PROJECTS — DOT GRID + VANTA.NET
  // ============================================
  initProjectsDotGrid();
  initProjectsVanta();

  // ============================================
  // CONSOLE MESSAGE
  // ============================================
  // This shows a message in the browser's developer console.
  // Open it with F12 → Console tab.
  // Fun easter egg for developers who inspect the site.
  console.log('👋 Hey there! Portfolio built by Mohammad Osama Khan.');
  console.log('📧 osamakhan436@gmail.com');


}); // End of DOMContentLoaded

// ============================================
// PROJECTS — ANIMATED DOT GRID (light panel)
// ============================================
function initProjectsDotGrid() {
  const container = document.querySelector('.projects-bg-left');
  if (!container) return;

  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
  container.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let W = 0, H = 0;
  let mouseX = -9999, mouseY = -9999;

  function resize() {
    W = canvas.width  = container.offsetWidth;
    H = canvas.height = container.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const section = document.getElementById('projects');
  section.addEventListener('mousemove', function (e) {
    const rect = container.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  });
  section.addEventListener('mouseleave', function () {
    mouseX = -9999; mouseY = -9999;
  });

  const GAP    = 26;
  const HOVER_R = 90;

  function draw(t) {
    ctx.clearRect(0, 0, W, H);

    const cols = Math.ceil(W / GAP) + 1;
    const rows = Math.ceil(H / GAP) + 1;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = col * GAP;
        const y = row * GAP;

        const dist  = Math.hypot(x - mouseX, y - mouseY);
        const mi    = Math.max(0, 1 - dist / HOVER_R);
        const pulse = Math.sin(t * 0.0009 + col * 0.28 + row * 0.35) * 0.5 + 0.5;

        const opacity = 0.09 + pulse * 0.06 + mi * 0.42;
        const r       = 1.4 + mi * 2.2;

        if (mi > 0.05) {
          ctx.shadowColor = `rgba(30,58,138,${mi * 0.45})`;
          ctx.shadowBlur  = 6 * mi;
        }
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(30,58,138,${opacity})`;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

// ============================================
// PROJECTS — VANTA.NET (dark panel)
// ============================================
function initProjectsVanta() {
  if (typeof VANTA === 'undefined') return;
  VANTA.NET({
    el: '#projects-vanta',
    THREE: window.THREE,
    color: 0x3b82f6,
    backgroundColor: 0x0f172a,
    points: 10,
    maxDistance: 22,
    spacing: 18,
    showDots: true,
    mouseControls: true,
    touchControls: false,
  });
}


