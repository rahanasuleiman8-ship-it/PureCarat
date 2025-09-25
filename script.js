// ================================
// Set current year dynamically
// ================================
const yearEl = document.querySelector(".year");
const currentYear = new Date().getFullYear();
if (yearEl) {
  yearEl.textContent = currentYear;
}

// ================================
// Mobile navigation toggle
// ================================
const btnNavEl = document.querySelector(".btn-mobile-nav");
const headerEl = document.querySelector(".header");

if (btnNavEl && headerEl) {
  btnNavEl.addEventListener("click", function () {
    headerEl.classList.toggle("nav-open");
  });
}

// ================================
// Smooth scrolling animation
// ================================
const allLinks = document.querySelectorAll("a:link");

allLinks.forEach(function (link) {
  link.addEventListener("click", function (e) {
    const href = link.getAttribute("href");

    if (href.startsWith("http") || href.startsWith("mailto")) return;

    e.preventDefault();

    // Scroll to top
    if (href === "#") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }

    // Scroll to sections
    if (href !== "#" && href.startsWith("#")) {
      const sectionEl = document.querySelector(href);
      if (sectionEl) sectionEl.scrollIntoView({ behavior: "smooth" });
    }

    // Close mobile nav after clicking a link
    if (link.classList.contains("nav--list-item")) {
      headerEl.classList.remove("nav-open");
    }
  });
});

// ================================
// Sticky navigation using Intersection Observer
// ================================
const heroEl = document.querySelector(".hero-section");

if (heroEl) {
  const obs = new IntersectionObserver(
    function (entries) {
      const ent = entries[0];
      if (!ent.isIntersecting) {
        document.body.classList.add("sticky");
      } else {
        document.body.classList.remove("sticky");
      }
    },
    {
      root: null, // viewport
      threshold: 0,
      rootMargin: "-80px", // adjust to your header height (8rem = 80px)
    }
  );

  obs.observe(heroEl);
}

// ================================
// Scroll animations
// ================================
const scrollElements = document.querySelectorAll(
  ".collections--item, .products--item, .review, .feature--icon, .pricing--plan"
);

const elementInView = (el, offset = 0) => {
  const elementTop = el.getBoundingClientRect().top;
  return elementTop <= window.innerHeight - offset;
};

const displayScrollElement = (el) => el.classList.add("scrolled");
const hideScrollElement = (el) => el.classList.remove("scrolled");

const handleScrollAnimation = () => {
  scrollElements.forEach((el) => {
    if (elementInView(el, 100)) {
      displayScrollElement(el);
    } else {
      hideScrollElement(el);
    }
  });
};

window.addEventListener("scroll", handleScrollAnimation);

// ================================
// Back to top button
// ================================
const backToTopBtn = document.getElementById("backToTop");

if (backToTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const cartCount = document.getElementById("cart-count");
  let cartItems = 0;

  // Grab all "Add to Cart" buttons
  const addToCartButtons = document.querySelectorAll(".products--btn");

  addToCartButtons.forEach((btn) => {
    if (btn.textContent.trim().toLowerCase() === "add to cart") {
      btn.addEventListener("click", (e) => {
        e.preventDefault();

        // Increase cart count
        cartItems++;
        cartCount.textContent = cartItems;

        // Optional: add a little animation to cart icon
        cartCount.classList.add("bump");
        setTimeout(() => cartCount.classList.remove("bump"), 300);
      });
    }
  });
});
