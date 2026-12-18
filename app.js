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
  $$('[data-socials]').forEach(container => container.innerHTML = socials.map(item => `<a class="social-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer"><span class="social-icon" aria-hidden="true">${escapeHtml(item.icon || item.name[0])}</span>${escapeHtml(item.name)}</a>`).join(''));
  const mockup = visual => `<div class="project-visual visual-${escapeHtml(visual || 'portfolio')}" aria-hidden="true"><div class="mock-window"><div class="mock-bar"><i></i><i></i><i></i></div><div class="mock-layout"><div class="mock-sidebar"></div><div class="mock-content"><div class="mock-line short"></div><div class="mock-line"></div><div class="mock-line"></div><div class="mock-tile-row"><div class="mock-tile"></div><div class="mock-tile"></div><div class="mock-tile"></div></div></div></div></div></div>`;
  const projectCard = project => `<article class="project-card">${mockup(project.visual)}<div class="project-body"><span class="project-category">${escapeHtml(project.category)}</span><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.description)}</p><div class="tag-list">${(project.technologies || []).map(tech => `<span class="tag">${escapeHtml(tech)}</span>`).join('')}</div>${project.liveUrl || project.sourceUrl ? `<div class="project-links">${project.liveUrl ? `<a class="project-link" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">View project ↗</a>` : ''}${project.sourceUrl ? `<a class="project-link" href="${escapeHtml(project.sourceUrl)}" target="_blank" rel="noopener noreferrer">Source code ↗</a>` : ''}</div>` : ''}</div></article>`;
  const projects = data.projects || [];
  const featuredEl = $('[data-featured-projects]');
  if (featuredEl) featuredEl.innerHTML = projects.filter(project => project.featured).slice(0, 3).map(projectCard).join('');
  const allEl = $('[data-all-projects]');
  const filtersEl = $('[data-project-filters]');
  if (allEl) {
    const categories = ['All', ...new Set(projects.map(project => project.category).filter(Boolean))];
    if (filtersEl) filtersEl.innerHTML = categories.map((category, i) => `<button type="button" class="filter-button${i === 0 ? ' active' : ''}" data-filter="${escapeHtml(category)}" aria-pressed="${i === 0}">${escapeHtml(category)}</button>`).join('');
    const renderProjects = category => { const filtered = category === 'All' ? projects : projects.filter(project => project.category === category); allEl.innerHTML = filtered.length ? filtered.map(projectCard).join('') : '<div class="empty-state"><span class="empty-state-icon">✳</span><p>No projects in this category yet.</p></div>'; };
    renderProjects('All');
    filtersEl?.addEventListener('click', event => { const button = event.target.closest('[data-filter]'); if (!button) return; $$('.filter-button', filtersEl).forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); }); renderProjects(button.dataset.filter); });
  }
  const skillsEl = $('[data-skills]');
  if (skillsEl) skillsEl.innerHTML = (data.skills || []).map(group => `<article class="skill-card"><span class="skill-icon" aria-hidden="true">${escapeHtml(group.icon || '✳')}</span><h3>${escapeHtml(group.category)}</h3><div class="tag-list">${group.technologies.map(tech => `<span class="tag">${escapeHtml(tech)}</span>`).join('')}</div></article>`).join('');
  const certsEl = $('[data-certifications]');
  if (certsEl) certsEl.innerHTML = data.certifications?.length ? data.certifications.map(cert => `<article class="cert-card"><div class="cert-placeholder" aria-hidden="true">${cert.image ? `<img src="${escapeHtml(cert.image)}" alt="">` : '✳'}</div><h3>${escapeHtml(cert.name)}</h3><p>${escapeHtml(cert.issuer)}${cert.date ? ` · ${escapeHtml(cert.date)}` : ''}</p>${cert.credentialId ? `<p>Credential ID: ${escapeHtml(cert.credentialId)}</p>` : ''}${cert.url ? `<a class="project-link" href="${escapeHtml(cert.url)}" target="_blank" rel="noopener noreferrer">View certificate ↗</a>` : ''}</article>`).join('') : '<div class="empty-state"><span class="empty-state-icon">✳</span><p>Certifications will appear here as they’re earned. Add verified credentials to <strong>config.js</strong>.</p></div>';
  const contact = $('[data-contact]');
  if (contact) contact.innerHTML = data.email ? `<a class="button button-dark" href="mailto:${escapeHtml(data.email)}">Say hello <span aria-hidden="true">↗</span></a>` : '<span class="button button-dark" aria-disabled="true" title="Add your email address in config.js">Add email in config.js</span>';
  const menuButton = $('.menu-toggle');
  const navLinks = $('.nav-links');
  menuButton?.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); navLinks.classList.toggle('is-open', open); });
  $$('.nav-link').forEach(link => link.addEventListener('click', () => { navLinks?.classList.remove('is-open'); menuButton?.setAttribute('aria-expanded', 'false'); }));
  const revealItems = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) { const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: .12 }); revealItems.forEach(el => observer.observe(el)); } else revealItems.forEach(el => el.classList.add('is-visible'));
  const sections = $$('main section[id]');
  if ('IntersectionObserver' in window && document.querySelector('.hero')) { const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (!entry.isIntersecting) return; $$('.nav-link[href^="#"]').forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)); }), { rootMargin: '-35% 0px -55% 0px' }); sections.forEach(section => observer.observe(section)); }
})();
