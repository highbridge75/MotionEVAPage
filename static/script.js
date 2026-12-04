const COUNT = 16;
const player = document.getElementById('player');
const thumbs = document.getElementById('thumbs');

function select(i, button) {
  player.src = `static/videos/sample${i}.mp4`;
  player.poster = `static/posters/sample${i}.jpg`;
  player.play().catch(() => {});
  thumbs.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
  button.classList.add('active');
}

for (let i = 1; i <= COUNT; i += 1) {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', `Sample ${i}`);
  button.innerHTML = `<img src="static/posters/sample${i}.jpg" alt="Sample ${i}" loading="lazy"><span>${i}</span>`;
  button.addEventListener('click', () => select(i, button));
  if (i === 1) {
    button.classList.add('active');
  }
  thumbs.appendChild(button);
}

const copyButton = document.getElementById('copy-bibtex');

copyButton.addEventListener('click', () => {
  const text = document.getElementById('bibtex').textContent;
  const done = () => {
    copyButton.textContent = 'Copied';
    setTimeout(() => {
      copyButton.textContent = 'Copy';
    }, 1500);
  };
  const fallback = () => {
    const area = document.createElement('textarea');
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
    done();
  };
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(done, fallback);
  } else {
    fallback();
  }
});

// the menu scrolls to its section without adding "#..." to the address, so a copied link opens the page at the top
document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
