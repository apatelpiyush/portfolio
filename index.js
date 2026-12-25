const NAV_BAR = document.getElementById('navBar');
const NAV_LIST = document.getElementById('navList');
const HERO_HEADER = document.getElementById('heroHeader');
const HAMBURGER_BTN = document.getElementById('hamburgerBtn');
const NAV_LINKS = Array.from(document.querySelectorAll('.nav__list-link'));
const ACTIVE_LINK_CLASS = 'active';
const BREAKPOINT = 576;

let currentActiveLink = document.querySelector('.nav__list-link.active');

// Reset mobile nav state
const resetActiveState = () => {
  NAV_LIST.classList.remove('nav--active');
  Object.assign(NAV_LIST.style, { height: null });
  Object.assign(document.body.style, { overflowY: null });
};

// Keep hero header padded below fixed navbar
const addPaddingToHeroHeaderFn = () => {
  if (!NAV_BAR || !HERO_HEADER) return;
  if (NAV_LIST.classList.contains('nav--active')) return;
  const navBarHeight = NAV_BAR.getBoundingClientRect().height;
  HERO_HEADER.style.paddingTop = (navBarHeight / 10) + 'rem';
};

addPaddingToHeroHeaderFn();
window.addEventListener('resize', () => {
  addPaddingToHeroHeaderFn();
  if (window.innerWidth >= BREAKPOINT) {
    addPaddingToHeroHeaderFn();
    resetActiveState();
  }
});

// Highlight active nav link while scrolling
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('#heroHeader, #services, #experience, #works, #contact');
  const navBarHeight = NAV_BAR ? NAV_BAR.getBoundingClientRect().height : 0;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (window.scrollY >= sectionTop - navBarHeight - 20) {
      const id = section.getAttribute('id');
      const link = NAV_LINKS.find((el) => el.getAttribute('href') === `#${id}`);
      if (link && link !== currentActiveLink) {
        if (currentActiveLink) currentActiveLink.classList.remove(ACTIVE_LINK_CLASS);
        link.classList.add(ACTIVE_LINK_CLASS);
        currentActiveLink = link;
      }
    }
  });
});

// Mobile menu toggle
if (HAMBURGER_BTN) {
  HAMBURGER_BTN.addEventListener('click', () => {
    NAV_LIST.classList.toggle('nav--active');
    if (NAV_LIST.classList.contains('nav--active')) {
      Object.assign(document.body.style, { overflowY: 'hidden' });
      Object.assign(NAV_LIST.style, { height: '100vh' });
      return;
    }
    Object.assign(document.body.style, { overflowY: null });
    Object.assign(NAV_LIST.style, { height: 0 });
  });
}

NAV_LINKS.forEach((link) => {
  link.addEventListener('click', () => {
    resetActiveState();
    link.blur();
  });
});

// Smooth scrolling
if (typeof SweetScroll !== 'undefined') {
  new SweetScroll({
    trigger: '.nav__list-link, .hero__cta[href^="#"]',
    easing: 'easeOutQuint',
    offset: (NAV_BAR ? NAV_BAR.getBoundingClientRect().height : 0) - 20
  });
}

