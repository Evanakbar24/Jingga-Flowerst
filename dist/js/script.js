// ==========================================
// JINGGA FLOWERST - VANILLA JAVASCRIPT
// ==========================================

// State Management
let state = {
  cartItems: [], // Array untuk menyimpan item di cart
  cartCount: 0,
  mobileMenuOpen: false,
  currentTestimonial: 0,
  currentGalleryImage: 0,
  galleryModalOpen: false,
  cartModalOpen: false,
};

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Show notification
function showNotification(message, type = "success") {
  const notification = document.getElementById("notification");
  const notificationText = document.getElementById("notificationText");
  const notificationIcon = document.getElementById("notificationIcon");

  if (!notification) {
    createNotificationElement();
    return showNotification(message, type);
  }

  notificationText.textContent = message;

  if (type === "success") {
    notification.className = "fixed top-24 right-6 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 transform transition-transform duration-300";
    notificationIcon.textContent = "✓";
  } else {
    notification.className = "fixed top-24 right-6 bg-red-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 transform transition-transform duration-300";
    notificationIcon.textContent = "✗";
  }

  notification.style.transform = "translateX(0)";

  setTimeout(() => {
    notification.style.transform = "translateX(150%)";
  }, 3000);
}

// Create notification element if not exists
function createNotificationElement() {
  const notification = document.createElement("div");
  notification.id = "notification";
  notification.className = "fixed top-24 right-6 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300";
  notification.innerHTML = `
    <p class="font-semibold"><span id="notificationIcon">✓</span> <span id="notificationType">Success!</span></p>
    <p id="notificationText" class="text-sm">Action completed</p>
  `;
  document.body.appendChild(notification);
}

// Debounce function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ==========================================
// NAVIGATION FUNCTIONS
// ==========================================

// Active navigation highlighting
function updateActiveNav() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (window.pageYOffset >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("text-[#F075AE]", "font-semibold");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("text-[#F075AE]", "font-semibold");
    }
  });
}

// Smooth scroll to section
function smoothScrollTo(targetId) {
  const target = document.querySelector(targetId);
  if (target) {
    const offsetTop = target.offsetTop - 80; // Account for fixed header
    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    });
  }
}

// ==========================================
// MOBILE MENU
// ==========================================

function initMobileMenu() {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const closeMobileMenu = document.getElementById("closeMobileMenu");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  if (!mobileMenuBtn || !mobileMenu) {
    // Create mobile menu if not exists
    createMobileMenu();
    return;
  }

  mobileMenuBtn.addEventListener("click", () => {
    state.mobileMenuOpen = true;
    mobileMenu.classList.add("active");
  });

  closeMobileMenu.addEventListener("click", () => {
    state.mobileMenuOpen = false;
    mobileMenu.classList.remove("active");
  });

  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      state.mobileMenuOpen = false;
      mobileMenu.classList.remove("active");
    });
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (state.mobileMenuOpen && !mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      state.mobileMenuOpen = false;
      mobileMenu.classList.remove("active");
    }
  });
}
// Toggle Mobile Menu
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");

mobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// Close mobile menu when clicking on a link
const mobileLinks = mobileMenu.querySelectorAll("a");
mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });
});

// ==========================================
// SHOPPING CART
// ==========================================

function initCart() {
  const cartBtn = document.getElementById("cartBtn");
  const cartBadge = createCartBadge();

  if (cartBtn && !cartBtn.querySelector(".cart-badge")) {
    cartBtn.appendChild(cartBadge);
  }

  // Cart button click - open modal
  if (cartBtn) {
    cartBtn.addEventListener("click", (e) => {
      e.preventDefault();
      openCartModal();
    });
  }

  // Add event listeners to all "Add to Cart" buttons
  const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
  addToCartButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      addToCart(index);
    });
  });

  // Create cart modal
  createCartModal();
}

function createCartBadge() {
  const badge = document.createElement("span");
  badge.className = "cart-badge absolute -top-1 -right-1 bg-[#F075AE] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold hidden";
  badge.textContent = "0";
  return badge;
}

