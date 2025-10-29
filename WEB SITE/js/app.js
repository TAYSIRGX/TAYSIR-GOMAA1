document.addEventListener('DOMContentLoaded', () => {
  const modeToggle = document.getElementById('modeToggle');
  const body = document.body;

  // Persisted mode
  const savedMode = localStorage.getItem('lux-mode');
  if (savedMode === 'light') {
    body.classList.add('light-mode');
  }

  // Toggle mode between noir and light accent
  modeToggle?.addEventListener('click', () => {
    const isLight = body.classList.toggle('light-mode');
    localStorage.setItem('lux-mode', isLight ? 'light' : 'noir');
  });

  // Contact form -> mailto
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = (fd.get('name') || '').toString().trim();
    const email = (fd.get('email') || '').toString().trim();
    const message = (fd.get('message') || '').toString().trim();
    if (!name || !email || !message) return;
    const subject = encodeURIComponent(`رسالة من ${name}`);
    const bodyText = encodeURIComponent(`الاسم: ${name}\nالبريد: ${email}\n\n${message}`);
    const mailto = `mailto:tysyrallaqmy@gmail.com?subject=${subject}&body=${bodyText}`;
    window.location.href = mailto;
  });
});

// Enhanced mode switching with smooth transitions
(function enhanceModeToggle() {
  const body = document.body;
  
  // Add transition class for smooth mode switching
  const style = document.createElement('style');
  style.textContent = `
    body, .sidebar, .card, .nav a, .btn {
      transition: background-color 0.4s ease, color 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease !important;
    }
    
    /* Enhanced dark mode depth */
    body.theme-noir .card {
      background: linear-gradient(145deg, var(--card), var(--noir-3)) !important;
    }
    
    /* Light mode refinements */
    body.light-mode .sig-text {
      fill: url(#goldGradLight) !important;
    }
  `;
  document.head.appendChild(style);
  
  // Add light mode gold gradient
  // If logo exists, adjust gradient for light mode (optional)
  const svg = document.querySelector('.sig-logo');
  if (svg && svg.querySelector('defs')) {
    const lightGrad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    lightGrad.id = 'goldGradLight';
    lightGrad.innerHTML = `
      <stop offset="0%" stop-color="#b8860b"/>
      <stop offset="50%" stop-color="#d4af37"/>
      <stop offset="100%" stop-color="#8b6914"/>
    `;
    svg.querySelector('defs').appendChild(lightGrad);
  }
})();