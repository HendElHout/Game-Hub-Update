// ===== RACING GAME =====
const getArea  = () => document.getElementById("gameArea");
const getMenu  = () => document.getElementById("menu");
const scoreEl  = () => document.getElementById("score");
const bestEl   = () => document.getElementById("best");
const levelEl  = () => document.getElementById("level");

// Bind start button (called after DOM ready and also after game-over re-render)
document.addEventListener('click', e => {
  if (e.target && e.target.id === 'startBtn') start();
});

let keys = {};
let state = { run: false, score: 0, best: 0, speed: 5, level: 1, x: 183, y: 620 };
let animId = null;

document.addEventListener("keydown", e => {
  if (activeGame === 'racing') keys[e.key.toLowerCase()] = true;
});
document.addEventListener("keyup",   e => { keys[e.key.toLowerCase()] = false; });

// Touch support for racing
let touchStartX = null;
document.addEventListener("touchstart", e => { touchStartX = e.touches[0].clientX; }, { passive: true });
document.addEventListener("touchmove", e => {
  if (touchStartX === null || activeGame !== 'racing') return;
  const dx = e.touches[0].clientX - touchStartX;
  if (dx < -10) { keys['arrowleft'] = true;  keys['arrowright'] = false; }
  else if (dx > 10) { keys['arrowright'] = true; keys['arrowleft'] = false; }
}, { passive: true });
document.addEventListener("touchend", () => {
  keys['arrowleft'] = false; keys['arrowright'] = false; touchStartX = null;
});

function start() {
  if (animId) cancelAnimationFrame(animId);
  const area = getArea();
  area.innerHTML = '';
  area.classList.remove('flash');
  getMenu().style.display = 'none';
  state = { ...state, run: true, score: 0, speed: 5, level: 1, x: 183, y: 620 };

  for (let i = 0; i < 7; i++) {
    let d = document.createElement('div');
    d.className = 'line'; d.y = i * 130;
    d.style.top = d.y + 'px'; area.appendChild(d);
  }

  for (let i = 0; i < 4; i++) spawnEnemy(i * -240);

  let car = document.createElement('div');
  car.className = 'car'; car.id = 'player';
  car.style.left = state.x + 'px'; car.style.top = state.y + 'px';
  area.appendChild(car);

  animId = requestAnimationFrame(loop);
}

function spawnEnemy(y) {
  const area = getArea();
  let e = document.createElement('div');
  e.className = 'enemy'; e.y = y;
  e.style.top = y + 'px';
  e.style.left = (20 + Math.random() * 326 | 0) + 'px';
  area.appendChild(e);
}

function loop() {
  if (!state.run) return;
  const area = getArea();
  let car = document.getElementById('player');

  area.querySelectorAll('.line').forEach(l => {
    l.y += state.speed;
    if (l.y > 800) l.y = -130;
    l.style.top = l.y + 'px';
  });

  area.querySelectorAll('.enemy').forEach(e => {
    e.y += state.speed;
    if (e.y > 880) {
      e.y = -220;
      e.style.left = (20 + Math.random() * 326 | 0) + 'px';
    }
    e.style.top = e.y + 'px';
    if (hitShrunk(car, e, 14)) gameOver();
  });

  const moveSpeed = state.speed + 2;
  if ((keys['arrowleft']  || keys['a']) && state.x > 10)  state.x -= moveSpeed;
  if ((keys['arrowright'] || keys['d']) && state.x < 356) state.x += moveSpeed;
  if ((keys['arrowup']    || keys['w']) && state.y > 10)  state.y -= moveSpeed;
  if ((keys['arrowdown']  || keys['s']) && state.y < 660) state.y += moveSpeed;

  car.style.left = state.x + 'px';
  car.style.top  = state.y + 'px';

  state.score++;
  if (state.score > state.best) state.best = state.score;
  if (state.score % 500 === 0) {
    state.level++;
    state.speed = Math.min(15, state.speed + 0.7);
    showLevelUp();
  }

  scoreEl().textContent = 'Score: ' + state.score;
  bestEl().textContent  = 'Best: '  + state.best;
  levelEl().textContent = 'Level: ' + state.level;

  animId = requestAnimationFrame(loop);
}

function hitShrunk(a, b, margin) {
  const r1 = a.getBoundingClientRect(), r2 = b.getBoundingClientRect();
  const a1 = { top: r1.top+margin, bottom: r1.bottom-margin, left: r1.left+margin, right: r1.right-margin };
  const a2 = { top: r2.top+margin, bottom: r2.bottom-margin, left: r2.left+margin, right: r2.right-margin };
  return !(a1.bottom < a2.top || a1.top > a2.bottom || a1.right < a2.left || a1.left > a2.right);
}

function showLevelUp() {
  const area = getArea();
  let msg = document.createElement('div');
  msg.className = 'levelup-msg';
  msg.textContent = 'Level ' + state.level + '!';
  area.appendChild(msg);
  setTimeout(() => msg.remove(), 1200);
}

function gameOver() {
  state.run = false;
  cancelAnimationFrame(animId);
  getArea().classList.add('flash');
  setTimeout(() => {
    const menu = getMenu();
    menu.style.display = 'flex';
    menu.innerHTML =
      '<h1>Game Over</h1>' +
      '<p>Score: <strong>' + state.score + '</strong></p>' +
      '<p>Best: <strong>' + state.best + '</strong></p>' +
      '<button id="startBtn" class="game-btn">🔄 Restart</button>';
  }, 350);
}
