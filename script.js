(() => {
  'use strict';
  const config = window.ZURIBOP_CONFIG || {};
  function httpsURL(value) { try { const url = new URL(value); return url.protocol === 'https:' ? url.href : ''; } catch { return ''; } }
  const channel = httpsURL(config.youtubeChannel) || 'https://www.youtube.com/@ZuriBopKids';
  const episode = httpsURL(config.episodeOneUrl);
  document.querySelectorAll('[data-youtube]').forEach(a => a.href = channel);
  document.querySelectorAll('[data-episode]').forEach(a => {
    a.href = episode || channel;
    if (episode) {
      if (a.classList.contains('episode-art')) a.setAttribute('aria-label', "Watch Kairo's Big Hop on YouTube");
      else a.textContent = 'Watch the episode ↗';
    }
  });
  const email = typeof config.contactEmail === 'string' ? config.contactEmail.trim() : '';
  const contact = document.getElementById('contact-link');
  if (contact && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    contact.href = 'mailto:' + email;
    contact.textContent = email;
    document.getElementById('contact-pending').hidden = true;
    document.getElementById('contact-ready').hidden = false;
  }
  const newsletter = httpsURL(config.newsletterUrl);
  const adultCheck = document.getElementById('adult-confirm');
  const newsletterOpen = document.getElementById('newsletter-open');
  // Require both a configured public form and a privacy contact before enabling.
  const ready = newsletter && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email);
  if (ready && adultCheck && newsletterOpen) {
    document.getElementById('newsletter-pending').hidden = true;
    document.getElementById('newsletter-ready').hidden = false;
    adultCheck.addEventListener('change', () => { newsletterOpen.disabled = !adultCheck.checked; });
    newsletterOpen.addEventListener('click', () => { if (adultCheck.checked) window.open(newsletter, '_blank', 'noopener,noreferrer'); });
  }
  const privacyNewsletter = document.getElementById('privacy-newsletter');
  if (ready && privacyNewsletter) privacyNewsletter.hidden = false;
  const question = document.getElementById('game-question');
  if (!question) return;
  const rounds = ['yellow','blue','red','green'];
  let round = 0, solved = false;
  const buttons = Array.from(document.querySelectorAll('.color-choice'));
  const feedback = document.getElementById('game-feedback');
  const progress = document.getElementById('game-progress');
  const next = document.getElementById('game-next');
  function render() {
    solved = false;
    question.textContent = `Find the ${rounds[round]} circle!`;
    progress.textContent = `${round + 1} / ${rounds.length}`;
    feedback.textContent = 'Choose a circle.';
    next.hidden = true;
    buttons.forEach(b => { b.disabled = false; b.classList.remove('correct'); });
  }
  buttons.forEach(b => b.addEventListener('click', () => {
    if (solved) return;
    if (b.dataset.color !== rounds[round]) { feedback.textContent = 'Good try! Look for ' + rounds[round] + '.'; return; }
    solved = true; b.classList.add('correct');
    feedback.textContent = round === rounds.length - 1 ? 'Wonderful! You found all four colors!' : `You found ${rounds[round]}! Great job!`;
    next.textContent = round === rounds.length - 1 ? 'Play again ↻' : 'Next color →';
    next.hidden = false;
    next.focus();
  }));
  next.addEventListener('click', () => { round = (round + 1) % rounds.length; render(); buttons[0].focus(); });
})();