function addToCart(flowerIndex) {
  // Data bunga
  const flowers = [
    { name: "Azure Serenity", price: 250.0, image: "assests/collection/1.webp" },
    { name: "Blush Harmony", price: 195.0, image: "assests/collection/2.webp" },
    { name: "Blue Promise", price: 230.0, image: "assests/collection/3.webp" },
    { name: "Soft Grace", price: 145.0, image: "assests/collection/4.webp" },
    { name: "Golden Bloom", price: 300.0, image: "assests/collection/5.webp" },
    { name: "Tulip Dreams", price: 280.0, image: "assests/collection/6.webp" },
    { name: "Sunny Wishes", price: 175.0, image: "assests/collection/7.webp" },
    { name: "Blush Harmony", price: 150.0, image: "assests/collection/8.webp" },
    { name: "Pure Delight", price: 235.0, image: "assests/collection/9.webp" },
  ];

  const flower = flowers[flowerIndex];

  // Cek apakah item sudah ada di cart
  const existingItem = state.cartItems.find((item) => item.name === flower.name);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    state.cartItems.push({
      ...flower,
      quantity: 1,
    });
  }

  state.cartCount++;
  updateCartBadge();
  updateCartModal();
  showNotification(`${flower.name} added to cart!`, "success");
}

function updateCartBadge() {
  const badge = document.querySelector(".cart-badge");
  if (badge) {
    badge.textContent = state.cartCount;
    badge.classList.remove("hidden");

    // Bounce animation
    badge.style.animation = "none";
    setTimeout(() => {
      badge.style.animation = "bounce 0.3s ease";
    }, 10);
  }
}

function createCartModal() {
  const modal = document.createElement("div");
  modal.id = "cartModal";
  modal.className = "fixed inset-0 bg-black bg-opacity-50 z-50 hidden items-center justify-center";
  modal.innerHTML = `
    <div class="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
      <!-- Header -->
      <div class="flex items-center justify-between p-6 border-b">
        <h3 class="text-2xl font-bold text-indigo-950">Shopping Cart</h3>
        <button id="closeCartModal" class="text-gray-500 hover:text-[#F075AE] transition">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
      
      <!-- Cart Items -->
      <div id="cartItemsContainer" class="flex-1 overflow-y-auto p-6">
        <!-- Items will be inserted here -->
      </div>
      
      <!-- Footer -->
      <div class="border-t p-6">
        <div class="flex justify-between items-center mb-4">
          <span class="text-lg font-semibold text-indigo-950">Total:</span>
          <span id="cartTotal" class="text-2xl font-bold text-[#F075AE]">$0.00</span>
        </div>
        <div class="flex gap-3">
          <button id="clearCart" class="flex-1 bg-gray-200 text-gray-700 py-3 px-6 rounded-xl hover:bg-gray-300 transition font-semibold">
            Clear Cart
          </button>
          <button class="flex-1 bg-[#F075AE] text-white py-3 px-6 rounded-xl hover:bg-[#A3004F] transition font-semibold">
            Checkout
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // Event listeners
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeCartModal();
    }
  });

  document.getElementById("closeCartModal").addEventListener("click", closeCartModal);
  document.getElementById("clearCart").addEventListener("click", clearCart);
}

function openCartModal() {
  const modal = document.getElementById("cartModal");
  if (modal) {
    updateCartModal();
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    state.cartModalOpen = true;
    document.body.style.overflow = "hidden";
  }
}

function closeCartModal() {
  const modal = document.getElementById("cartModal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    state.cartModalOpen = false;
    document.body.style.overflow = "auto";
  }
}

function updateCartModal() {
  const container = document.getElementById("cartItemsContainer");
  const totalElement = document.getElementById("cartTotal");

  if (!container) return;

  if (state.cartItems.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12">
        <svg class="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
        </svg>
        <p class="text-gray-500 text-lg">Your cart is empty</p>
        <p class="text-gray-400 text-sm mt-2">Add some beautiful flowers to get started!</p>
      </div>
    `;
    totalElement.textContent = "$0.00";
    return;
  }

  let total = 0;

  container.innerHTML = state.cartItems
    .map((item, index) => {
      const itemTotal = item.price * item.quantity;
      total += itemTotal;

      return `
      <div class="flex items-center gap-4 mb-4 p-4 bg-gray-50 rounded-xl">
        <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg" />
        <div class="flex-1">
          <h4 class="font-bold text-indigo-950">${item.name}</h4>
          <p class="text-sm text-gray-500">${item.price.toFixed(2)} each</p>
        </div>
        <div class="flex items-center gap-3">
          <button class="decrease-qty w-8 h-8 flex items-center justify-center bg-white rounded-full hover:bg-gray-200 transition" data-index="${index}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/>
            </svg>
          </button>
          <span class="font-semibold text-indigo-950 w-8 text-center">${item.quantity}</span>
          <button class="increase-qty w-8 h-8 flex items-center justify-center bg-white rounded-full hover:bg-gray-200 transition" data-index="${index}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
            </svg>
          </button>
        </div>
        <div class="text-right">
          <p class="font-bold text-[#F075AE]">${itemTotal.toFixed(2)}</p>
          <button class="remove-item text-xs text-red-500 hover:text-red-700 transition" data-index="${index}">Remove</button>
        </div>
      </div>
    `;
    })
    .join("");

  totalElement.textContent = `${total.toFixed(2)}`;

  // Add event listeners for quantity buttons
  container.querySelectorAll(".increase-qty").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const index = parseInt(e.currentTarget.dataset.index);
      increaseQuantity(index);
    });
  });

  container.querySelectorAll(".decrease-qty").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const index = parseInt(e.currentTarget.dataset.index);
      decreaseQuantity(index);
    });
  });

  container.querySelectorAll(".remove-item").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const index = parseInt(e.currentTarget.dataset.index);
      removeItem(index);
    });
  });
}

