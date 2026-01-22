// ============================================
// LIAN DESIGN - Premium Interactive Portfolio
// Developed by Anderson Cafurica
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  // Initialize all features
  initCustomCursor();
  initScrollProgress();
  initMobileMenu();
  initSmoothScroll();
  initScrollReveal();
  initPortfolioFilter();
  init3DTiltEffect();
  initContactForm();
  initParallax();
});

// ============================================
// Custom Cursor
// ============================================
function initCustomCursor() {
  const cursor = document.getElementById("cursor");
  const cursorFollower = document.getElementById("cursor-follower");

  if (!cursor || !cursorFollower) return;

  let mouseX = 0;
  let mouseY = 0;
  let followerX = 0;
  let followerY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";
  });

  // Smooth follower animation
  function animateFollower() {
    const speed = 0.15;
    followerX += (mouseX - followerX) * speed;
    followerY += (mouseY - followerY) * speed;

    cursorFollower.style.left = followerX + "px";
    cursorFollower.style.top = followerY + "px";

    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Cursor interactions
  const interactiveElements = document.querySelectorAll(
    "a, button, .portfolio-card-premium, .service-card-3d",
  );

  interactiveElements.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursorFollower.style.width = "60px";
      cursorFollower.style.height = "60px";
    });

    el.addEventListener("mouseleave", () => {
      cursorFollower.style.width = "40px";
      cursorFollower.style.height = "40px";
    });
  });
}

// ============================================
// Scroll Progress Bar
// ============================================
function initScrollProgress() {
  const progressBar = document.getElementById("scroll-progress");
  if (!progressBar) return;

  window.addEventListener("scroll", () => {
    const windowHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.transform = `scaleX(${scrolled / 100})`;
  });
}

// ============================================
// Mobile Menu Toggle
// ============================================
function initMobileMenu() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });

    // Close menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll("a");
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
      });
    });
  }
}

// ============================================
// Smooth Scroll Navigation
// ============================================
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");

      if (targetId === "#" || targetId === "#hero") {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
        return;
      }

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 100;

        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });
}

// ============================================
// Scroll Reveal Animations
// ============================================
function initScrollReveal() {
  const revealElements = document.querySelectorAll(
    ".reveal-fade-in, .reveal-scale",
  );

  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -80px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach((element) => {
    observer.observe(element);
  });
}

// ============================================
// Portfolio Filter System
// ============================================
function initPortfolioFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn-premium");
  const portfolioItems = document.querySelectorAll(".portfolio-item-premium");

  if (filterButtons.length === 0 || portfolioItems.length === 0) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filterValue = button.getAttribute("data-filter");

      // Update active button
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      // Filter portfolio items with smooth animation
      portfolioItems.forEach((item, index) => {
        const category = item.getAttribute("data-category");

        if (filterValue === "all" || category === filterValue) {
          // Show item
          item.classList.remove("hidden");
          item.style.opacity = "0";
          item.style.transform = "scale(0.8)";

          setTimeout(() => {
            item.style.transition = "opacity 0.4s ease, transform 0.4s ease";
            item.style.opacity = "1";
            item.style.transform = "scale(1)";
          }, index * 50);
        } else {
          // Hide item
          item.style.opacity = "0";
          item.style.transform = "scale(0.8)";
          setTimeout(() => {
            item.classList.add("hidden");
          }, 400);
        }
      });
    });
  });
}

// ============================================
// 3D Tilt Effect for Service Cards
// ============================================
function init3DTiltEffect() {
  const tiltCards = document.querySelectorAll("[data-tilt]");

  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", handleTilt);
    card.addEventListener("mouseleave", resetTilt);
  });

  function handleTilt(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
  }

  function resetTilt(e) {
    const card = e.currentTarget;
    card.style.transform =
      "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
  }
}

// ============================================
// Contact Form Handling
// ============================================
function initContactForm() {
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Get form data
      const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value,
      };

      // Simulate form submission
      console.log("Formulário enviado:", formData);

      // Show success notification
      showNotification(
        "Mensagem enviada com sucesso! Entrarei em contato em breve. 🚀",
        "success",
      );

      // Reset form
      contactForm.reset();
    });
  }
}

// ============================================
// Notification System
// ============================================
function showNotification(message, type = "success") {
  // Remove existing notification if any
  const existingNotification = document.querySelector(".notification-popup");
  if (existingNotification) {
    existingNotification.remove();
  }

  // Create notification element
  const notification = document.createElement("div");
  notification.className =
    "notification-popup fixed bottom-8 right-8 z-50 px-8 py-4 rounded-xl shadow-2xl transform transition-all duration-300";

  if (type === "success") {
    notification.style.background = "linear-gradient(135deg, #8C52FF, #22B5F3)";
  } else {
    notification.style.background = "linear-gradient(135deg, #EF4444, #DC2626)";
  }

  notification.style.transform = "translateY(100px) scale(0.9)";
  notification.style.opacity = "0";

  notification.innerHTML = `
        <div class="flex items-center space-x-4">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                ${
                  type === "success"
                    ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>'
                    : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>'
                }
            </svg>
            <span class="text-white font-semibold text-lg">${message}</span>
        </div>
    `;

  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateY(0) scale(1)";
    notification.style.opacity = "1";
  }, 10);

  // Remove after 4 seconds
  setTimeout(() => {
    notification.style.transform = "translateY(100px) scale(0.9)";
    notification.style.opacity = "0";
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 4000);
}

// ============================================
// Parallax Effect
// ============================================
function initParallax() {
  const heroSection = document.getElementById("hero");

  if (!heroSection) return;

  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.3;

    if (scrolled < window.innerHeight) {
      heroSection.style.transform = `translateY(${rate}px)`;
    }
  });
}

// ============================================
// Navbar Scroll Effect
// ============================================
window.addEventListener("scroll", () => {
  const navbar = document.querySelector("nav");
  if (!navbar) return;

  if (window.scrollY > 50) {
    navbar.style.background = "rgba(10, 10, 10, 0.8)";
    navbar.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.3)";
  } else {
    navbar.style.background = "rgba(10, 10, 10, 0.4)";
    navbar.style.boxShadow = "none";
  }
});

// ============================================
// Animate Skill Bars on Scroll
// ============================================
const skillBars = document.querySelectorAll(".skill-fill");
const skillSection = document.querySelector("#sobre");

if (skillSection && skillBars.length > 0) {
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          skillBars.forEach((bar) => {
            const width = bar.style.width;
            bar.style.width = "0";
            setTimeout(() => {
              bar.style.width = width;
            }, 200);
          });
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );

  skillObserver.observe(skillSection);
}

// ============================================
// Performance: Reduce animations on low-end devices
// ============================================
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("*").forEach((el) => {
    el.style.animation = "none";
    el.style.transition = "none";
  });
}

// ============================================
// Console Easter Egg
// ============================================
console.log(
  "%c👨‍💻 Desenvolvido por Anderson Cafurica",
  "color: #8C52FF; font-size: 16px; font-weight: bold;",
);
console.log(
  "%c🎨 Design: Lian Design",
  "color: #22B5F3; font-size: 16px; font-weight: bold;",
);
console.log("%c✨ Portfólio Premium v2.0", "color: #FFFFFF; font-size: 14px;");
