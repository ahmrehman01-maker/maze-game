// Cell values: 0=path, 1=wall, 2=player start, 3=exit

const levels = [
  // Level 1
  [
    [1,1,1,1,1,1,1,1,1,1,1,1],
    [1,2,0,0,0,0,1,0,0,0,0,1],
    [1,1,1,1,0,1,1,0,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,1,0,1],
    [1,0,1,1,1,1,1,1,0,1,0,1],
    [1,0,0,0,0,0,0,1,0,0,0,1],
    [1,1,1,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,1,1,1,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,3,1],
    [1,1,1,1,1,1,1,1,1,1,1,1],
  ],
  // Level 2
  [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,2,0,0,1,0,0,0,1,0,0,0,0,1],
    [1,1,1,0,1,0,1,0,1,0,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,0,0,1,0,1],
    [1,0,1,1,1,1,1,1,1,1,0,1,0,1],
    [1,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,1,1,1,1,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,0,1,0,0,0,1,0,1],
    [1,0,1,1,1,1,1,1,1,1,0,1,0,1],
    [1,0,1,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,1,0,1,1,1,1,1,1,1,1,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,3,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  ],
  // Level 3
  [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,2,0,0,0,1,0,0,0,0,1,0,0,0,0,1],
    [1,1,1,1,0,1,0,1,1,0,1,0,1,1,0,1],
    [1,0,0,0,0,0,0,0,1,0,0,0,1,0,0,1],
    [1,0,1,1,1,1,1,0,1,1,1,1,1,0,1,1],
    [1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,0,1,1,1,1,1,1,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1],
    [1,0,1,1,1,1,1,1,1,1,1,1,0,1,0,1],
    [1,0,1,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,1,0,1,1,1,1,1,1,0,1,1,1,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,0,1,1,1,1,1,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,0,0,0,0,1,0,1],
    [1,0,1,1,1,1,1,0,1,1,1,0,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,3,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  ],
  // Level 4
  [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,2,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,1],
    [1,1,1,1,1,0,1,0,1,1,1,0,1,0,1,1,0,1],
    [1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,1],
    [1,0,1,1,1,1,1,1,1,0,1,1,1,1,0,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0,1],
    [1,0,1,0,1,0,1,1,1,1,1,1,1,1,0,1,0,1],
    [1,0,1,0,0,0,1,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,1,1,1,1,1,0,1,1,1,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
    [1,0,1,1,1,1,1,1,1,1,1,0,1,1,1,1,0,1],
    [1,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1],
    [1,0,0,0,1,1,1,1,1,1,1,1,1,0,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,3,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  ],
  // Level 5
  [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,2,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,1,1,0,1,0,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,1],
    [1,0,1,1,1,1,1,1,1,1,1,0,1,1,1,1,0,1,0,1],
    [1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,1,0,1,1,1,1,1,1,1,1,1,1,0,1,1,1,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,1,0,1],
    [1,1,1,1,1,0,1,1,1,1,1,1,0,1,1,1,0,1,0,1],
    [1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,1,1,1,1,1,0,1,1,1,1,1,1,0,1,1,1,0,1],
    [1,0,1,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,1],
    [1,0,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1],
    [1,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,1,0,1],
    [1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1,0,1],
    [1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,1],
    [1,0,1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
    [1,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1],
    [1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,0,1,1,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,3,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  ],
];

const WALL = 1, START = 2, EXIT = 3;

const state = { x: 0, y: 0, levelIndex: 0 };
let timerStart = null;

const mazeEl    = document.getElementById('maze');
const winEl     = document.getElementById('win');
const labelEl   = document.getElementById('level-label');
const winTimeEl = document.getElementById('win-time');
const feedbackEl= document.getElementById('share-feedback');
const cardCanvas= document.getElementById('share-card');

function formatTime(ms) {
  var s = ms / 1000;
  var m = Math.floor(s / 60);
  var rem = (s % 60).toFixed(2);
  if (parseFloat(rem) < 10) rem = '0' + rem;
  return m > 0 ? m + ':' + rem : (s).toFixed(2) + 's';
}

function drawShareCard(timeStr) {
  var W = cardCanvas.width, H = cardCanvas.height;
  var ctx = cardCanvas.getContext('2d');

  // Background
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(0, 0, W, H);

  // Subtle grid pattern
  ctx.strokeStyle = '#ffffff08';
  ctx.lineWidth = 1;
  for (var i = 0; i < W; i += 32) { ctx.beginPath(); ctx.moveTo(i,0); ctx.lineTo(i,H); ctx.stroke(); }
  for (var j = 0; j < H; j += 32) { ctx.beginPath(); ctx.moveTo(0,j); ctx.lineTo(W,j); ctx.stroke(); }

  // Top accent bar
  var grad = ctx.createLinearGradient(0,0,W,0);
  grad.addColorStop(0, '#60a5fa');
  grad.addColorStop(1, '#4ade80');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, 5);

  // Title
  ctx.fillStyle = '#a0b4ff';
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('MAZE GAME', W / 2, 56);

  // Subtitle
  ctx.fillStyle = '#6a7fa8';
  ctx.font = '14px system-ui, sans-serif';
  ctx.fillText('ALL ' + levels.length + ' LEVELS COMPLETED', W / 2, 84);

  // Divider
  ctx.strokeStyle = '#2e3a5a';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(60, 100); ctx.lineTo(W - 60, 100); ctx.stroke();

  // Time label
  ctx.fillStyle = '#6a7fa8';
  ctx.font = '13px system-ui, sans-serif';
  ctx.fillText('TOTAL TIME', W / 2, 130);

  // Time value
  ctx.font = 'bold 68px system-ui, sans-serif';
  var tgrad = ctx.createLinearGradient(0, 140, 0, 210);
  tgrad.addColorStop(0, '#ffffff');
  tgrad.addColorStop(1, '#a0b4ff');
  ctx.fillStyle = tgrad;
  ctx.fillText(timeStr, W / 2, 210);

  // Bottom tag
  ctx.fillStyle = '#2e3a5a';
  ctx.fillRect(0, H - 36, W, 36);
  ctx.fillStyle = '#4ade80';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText('maze-game  •  play to beat it', W / 2, H - 14);
}

function showWin(elapsed) {
  var timeStr = formatTime(elapsed);
  winTimeEl.textContent = timeStr;
  mazeEl.style.display = 'none';
  winEl.style.display  = 'flex';
  drawShareCard(timeStr);
}

function startLevel(index) {
  state.levelIndex = index;
  if (index === 0) timerStart = Date.now();
  const grid = levels[index];
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] === START) { state.x = c; state.y = r; }
    }
  }
  labelEl.textContent = 'Level ' + (index + 1) + ' of ' + levels.length;
  render();
}