function increaseQuantity(index) {
  state.cartItems[index].quantity++;
  state.cartCount++;
  updateCartBadge();
  updateCartModal();
}

function decreaseQuantity(index) {
  if (state.cartItems[index].quantity > 1) {
    state.cartItems[index].quantity--;
    state.cartCount--;
    updateCartBadge();
    updateCartModal();
  } else {
    removeItem(index);
  }
}

function removeItem(index) {
  const item = state.cartItems[index];
  state.cartCount -= item.quantity;
  state.cartItems.splice(index, 1);

  updateCartBadge();
  updateCartModal();
  showNotification("Item removed from cart", "success");

  if (state.cartItems.length === 0) {
    const badge = document.querySelector(".cart-badge");
    if (badge) {
      badge.classList.add("hidden");
    }
  }
}

function clearCart() {
  if (state.cartItems.length === 0) return;

  if (confirm("Are you sure you want to clear your cart?")) {
    state.cartItems = [];
    state.cartCount = 0;
    updateCartBadge();
    updateCartModal();
    showNotification("Cart cleared", "success");

    const badge = document.querySelector(".cart-badge");
    if (badge) {
      badge.classList.add("hidden");
    }
  }
}

// ==========================================
// BACK TO TOP BUTTON
// ==========================================

function initBackToTop() {
  const backToTopBtn = createBackToTopButton();
  document.body.appendChild(backToTopBtn);

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

function createBackToTopButton() {
  const btn = document.createElement("button");
  btn.id = "backToTop";
  btn.className = "fixed bottom-8 right-8 bg-[#F075AE] text-white p-4 rounded-full shadow-lg hover:bg-[#A3004F] transition opacity-0 pointer-events-none z-40";
  btn.innerHTML = `
    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
    </svg>
  `;
  return btn;
}

function handleBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  if (window.pageYOffset > 300) {
    btn.style.opacity = "1";
    btn.style.pointerEvents = "auto";
  } else {
    btn.style.opacity = "0";
    btn.style.pointerEvents = "none";
  }
}

// ==========================================
// GALLERY MODAL
// ==========================================

function initGallery() {
  const galleryItems = document.querySelectorAll(".gallery-image-item");
  const modal = createGalleryModal();
  document.body.appendChild(modal);

  galleryItems.forEach((item, index) => {
    const img = item.querySelector("img");
    const viewBtn = item.querySelector(".view-detail-btn");

    if (img) {
      // Click on image
      img.addEventListener("click", (e) => {
        openGalleryModal(img.src, index);
      });

      // Click on "View Details" button
      if (viewBtn) {
        viewBtn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          openGalleryModal(img.src, index);
        });
      }
    }
  });
}

function createGalleryModal() {
  const modal = document.createElement("div");
  modal.id = "galleryModal";
  modal.className = "fixed inset-0 bg-black bg-opacity-90 z-50 hidden items-center justify-center";
  modal.innerHTML = `
    <button id="closeGalleryModal" class="absolute top-6 right-6 text-white text-4xl hover:text-[#F075AE] transition">&times;</button>
    <img id="galleryModalImage" src="" alt="Gallery Image" class="max-w-[90%] max-h-[90vh] object-contain">
    <button id="prevGalleryImage" class="absolute left-6 top-1/2 -translate-y-1/2 text-white text-4xl hover:text-[#F075AE] transition">‹</button>
    <button id="nextGalleryImage" class="absolute right-6 top-1/2 -translate-y-1/2 text-white text-4xl hover:text-[#F075AE] transition">›</button>
  `;

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeGalleryModal();
    }
  });

  modal.querySelector("#closeGalleryModal").addEventListener("click", closeGalleryModal);
  modal.querySelector("#prevGalleryImage").addEventListener("click", showPrevGalleryImage);
  modal.querySelector("#nextGalleryImage").addEventListener("click", showNextGalleryImage);

  return modal;
}

function openGalleryModal(imageSrc, index) {
  const modal = document.getElementById("galleryModal");
  const img = document.getElementById("galleryModalImage");

  if (modal && img) {
    state.currentGalleryImage = index;
    img.src = imageSrc;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    state.galleryModalOpen = true;
    document.body.style.overflow = "hidden";
  }
}

