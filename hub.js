// ===== HUB NAVIGATION =====
let activeGame = null;

function launchGame(name) {
  // Hide hub
  document.getElementById('hub').classList.add('hidden');

  // Show selected game
  document.getElementById(name + 'Game').classList.remove('hidden');
  activeGame = name;

  // Init game if needed
  if (name === 'snake') {
    initSnake();
  } else if (name === 'puzzle') {
    reset();
  } else if (name === 'racing') {
    // Racing menu is already visible inside racingGame wrapper
    document.getElementById('racingHud').style.display = 'grid';
  }
}

function backToHub() {
  // Stop snake loop
  if (activeGame === 'snake' && typeof snakeAnimId !== 'undefined') {
    cancelAnimationFrame(snakeAnimId);
    snakeRunning = false;
  }
  // Stop racing loop
  if (activeGame === 'racing') {
    if (typeof animId !== 'undefined' && animId) cancelAnimationFrame(animId);
    if (typeof state !== 'undefined') state.run = false;
    // Reset racing menu
    const menu = document.getElementById('menu');
    menu.style.display = 'flex';
    menu.innerHTML = '<h1>🏎️ Car Racing</h1><p>Arrow Keys / WASD للتحريك</p><button id="startBtn" class="game-btn" onclick="start()">ابدأ اللعبة</button>';
    document.getElementById('gameArea').innerHTML = '';
    document.getElementById('gameArea').classList.remove('flash');
  }

  // Hide all game wrappers
  document.querySelectorAll('.game-wrapper').forEach(el => el.classList.add('hidden'));

  // Show hub
  document.getElementById('hub').classList.remove('hidden');
  activeGame = null;
}