function render() {
  const grid = levels[state.levelIndex];
  const cols = grid[0].length;
  mazeEl.style.gridTemplateColumns = 'repeat(' + cols + ', 32px)';
  mazeEl.innerHTML = '';
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      if (r === state.y && c === state.x) {
        cell.classList.add('player');
      } else if (grid[r][c] === WALL) {
        cell.classList.add('wall');
      } else if (grid[r][c] === EXIT) {
        cell.classList.add('exit');
      } else {
        cell.classList.add('path');
      }
      mazeEl.appendChild(cell);
    }
  }
}

function move(dx, dy) {
  const nx = state.x + dx;
  const ny = state.y + dy;
  const grid = levels[state.levelIndex];
  if (ny < 0 || ny >= grid.length || nx < 0 || nx >= grid[0].length) return;
  if (grid[ny][nx] === WALL) return;
  state.x = nx;
  state.y = ny;
  if (grid[ny][nx] === EXIT) {
    if (state.levelIndex + 1 < levels.length) {
      startLevel(state.levelIndex + 1);
    } else {
      showWin(Date.now() - timerStart);
    }
    return;
  }
  render();
}

document.addEventListener('keydown', function(e) {
  switch (e.key) {
    case 'ArrowUp':    case 'w': case 'W': e.preventDefault(); move( 0, -1); break;
    case 'ArrowDown':  case 's': case 'S': e.preventDefault(); move( 0,  1); break;
    case 'ArrowLeft':  case 'a': case 'A': e.preventDefault(); move(-1,  0); break;
    case 'ArrowRight': case 'd': case 'D': e.preventDefault(); move( 1,  0); break;
  }
});

document.getElementById('share-btn').addEventListener('click', function() {
  feedbackEl.textContent = '';
  var dataUrl = cardCanvas.toDataURL('image/png');

  // Try Web Share API with image file (works on iOS/mobile)
  if (navigator.share && navigator.canShare) {
    cardCanvas.toBlob(function(blob) {
      var file = new File([blob], 'maze-result.png', { type: 'image/png' });
      if (navigator.canShare({ files: [file] })) {
        navigator.share({
          files: [file],
          title: 'Maze Game',
          text: 'I completed the Maze Game in ' + winTimeEl.textContent + '!'
        }).catch(function() {});
        return;
      }
      // Web Share without file — copy data URL as fallback
      copyDataUrl(dataUrl);
    });
    return;
  }

  copyDataUrl(dataUrl);
});

function copyDataUrl(dataUrl) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(dataUrl).then(function() {
      feedbackEl.textContent = 'Image URL copied — paste it in Messages or any browser to view!';
    }).catch(function() { downloadCard(dataUrl); });
  } else {
    downloadCard(dataUrl);
  }
}

function downloadCard(dataUrl) {
  var a = document.createElement('a');
  a.href = dataUrl;
  a.download = 'maze-result.png';
  a.click();
  feedbackEl.textContent = 'Image saved — attach it to your message!';
}

document.getElementById('play-again').addEventListener('click', function() {
  feedbackEl.textContent = '';
  winEl.style.display  = 'none';
  mazeEl.style.display = 'grid';
  startLevel(0);
});

startLevel(0);
