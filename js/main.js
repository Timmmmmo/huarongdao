/**
 * 三国华容道 - 抖音小游戏版本
 * 主游戏逻辑
 */

// 获取画布和上下文
const canvas = tt.createCanvas();
const ctx = canvas.getContext('2d');

// 游戏配置
const CONFIG = {
  CELL_SIZE: 70,
  BOARD_WIDTH: 4,
  BOARD_HEIGHT: 5,
  BOARD_X: (canvas.width - 280) / 2,
  BOARD_Y: 100
};

// 关卡数据
const LEVELS = [
  {
    name: '横刀立马',
    minSteps: 81,
    pieces: [
      { type: 'caocao', x: 1, y: 0 },
      { type: 'guanyu', x: 1, y: 2 },
      { type: 'general', x: 0, y: 0, name: '张' },
      { type: 'general', x: 3, y: 0, name: '赵' },
      { type: 'general', x: 0, y: 2, name: '马' },
      { type: 'general', x: 3, y: 2, name: '黄' },
      { type: 'soldier', x: 0, y: 4, name: '兵' },
      { type: 'soldier', x: 1, y: 3, name: '卒' },
      { type: 'soldier', x: 2, y: 3, name: '甲' },
      { type: 'soldier', x: 3, y: 4, name: '乙' }
    ]
  }
];

// 棋子尺寸
const PIECE_SIZES = {
  caocao: { width: 2, height: 2 },
  guanyu: { width: 2, height: 1 },
  general: { width: 1, height: 2 },
  soldier: { width: 1, height: 1 }
};

// 棋子颜色
const PIECE_COLORS = {
  caocao: { bg: '#ff6b6b', border: '#feca57', text: '#ffffff' },
  guanyu: { bg: '#26de81', border: '#7bed9f', text: '#ffffff' },
  general: { bg: '#45aaf2', border: '#70a1ff', text: '#ffffff' },
  soldier: { bg: '#ffa502', border: '#ffbe76', text: '#ffffff' }
};

// 游戏状态
let gameState = {
  currentLevel: 0,
  moveCount: 0,
  maxSteps: 0,
  remainingSteps: 0,
  startTime: null,
  pieces: [],
  history: [],
  isPlaying: true,
  selectedPiece: null,
  touchStartX: 0,
  touchStartY: 0,
  isDragging: false
};

// 初始化游戏
function init() {
  loadLevel(0);
  setupEvents();
  startTimer();
  gameLoop();
}

// 加载关卡
function loadLevel(levelIndex) {
  gameState.currentLevel = levelIndex;
  gameState.moveCount = 0;
  gameState.startTime = Date.now();
  gameState.history = [];
  gameState.isPlaying = true;
  gameState.selectedPiece = null;
  
  const level = LEVELS[levelIndex];
  gameState.maxSteps = level.minSteps * 2;
  gameState.remainingSteps = gameState.maxSteps;
  
  gameState.pieces = level.pieces.map((p, i) => ({
    ...p,
    id: i,
    name: p.type === 'caocao' ? '曹操' : (p.name || '')
  }));
}

// 设置事件监听
function setupEvents() {
  tt.onTouchStart((e) => {
    const touch = e.touches[0];
    const x = touch.clientX;
    const y = touch.clientY;
    
    // 检查是否点击了棋子
    for (const piece of gameState.pieces) {
      const pieceX = CONFIG.BOARD_X + piece.x * CONFIG.CELL_SIZE;
      const pieceY = CONFIG.BOARD_Y + piece.y * CONFIG.CELL_SIZE;
      const size = PIECE_SIZES[piece.type];
      const pieceWidth = size.width * CONFIG.CELL_SIZE;
      const pieceHeight = size.height * CONFIG.CELL_SIZE;
      
      if (x >= pieceX && x <= pieceX + pieceWidth &&
          y >= pieceY && y <= pieceY + pieceHeight) {
        gameState.selectedPiece = piece;
        gameState.touchStartX = x;
        gameState.touchStartY = y;
        gameState.isDragging = false;
        break;
      }
    }
  });
  
  tt.onTouchMove((e) => {
    if (!gameState.selectedPiece) return;
    
    const touch = e.touches[0];
    const x = touch.clientX;
    const y = touch.clientY;
    
    const deltaX = x - gameState.touchStartX;
    const deltaY = y - gameState.touchStartY;
    
    if (Math.abs(deltaX) > 10 || Math.abs(deltaY) > 10) {
      gameState.isDragging = true;
    }
  });
  
  tt.onTouchEnd((e) => {
    if (!gameState.selectedPiece) return;
    
    const touch = e.changedTouches[0];
    const x = touch.clientX;
    const y = touch.clientY;
    
    if (gameState.isDragging) {
      const deltaX = x - gameState.touchStartX;
      const deltaY = y - gameState.touchStartY;
      
      let moveX = 0, moveY = 0;
      const threshold = CONFIG.CELL_SIZE / 2;
      
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        if (deltaX > threshold) moveX = 1;
        else if (deltaX < -threshold) moveX = -1;
      } else {
        if (deltaY > threshold) moveY = 1;
        else if (deltaY < -threshold) moveY = -1;
      }
      
      if (moveX !== 0 || moveY !== 0) {
        const newX = gameState.selectedPiece.x + moveX;
        const newY = gameState.selectedPiece.y + moveY;
        tryMove(gameState.selectedPiece, newX, newY);
      }
    }
    
    gameState.selectedPiece = null;
    gameState.isDragging = false;
  });
}

