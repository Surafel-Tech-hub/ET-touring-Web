// ET Tour — shared interactions
document.addEventListener('DOMContentLoaded', () => {

  // Sticky nav background on scroll
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 40) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
  }

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
  }

  // Scroll-reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // Hero parallax layers (mouse move = subtle 3D depth)
  const hero = document.querySelector('.hero');
  if (hero) {
    const glow = hero.querySelector('.hero-glow');
    const contours = hero.querySelector('.hero-contours');
    hero.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5);
      const y = (e.clientY / window.innerHeight - 0.5);
      if (glow) glow.style.transform = `translate(${x * 40}px, ${y * 40}px)`;
      if (contours) contours.style.transform = `translate(${x * -20}px, ${y * -20}px)`;
    });
  }

  // Destination card 3D tilt on hover
  document.querySelectorAll('.dest-card, .region-art').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 2.2;
      const py = (e.clientY - r.top) / r.height - 2.2;
      card.style.transform = `perspective(900px) rotateX(${py * -10}deg) rotateY(${px * 10}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0) rotateY(0)';
    });
  });

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  // Tour filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  const tourCards = document.querySelectorAll('[data-theme]');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const theme = btn.dataset.filter;
      tourCards.forEach(card => {
        if (theme === 'all' || card.dataset.theme === theme) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Destination card lightbox zoom with arrow navigation
  const lightbox  = document.getElementById('destLightbox');
  const lbImg     = document.getElementById('destLightboxImg');
  const lbTitle   = document.getElementById('destLightboxTitle');
  const lbSub     = document.getElementById('destLightboxSub');
  const lbClose   = document.getElementById('destLightboxClose');
  const lbPrev    = document.getElementById('destLightboxPrev');
  const lbNext    = document.getElementById('destLightboxNext');

  if (lightbox) {
    const cards = Array.from(document.querySelectorAll('.dest-card'));
    let currentIndex = 0;

    const showCard = (index) => {
      const card  = cards[index];
      const art   = card.querySelector('.dest-art');
      const h3    = card.querySelector('h3');
      const sub   = card.querySelector('.dest-info span');
      // slide out
      lbImg.style.opacity = '0';
      lbImg.style.transform = 'scale(0.96)';
      setTimeout(() => {
        lbImg.style.backgroundImage = art ? art.style.backgroundImage : '';
        lbTitle.textContent = h3  ? h3.textContent  : '';
        lbSub.textContent   = sub ? sub.textContent : '';
        lbImg.style.opacity = '1';
        lbImg.style.transform = 'scale(1)';
      }, 180);
    };

    const openLightbox = (index) => {
      currentIndex = index;
      showCard(currentIndex);
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };

    const goNext = () => {
      currentIndex = (currentIndex + 1) % cards.length;
      showCard(currentIndex);
    };

    const goPrev = () => {
      currentIndex = (currentIndex - 1 + cards.length) % cards.length;
      showCard(currentIndex);
    };

    cards.forEach((card, i) => {
      card.addEventListener('click', (e) => { e.preventDefault(); openLightbox(i); });
    });

    lbClose.addEventListener('click', closeLightbox);
    lbNext.addEventListener('click', goNext);
    lbPrev.addEventListener('click', goPrev);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape')      closeLightbox();
      if (e.key === 'ArrowRight')  goNext();
      if (e.key === 'ArrowLeft')   goPrev();
    });
  }


  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Message sent ✓';
      btn.disabled = true;
      setTimeout(() => { btn.textContent = original; btn.disabled = false; form.reset(); }, 2600);
    });
  }
});