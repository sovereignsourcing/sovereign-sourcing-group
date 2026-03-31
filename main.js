// Custom Cursor
const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX - 6 + 'px';
  cursor.style.top = e.clientY - 6 + 'px';
});

document.addEventListener('mouseenter', () => {
  cursor.style.opacity = '0.7';
});

document.addEventListener('mouseleave', () => {
  cursor.style.opacity = '0';
});

// Grow cursor on link/button hover
const links = document.querySelectorAll('a, button');
links.forEach(link => {
  link.addEventListener('mouseenter', () => {
    cursor.classList.add('active');
  });
  link.addEventListener('mouseleave', () => {
    cursor.classList.remove('active');
  });
});

// Page Load Animation
window.addEventListener('load', () => {
  document.body.classList.add('page-load');
});

// Navigation
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const nav = document.querySelector('nav');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
  });

  // Close menu when clicking a link
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
    });
  });
}

// Add scroll shadow to nav
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      
      // Count up animation for step numbers
      if (entry.target.classList.contains('step-number')) {
        const finalNumber = parseInt(entry.target.textContent);
        let currentNumber = 0;
        const increment = finalNumber / 20;
        
        const counter = setInterval(() => {
          currentNumber += increment;
          if (currentNumber >= finalNumber) {
            entry.target.textContent = finalNumber;
            clearInterval(counter);
          } else {
            entry.target.textContent = Math.floor(currentNumber);
          }
        }, 30);
      }
      
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(el => {
  observer.observe(el);
});

// Accordion FAQ
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  
  question.addEventListener('click', () => {
    // Close other items
    faqItems.forEach(otherItem => {
      if (otherItem !== item) {
        otherItem.classList.remove('active');
      }
    });
    
    // Toggle current item
    item.classList.toggle('active');
  });
});

// Lead Capture Form
const leadForm = document.querySelector('.lead-form');
if (leadForm) {
  leadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = leadForm.querySelector('input[type="email"]');
    const email = input.value;
    
    // Hide form, show success
    leadForm.style.display = 'none';
    const successMsg = document.createElement('div');
    successMsg.classList.add('success-message', 'show');
    successMsg.innerHTML = `<p>You're on the list. We'll be in touch soon.</p>`;
    leadForm.parentElement.appendChild(successMsg);
  });
}

// Investor Form
const investorForm = document.querySelector('.investor-form');
if (investorForm) {
  investorForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    investorForm.style.display = 'none';
    const successMsg = document.createElement('div');
    successMsg.classList.add('success-message', 'show');
    successMsg.innerHTML = `
      <p>Welcome to Sovereign Sourcing Group.</p>
      <p style="font-size: 1.2rem; font-weight: 400; color: #6B6355; margin-top: 0.5rem;">Your first deal is closer than you think.</p>
      <p style="font-size: 1rem; font-family: 'Cormorant Garamond', serif; margin-top: 1rem; color: #6B1F1F;">— Bhupinder & The Team</p>
    `;
    investorForm.parentElement.appendChild(successMsg);
  });
}

// Contact Form
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    contactForm.style.display = 'none';
    const successMsg = document.createElement('div');
    successMsg.classList.add('contact-success', 'show');
    successMsg.innerHTML = `<p>Thank you. We'll be in touch soon.</p>`;
    contactForm.parentElement.appendChild(successMsg);
  });
}

// Back to Top Button
const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Parallax effect for images
const parallaxElements = document.querySelectorAll('.parallax-break');

window.addEventListener('scroll', () => {
  parallaxElements.forEach(el => {
    const scrollPosition = window.scrollY;
    const elementOffset = el.offsetTop;
    const distance = scrollPosition - elementOffset;
    el.style.backgroundPosition = `center ${distance * 0.4}px`;
  });
});

// Duplicate ticker content for seamless loop
const tickerWrapper = document.querySelector('.ticker-wrapper');
if (tickerWrapper) {
  const originalContent = tickerWrapper.innerHTML;
  tickerWrapper.innerHTML = originalContent + originalContent;
}

// Hero headline animation (letter by letter)
function animateHeadline() {
  const headline = document.querySelector('.hero-headline');
  if (!headline) return;
  
  const text = headline.textContent;
  headline.textContent = '';
  
  let index = 0;
  const speed = 30;
  
  function typeWriter() {
    if (index < text.length) {
      headline.textContent += text.charAt(index);
      index++;
      setTimeout(typeWriter, speed);
    }
  }
  
  typeWriter();
}

// Run animation on page load
document.addEventListener('DOMContentLoaded', () => {
  animateHeadline();
});