function closeGalleryModal() {
  const modal = document.getElementById("galleryModal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    state.galleryModalOpen = false;
    document.body.style.overflow = "auto";
  }
}

function showPrevGalleryImage() {
  const galleryItems = document.querySelectorAll(".gallery-image-item img");
  if (galleryItems.length === 0) return;

  state.currentGalleryImage = (state.currentGalleryImage - 1 + galleryItems.length) % galleryItems.length;
  const img = document.getElementById("galleryModalImage");
  if (img) {
    img.src = galleryItems[state.currentGalleryImage].src;
  }
}

function showNextGalleryImage() {
  const galleryItems = document.querySelectorAll(".gallery-image-item img");
  if (galleryItems.length === 0) return;

  state.currentGalleryImage = (state.currentGalleryImage + 1) % galleryItems.length;
  const img = document.getElementById("galleryModalImage");
  if (img) {
    img.src = galleryItems[state.currentGalleryImage].src;
  }
}

// ==========================================
// FORM HANDLING
// ==========================================

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector('input[name="name"]').value;
    const email = form.querySelector('input[name="email"]').value;
    const phone = form.querySelector('input[name="phone"]').value;
    const message = form.querySelector('textarea[name="message"]').value;

    // Validation
    if (!name || !email || !message) {
      showNotification("Please fill in all required fields!", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showNotification("Please enter a valid email address!", "error");
      return;
    }

    // Simulate form submission
    showNotification("Message sent successfully! We will contact you soon.", "success");
    form.reset();
  });
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// ==========================================
// SCROLL ANIMATIONS (complementing AOS)
// ==========================================

function handleScrollAnimations() {
  const elements = document.querySelectorAll(".fade-in");

  elements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight - 100;

    if (isVisible) {
      el.classList.add("show");
    }
  });
}

// ==========================================
// KEYBOARD NAVIGATION
// ==========================================

function initKeyboardNavigation() {
  document.addEventListener("keydown", (e) => {
    // ESC to close modals
    if (e.key === "Escape") {
      if (state.galleryModalOpen) {
        closeGalleryModal();
      }
      if (state.cartModalOpen) {
        closeCartModal();
      }
      if (state.mobileMenuOpen) {
        const mobileMenu = document.getElementById("mobileMenu");
        if (mobileMenu) {
          mobileMenu.classList.remove("active");
          state.mobileMenuOpen = false;
        }
      }
    }

    // Arrow keys for gallery navigation
    if (state.galleryModalOpen) {
      if (e.key === "ArrowLeft") {
        showPrevGalleryImage();
      } else if (e.key === "ArrowRight") {
        showNextGalleryImage();
      }
    }
  });
}

// ==========================================
// SCROLL EVENT HANDLER
// ==========================================

const handleScroll = debounce(() => {
  updateActiveNav();
  handleBackToTop();
  handleScrollAnimations();
}, 10);

// ==========================================
// SMOOTH SCROLL FOR ALL ANCHOR LINKS
// ==========================================

function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");

      if (href === "#" || !href) return;

      e.preventDefault();
      smoothScrollTo(href);
    });
  });
}

// ==========================================
// ANIMATIONS
// ==========================================

// Add CSS for animations
function addCustomStyles() {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes bounce {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.2); }
    }
    
    .fade-in {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .fade-in.show {
      opacity: 1;
      transform: translateY(0);
    }
    
    .mobile-menu {
      transform: translateX(100%);
      transition: transform 0.3s ease;
    }
    
    .mobile-menu.active {
      transform: translateX(0);
    }
  `;
  document.head.appendChild(style);
}

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================

// Lazy load images
function initLazyLoading() {
  const images = document.querySelectorAll("img[data-src]");

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
        observer.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
}

// ==========================================
// INITIALIZATION
// ==========================================

function init() {
  console.log("🌸 Jingga Flowerst - Initializing...");

  // Add custom styles
  addCustomStyles();

  // Create notification element
  createNotificationElement();

  // Initialize features
  initSmoothScroll();
  initMobileMenu();
  initCart();
  initBackToTop();
  initGallery();
  initContactForm();
  initKeyboardNavigation();
  initLazyLoading();

  // Initial calls
  updateActiveNav();
  handleScrollAnimations();

  // Event listeners
  window.addEventListener("scroll", handleScroll);

  console.log("✅ Jingga Flowerst - Ready!");
}

// Wait for DOM to be ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

// ==========================================
// EXPORT (for module usage)
// ==========================================

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    showNotification,
    addToCart,
    openGalleryModal,
    closeGalleryModal,
  };
}
