/* ========================================
   GREAT ILLUSTRATED CLASSICS
   Premium Theme JavaScript
   ======================================== */

(function() {
  'use strict';

  /* ========================================
     ANIMATION ENGINE
     ======================================== */
  class AnimationEngine {
    constructor() {
      this.init();
    }

    init() {
      this.setupScrollAnimations();
      this.setupParallax();
      this.setupCounterAnimations();
      this.setupScrollProgress();
      this.animateHeroOnLoad();
    }

    setupScrollAnimations() {
      const observerOptions = {
        root: null,
        rootMargin: '0px 0px -15% 0px',
        threshold: [0, 0.1, 0.25]
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.1) {
            entry.target.classList.add('visible');

            // Stagger children if present
            const children = entry.target.querySelectorAll('[data-stagger]');
            children.forEach((child, index) => {
              setTimeout(() => {
                child.classList.add('visible');
              }, index * 100);
            });
          }
        });
      }, observerOptions);

      document.querySelectorAll('.animate-on-scroll, .animate-fade-up').forEach(el => {
        observer.observe(el);
      });
    }

    setupParallax() {
      const parallaxElements = document.querySelectorAll('[data-parallax]');
      if (parallaxElements.length === 0) return;

      let ticking = false;

      const updateParallax = () => {
        const scrollY = window.pageYOffset;

        parallaxElements.forEach(el => {
          const speed = parseFloat(el.dataset.parallax) || 0.5;
          const rect = el.getBoundingClientRect();
          const elementCenter = rect.top + rect.height / 2;
          const viewportCenter = window.innerHeight / 2;
          const offset = (elementCenter - viewportCenter) * speed;

          el.style.transform = `translateY(${offset}px)`;
        });

        ticking = false;
      };

      window.addEventListener('scroll', () => {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      }, { passive: true });
    }

    setupCounterAnimations() {
      const counters = document.querySelectorAll('[data-count]');

      const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      counters.forEach(counter => counterObserver.observe(counter));
    }

    animateCounter(element) {
      const target = parseInt(element.dataset.count);
      const duration = 2000;
      const start = performance.now();

      const easeOutQuart = t => 1 - Math.pow(1 - t, 4);

      const update = (currentTime) => {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutQuart(progress);
        const current = Math.floor(easedProgress * target);

        element.textContent = current.toLocaleString();

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          element.textContent = target.toLocaleString();
        }
      };

      requestAnimationFrame(update);
    }

    setupScrollProgress() {
      const progressBar = document.getElementById('scroll-progress');
      if (!progressBar) return;

      window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = scrollTop / docHeight;
        progressBar.style.transform = `scaleX(${scrollPercent})`;
      }, { passive: true });
    }

    animateHeroOnLoad() {
      setTimeout(() => {
        document.querySelectorAll('.hero .animate-fade-up').forEach((el, index) => {
          setTimeout(() => {
            el.classList.add('visible');
          }, index * 150);
        });
      }, 300);
    }
  }

  /* ========================================
     NAVIGATION
     ======================================== */
  class Navigation {
    constructor() {
      this.nav = document.getElementById('nav');
      this.mobileToggle = document.querySelector('[data-mobile-toggle]');
      this.mobileMenu = document.getElementById('mobile-menu');
      this.mobileClose = document.querySelector('[data-mobile-close]');
      this.searchToggle = document.querySelector('[data-search-toggle]');
      this.searchOverlay = document.getElementById('search-overlay');
      this.searchClose = document.querySelector('[data-search-close]');
      this.lastScrollY = 0;

      this.init();
    }

    init() {
      this.setupStickyNav();
      this.setupMobileMenu();
      this.setupSearch();
      this.setupMegaMenu();
    }

    setupStickyNav() {
      if (!this.nav) return;

      window.addEventListener('scroll', () => {
        const currentScrollY = window.pageYOffset;

        if (currentScrollY > 50) {
          this.nav.classList.add('scrolled');
        } else {
          this.nav.classList.remove('scrolled');
        }

        // Hide/show on scroll
        if (currentScrollY > this.lastScrollY && currentScrollY > 200) {
          this.nav.style.transform = 'translateY(-100%)';
        } else {
          this.nav.style.transform = 'translateY(0)';
        }

        this.lastScrollY = currentScrollY;
      }, { passive: true });
    }

    setupMobileMenu() {
      if (!this.mobileToggle || !this.mobileMenu) return;

      this.mobileToggle.addEventListener('click', () => {
        this.mobileMenu.classList.add('active');
        this.mobileMenu.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });

      if (this.mobileClose) {
        this.mobileClose.addEventListener('click', () => {
          this.closeMobileMenu();
        });
      }

      // Close on escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.mobileMenu.classList.contains('active')) {
          this.closeMobileMenu();
        }
      });

      // Mobile dropdowns
      document.querySelectorAll('[data-mobile-dropdown]').forEach(btn => {
        btn.addEventListener('click', () => {
          const parent = btn.parentElement;
          parent.classList.toggle('expanded');
        });
      });
    }

    closeMobileMenu() {
      this.mobileMenu.classList.remove('active');
      this.mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    setupSearch() {
      if (!this.searchToggle || !this.searchOverlay) return;

      this.searchToggle.addEventListener('click', () => {
        this.searchOverlay.classList.add('active');
        this.searchOverlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        const input = this.searchOverlay.querySelector('input');
        if (input) {
          setTimeout(() => input.focus(), 100);
        }
      });

      if (this.searchClose) {
        this.searchClose.addEventListener('click', () => {
          this.closeSearch();
        });
      }

      // Close on escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.searchOverlay.classList.contains('active')) {
          this.closeSearch();
        }
      });
    }

    closeSearch() {
      this.searchOverlay.classList.remove('active');
      this.searchOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    setupMegaMenu() {
      document.querySelectorAll('.nav__item--has-dropdown').forEach(item => {
        const button = item.querySelector('.nav__link--dropdown');
        const megaMenu = item.querySelector('.mega-menu');

        if (!button || !megaMenu) return;

        button.addEventListener('mouseenter', () => {
          button.setAttribute('aria-expanded', 'true');
        });

        item.addEventListener('mouseleave', () => {
          button.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  /* ========================================
     CART
     ======================================== */
  class Cart {
    constructor() {
      this.cartToggle = document.querySelector('[data-cart-toggle]');
      this.cartDrawer = document.getElementById('cart-drawer');
      this.cartCount = document.querySelectorAll('[data-cart-count]');

      this.init();
    }

    init() {
      this.setupCartToggle();
      this.setupQuickAdd();
    }

    setupCartToggle() {
      if (!this.cartToggle) return;

      this.cartToggle.addEventListener('click', () => {
        // If cart drawer exists, open it
        if (this.cartDrawer) {
          this.cartDrawer.classList.add('active');
          document.body.style.overflow = 'hidden';
        } else {
          // Otherwise redirect to cart page
          window.location.href = window.theme?.routes?.cart || '/cart';
        }
      });
    }

    setupQuickAdd() {
      document.querySelectorAll('[data-quick-add]').forEach(btn => {
        btn.addEventListener('click', async (e) => {
          e.preventDefault();
          e.stopPropagation();

          const variantId = btn.dataset.variantId;
          if (!variantId) return;

          const originalContent = btn.innerHTML;
          btn.innerHTML = '<span>Adding...</span>';
          btn.disabled = true;

          try {
            await this.addToCart(variantId);
            btn.innerHTML = '<span>Added!</span>';
            btn.style.background = 'var(--color-success)';
            btn.style.color = 'white';

            setTimeout(() => {
              btn.innerHTML = originalContent;
              btn.style.background = '';
              btn.style.color = '';
              btn.disabled = false;
            }, 1500);

            this.updateCartCount();
          } catch (error) {
            console.error('Error adding to cart:', error);
            btn.innerHTML = '<span>Error</span>';
            setTimeout(() => {
              btn.innerHTML = originalContent;
              btn.disabled = false;
            }, 1500);
          }
        });
      });
    }

    async addToCart(variantId, quantity = 1) {
      const response = await fetch(window.theme?.routes?.cartAdd || '/cart/add.js', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          id: variantId,
          quantity: quantity
        })
      });

      if (!response.ok) {
        throw new Error('Failed to add to cart');
      }

      return response.json();
    }

    async updateCartCount() {
      try {
        const response = await fetch('/cart.js');
        const cart = await response.json();

        this.cartCount.forEach(el => {
          el.textContent = cart.item_count;

          // Animate count update
          el.style.transform = 'scale(1.3)';
          setTimeout(() => {
            el.style.transform = 'scale(1)';
          }, 200);
        });
      } catch (error) {
        console.error('Error updating cart count:', error);
      }
    }
  }

  /* ========================================
     PRODUCT FILTER
     ======================================== */
  class ProductFilter {
    constructor() {
      this.filterButtons = document.querySelectorAll('.product-tab');
      this.products = document.querySelectorAll('.product-card');

      if (this.filterButtons.length > 0) {
        this.init();
      }
    }

    init() {
      this.filterButtons.forEach(btn => {
        btn.addEventListener('click', () => this.handleFilter(btn));
      });
    }

    handleFilter(btn) {
      const filter = btn.dataset.filter;

      // Update active button
      this.filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Filter products
      this.products.forEach(product => {
        const category = product.dataset.category;
        const shouldShow = filter === 'all' || category === filter;

        if (shouldShow) {
          product.style.display = '';
          setTimeout(() => {
            product.style.opacity = '1';
            product.style.transform = 'translateY(0)';
          }, 50);
        } else {
          product.style.opacity = '0';
          product.style.transform = 'translateY(20px)';
          setTimeout(() => {
            product.style.display = 'none';
          }, 300);
        }
      });
    }
  }

  /* ========================================
     BACK TO TOP
     ======================================== */
  class BackToTop {
    constructor() {
      this.button = document.querySelector('[data-back-to-top]');
      if (this.button) {
        this.init();
      }
    }

    init() {
      window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
          this.button.classList.add('visible');
        } else {
          this.button.classList.remove('visible');
        }
      }, { passive: true });

      this.button.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }
  }

  /* ========================================
     SMOOTH SCROLL
     ======================================== */
  class SmoothScroll {
    constructor() {
      this.init();
    }

    init() {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
          const href = anchor.getAttribute('href');
          if (href === '#') return;

          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            const offset = 80; // Nav height
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;

            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          }
        });
      });
    }
  }

  /* ========================================
     3D TILT EFFECT
     ======================================== */
  class TiltEffect {
    constructor() {
      this.cards = document.querySelectorAll('.product-card');
      if (this.cards.length > 0 && !this.isTouchDevice()) {
        this.init();
      }
    }

    isTouchDevice() {
      return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    }

    init() {
      this.cards.forEach(card => {
        card.addEventListener('mousemove', (e) => this.handleTilt(e, card));
        card.addEventListener('mouseleave', () => this.resetTilt(card));
      });
    }

    handleTilt(e, element) {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 15;
      const rotateY = (centerX - x) / 15;

      element.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-8px)
        scale(1.02)
      `;
    }

    resetTilt(element) {
      element.style.transform = '';
    }
  }

  /* ========================================
     CUSTOM CURSOR
     ======================================== */
  class CustomCursor {
    constructor() {
      this.cursor = document.getElementById('cursor');
      if (this.cursor && !this.isTouchDevice()) {
        this.init();
      }
    }

    isTouchDevice() {
      return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    }

    init() {
      const dot = this.cursor.querySelector('.cursor-dot');
      const ring = this.cursor.querySelector('.cursor-ring');

      let mouseX = 0, mouseY = 0;
      let dotX = 0, dotY = 0;
      let ringX = 0, ringY = 0;

      document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
      });

      const animate = () => {
        // Dot follows cursor exactly
        dotX = mouseX;
        dotY = mouseY;

        // Ring follows with lag
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;

        if (dot) {
          dot.style.left = `${dotX}px`;
          dot.style.top = `${dotY}px`;
        }

        if (ring) {
          ring.style.left = `${ringX}px`;
          ring.style.top = `${ringY}px`;
        }

        requestAnimationFrame(animate);
      };

      animate();

      // Hover effects
      const hoverElements = document.querySelectorAll('a, button, .product-card');
      hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
          this.cursor.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
          this.cursor.classList.remove('hover');
        });
      });
    }
  }

  /* ========================================
     NEWSLETTER
     ======================================== */
  class Newsletter {
    constructor() {
      this.forms = document.querySelectorAll('.newsletter__form');
      if (this.forms.length > 0) {
        this.init();
      }
    }

    init() {
      this.forms.forEach(form => {
        form.addEventListener('submit', (e) => this.handleSubmit(e, form));
      });
    }

    handleSubmit(e, form) {
      // Form will submit naturally to Shopify
      // This just handles the loading state
      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        btn.innerHTML = '<span>Subscribing...</span>';
        btn.disabled = true;
      }
    }
  }

  /* ========================================
     INITIALIZE
     ======================================== */
  document.addEventListener('DOMContentLoaded', () => {
    new AnimationEngine();
    new Navigation();
    new Cart();
    new ProductFilter();
    new BackToTop();
    new SmoothScroll();
    new TiltEffect();
    new Newsletter();

    // Only init custom cursor if enabled in settings
    if (document.body.dataset.customCursor === 'true') {
      new CustomCursor();
    }

    console.log('Great Illustrated Classics Theme Initialized');
  });

  /* ========================================
     GLOBAL API
     ======================================== */
  window.GICTheme = {
    refresh: () => {
      new AnimationEngine();
    },
    cart: {
      add: async (variantId, quantity) => {
        const cart = new Cart();
        await cart.addToCart(variantId, quantity);
        await cart.updateCartCount();
      }
    }
  };

})();
