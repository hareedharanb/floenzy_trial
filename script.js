(function () {
  'use strict';

  // Critical fix: Ensure mobile scrolling works
  // Remove any potential scroll blocking on mobile devices
  if (window.innerWidth <= 768 || ('ontouchstart' in window)) {
    // Ensure body and html allow scrolling
    document.documentElement.style.overflowY = 'scroll';
    document.documentElement.style.webkitOverflowScrolling = 'touch';
    document.body.style.overflowY = 'scroll';
    document.body.style.webkitOverflowScrolling = 'touch';
    document.body.style.touchAction = 'pan-y';
    
    // Prevent any element from blocking touch events
    document.addEventListener('touchmove', function(e) {
      // Allow default scroll behavior
    }, { passive: true });
    
    // Ensure scrolling is enabled after page load
    window.addEventListener('load', function() {
      document.documentElement.style.overflowY = 'scroll';
      document.body.style.overflowY = 'scroll';
    });
  }

  // Page enter transition for product page
  var productPageMain = document.querySelector('.product-page-main');
  if (productPageMain) {
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      productPageMain.classList.add('page-loaded');
    } else {
      // Trigger page enter animation after a brief delay
      setTimeout(function () {
        productPageMain.classList.add('page-loaded');
      }, 50);
    }
  }

  // Page enter transition for our story page
  var ourstoryPageMain = document.querySelector('.ourstory-page-main');
  if (ourstoryPageMain) {
    var prefersReducedMotionOurstory = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotionOurstory) {
      ourstoryPageMain.classList.add('page-loaded');
    } else {
      // Trigger page enter animation after a brief delay
      setTimeout(function () {
        ourstoryPageMain.classList.add('page-loaded');
      }, 50);
    }
  }

  // Page enter transition for about us page
  var aboutusPageMain = document.querySelector('.aboutus-page-main');
  if (aboutusPageMain) {
    var prefersReducedMotionAboutus = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotionAboutus) {
      aboutusPageMain.classList.add('page-loaded');
    } else {
      // Trigger page enter animation after a brief delay
      setTimeout(function () {
        aboutusPageMain.classList.add('page-loaded');
      }, 50);
    }
  }

  // Hero video: autoplay + loop on all browsers including Safari (muted + playsinline required)
  var heroVideo = document.querySelector('.hero-video');
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.loop = true;
    heroVideo.preload = 'auto';
    heroVideo.setAttribute('playsinline', '');
    heroVideo.setAttribute('webkit-playsinline', '');
    heroVideo.setAttribute('autoplay', '');
    heroVideo.setAttribute('muted', '');
    function playHeroVideo() {
      var p = heroVideo.play();
      if (p && p.catch) {
        p.catch(function () {});
      }
    }
    function tryPlayWhenReady() {
      playHeroVideo();
    }
    heroVideo.addEventListener('loadeddata', tryPlayWhenReady, { once: true });
    heroVideo.addEventListener('canplay', tryPlayWhenReady, { once: true });
    playHeroVideo();
    heroVideo.addEventListener('ended', function () {
      heroVideo.currentTime = 0;
      playHeroVideo();
    });
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', playHeroVideo);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        playHeroVideo();
      }
    });
    document.addEventListener('touchstart', function safariPlay() {
      playHeroVideo();
      document.removeEventListener('touchstart', safariPlay);
    }, { once: true, passive: true });
  }

  // Mobile nav toggle
  var navToggle = document.querySelector('.nav-toggle');
  var navInner = document.querySelector('.nav-inner');
  if (navToggle && navInner) {
    navToggle.addEventListener('click', function () {
      navInner.classList.toggle('nav-open');
      navToggle.setAttribute('aria-label', navInner.classList.contains('nav-open') ? 'Close menu' : 'Open menu');
    });
  }

  // Contact form: send email and show success
  var contactForm = document.getElementById('contact-form');
  var formSuccess = document.getElementById('form-success');
  if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      
      // Get form values
      var name = document.getElementById('contact-name').value;
      var email = document.getElementById('contact-email').value;
      var subject = document.getElementById('contact-subject').value;
      var message = document.getElementById('contact-message').value;
      
      // Format subject options for display
      var subjectLabels = {
        'order-support': 'Order Support',
        'warranty': 'Warranty',
        'wholesale': 'Wholesale',
        'general-enquiry': 'General Enquiry'
      };
      var subjectLabel = subjectLabels[subject] || subject;
      
      // Construct email body
      var emailBody = 'Name: ' + encodeURIComponent(name) + '%0D%0A';
      emailBody += 'Email: ' + encodeURIComponent(email) + '%0D%0A';
      emailBody += 'Subject: ' + encodeURIComponent(subjectLabel) + '%0D%0A%0D%0A';
      emailBody += 'Message:%0D%0A' + encodeURIComponent(message);
      
      // Construct mailto link
      var mailtoLink = 'mailto:info@floenzy.com?subject=' + encodeURIComponent('Contact Form: ' + subjectLabel) + '&body=' + emailBody;
      
      // Open email client
      window.location.href = mailtoLink;
      
      // Show success message
      contactForm.setAttribute('hidden', '');
      formSuccess.removeAttribute('hidden');
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  // Scroll animation: Editorial Showcase
  var editorialShowcase = document.querySelector('.editorial-showcase');
  if (editorialShowcase && 'IntersectionObserver' in window) {
    var editorialObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
    );
    editorialObserver.observe(editorialShowcase);
  }

  // Scroll animation: Water Impact Section
  var waterImpactSection = document.querySelector('.water-impact-section');
  if (waterImpactSection && 'IntersectionObserver' in window) {
    var waterImpactObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
    );
    waterImpactObserver.observe(waterImpactSection);
  }

  // Scroll animation: Performance & Elegance Section
  var performanceEleganceSection = document.querySelector('.performance-elegance-section');
  if (performanceEleganceSection && 'IntersectionObserver' in window) {
    var performanceEleganceObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
    );
    performanceEleganceObserver.observe(performanceEleganceSection);
  }

  // Scroll animation: Filtration System Section
  var filtrationSection = document.querySelector('.filtration-section');
  if (filtrationSection && 'IntersectionObserver' in window) {
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // If reduced motion is preferred, show content immediately
    if (prefersReducedMotion) {
      filtrationSection.classList.add('in-view');
    } else {
      var filtrationObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
      );
      filtrationObserver.observe(filtrationSection);
    }
  }

  // Scroll animation: Transform Ritual Section
  var transformRitualSection = document.querySelector('.transform-ritual-section');
  if (transformRitualSection && 'IntersectionObserver' in window) {
    var prefersReducedMotionTransform = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // If reduced motion is preferred, show content immediately
    if (prefersReducedMotionTransform) {
      transformRitualSection.classList.add('in-view');
    } else {
      var transformRitualObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
      );
      transformRitualObserver.observe(transformRitualSection);
    }
  }

  // Scroll animation: Section 2 hero banner
  var section2Hero = document.querySelector('.section-2-hero');
  if (section2Hero && 'IntersectionObserver' in window) {
    var section2Observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { rootMargin: '0px 0px -15% 0px', threshold: 0.1 }
    );
    section2Observer.observe(section2Hero);
  }

  // Scroll animation: full-bleed section text and arrows
  var whyChooseVisual = document.querySelector('.why-choose-visual');
  if (whyChooseVisual && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );
    observer.observe(whyChooseVisual);
  }

  // Scroll-linked movement: text and arrows move subtly with scroll (smoothed)
  if (whyChooseVisual) {
    var currentMoveY = 0;
    var currentMoveX = 0;
    var ticking = false;
    var smoothFactor = 0.12;

    function updateScrollMove() {
      var rect = whyChooseVisual.getBoundingClientRect();
      var vh = window.innerHeight;
      var centerY = rect.top + rect.height * 0.5;
      var viewportCenter = vh * 0.5;
      var targetY = (viewportCenter - centerY) * 0.12;
      var targetX = Math.min(8, Math.max(-8, targetY * 0.3));

      currentMoveY += (targetY - currentMoveY) * smoothFactor;
      currentMoveX += (targetX - currentMoveX) * smoothFactor;

      whyChooseVisual.style.setProperty('--scroll-move-y', currentMoveY.toFixed(2) + 'px');
      whyChooseVisual.style.setProperty('--scroll-move-x', currentMoveX.toFixed(2) + 'px');

      if (Math.abs(targetY - currentMoveY) > 0.15 || Math.abs(targetX - currentMoveX) > 0.15) {
        requestAnimationFrame(updateScrollMove);
      }
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(updateScrollMove);
        ticking = true;
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateScrollMove();
  }

  // Scroll animation: Product Hero Section
  var productHeroSection = document.querySelector('.product-hero-section');
  if (productHeroSection && 'IntersectionObserver' in window) {
    var prefersReducedMotionProduct = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotionProduct) {
      productHeroSection.classList.add('in-view');
    } else {
      var productHeroObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
      );
      productHeroObserver.observe(productHeroSection);
    }
  }

  // Scroll animation: Product Banner Section
  var productBannerSection = document.querySelector('.product-banner-section');
  if (productBannerSection && 'IntersectionObserver' in window) {
    var prefersReducedMotionBanner = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotionBanner) {
      productBannerSection.classList.add('in-view');
    } else {
      var productBannerObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
      );
      productBannerObserver.observe(productBannerSection);
    }
  }

  // Scroll animation: Product Features Section
  var productFeaturesSection = document.querySelector('.product-features-section');
  if (productFeaturesSection && 'IntersectionObserver' in window) {
    var prefersReducedMotionFeatures = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotionFeatures) {
      productFeaturesSection.classList.add('in-view');
    } else {
      var productFeaturesObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
      );
      productFeaturesObserver.observe(productFeaturesSection);
    }
  }

  // Scroll animation: Product Included Section
  var productIncludedSection = document.querySelector('.product-included-section');
  if (productIncludedSection && 'IntersectionObserver' in window) {
    var prefersReducedMotionIncluded = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotionIncluded) {
      productIncludedSection.classList.add('in-view');
    } else {
      var productIncludedObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
      );
      productIncludedObserver.observe(productIncludedSection);
    }
  }

  // Scroll animation: Product Specs Section
  var productSpecsSection = document.querySelector('.product-specs-section');
  if (productSpecsSection && 'IntersectionObserver' in window) {
    var prefersReducedMotionSpecs = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotionSpecs) {
      productSpecsSection.classList.add('in-view');
    } else {
      var productSpecsObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
      );
      productSpecsObserver.observe(productSpecsSection);
    }
  }

  // Scroll animation: Product Purchase Section
  var productPurchaseSection = document.querySelector('.product-purchase-section');
  if (productPurchaseSection && 'IntersectionObserver' in window) {
    var prefersReducedMotionPurchase = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotionPurchase) {
      productPurchaseSection.classList.add('in-view');
    } else {
      var productPurchaseObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
      );
      productPurchaseObserver.observe(productPurchaseSection);
    }
  }

  // Scroll animation: Our Story Section
  var ourstorySection = document.querySelector('.ourstory-section');
  if (ourstorySection && 'IntersectionObserver' in window) {
    var prefersReducedMotionOurstory = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotionOurstory) {
      ourstorySection.classList.add('in-view');
    } else {
      var ourstoryObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
      );
      ourstoryObserver.observe(ourstorySection);
    }
  }

  // Scroll animation: About Us Section
  var aboutusSection = document.querySelector('.aboutus-section');
  if (aboutusSection && 'IntersectionObserver' in window) {
    var prefersReducedMotionAboutus = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotionAboutus) {
      aboutusSection.classList.add('in-view');
      // Also mark all content sections and list items as in-view for reduced motion
      var aboutusSectionContents = aboutusSection.querySelectorAll('.aboutus-section-content');
      aboutusSectionContents.forEach(function (content) {
        content.classList.add('in-view');
      });
      var aboutusListItems = aboutusSection.querySelectorAll('.aboutus-list-item');
      aboutusListItems.forEach(function (item) {
        item.classList.add('in-view');
      });
    } else {
      var aboutusObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              // Trigger content section animations when main section comes into view
              var sectionContents = entry.target.querySelectorAll('.aboutus-section-content');
              sectionContents.forEach(function (content) {
                content.classList.add('in-view');
              });
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
      );
      aboutusObserver.observe(aboutusSection);
    }
  }

  // Scroll animation: Site Footer
  var siteFooter = document.querySelector('.site-footer');
  if (siteFooter && 'IntersectionObserver' in window) {
    var prefersReducedMotionFooter = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotionFooter) {
      siteFooter.classList.add('in-view');
    } else {
      var footerObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
            }
          });
        },
        { rootMargin: '0px 0px -5% 0px', threshold: 0.1 }
      );
      footerObserver.observe(siteFooter);
    }
  }

  // Policy Pages: Page-load animation
  var policyPageMain = document.querySelector('.policy-page-main');
  if (policyPageMain) {
    var prefersReducedMotionPolicy = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotionPolicy) {
      policyPageMain.classList.add('page-loaded');
    } else {
      setTimeout(function () {
        policyPageMain.classList.add('page-loaded');
      }, 50);
    }
  }

  // Policy Pages: Scroll reveal animation
  var policySection = document.querySelector('.policy-section');
  if (policySection && 'IntersectionObserver' in window) {
    var prefersReducedMotionPolicySection = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotionPolicySection) {
      policySection.classList.add('in-view');
      var policyContent = policySection.querySelector('.policy-content');
      if (policyContent) {
        policyContent.classList.add('in-view');
      }
    } else {
      var policyObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              var content = entry.target.querySelector('.policy-content');
              if (content) {
                content.classList.add('in-view');
              }
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
      );
      policyObserver.observe(policySection);
    }
  }

  // FAQ Accordion functionality
  var faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(function (question) {
    question.addEventListener('click', function () {
      var faqItem = this.closest('.faq-item');
      var isActive = faqItem.classList.contains('active');
      
      // Close all FAQ items
      document.querySelectorAll('.faq-item').forEach(function (item) {
        item.classList.remove('active');
        item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      
      // Open clicked item if it wasn't active
      if (!isActive) {
        faqItem.classList.add('active');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();
