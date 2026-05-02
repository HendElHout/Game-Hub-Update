// ===== SNAKE GAME =====
let snakeInputDir = {x:0, y:0};
let snakeSpeed = 8;
let snakeScore = 0;
let snakeLastPaintTime = 0;
let snakeArr = [{x:13, y:15}];
let snakeFood = {x:6, y:7};
let snakeAnimId = null;
let snakeRunning = false;
let snakeHiscore = +(localStorage.getItem('snakeHiscore') || 0);

function initSnake() {
  const board = document.getElementById('board');
  const scoreBox = document.getElementById('scoreBox');
  const hiscoreBox = document.getElementById('hiscoreBox');

  snakeArr = [{x:13, y:15}];
  snakeInputDir = {x:0, y:0};
  snakeScore = 0;
  snakeSpeed = 8;
  snakeRunning = true;

  scoreBox.innerHTML = 'Score: 0';
  hiscoreBox.innerHTML = 'HiScore: ' + snakeHiscore;

  snakeAnimId = requestAnimationFrame(snakeMain);
}

function snakeMain(t) {
  if (!snakeRunning) return;
  snakeAnimId = requestAnimationFrame(snakeMain);
  if ((t - snakeLastPaintTime) / 1000 < 1 / snakeSpeed) return;
  snakeLastPaintTime = t;
  snakeEngine();
}

function snakeCollide() {
  let h = snakeArr[0];
  for (let i = 1; i < snakeArr.length; i++)
    if (snakeArr[i].x == h.x && snakeArr[i].y == h.y) return true;
  return h.x <= 0 || h.y <= 0 || h.x >= 18 || h.y >= 18;
}

function snakeEngine() {
  const board = document.getElementById('board');
  const scoreBox = document.getElementById('scoreBox');
  const hiscoreBox = document.getElementById('hiscoreBox');

  if (snakeCollide()) {
    snakeArr = [{x:13, y:15}];
    snakeInputDir = {x:0, y:0};
    snakeScore = 0;
    scoreBox.innerHTML = 'Score: 0';
  }

  if (snakeArr[0].x == snakeFood.x && snakeArr[0].y == snakeFood.y) {
    snakeScore++;
    if (snakeScore > snakeHiscore) {
      snakeHiscore = snakeScore;
      localStorage.setItem('snakeHiscore', snakeHiscore);
    }
    scoreBox.innerHTML = 'Score: ' + snakeScore;
    hiscoreBox.innerHTML = 'HiScore: ' + snakeHiscore;
    snakeArr.unshift({...snakeArr[0]});
    snakeFood = {x: 2 + Math.floor(Math.random() * 14), y: 2 + Math.floor(Math.random() * 14)};
  }

  for (let i = snakeArr.length - 2; i >= 0; i--)
    snakeArr[i+1] = {...snakeArr[i]};
  snakeArr[0].x += snakeInputDir.x;
  snakeArr[0].y += snakeInputDir.y;

  board.innerHTML = '';
  snakeArr.forEach((cell, i) => {
    let d = document.createElement('div');
    d.style.gridRowStart = cell.y;
    d.style.gridColumnStart = cell.x;
    d.className = i ? 'snake' : 'head';
    board.appendChild(d);
  });

  let f = document.createElement('div');
  f.style.gridRowStart = snakeFood.y;
  f.style.gridColumnStart = snakeFood.x;
  f.className = 'food';
  board.appendChild(f);
}

window.addEventListener('keydown', e => {
  if (activeGame !== 'snake') return;
  if (e.key == 'ArrowUp')    snakeInputDir = {x:0,  y:-1};
  if (e.key == 'ArrowDown')  snakeInputDir = {x:0,  y:1};
  if (e.key == 'ArrowLeft')  snakeInputDir = {x:-1, y:0};
  if (e.key == 'ArrowRight') snakeInputDir = {x:1,  y:0};
});
