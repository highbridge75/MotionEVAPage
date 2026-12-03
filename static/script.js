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
