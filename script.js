// ========== Loading Screen ==========
window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 2000);
});

// ========== Typewriter Effect ==========
const typewriterText = [
  "Computer Science Student",
  "Full-Stack Developer",
  "Quantum ML Researcher",
  "AI/ML Enthusiast",
  "Problem Solver",
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterElement = document.querySelector(".typewriter");

function typeWriter() {
  const currentText = typewriterText[textIndex];

  if (isDeleting) {
    typewriterElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typewriterElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }

  let typeSpeed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentText.length) {
    typeSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % typewriterText.length;
    typeSpeed = 500;
  }

  setTimeout(typeWriter, typeSpeed);
}

// Start typewriter
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(typeWriter, 2500);
});

// ========== Mobile Navigation ==========
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// Close mobile menu when clicking a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

// ========== Navbar Background on Scroll ==========
const navbar = document.querySelector(".navbar");
const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  // Navbar effect
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(5, 5, 16, 0.95)";
    navbar.style.boxShadow = "0 5px 30px rgba(0, 0, 0, 0.3)";
  } else {
    navbar.style.background = "rgba(10, 10, 26, 0.9)";
    navbar.style.boxShadow = "none";
  }

  // Scroll progress bar
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  scrollProgress.style.width = scrollPercent + "%";

  // Back to top button
  if (window.scrollY > 500) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

// Back to top click
backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ========== Active Navigation Link ==========
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (window.scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((item) => {
    item.classList.remove("active");
    if (item.getAttribute("href").slice(1) === current) {
      item.style.color = "#00d9ff";
    } else {
      item.style.color = "";
    }
  });
});

// ========== Scroll Reveal Animation ==========
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all sections and cards
document
  .querySelectorAll(
    "section, .project-card, .skill-category, .timeline-item, .exp-card",
  )
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });

// ========== Contact Form ==========
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  // Create mailto link
  const mailtoLink = `mailto:khatick.priyanshu2003@gmail.com?subject=Portfolio Contact from ${name}&body=${encodeURIComponent(message)}%0A%0AFrom: ${name}%0AEmail: ${email}`;

  window.location.href = mailtoLink;

  // Reset form
  contactForm.reset();

  // Show success message
  showNotification("Message prepared! Your email client will open shortly.");
});

function showNotification(message) {
  const notification = document.createElement("div");
  notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #6c63ff 0%, #00d9ff 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(108, 99, 255, 0.4);
        z-index: 10000;
        animation: slideIn 0.5s ease;
    `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOut 0.5s ease";
    setTimeout(() => notification.remove(), 500);
  }, 3000);
}

// Add notification animations
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ========== Parallax Effect for Stars ==========
document.addEventListener("mousemove", (e) => {
  const stars = document.querySelectorAll("#stars, #stars2, #stars3");
  const x = (e.clientX - window.innerWidth / 2) / 100;
  const y = (e.clientY - window.innerHeight / 2) / 100;

  stars.forEach((star, index) => {
    const speed = (index + 1) * 0.5;
    star.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
  });

  // Create cursor trail
  createCursorTrail(e.clientX, e.clientY);
});

// ========== Cursor Trail Effect - Smoke ==========
let lastTrailTime = 0;
function createCursorTrail(x, y) {
  const now = Date.now();
  if (now - lastTrailTime > 30) {
    // Create smoke every 30ms
    lastTrailTime = now;

    // Create multiple smoke particles for fuller effect
    for (let i = 0; i < 2; i++) {
      const trail = document.createElement("div");
      trail.className = "cursor-trail";

      // Random size for varied smoke
      const size = Math.random() * 15 + 10;
      trail.style.width = size + "px";
      trail.style.height = size + "px";

      // Offset from cursor (smoke comes from behind satellite)
      const offsetX = (Math.random() - 0.5) * 20;
      const offsetY = Math.random() * 10 + 5;

      trail.style.left = x + offsetX + "px";
      trail.style.top = y + offsetY + 15 + "px";

      document.body.appendChild(trail);
      setTimeout(() => trail.remove(), 1500);
    }
  }
}

// ========== Magnetic Button Effect ==========
document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate(0, 0)";
  });
});

// ========== Tilt Effect for Cards ==========
document
  .querySelectorAll(".project-card, .skill-category, .exp-card")
  .forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
      card.style.transition = "transform 0.5s ease";
    });
  });

// ========== Smooth Scroll for Anchor Links ==========
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ========== Dynamic Star Generation ==========
function createStars() {
  const starsContainer = document.getElementById("stars");

  for (let i = 0; i < 100; i++) {
    const star = document.createElement("div");
    star.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3}px;
            height: ${Math.random() * 3}px;
            background: white;
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: twinkle ${2 + Math.random() * 3}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
        `;
    starsContainer.appendChild(star);
  }
}

// Add twinkle animation
const twinkleStyle = document.createElement("style");
twinkleStyle.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0.3; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.2); }
    }
