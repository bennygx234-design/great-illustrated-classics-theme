/**
 * Great Illustrated Classics - Animation Library
 * Handles scroll animations, page transitions, and interactive effects
 */

(function() {
  'use strict';

  // Scroll Progress Bar
  const scrollProgress = document.getElementById('scroll-progress');
  if (scrollProgress) {
    window.addEventListener('scroll', function() {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = (scrollTop / scrollHeight) * 100;
      scrollProgress.style.width = progress + '%';
    });
  }

  // Page Transition
  const pageTransition = document.getElementById('page-transition');
  if (pageTransition) {
    window.addEventListener('load', function() {
      setTimeout(function() {
        pageTransition.classList.add('is-hidden');
      }, 300);
    });

    // Handle internal links
    document.querySelectorAll('a[href^="/"]').forEach(function(link) {
      link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href && !href.includes('#') && !this.hasAttribute('target')) {
          e.preventDefault();
          pageTransition.classList.remove('is-hidden');
          setTimeout(function() {
            window.location.href = href;
          }, 300);
        }
      });
    });
  }

  // Custom Cursor
  const cursor = document.getElementById('cursor');
  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    const cursorDot = cursor.querySelector('.cursor-dot');
    const cursorRing = cursor.querySelector('.cursor-ring');

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', function(e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorDot) {
        cursorDot.style.transform = 'translate(' + mouseX + 'px, ' + mouseY + 'px)';
      }
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      if (cursorRing) {
        cursorRing.style.transform = 'translate(' + ringX + 'px, ' + ringY + 'px)';
      }
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Cursor hover effects
    document.querySelectorAll('a, button, [data-cursor-hover]').forEach(function(el) {
      el.addEventListener('mouseenter', function() {
        cursor.classList.add('is-hovering');
      });
      el.addEventListener('mouseleave', function() {
        cursor.classList.remove('is-hovering');
      });
    });
  }

  // Intersection Observer for scroll animations
  const animatedElements = document.querySelectorAll('[data-animate]');
  if (animatedElements.length > 0) {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(function(el) {
      observer.observe(el);
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  // Parallax effect
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  if (parallaxElements.length > 0) {
    window.addEventListener('scroll', function() {
      const scrolled = window.pageYOffset;
      parallaxElements.forEach(function(el) {
        const speed = parseFloat(el.dataset.parallax) || 0.5;
        const offset = scrolled * speed;
        el.style.transform = 'translateY(' + offset + 'px)';
      });
    });
  }
})();
