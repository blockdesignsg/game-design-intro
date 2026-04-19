// オリジナルのドット絵データ
// 色パレット: 数字が色のインデックス、0 = 透明

const PALETTES = {
  // ヒーロー用（オリジナル：青いフードの冒険者）
  hero: [
    'transparent', // 0
    '#1a1a2e',     // 1 黒
    '#2d7dd2',     // 2 青
    '#5fb0ff',     // 3 水色
    '#ffd89e',     // 4 はだ色
    '#f4a460',     // 5 オレンジ
    '#ffffff',     // 6 白
    '#ffdf3d',     // 7 黄色
  ],
  mushroom: [
    'transparent',
    '#2d1b4e',
    '#5fc8ff',   // 青いキノコ
    '#9fe4ff',
    '#ffe4b5',
    '#f4a460',
    '#ffffff',
  ],
  heart: [
    'transparent',
    '#8b1538',
    '#e63946',
    '#ff7a8a',
    '#ffc2cc',
    '#ffffff',
  ],
  smile: [
    'transparent',
    '#5a3a00',
    '#ffd23f',
    '#ffe97d',
  ],
  robot: [
    'transparent',
    '#1a1a2e',
    '#6c7a89',
    '#a4b0be',
    '#dfe4ea',
    '#5ff1ff',   // シアンの目
    '#ff5fae',
  ],
};

// 8x8 スマイル
const SMILE_8 = [
  [0,2,2,2,2,2,2,0],
  [2,3,3,3,3,3,3,2],
  [2,3,1,3,3,1,3,2],
  [2,3,3,3,3,3,3,2],
  [2,3,1,3,3,1,3,2],
  [2,3,3,1,1,3,3,2],
  [2,3,3,3,3,3,3,2],
  [0,2,2,2,2,2,2,0],
];

// 8x8 ハート
const HEART_8 = [
  [0,2,2,0,0,2,2,0],
  [2,3,3,2,2,3,3,2],
  [2,3,3,3,3,3,3,2],
  [2,3,3,3,3,3,3,2],
  [0,2,3,3,3,3,2,0],
  [0,0,2,3,3,2,0,0],
  [0,0,0,2,2,0,0,0],
  [0,0,0,0,0,0,0,0],
];

// 8x8 きのこ（オリジナル：青キノコ）
const MUSHROOM_8 = [
  [0,0,2,2,2,2,0,0],
  [0,2,3,3,3,3,2,0],
  [2,3,6,6,3,3,3,2],
  [2,3,6,3,3,3,3,2],
  [2,3,3,3,3,3,3,2],
  [0,2,4,4,4,4,2,0],
  [0,2,4,1,4,1,4,2],
  [0,0,2,2,2,2,0,0],
];

// 16x16 ヒーロー（オリジナル：青フード冒険者）
const HERO_16 = [
  [0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0],
  [0,0,0,0,1,2,2,2,2,2,2,1,0,0,0,0],
  [0,0,0,1,2,3,3,3,3,3,3,2,1,0,0,0],
  [0,0,1,2,3,3,4,4,4,4,3,3,2,1,0,0],
  [0,0,1,2,3,4,4,4,4,4,4,3,2,1,0,0],
  [0,0,1,2,3,4,1,4,4,1,4,3,2,1,0,0],
  [0,0,1,2,3,4,4,4,4,4,4,3,2,1,0,0],
  [0,0,0,1,2,4,4,1,1,4,4,2,1,0,0,0],
  [0,0,0,0,1,2,2,2,2,2,2,1,0,0,0,0],
  [0,0,1,2,2,2,7,2,2,7,2,2,2,1,0,0],
  [0,1,2,2,2,2,2,2,2,2,2,2,2,2,1,0],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,2,1,3,3,3,3,3,3,3,3,1,2,2,1],
  [0,1,1,3,3,3,3,3,3,3,3,3,3,1,1,0],
  [0,0,1,3,3,3,1,1,1,1,3,3,3,1,0,0],
  [0,0,1,1,1,1,0,0,0,0,1,1,1,1,0,0],
];