// ==================
// Curated Featured Projects + On-Demand GitHub Repos
// ==================
(function initProjects() {
  const worksList = document.getElementById('worksList');
  const moreWorksList = document.getElementById('moreWorksList');
  const filterBtns = Array.from(document.querySelectorAll('.works-filter'));
  const toggleMoreBtn = document.getElementById('toggleMoreRepos');
  if (!worksList) return;

  const GITHUB_USERNAME = 'apatelpiyush';

  const FEATURED_PROJECTS = [
    {
      repo: 'Audio-Muxora--Audio_Without_Boundaries',
      title: 'Audio-Muxora',
      category: 'systems',
      categoryLabel: 'Systems & C++',
      description: 'Dependency-free real-time multi-output audio engine routing system audio across Bluetooth, USB DAC, wired, and HDMI devices with 0–1000 ms click-free delay sync.',
      tags: ['C++20', 'PipeWire', 'WASAPI', 'CMake'],
      github: 'https://github.com/apatelpiyush/Audio-Muxora--Audio_Without_Boundaries',
      live: 'https://github.com/apatelpiyush/Audio-Muxora--Audio_Without_Boundaries/releases/latest',
      liveLabel: 'Release',
      logo: 'https://raw.githubusercontent.com/apatelpiyush/Audio-Muxora--Audio_Without_Boundaries/main/assets/logo.png',
      icon: 'AUDIO'
    },
    {
      repo: 'Carpooling-Coordination-with-Route-Optimization',
      title: 'CarpoolConnect',
      category: 'backend',
      categoryLabel: 'Backend & DB',
      description: 'Full-stack ride-matching platform using PostgreSQL, PL/pgSQL, and pgvector similarity search for nearby route matching, detour-bounded pickups, and seat bookings.',
      tags: ['Python', 'Flask', 'PostgreSQL', 'pgvector'],
      github: 'https://github.com/apatelpiyush/Carpooling-Coordination-with-Route-Optimization',
      logo: null,
      icon: 'ROUTE'
    },
    {
      repo: 'Publish-Subscribe-Notification-Service',
      title: 'Secure Pub-Sub Service',
      category: 'backend',
      categoryLabel: 'Backend & DB',
      description: 'Broker-based publish–subscribe messaging system over raw TCP sockets secured with SSL/TLS encryption, concurrent client handling, and topic-based routing.',
      tags: ['Python', 'TCP Sockets', 'SSL/TLS'],
      github: 'https://github.com/apatelpiyush/Publish-Subscribe-Notification-Service',
      logo: null,
      icon: 'PUB/SUB'
    },
    {
      repo: 'FileKit-Explorer',
      title: 'FileKit Explorer',
      category: 'tools',
      categoryLabel: 'Tools & Security',
      description: 'Open-source Python package published on PyPI for PDF merging, compression, and file conversion with CLI and Windows Explorer / Linux Nautilus context menus.',
      tags: ['Python', 'PyPI', 'CLI', 'Linux/Windows'],
      github: 'https://github.com/apatelpiyush/FileKit-Explorer',
      live: 'https://pypi.org/project/filekit-explorer/',
      liveLabel: 'PyPI',
      logo: null,
      icon: 'CLI'
    },
    {
      repo: 'OurQR--Clicks_Into_Codes',
      title: 'OurQR',
      category: 'tools',
      categoryLabel: 'Tools & Security',
      description: '100% offline QR code generator for Desktop & Android supporting 7 modes (UPI, URL, WhatsApp, etc.) with hardened input validation and zero network permissions.',
      tags: ['Python', 'Offline', 'Security', 'Tests'],
      github: 'https://github.com/apatelpiyush/OurQR--Clicks_Into_Codes',
      live: 'https://github.com/apatelpiyush/OurQR--Clicks_Into_Codes/releases/latest',
      liveLabel: 'Release',
      logo: 'https://raw.githubusercontent.com/apatelpiyush/OurQR--Clicks_Into_Codes/main/static/our_qr_logo.png',
      icon: 'QR'
    },
    {
      repo: 'RainAlert--Your_Rain_Radar',
      title: 'RainAlert',
      category: 'systems',
      categoryLabel: 'Systems & C++',
      description: 'Offline ESP32-WROOM-32 rain sensor and Android Bluetooth alarm system using hysteresis filtering and a 30-day event history with zero Wi-Fi or cloud dependency.',
      tags: ['C++', 'ESP32', 'Bluetooth', 'IoT'],
      github: 'https://github.com/apatelpiyush/RainAlert--Your_Rain_Radar',
      live: 'https://github.com/apatelpiyush/RainAlert--Your_Rain_Radar/releases/latest',
      liveLabel: 'Release',
      logo: null,
      icon: 'ESP32'
    }
  ];

  const FEATURED_NAMES = new Set(FEATURED_PROJECTS.map((p) => p.repo));
  const EXCLUDE_NAMES = new Set([
    'apatelpiyush',
    'portfolio',
    'OS-Jackfruit',
    'SyncorX--Your-people.Your-chaos.Your-screen.'
  ]);

  const makeFallbackVisual = (label) => {
    const span = document.createElement('span');
    span.className = 'work__monogram';
    span.textContent = label || 'CODE';
    return span;
  };

  const buildFeaturedCard = (project) => {
    const article = document.createElement('article');
    article.className = 'work';

    const box = document.createElement('div');
    box.className = 'work__box';

    const imgBox = document.createElement('div');
    imgBox.className = 'work__img-box';

    const tag = document.createElement('span');
    tag.className = 'work__cat-pill';
    tag.textContent = project.categoryLabel;
    imgBox.appendChild(tag);

    if (project.logo) {
      const img = document.createElement('img');
      img.src = project.logo;
      img.alt = `${project.title} logo`;
      img.loading = 'lazy';
      img.addEventListener('error', () => {
        img.remove();
        imgBox.appendChild(makeFallbackVisual(project.icon));
      });
      imgBox.appendChild(img);
    } else {
      imgBox.appendChild(makeFallbackVisual(project.icon));
    }

    const body = document.createElement('div');
    body.className = 'work__body';

    const title = document.createElement('h3');
    title.className = 'work__title';
    title.textContent = project.title;

    const desc = document.createElement('p');
    desc.className = 'work__desc';
    desc.textContent = project.description;

    const badges = document.createElement('div');
    badges.className = 'work__badges';
    project.tags.forEach((t) => {
      const b = document.createElement('span');
      b.className = 'work__badge';
      b.textContent = t;
      badges.appendChild(b);
    });

    const actions = document.createElement('div');
    actions.className = 'work__actions';

    const ghLink = document.createElement('a');
    ghLink.className = 'work__action work__action--primary';
    ghLink.href = project.github;
    ghLink.target = '_blank';
    ghLink.rel = 'noopener noreferrer';
    ghLink.textContent = 'GitHub ↗';
    actions.appendChild(ghLink);

    if (project.live) {
      const liveLink = document.createElement('a');
      liveLink.className = 'work__action';
      liveLink.href = project.live;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      liveLink.textContent = `${project.liveLabel || 'Live'} ↗`;
      actions.appendChild(liveLink);
    }

    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(badges);
    body.appendChild(actions);

    box.appendChild(imgBox);
    box.appendChild(body);
    article.appendChild(box);
    return article;
  };

  const renderFeatured = (filter = 'all') => {
    worksList.innerHTML = '';
    const items = filter === 'all'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === filter);
    items.forEach((p) => worksList.appendChild(buildFeaturedCard(p)));
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderFeatured(btn.dataset.filter || 'all');
    });
  });

  renderFeatured('all');

  // Lazy-load remaining public non-fork repos only when user clicks button
  let extraLoaded = false;
  if (toggleMoreBtn && moreWorksList) {
    toggleMoreBtn.addEventListener('click', async () => {
      const expanded = toggleMoreBtn.getAttribute('aria-expanded') === 'true';
      const labelEl = toggleMoreBtn.querySelector('.hero__cta-text');
      const iconEl = toggleMoreBtn.querySelector('.hero__cta-icon');

      if (expanded) {
        moreWorksList.hidden = true;
        toggleMoreBtn.setAttribute('aria-expanded', 'false');
        if (labelEl) labelEl.textContent = 'Load More from GitHub';
        if (iconEl) iconEl.textContent = '+';
        return;
      }

      moreWorksList.hidden = false;
      toggleMoreBtn.setAttribute('aria-expanded', 'true');
      if (labelEl) labelEl.textContent = 'Hide Extra Repos';
      if (iconEl) iconEl.textContent = '−';

      if (extraLoaded) return;
      moreWorksList.innerHTML = '<p class="work__loading">Loading repositories from GitHub...</p>';

      try {
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=50&sort=updated`,
          { headers: { Accept: 'application/vnd.github+json' } }
        );
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        const repos = await res.json();

        const extras = repos.filter(
          (r) =>
            !r.fork &&
            !r.archived &&
            r.size > 0 &&
            !FEATURED_NAMES.has(r.name) &&
            !EXCLUDE_NAMES.has(r.name) &&
            !/^(L\d+_|42_)/.test(r.name)
        );

        moreWorksList.innerHTML = '';
        if (extras.length === 0) {
          moreWorksList.innerHTML = '<p class="work__error">All public projects are shown above.</p>';
          return;
        }

        extras.forEach((repo) => {
          const card = document.createElement('article');
          card.className = 'work';

          const box = document.createElement('div');
          box.className = 'work__box work__box--compact';

          const body = document.createElement('div');
          body.className = 'work__body';

          const title = document.createElement('h3');
          title.className = 'work__title';
          title.textContent = repo.name.replace(/[-_]+/g, ' ').trim();

          const desc = document.createElement('p');
          desc.className = 'work__desc';
          desc.textContent = repo.description || 'Public GitHub repository.';

          const badges = document.createElement('div');
          badges.className = 'work__badges';
          if (repo.language) {
            const lang = document.createElement('span');
            lang.className = 'work__badge';
            lang.textContent = repo.language;
            badges.appendChild(lang);
          }

          const actions = document.createElement('div');
          actions.className = 'work__actions';
          const gh = document.createElement('a');
          gh.className = 'work__action work__action--primary';
          gh.href = repo.html_url;
          gh.target = '_blank';
          gh.rel = 'noopener noreferrer';
          gh.textContent = 'GitHub ↗';
          actions.appendChild(gh);

          body.appendChild(title);
          body.appendChild(desc);
          body.appendChild(badges);
          body.appendChild(actions);
          box.appendChild(body);
          card.appendChild(box);
          moreWorksList.appendChild(card);
        });

        extraLoaded = true;
      } catch (err) {
        moreWorksList.innerHTML =
          '<p class="work__error">Could not fetch extra repositories right now (GitHub rate limit). Click &ldquo;All Repositories on GitHub&rdquo; to browse them directly.</p>';
      }
    });
  }
})();
