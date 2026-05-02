// ===== PUZZLE GAME =====
const puzzleImages = [
  'https://picsum.photos/id/1015/600/600',
  'https://picsum.photos/id/1025/600/600',
  'https://picsum.photos/id/1043/600/600',
  'https://picsum.photos/id/1069/600/600'
];

let puzzleImg = '', puzzleArr = [];

function reset() {
  const boardPuzzle = document.getElementById('boardPuzzle');
  puzzleImg = puzzleImages[Math.floor(Math.random() * puzzleImages.length)];
  puzzleArr = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0];
  for (let i = puzzleArr.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [puzzleArr[i], puzzleArr[j]] = [puzzleArr[j], puzzleArr[i]];
  }
  drawPuzzle();
}

function drawPuzzle() {
  const boardPuzzle = document.getElementById('boardPuzzle');
  boardPuzzle.innerHTML = '';
  puzzleArr.forEach((n, i) => {
    let d = document.createElement('div');
    d.className = 'tile' + (n === 0 ? ' empty' : '');
    if (n !== 0) {
      let row = Math.floor((n - 1) / 4), col = (n - 1) % 4;
      d.style.backgroundImage = `url(${puzzleImg})`;
      d.style.backgroundPosition = `-${col * 105}px -${row * 105}px`;
    }
    d.onclick = () => puzzleMove(i);
    boardPuzzle.appendChild(d);
  });
}

function puzzleMove(i) {
  let e = puzzleArr.indexOf(0);
  let ok = [e-1, e+1, e-4, e+4].includes(i);
  if (!ok) return;
  [puzzleArr[i], puzzleArr[e]] = [puzzleArr[e], puzzleArr[i]];
  drawPuzzle();
  if (puzzleArr.join() === '1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0')
    setTimeout(() => alert('🎉 حليت البازل!'), 100);
}

function restartPuzzle() { reset(); }