// 尝试移动
function tryMove(piece, newX, newY) {
  if (gameState.remainingSteps <= 0) {
    tt.showModal({
      title: '提示',
      content: '步数已用完！请观看广告获取更多步数。',
      showCancel: false
    });
    return;
  }
  
  const size = PIECE_SIZES[piece.type];
  
  if (newX < 0 || newX + size.width > CONFIG.BOARD_WIDTH) return;
  if (newY < 0 || newY + size.height > CONFIG.BOARD_HEIGHT) return;
  
  for (const other of gameState.pieces) {
    if (other.id === piece.id) continue;
    const otherSize = PIECE_SIZES[other.type];
    
    if (newX < other.x + otherSize.width &&
        newX + size.width > other.x &&
        newY < other.y + otherSize.height &&
        newY + size.height > other.y) {
      return;
    }
  }
  
  if (piece.x !== newX || piece.y !== newY) {
    gameState.history.push({
      pieceId: piece.id,
      fromX: piece.x,
      fromY: piece.y,
      toX: newX,
      toY: newY
    });
    
    piece.x = newX;
    piece.y = newY;
    gameState.moveCount++;
    gameState.remainingSteps--;
    
    checkWin();
  }
}

// 检查胜利
function checkWin() {
  const caocao = gameState.pieces.find(p => p.type === 'caocao');
  if (caocao && caocao.x === 1 && caocao.y === 3) {
    gameState.isPlaying = false;
    tt.showModal({
      title: '恭喜通关!',
      content: `步数: ${gameState.moveCount}\n时间: ${formatTime(Date.now() - gameState.startTime)}`,
      showCancel: false,
      success: () => {
        loadLevel(gameState.currentLevel);
      }
    });
  }
}

// 格式化时间
function formatTime(ms) {
  const seconds = Math.floor(ms / 1000);
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// 开始计时器
function startTimer() {
  setInterval(() => {
    if (gameState.isPlaying) {
      // 计时器更新
    }
  }, 1000);
}

// 游戏主循环
function gameLoop() {
  update();
  render();
  requestAnimationFrame(gameLoop);
}

// 更新游戏状态
function update() {
  // 更新逻辑
}

// 渲染游戏
function render() {
  // 清空画布
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // 绘制标题
  ctx.fillStyle = '#e94560';
  ctx.font = 'bold 32px Microsoft YaHei';
  ctx.textAlign = 'center';
  ctx.fillText('三国华容道', canvas.width / 2, 50);
  
  // 绘制棋盘背景
  ctx.fillStyle = '#2d1b2e';
  ctx.fillRect(CONFIG.BOARD_X, CONFIG.BOARD_Y, 280, 350);
  
  // 绘制棋盘边框
  ctx.strokeStyle = '#e94560';
  ctx.lineWidth = 3;
  ctx.strokeRect(CONFIG.BOARD_X, CONFIG.BOARD_Y, 280, 350);
  
  // 绘制出口
  ctx.fillStyle = 'rgba(233, 69, 96, 0.1)';
  ctx.fillRect(CONFIG.BOARD_X + 70, CONFIG.BOARD_Y + 280, 140, 70);
  ctx.strokeStyle = '#e94560';
  ctx.setLineDash([5, 5]);
  ctx.strokeRect(CONFIG.BOARD_X + 70, CONFIG.BOARD_Y + 280, 140, 70);
  ctx.setLineDash([]);
  
  // 绘制棋子
  for (const piece of gameState.pieces) {
    drawPiece(piece);
  }
  
  // 绘制UI
  drawUI();
}

// 绘制棋子
function drawPiece(piece) {
  const size = PIECE_SIZES[piece.type];
  const colors = PIECE_COLORS[piece.type];
  
  const x = CONFIG.BOARD_X + piece.x * CONFIG.CELL_SIZE;
  const y = CONFIG.BOARD_Y + piece.y * CONFIG.CELL_SIZE;
  const width = size.width * CONFIG.CELL_SIZE;
  const height = size.height * CONFIG.CELL_SIZE;
  
  // 绘制棋子背景
  ctx.fillStyle = colors.bg;
  ctx.fillRect(x + 2, y + 2, width - 4, height - 4);
  
  // 绘制棋子边框
  ctx.strokeStyle = colors.border;
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 2, y + 2, width - 4, height - 4);
  
  // 绘制棋子文字
  ctx.fillStyle = colors.text;
  ctx.font = `bold ${piece.type === 'caocao' ? 48 : 24}px Microsoft YaHei`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(piece.name, x + width / 2, y + height / 2);
  
  // 如果被选中,绘制选中效果
  if (gameState.selectedPiece && gameState.selectedPiece.id === piece.id) {
    ctx.strokeStyle = '#e94560';
    ctx.lineWidth = 4;
    ctx.strokeRect(x, y, width, height);
  }
}

// 绘制UI
function drawUI() {
  // 绘制步数
  ctx.fillStyle = '#e94560';
  ctx.font = 'bold 20px Microsoft YaHei';
  ctx.textAlign = 'left';
  ctx.fillText(`步数: ${gameState.moveCount}`, 20, canvas.height - 80);
  
  // 绘制剩余步数
  ctx.fillText(`剩余: ${gameState.remainingSteps}`, 20, canvas.height - 50);
  
  // 绘制时间
  const elapsed = Date.now() - gameState.startTime;
  ctx.textAlign = 'right';
  ctx.fillText(`时间: ${formatTime(elapsed)}`, canvas.width - 20, canvas.height - 80);
  
  // 绘制提示
  ctx.textAlign = 'center';
  ctx.font = '16px Microsoft YaHei';
  ctx.fillStyle = '#888';
  ctx.fillText('拖动棋子移动', canvas.width / 2, canvas.height - 20);
}

// 启动游戏
init();
