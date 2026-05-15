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

const mazeEl      = document.getElementById('maze');
const winEl       = document.getElementById('win');
const labelEl     = document.getElementById('level-label');
const winTimeEl   = document.getElementById('win-time');
const feedbackEl  = document.getElementById('share-feedback');
const shareUrlEl  = document.getElementById('share-url');
const timerEl     = document.getElementById('timer');
const challengeEl = document.getElementById('challenge-banner');
const dpadEl      = document.getElementById('dpad');

let timerInterval = null;
let lastElapsed   = 0;

function getCellSize(cols) {
  var available = window.innerWidth - 48;
  return Math.max(18, Math.min(32, Math.floor(available / cols)));
}

function startTimerDisplay() {
  clearInterval(timerInterval);
  timerEl.textContent = formatTime(0);
  timerEl.style.display = 'block';
  timerInterval = setInterval(function() {
    timerEl.textContent = formatTime(Date.now() - timerStart);
  }, 100);
}

function stopTimerDisplay() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerEl.style.display = 'none';
}

function formatTime(ms) {
  var s = ms / 1000;
  var m = Math.floor(s / 60);
  var rem = (s % 60).toFixed(2);
  if (parseFloat(rem) < 10) rem = '0' + rem;
  return m > 0 ? m + ':' + rem : (s).toFixed(2) + 's';
}

function getShareUrl() {
  var h = window.location.hostname;
  var base = (!h || h === 'localhost' || h === '127.0.0.1')
    ? 'https://ahmrehman01-maker.github.io/maze-game/'
    : window.location.href.split('?')[0];
  return base + '?t=' + lastElapsed;
}

function showWin(elapsed) {
  lastElapsed = elapsed;
  stopTimerDisplay();
  winTimeEl.textContent = formatTime(elapsed);
  shareUrlEl.textContent = getShareUrl();
  mazeEl.style.display  = 'none';
  dpadEl.style.display  = 'none';
  winEl.style.display   = 'flex';
}

function startLevel(index) {
  state.levelIndex = index;
  if (index === 0) {
    timerStart = Date.now();
    startTimerDisplay();
  }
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
  var cell = getCellSize(cols);
  mazeEl.style.setProperty('--cell', cell + 'px');
  mazeEl.style.gridTemplateColumns = 'repeat(' + cols + ', ' + cell + 'px)';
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
  var url  = getShareUrl();
  var text = 'I finished the Maze Game in ' + winTimeEl.textContent + '! Can you beat it?';

  if (navigator.share) {
    navigator.share({ title: 'Maze Game', text: text, url: url }).catch(function() {});
    return;
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(function() {
      feedbackEl.textContent = 'Link copied!';
    }).catch(function() {
      feedbackEl.textContent = url;
    });
  } else {
    feedbackEl.textContent = url;
  }
});

document.getElementById('play-again').addEventListener('click', function() {
  feedbackEl.textContent = '';
  winEl.style.display   = 'none';
  mazeEl.style.display  = 'grid';
  dpadEl.style.display  = '';
  startLevel(0);
});

// Swipe controls for mobile
var touchX = 0, touchY = 0;
mazeEl.addEventListener('touchstart', function(e) {
  touchX = e.touches[0].clientX;
  touchY = e.touches[0].clientY;
  e.preventDefault();
}, { passive: false });
mazeEl.addEventListener('touchend', function(e) {
  var dx = e.changedTouches[0].clientX - touchX;
  var dy = e.changedTouches[0].clientY - touchY;
  var adx = Math.abs(dx), ady = Math.abs(dy);
  if (Math.max(adx, ady) < 20) return;
  if (adx > ady) { move(dx > 0 ? 1 : -1, 0); }
  else           { move(0, dy > 0 ? 1 : -1); }
  e.preventDefault();
}, { passive: false });

// D-pad controls
(function() {
  var dirs = [
    ['btn-up',    0, -1],
    ['btn-down',  0,  1],
    ['btn-left', -1,  0],
    ['btn-right', 1,  0]
  ];
  dirs.forEach(function(d) {
    document.getElementById(d[0]).addEventListener('pointerdown', function(e) {
      e.preventDefault();
      move(d[1], d[2]);
    });
  });
})();

// Recompute cell size on orientation change / resize
window.addEventListener('resize', function() {
  if (winEl.style.display !== 'flex') render();
});

// Show challenge banner if URL contains a score to beat
(function() {
  var params = new URLSearchParams(window.location.search);
  var t = parseInt(params.get('t'), 10);
  if (!isNaN(t) && t > 0) {
    challengeEl.textContent = 'Challenge: can you beat ' + formatTime(t) + '?';
    challengeEl.style.display = 'block';
  }
})();

startLevel(0);