`;
document.head.appendChild(twinkleStyle);

// Initialize stars
createStars();

// ========== Planet Hover Effects ==========
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    const planet = card.querySelector(".project-planet");
    if (planet) {
      planet.style.transform = "scale(1.1) rotate(10deg)";
      planet.style.transition = "transform 0.3s ease";
    }
  });

  card.addEventListener("mouseleave", () => {
    const planet = card.querySelector(".project-planet");
    if (planet) {
      planet.style.transform = "scale(1) rotate(0deg)";
    }
  });
});

// ========== Skill Tag Hover Sound Effect (Visual) ==========
document.querySelectorAll(".skill-tag").forEach((tag) => {
  tag.addEventListener("mouseenter", () => {
    tag.style.boxShadow = "0 0 20px rgba(108, 99, 255, 0.6)";
  });

  tag.addEventListener("mouseleave", () => {
    tag.style.boxShadow = "none";
  });
});

// ========== Custom Astronaut Cursor ==========
const cursor = document.createElement("div");
cursor.className = "custom-cursor";
document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX - 14 + "px";
  cursor.style.top = e.clientY - 14 + "px";
});

document.addEventListener("mousedown", () => {
  cursor.classList.add("clicking");
});

document.addEventListener("mouseup", () => {
  cursor.classList.remove("clicking");
});

// Add hover effect on interactive elements
document
  .querySelectorAll("a, button, .btn, .skill-tag, .project-card, .nav-links a")
  .forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("hovering"));
    el.addEventListener("mouseleave", () =>
      cursor.classList.remove("hovering"),
    );
  });

// Hide cursor when leaving window
document.addEventListener("mouseleave", () => {
  cursor.style.opacity = "0";
});

document.addEventListener("mouseenter", () => {
  cursor.style.opacity = "1";
});

// ========== Initialize ==========
console.log("🚀 Portfolio loaded successfully!");
console.log("🌌 Welcome to Priyanshu's Digital Universe!");

// ========== Number Counter Animation ==========
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);

  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start);
    }
  }, 16);
}

// ========== Ripple Effect on Click ==========
document.addEventListener("click", (e) => {
  const ripple = document.createElement("div");
  ripple.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(108, 99, 255, 0.4), transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        left: ${e.clientX - 10}px;
        top: ${e.clientY - 10}px;
        animation: rippleEffect 0.6s ease-out forwards;
    `;
  document.body.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
});

// Add ripple animation
const rippleStyle = document.createElement("style");
rippleStyle.textContent = `
    @keyframes rippleEffect {
        from { transform: scale(1); opacity: 1; }
        to { transform: scale(20); opacity: 0; }
    }
`;
document.head.appendChild(rippleStyle);

// ========== Random Floating Particles ==========
function createFloatingParticle() {
  const particle = document.createElement("div");
  const size = Math.random() * 5 + 2;
  const duration = Math.random() * 10 + 10;

  particle.style.cssText = `
        position: fixed;
        width: ${size}px;
        height: ${size}px;
        background: rgba(0, 217, 255, ${Math.random() * 0.5 + 0.2});
        border-radius: 50%;
        pointer-events: none;
        z-index: 1;
        left: ${Math.random() * 100}vw;
        bottom: -20px;
        animation: floatUp ${duration}s linear forwards;
        box-shadow: 0 0 ${size * 2}px rgba(0, 217, 255, 0.5);
    `;

  document.body.appendChild(particle);
  setTimeout(() => particle.remove(), duration * 1000);
}

// Add float up animation
const floatUpStyle = document.createElement("style");
floatUpStyle.textContent = `
    @keyframes floatUp {
        0% { transform: translateY(0) rotate(0deg); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(-100vh) rotate(720deg); opacity: 0; }
    }
`;
document.head.appendChild(floatUpStyle);

// Create particles periodically
setInterval(createFloatingParticle, 2000);

// ========== Easter Egg: Konami Code ==========
const konamiCode = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];
let konamiIndex = 0;

document.addEventListener("keydown", (e) => {
  if (e.key === konamiCode[konamiIndex]) {
    konamiIndex++;
    if (konamiIndex === konamiCode.length) {
      activateEasterEgg();
      konamiIndex = 0;
    }
  } else {
    konamiIndex = 0;
  }
});

function activateEasterEgg() {
  // Create confetti explosion
  for (let i = 0; i < 100; i++) {
    createConfetti();
  }
  showNotification("🎉 Secret Unlocked! Welcome to the inner universe!");
}

function createConfetti() {
  const confetti = document.createElement("div");
  const colors = ["#6c63ff", "#00d9ff", "#ff6b6b", "#ffd93d", "#a855f7"];

  confetti.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        left: ${Math.random() * 100}vw;
        top: -10px;
        z-index: 100000;
        pointer-events: none;
        animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
        transform: rotate(${Math.random() * 360}deg);
    `;

  document.body.appendChild(confetti);
  setTimeout(() => confetti.remove(), 5000);
}

const confettiStyle = document.createElement("style");
confettiStyle.textContent = `
    @keyframes confettiFall {
        0% { transform: translateY(0) rotate(0deg); }
        100% { transform: translateY(100vh) rotate(720deg); }
    }
`;
document.head.appendChild(confettiStyle);
