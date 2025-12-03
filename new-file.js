// Initialize page
document.addEventListener('DOMContentLoaded', function() {
  // Initialize page elements and listeners here
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('nav ul');
  
  // make toggle robust and add debug output
  if (menuToggle && navMenu) {
    console.log('[debug] menuToggle and navMenu initialized');
    // set accessible initial state
    menuToggle.setAttribute('aria-expanded', 'false');
    navMenu.setAttribute('aria-hidden', 'true');

    menuToggle.addEventListener('click', function(e) {
      e.preventDefault();
      const opened = navMenu.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars', !opened);
        icon.classList.toggle('fa-times', opened);
      }
      menuToggle.setAttribute('aria-expanded', opened ? 'true' : 'false');
      navMenu.setAttribute('aria-hidden', opened ? 'false' : 'true');
      console.log('[debug] menu toggle clicked — opened:', opened);
    });
  } else {
    console.warn('[debug] menuToggle or navMenu missing', { menuToggle, navMenu });
  }

  // Close Menu When Clicking On A Link
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function() {
      if (navMenu) navMenu.classList.remove('active');
      if (menuToggle) {
        const icon = menuToggle.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-times');
        }
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  //Text Typing Effect
  const texts = [
    "Frontend Developer",
    "UI/UX Designer",
    "Web Consultant",
  ];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 100;

  function type() {
    const currentText = texts[textIndex];
    const typingElement = document.querySelector(".typing-text");

    if (isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
      typingDelay = 50;
    } else {
      typingElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
      typingDelay = 100;
    }

    if (!isDeleting && charIndex === currentText.length) {
      isDeleting = true;
      typingDelay = 1500;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      typingDelay = 500;
    }

    setTimeout(type, typingDelay);
  }

  //Start Typing Effect After A Delay
  setTimeout(type, 1000);

  //Smooth Scrolling For Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();

      const targetId = this.getAttribute('href');
      if (targetId === 'e') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth"
        });
      }
    });
  });
});


// Carousel Functionality

//step 1: get DOM
let nextDom = document.getElementById('next');
let prevDom = document.getElementById('prev');

let carouselDom = document.querySelector('.carousel');
let SliderDom = carouselDom ? carouselDom.querySelector('.list') : null;
let thumbnailBorderDom = carouselDom ? carouselDom.querySelector('.thumbnail') : null;
let thumbnailItemsDom = thumbnailBorderDom ? thumbnailBorderDom.querySelectorAll('.item') : [];
let timeDom = carouselDom ? carouselDom.querySelector('.time') : null;

if (thumbnailBorderDom && thumbnailItemsDom.length) {
  // ensure the first thumbnail is present (safe-guarded)
  thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
}
let timeRunning = 3000;
let timeAutoNext = 7000;

nextDom.onclick = function(){
    showSlider('next');    
}

prevDom.onclick = function(){
    showSlider('prev');    
}
let runTimeOut;
let runNextAuto = setTimeout(() => {
  if (nextDom) nextDom.click();
}, timeAutoNext)
function showSlider(type){
  let SliderItemsDom = SliderDom ? SliderDom.querySelectorAll('.item') : [];
  let thumbnailItemsDom = thumbnailBorderDom ? thumbnailBorderDom.querySelectorAll('.item') : [];
    
    if(type === 'next'){
        SliderDom.appendChild(SliderItemsDom[0]);
        thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
        carouselDom.classList.add('next');
    }else{
        SliderDom.prepend(SliderItemsDom[SliderItemsDom.length - 1]);
        thumbnailBorderDom.prepend(thumbnailItemsDom[thumbnailItemsDom.length - 1]);
        carouselDom.classList.add('prev');
    }
    clearTimeout(runTimeOut);
    runTimeOut = setTimeout(() => {
        carouselDom.classList.remove('next');
        carouselDom.classList.remove('prev');
    }, timeRunning);

    clearTimeout(runNextAuto);
    runNextAuto = setTimeout(() => {
      if (nextDom) nextDom.click();
    }, timeAutoNext)
}

// Contact button component behavior
// - Smooth scroll to #contact if present
// - Emit a custom event 'contact:click' with detail {target, originalEvent}
// - Accessible: does not modify aria-labels; leaves anchor semantics intact

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('contact-btn');
  if (!btn) return;

  function smoothScrollTo(hash) {
    try {
      const target = document.querySelector(hash);
      if (!target) return false;
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return true;
    } catch (e) {
      return false;
    }
  }

  btn.addEventListener('click', (ev) => {
    // If href points to an in-page anchor, try smooth scroll and prevent default
    const href = btn.getAttribute('href');
    if (href && href.startsWith('#')) {
      const did = smoothScrollTo(href);
      if (did) ev.preventDefault();
    }

    // Dispatch a custom event so host pages can react
    const custom = new CustomEvent('contact:click', { detail: { target: btn, originalEvent: ev }, bubbles: true });
    btn.dispatchEvent(custom);
  });
});
