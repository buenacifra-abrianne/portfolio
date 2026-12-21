(() => {
  const data = window.PORTFOLIO;
  if (!data) return;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  $$('[data-name]').forEach(el => el.textContent = data.name);
  $$('[data-name-short]').forEach(el => el.textContent = data.shortName || data.name);
  $$('[data-title]').forEach(el => el.textContent = data.title);
  $$('[data-location]').forEach(el => el.textContent = `Based in ${data.location}`);
  $$('[data-intro]').forEach(el => el.textContent = data.introduction);
  $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  $$('[data-profile-image]').forEach(el => { el.src = data.profileImage || "assets/profile-placeholder.svg"; });
  document.querySelectorAll('.cv-link').forEach(link => {
    if (data.cvPath) { link.href = data.cvPath; link.setAttribute('download', ''); link.removeAttribute('aria-disabled'); }
    else { link.href = '#contact'; link.setAttribute('aria-disabled', 'true'); link.title = 'Add your CV PDF path in config.js'; link.addEventListener('click', event => event.preventDefault()); }
  });
  const socials = (data.socials || []).filter(item => item.url);
  $$('[data-socials]').forEach(container => container.innerHTML = socials.map(item => `<a class="social-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer"><span class="social-icon" aria-hidden="true">${item.icon ? `<img src="${escapeHtml(item.icon)}" alt="" loading="lazy" decoding="async">` : escapeHtml(item.name[0])}</span>${escapeHtml(item.name)}</a>`).join(''));
  const mockup = visual => `<div class="project-visual visual-${escapeHtml(visual || 'portfolio')}" aria-hidden="true"><div class="mock-window"><div class="mock-bar"><i></i><i></i><i></i></div><div class="mock-layout"><div class="mock-sidebar"></div><div class="mock-content"><div class="mock-line short"></div><div class="mock-line"></div><div class="mock-line"></div><div class="mock-tile-row"><div class="mock-tile"></div><div class="mock-tile"></div><div class="mock-tile"></div></div></div></div></div></div>`;
  const projectVisual = project => project.screenshot ? '<div class="project-visual project-screenshot"><img src="' + escapeHtml(project.screenshot) + '" alt="Screenshot of ' + escapeHtml(project.title) + '" loading="lazy" decoding="async"></div>' : mockup(project.visual);
  const techIcon = tech => { const configured = data.technologyIcons && data.technologyIcons[tech]; const paths = Array.isArray(configured) ? configured : (configured ? [configured] : []); return paths.map(path => '<img class="tag-logo" src="' + escapeHtml(path) + '" alt="" loading="lazy" decoding="async">').join(''); };
  const projectCard = project => `<article class="project-card">${projectVisual(project)}<div class="project-body"><span class="project-category">${escapeHtml(project.category)}</span><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.description)}</p><div class="tag-list">${(project.technologies || []).map(tech => `<span class="tag">${techIcon(tech)}<span>${escapeHtml(tech)}</span></span>`).join('')}</div>${project.liveUrl || project.sourceUrl ? `<div class="project-links">${project.liveUrl ? `<a class="project-link" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">View project &#8599;</a>` : ''}${project.sourceUrl ? `<a class="project-link" href="${escapeHtml(project.sourceUrl)}" target="_blank" rel="noopener noreferrer">Source code &#8599;</a>` : ''}</div>` : ''}</div></article>`;
  const projects = data.projects || [];
  const featuredEl = $('[data-featured-projects]');
  if (featuredEl) featuredEl.innerHTML = projects.filter(project => project.featured).slice(0, 3).map(projectCard).join('');
  const allEl = $('[data-all-projects]');
  const filtersEl = $('[data-project-filters]');
  if (allEl) {
    const categories = ['All', ...new Set(projects.map(project => project.category).filter(Boolean))];
    if (filtersEl) filtersEl.innerHTML = categories.map((category, i) => `<button type="button" class="filter-button${i === 0 ? ' active' : ''}" data-filter="${escapeHtml(category)}" aria-pressed="${i === 0}">${escapeHtml(category)}</button>`).join('');
    const renderProjects = category => { const filtered = category === 'All' ? projects : projects.filter(project => project.category === category); allEl.innerHTML = filtered.length ? filtered.map(projectCard).join('') : '<div class="empty-state"><span class="empty-state-icon">?</span><p>No projects in this category yet.</p></div>'; };
    renderProjects('All');
    filtersEl?.addEventListener('click', event => { const button = event.target.closest('[data-filter]'); if (!button) return; $$('.filter-button', filtersEl).forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); }); renderProjects(button.dataset.filter); });
  }
  const skillsEl = $('[data-skills]');
  if (skillsEl) skillsEl.innerHTML = (data.skills || []).map((group, groupIndex) => {
    const chips = group.technologies.map((tech, techIndex) => {
      const matches = projects.filter(project => (project.technologies || []).some(item => item.toLowerCase() === tech.toLowerCase()));
      const tooltipId = 'tech-projects-' + groupIndex + '-' + techIndex;
      const association = matches.length ? matches.map(project => '<span class="tech-project-name">' + escapeHtml(project.title) + '</span>').join('') : '<span class="tech-project-empty">No configured project lists this technology yet.</span>';
      const accessible = matches.length ? tech + ', used in ' + matches.map(project => project.title).join(', ') : tech + ', no configured project association';
      const configuredIcons = data.technologyIcons && data.technologyIcons[tech];
      const iconPaths = Array.isArray(configuredIcons) ? configuredIcons : (configuredIcons ? [configuredIcons] : []);
      const iconMarkup = iconPaths.length
        ? iconPaths.map(path => '<img class="tech-logo" src="' + escapeHtml(path) + '" alt="" loading="lazy" decoding="async">').join('')
        : '<span class="tech-glyph" aria-hidden="true">' + escapeHtml(tech.trim().charAt(0)) + '</span>';
      const countMarkup = matches.length ? '<span class="tech-count" aria-hidden="true">' + matches.length + '</span>' : '';
      const tooltipMarkup = '<span class="tech-tooltip" id="' + tooltipId + '" role="tooltip"><span class="tech-tooltip-label">Used in</span>' + association + '</span>';
      return '<button class="tech-chip" type="button" aria-describedby="' + tooltipId + '" aria-label="' + escapeHtml(accessible) + '">' + iconMarkup + '<span class="tech-name">' + escapeHtml(tech) + '</span>' + countMarkup + tooltipMarkup + '</button>';
    }).join('');
    return '<article class="skill-card skill-row"><div class="skill-heading"><span class="skill-index">' + String(groupIndex + 1).padStart(2, '0') + '</span><h3>' + escapeHtml(group.category) + '</h3></div><div class="tech-list">' + chips + '</div></article>';
  }).join('');
  const certsEl = $('[data-certifications]');
  const certifications = data.certifications || [];
  const certificateCard = (cert, index) => `<article class="cert-preview cert-swap-card" data-swap-index="${index}" data-stack-position="0" aria-hidden="${index !== 0}" tabindex="${index === 0 ? '0' : '-1'}"><header class="cert-preview-header"><span class="cert-window-dots" aria-hidden="true"><i></i><i></i><i></i></span><strong>${escapeHtml(cert.name)}</strong><span class="cert-status">${cert.placeholder ? 'In progress' : 'Certificate'}</span></header><div class="cert-paper">${cert.image ? `<img src="${escapeHtml(cert.image)}" alt="Certificate: ${escapeHtml(cert.name)}" draggable="false" loading="lazy" decoding="async">` : `<div class="cert-paper-art"><div class="cert-paper-mark" aria-hidden="true"></div><div class="cert-paper-copy"><span class="cert-paper-kicker">CERTIFICATE RECORD</span><p>Presented to</p><strong>${escapeHtml(cert.name)}</strong><span class="cert-paper-date">${escapeHtml(cert.date || '')}</span></div></div>`}</div><footer class="cert-preview-footer"><span>${escapeHtml(cert.issuer || 'Issuer to be added')}</span><span>${escapeHtml(cert.date || '')}</span></footer>${cert.url ? `<a class="cert-view-link" href="${escapeHtml(cert.url)}" target="_blank" rel="noopener noreferrer">View credential &#8599;</a>` : ''}</article>`;
  if (certsEl) {
    if (certifications.length) {
      const certificateItems = certifications.map((cert, index) => `<li><button class="cert-list-item${index === 0 ? ' is-active' : ''}" type="button" data-cert-index="${index}" aria-pressed="${index === 0}"><span class="cert-number">${String(index + 1).padStart(2, '0')}</span><span class="cert-list-copy"><strong>${escapeHtml(cert.name)}</strong><span>${escapeHtml(cert.placeholder ? 'Training in progress' : [cert.issuer, cert.date].filter(Boolean).join(' · '))}</span></span></button></li>`).join('');
      certsEl.innerHTML = `<div class="cert-showcase"><div class="cert-carousel-column"><div class="cert-stack-stage" role="region" aria-roledescription="carousel" aria-label="Certificate stack" tabindex="0"><div class="cert-stack-deck" data-cert-deck>${certifications.map(certificateCard).join('')}</div></div></div><ol class="cert-list">${certificateItems}</ol></div>`;
      const stackStage = $('.cert-stack-stage', certsEl);
      const stackCards = $$('[data-swap-index]', certsEl);
      let currentCertIndex = 0;
      let certificateTimer;
      let dragStartX = null;
      let dragStartY = null;
      let dragPointerId = null;
      let dragCard = null;
      let dragged = false;
      const showCertificate = index => {
        currentCertIndex = (index + certifications.length) % certifications.length;
        stackCards.forEach((card, cardIndex) => {
          const relativePosition = (cardIndex - currentCertIndex + certifications.length) % certifications.length;
          card.dataset.stackPosition = String(Math.min(relativePosition, 4));
          card.setAttribute('aria-hidden', String(relativePosition > 3));
          card.tabIndex = relativePosition === 0 ? 0 : -1;
        });
        certsEl.querySelectorAll('[data-cert-index]').forEach(item => {
          const active = Number(item.dataset.certIndex) === currentCertIndex;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', String(active));
        });
      };
      const startCertificateTimer = () => {
        window.clearInterval(certificateTimer);
        if (certifications.length > 1) certificateTimer = window.setInterval(() => {
          if (document.visibilityState === 'visible') showCertificate(currentCertIndex + 1);
        }, 5000);
      };
      const chooseCertificate = index => {
        showCertificate(index);
        startCertificateTimer();
      };
      certsEl.addEventListener('pointerdown', event => {
        const card = event.target.closest('[data-swap-index]');
        if (!card || Number(card.dataset.stackPosition) !== 0 || !event.isPrimary || event.button !== 0) return;
        event.preventDefault();
        dragStartX = event.clientX;
        dragStartY = event.clientY;
        dragPointerId = event.pointerId;
        dragCard = card;
        dragged = false;
        card.setPointerCapture?.(event.pointerId);
        card.classList.add('is-dragging');
        stackStage.classList.add('is-dragging');
        window.clearInterval(certificateTimer);
      });
      certsEl.addEventListener('dragstart', event => {
        if (event.target.closest('.cert-paper > img')) event.preventDefault();
      });
      certsEl.addEventListener('pointermove', event => {
        if (!dragCard || event.pointerId !== dragPointerId) return;
        const deltaX = event.clientX - dragStartX;
        const deltaY = event.clientY - dragStartY;
        dragCard.style.setProperty('--cert-drag-x', `${deltaX}px`);
        dragCard.style.setProperty('--cert-drag-y', `${deltaY}px`);
        if (Math.hypot(deltaX, deltaY) > 8) dragged = true;
      });
      certsEl.addEventListener('pointerup', event => {
        if (dragStartX === null || event.pointerId !== dragPointerId) return;
        const deltaX = event.clientX - dragStartX;
        const deltaY = event.clientY - dragStartY;
        dragStartX = null;
        dragStartY = null;
        dragPointerId = null;
        dragCard?.classList.remove('is-dragging');
        stackStage.classList.remove('is-dragging');
        dragCard?.style.removeProperty('--cert-drag-x');
        dragCard?.style.removeProperty('--cert-drag-y');
        dragCard = null;
        dragged = Math.hypot(deltaX, deltaY) > 8;
        if (Math.abs(deltaX) >= window.innerWidth * .25 || Math.abs(deltaY) >= window.innerHeight * .25) {
          dragged = true;
          chooseCertificate(currentCertIndex + 1);
        } else {
          dragged = false;
          startCertificateTimer();
        }
      });
      certsEl.addEventListener('pointercancel', () => {
        if (!dragCard) return;
        dragCard.classList.remove('is-dragging');
        stackStage.classList.remove('is-dragging');
        dragCard.style.removeProperty('--cert-drag-x');
        dragCard.style.removeProperty('--cert-drag-y');
        dragCard = null;
        dragStartX = null;
        dragStartY = null;
        dragPointerId = null;
        startCertificateTimer();
      });
      certsEl.addEventListener('click', event => {
        if (dragged) { dragged = false; return; }
        const button = event.target.closest('[data-cert-index]');
        if (button) { chooseCertificate(Number(button.dataset.certIndex)); return; }
        const card = event.target.closest('[data-swap-index]');
        if (card && !event.target.closest('a')) {
          const cardIndex = Number(card.dataset.swapIndex);
          chooseCertificate(Number(card.dataset.stackPosition) === 0 ? currentCertIndex + 1 : cardIndex);
        }
      });
      stackStage.addEventListener('keydown', event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          event.preventDefault();
          chooseCertificate(currentCertIndex + 1);
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          event.preventDefault();
          chooseCertificate(currentCertIndex - 1);
        }
      });
      showCertificate(0);
      startCertificateTimer();
    } else {
      certsEl.innerHTML = '<div class="empty-state"><span class="empty-state-icon">&#10022;</span><p>Certifications will appear here as they’re earned. Add verified credentials to <strong>config.js</strong>.</p></div>';
    }
  }
  const contact = $('[data-contact]');
  if (contact) contact.innerHTML = data.email ? `<a class="button button-dark" href="mailto:${escapeHtml(data.email)}">Say hello <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path></svg></a>` : '<span class="button button-dark" aria-disabled="true" title="Add your email address in config.js">Add email in config.js</span>';
  const menuButton = $('.menu-toggle');
  const navLinks = $('.nav-links');
  menuButton?.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); navLinks.classList.toggle('is-open', open); });
  $$('.nav-link').forEach(link => link.addEventListener('click', () => { navLinks?.classList.remove('is-open'); menuButton?.setAttribute('aria-expanded', 'false'); }));
  const revealItems = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) { const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: .12 }); revealItems.forEach(el => observer.observe(el)); } else revealItems.forEach(el => el.classList.add('is-visible'));
  const sections = $$('main section[id]');
  if ('IntersectionObserver' in window && document.querySelector('.hero')) { const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (!entry.isIntersecting) return; $$('.nav-link[href^="#"]').forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)); }), { rootMargin: '-35% 0px -55% 0px' }); sections.forEach(section => observer.observe(section)); }
  const siteHeader = $('.site-header');
  if (siteHeader) {
    let progressFrame = 0;
    const updateScrollProgress = () => {
      if (progressFrame) return;
      progressFrame = window.requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight)) : 0;
        siteHeader.style.setProperty('--scroll-progress', String(progress));
        progressFrame = 0;
      });
    };
    window.addEventListener('scroll', updateScrollProgress, { passive:true });
    window.addEventListener('resize', updateScrollProgress);
    window.addEventListener('load', updateScrollProgress, { once:true });
    updateScrollProgress();
  }
})();

