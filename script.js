// Mobile navigation toggle
const nav = document.getElementById('nav');
const navToggle = document.getElementById('nav-toggle');
navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  })
);

const pages = [...document.querySelectorAll('main .page')];
const pageLinks = [...nav.querySelectorAll('a[href^="#"]')];

const showPage = id => {
  const activePage = pages.find(page => page.id === id) || pages[0];
  pages.forEach(page => {
    const active = page === activePage;
    page.hidden = !active;
    page.classList.toggle('is-active', active);
  });
  pageLinks.forEach(link => {
    if (link.hash === `#${activePage.id}`) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

pageLinks.forEach(link => {
  link.addEventListener('click', event => {
    const id = link.hash.slice(1);
    if (!pages.some(page => page.id === id)) return;
    event.preventDefault();
    if (window.location.hash !== link.hash) {
      window.history.pushState(null, '', link.hash);
    }
    showPage(id);
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('a[href^="#"]:not(.nav a)').forEach(link => {
  link.addEventListener('click', event => {
    const id = link.hash.slice(1);
    if (!pages.some(page => page.id === id)) return;
    event.preventDefault();
    if (window.location.hash !== link.hash) {
      window.history.pushState(null, '', link.hash);
    }
    showPage(id);
  });
});

const showPageFromHash = () => showPage(window.location.hash.slice(1) || 'home');
window.addEventListener('popstate', showPageFromHash);
window.addEventListener('hashchange', showPageFromHash);
showPageFromHash();

// Keep a readable fallback when a photo cannot be loaded.
document.querySelectorAll('.photo-card').forEach(card => {
  const image = card.querySelector('.photo-image');
  const fallback = card.querySelector('.photo-fallback');

  image.addEventListener('load', () => {
    image.hidden = false;
    fallback.hidden = true;
  });
  image.addEventListener('error', () => {
    image.hidden = true;
    fallback.hidden = false;
  });
  if (image.complete && image.naturalWidth === 0) {
    image.hidden = true;
    fallback.hidden = false;
  }
});

