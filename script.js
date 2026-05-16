document.addEventListener('DOMContentLoaded', () => {

  // Audio setup
  const audio = document.getElementById('bg-music');
  const musicToggle = document.getElementById('music-toggle');
  const iconPlay = musicToggle?.querySelector('.icon-play');
  const iconPause = musicToggle?.querySelector('.icon-pause');
  let isPlaying = false;

  if (audio) {
    audio.volume = 0.5; // Set volume to 50%
  }

  const toggleMusic = () => {
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      if(iconPlay) iconPlay.style.display = 'block';
      if(iconPause) iconPause.style.display = 'none';
    } else {
      audio.play().catch(e => console.log("Audio play blocked", e));
      if(iconPlay) iconPlay.style.display = 'none';
      if(iconPause) iconPause.style.display = 'block';
    }
    isPlaying = !isPlaying;
  };

  if (musicToggle) {
    musicToggle.addEventListener('click', toggleMusic);
  }

  // Guestbook Logic
  const guestbookForm = document.getElementById('guestbook-form');
  const guestbookBoard = document.getElementById('guestbook-board');
  
  if (guestbookForm && guestbookBoard) {
    guestbookForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('gb-name');
      const msgInput = document.getElementById('gb-message');
      
      if (nameInput.value && msgInput.value) {
        const newMessage = document.createElement('div');
        newMessage.className = 'guestbook-message fade-in visible';
        newMessage.innerHTML = `
          <p class="gb-text">"${msgInput.value}"</p>
          <p class="gb-author">- ${nameInput.value}</p>
        `;
        guestbookBoard.prepend(newMessage);
        
        // Keep only the latest 5 wishes
        while (guestbookBoard.children.length > 5) {
          guestbookBoard.removeChild(guestbookBoard.lastChild);
        }
        
        nameInput.value = '';
        msgInput.value = '';
      }
    });
  }

  // Intro Screen Logic
  const introScreen = document.getElementById('intro-screen');
  const introCouple = document.querySelector('.intro-couple');
  const mainContent = document.getElementById('main-content');

  if (introScreen) {
    introScreen.addEventListener('click', () => {
      // Trigger hug
      introCouple.classList.add('hugging');
      document.querySelector('.intro-text').innerText = "Entering...";
      
      // Wait for hug animation (1.5s), then fade out intro
      setTimeout(() => {
        introScreen.classList.add('fade-out');
        // Show main content so intersection observer can trigger
        mainContent.style.display = 'flex';
        
        setTimeout(() => {
          introScreen.style.display = 'none';
          
          // Start music 1 second after entering inside
          setTimeout(() => {
            if(audio && !isPlaying) {
               toggleMusic();
            }
          }, 1000);
        }, 1000);
      }, 2000);
    });
  }
  // Intersection Observer for scroll animations
  const animatedElements = document.querySelectorAll('.fade-up, .slide-left, .slide-right, .fade-in');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(element => {
    observer.observe(element);
  });

  // Countdown Timer Logic
  const countdownDate = new Date('May 24, 2026 11:30:00').getTime();
  
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  if (daysEl) {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = countdownDate - now;

      if (distance < 0) {
        daysEl.innerText = "00";
        hoursEl.innerText = "00";
        minutesEl.innerText = "00";
        secondsEl.innerText = "00";
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      daysEl.innerText = days < 10 ? "0" + days : days;
      hoursEl.innerText = hours < 10 ? "0" + hours : hours;
      minutesEl.innerText = minutes < 10 ? "0" + minutes : minutes;
      secondsEl.innerText = seconds < 10 ? "0" + seconds : seconds;
    };

    updateCountdown(); // Call once immediately
    setInterval(updateCountdown, 1000);
  }

  // RSVP Form Submit Animation
  const rsvpForm = document.getElementById('rsvpForm');
  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = rsvpForm.querySelector('.submit-btn');
      const originalText = btn.textContent;
      
      btn.textContent = 'Thank You!';
      btn.style.background = 'var(--rose-gold)';
      btn.style.color = 'white';
      
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = 'transparent';
        btn.style.color = 'var(--rose-gold)';
        rsvpForm.reset();
      }, 4000);
    });
  }

  // Canvas Particle Animation (Heart Shapes)
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let particles = [];
  
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1; // Petal size
      this.speedY = Math.random() * 1.5 + 0.5; // Falling down speed
      this.speedX = (Math.random() - 0.5) * 1.5; // Drift speed
      this.opacity = Math.random() * 0.6 + 0.4;
      this.angle = Math.random() * Math.PI * 2;
      this.spinSpeed = (Math.random() - 0.5) * 0.05;
      this.wobbleSpeed = Math.random() * 0.05 + 0.02;
      this.wobbleAngle = Math.random() * Math.PI * 2;
      
      // Rose petal colors (Deep red, maroon, soft pink)
      const colors = [
        'rgba(180, 20, 40, ', 
        'rgba(220, 50, 70, ', 
        'rgba(139, 0, 0, ', 
        'rgba(255, 182, 193, '
      ];
      this.colorBase = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
      // Fall downwards
      this.y += this.speedY;
      
      // Fluttering wobble
      this.wobbleAngle += this.wobbleSpeed;
      this.x += Math.sin(this.wobbleAngle) * 1.5 + this.speedX;
      
      // Spin
      this.angle += this.spinSpeed;
      
      // Reset if it goes off bottom or sides
      if (this.y > canvas.height + 20) {
        this.y = -20;
        this.x = Math.random() * canvas.width;
      }
      if (this.x < -20) this.x = canvas.width + 20;
      if (this.x > canvas.width + 20) this.x = -20;
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.scale(this.size, this.size * Math.abs(Math.cos(this.wobbleAngle))); // 3D flipping effect
      
      // Draw organic petal shape
      ctx.beginPath();
      ctx.moveTo(0, -5);
      ctx.bezierCurveTo(4, -5, 6, -2, 5, 2);
      ctx.bezierCurveTo(4, 6, 0, 8, -2, 4);
      ctx.bezierCurveTo(-4, 0, -4, -3, 0, -5);
      
      ctx.fillStyle = this.colorBase + this.opacity + ')';
      ctx.fill();
      ctx.restore();
    }
  }

  function initParticles() {
    particles = [];
    const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 10000), 120); // slightly more dense
    for (let i = 0; i < numberOfParticles; i++) {
      particles.push(new Particle());
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    requestAnimationFrame(animateParticles);
  }

  initParticles();
  animateParticles();

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      initParticles();
    }, 200);
  });
  
  // RSVP Section Music Toggle Visibility
  const rsvpSection = document.querySelector('.rsvp-card');
  if (rsvpSection && musicToggle) {
    const rsvpObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          musicToggle.classList.add('visible');
        } else {
          musicToggle.classList.remove('visible');
        }
      });
    }, { threshold: 0.1 });
    
    rsvpObserver.observe(rsvpSection);
  }
});