// 16x16 きのこ（オリジナル、カラフル）
const MUSHROOM_16 = [
  [0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0],
  [0,0,1,1,2,2,2,2,2,2,2,2,1,1,0,0],
  [0,1,2,2,2,6,6,2,2,6,6,2,2,2,1,0],
  [0,1,2,6,6,6,6,2,2,6,6,6,6,2,1,0],
  [1,2,2,6,6,6,2,2,2,2,6,6,6,2,2,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,2,6,6,2,2,2,2,2,2,6,6,2,2,1],
  [1,2,2,6,6,2,2,2,2,2,2,6,6,2,2,1],
  [0,1,1,2,2,2,2,2,2,2,2,2,2,1,1,0],
  [0,0,1,4,4,4,4,4,4,4,4,4,4,1,0,0],
  [0,0,1,4,4,1,1,4,4,1,1,4,4,1,0,0],
  [0,0,1,4,4,1,1,4,4,1,1,4,4,1,0,0],
  [0,0,1,4,4,4,4,4,4,4,4,4,4,1,0,0],
  [0,0,1,4,4,4,4,4,4,4,4,4,4,1,0,0],
  [0,0,0,1,1,4,4,4,4,4,4,1,1,0,0,0],
  [0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0],
];

// 32x32 ヒーロー（もっと細かいバージョン）
function makeHero32() {
  // 16x16をベースに、影と光を加えた32x32を生成
  const g = Array.from({length: 32}, () => Array(32).fill(0));
  // フード
  const hood = [
    [10,10,11,11,11,11,11,11,11,11,10,10],
    [10,11,2,2,2,2,2,2,2,2,11,10],
    [11,2,2,3,3,3,3,3,3,2,2,11],
    [11,2,3,3,3,3,3,3,3,3,3,2,11],
  ];
  // 簡易的に：同じ16x16を2倍にスケールして、エッジに影を加える
  const base = HERO_16;
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const v = base[y][x];
      g[y*2][x*2] = v;
      g[y*2][x*2+1] = v;
      g[y*2+1][x*2] = v;
      g[y*2+1][x*2+1] = v;
    }
  }
  // 光のハイライト（6 = 白を左上寄りに加える）
  // 顔の左頬に光
  g[7][10] = 6; g[8][10] = 6;
  g[7][11] = 6;
  // 帽子に光
  g[2][8] = 6; g[3][9] = 6;
  // 服にハイライト
  g[20][7] = 6; g[21][7] = 6;
  return g;
}

const HERO_32 = makeHero32();

// ドット絵を描くヘルパー関数
function renderPixelArt(data, palette, pixelSize) {
  const rows = data.length;
  const cols = data[0].length;
  const size = pixelSize || Math.floor(256 / Math.max(rows, cols));
  const container = document.createElement('div');
  container.className = 'pixel-art';
  container.style.display = 'grid';
  container.style.gridTemplateColumns = `repeat(${cols}, ${size}px)`;
  container.style.gridTemplateRows = `repeat(${rows}, ${size}px)`;
  container.style.width = `${cols * size}px`;
  container.style.height = `${rows * size}px`;
  container.style.imageRendering = 'pixelated';
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const cell = document.createElement('div');
      cell.style.background = palette[data[y][x]] || 'transparent';
      container.appendChild(cell);
    }
  }
  return container;
}

// Canvasベースのレンダリング（より軽量）
function drawPixelArtCanvas(canvas, data, palette, pixelSize) {
  const rows = data.length;
  const cols = data[0].length;
  canvas.width = cols * pixelSize;
  canvas.height = rows * pixelSize;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const c = palette[data[y][x]];
      if (c && c !== 'transparent') {
        ctx.fillStyle = c;
        ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
      }
    }
  }
}

window.PixelArt = {
  PALETTES,
  SMILE_8, HEART_8, MUSHROOM_8,
  HERO_16, MUSHROOM_16,
  HERO_32,
  renderPixelArt,
  drawPixelArtCanvas,
};
