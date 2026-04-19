// アプリロジック：各スライドのインタラクション
(function() {
  const PA = window.PixelArt;

  // ————————————— すべてのピクセルアートキャンバスを描画 —————————————
  function renderAllPixelCanvases() {
    document.querySelectorAll('canvas.pixel-canvas[data-art]').forEach(canvas => {
      const kind = canvas.dataset.art;
      let data, palette;
      switch (kind) {
        case 'smile_8': data = PA.SMILE_8; palette = PA.PALETTES.smile; break;
        case 'heart_8': data = PA.HEART_8; palette = PA.PALETTES.heart; break;
        case 'mushroom_8': data = PA.MUSHROOM_8; palette = PA.PALETTES.mushroom; break;
        case 'hero_16': data = PA.HERO_16; palette = PA.PALETTES.hero; break;
        case 'mushroom_16': data = PA.MUSHROOM_16; palette = PA.PALETTES.mushroom; break;
        case 'hero_32': data = PA.HERO_32; palette = PA.PALETTES.hero; break;
      }
      if (!data) return;
      const cols = data[0].length;
      const displayW = canvas.width;
      const px = Math.max(1, Math.floor(displayW / cols));
      PA.drawPixelArtCanvas(canvas, data, palette, px);
    });

    // ハート比較：8, 16, 32 の解像度違い
    document.querySelectorAll('canvas.pixel-canvas[data-heart]').forEach(canvas => {
      const size = parseInt(canvas.dataset.heart, 10);
      const data = generateHeart(size);
      const px = Math.max(1, Math.floor(canvas.width / size));
      PA.drawPixelArtCanvas(canvas, data, PA.PALETTES.heart, px);
    });
  }

  // なめらかなハートを任意解像度で生成
  function generateHeart(N) {
    const g = Array.from({length: N}, () => Array(N).fill(0));
    // 数式的に：2つの円と三角形
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        // 正規化 -1..1
        const nx = (x + 0.5) / N * 2 - 1;
        const ny = (y + 0.5) / N * 2 - 1;
        // ハート方程式
        const X = nx * 1.2;
        const Y = -ny * 1.2 + 0.2;
        const eq = Math.pow(X*X + Y*Y - 1, 3) - X*X * Y*Y*Y;
        if (eq <= 0) {
          // 境界は薄い色、中は濃い色
          const edge = Math.abs(eq) < 0.05;
          // ハイライト左上
          const hl = (nx < -0.2 && ny < -0.2 && (nx*nx + ny*ny) < 0.3);
          if (hl) g[y][x] = 4; // 薄ピンク
          else if (edge) g[y][x] = 1; // 濃い赤
          else g[y][x] = 2; // 赤
        }
      }
    }
    return g;
  }

  // ————————————— タイトルスライドのキャラ —————————————
  function renderTitleChars() {
    const host = document.getElementById('title-chars');
    if (!host) return;
    host.innerHTML = '';
    const items = [
      { art: 'mushroom_16', pal: 'mushroom', size: 160, delay: '0s' },
      { art: 'hero_16', pal: 'hero', size: 200, delay: '0.3s' },
      { art: 'smile_8', pal: 'smile', size: 140, delay: '0.6s' },
    ];
    items.forEach(it => {
      const c = document.createElement('canvas');
      c.className = 'pixel-canvas bob';
      c.style.animationDelay = it.delay;
      c.width = c.height = it.size;
      const data = PA[it.art.toUpperCase()];
      const cols = data[0].length;
      const px = Math.floor(it.size / cols);
      PA.drawPixelArtCanvas(c, data, PA.PALETTES[it.pal], px);
      host.appendChild(c);
    });
  }

  // ————————————— SLIDE 3: ズームデモ —————————————
  let zoomState = 0; // 0:通常, 1:ズーム, 2:1ピクセル
  function renderZoomDemo() {
    const host = document.getElementById('zoom-demo-host');
    if (!host) return;
    host.innerHTML = '';
    const labelHost = document.createElement('div');
    labelHost.style.cssText = 'font-family: var(--font-pixel); font-size: 24px; color: #fff; text-align: center; min-height: 36px;';

    const canvasWrap = document.createElement('div');
    canvasWrap.style.cssText = 'width: 340px; height: 340px; display: flex; align-items: center; justify-content: center; background: #0a0e27; border: 3px solid var(--cyan); position: relative; overflow: hidden;';
    const c = document.createElement('canvas');
    c.className = 'pixel-canvas';

    const data = PA.HERO_16;
    const cols = 16;
    if (zoomState === 0) {
      // 通常表示
      c.width = c.height = 64;
      PA.drawPixelArtCanvas(c, data, PA.PALETTES.hero, 4);
      c.style.width = '180px';
      c.style.height = '180px';
      labelHost.textContent = '普通に見ると、キャラに見える';
    } else if (zoomState === 1) {
      // ズーム（グリッドつき）
      c.width = c.height = 320;
      PA.drawPixelArtCanvas(c, data, PA.PALETTES.hero, 20);
      c.style.width = '320px';
      c.style.height = '320px';
      // グリッド
      const grid = document.createElement('div');
      grid.style.cssText = 'position: absolute; inset: 50%; width: 320px; height: 320px; transform: translate(-50%, -50%); background-image: linear-gradient(rgba(255,255,255,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.25) 1px, transparent 1px); background-size: 20px 20px; pointer-events: none;';
      canvasWrap.appendChild(grid);
      labelHost.innerHTML = '近づくと… <span style="color: var(--yellow);">マスが見える！</span>';
    } else {
      // 1ピクセルだけ
      c.width = c.height = 320;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#e63946';
      ctx.fillRect(0, 0, 320, 320);
      c.style.width = '320px';
      c.style.height = '320px';
      labelHost.innerHTML = 'これが <span style="color: var(--yellow);">１ピクセル</span> ！';
    }
    canvasWrap.appendChild(c);
    host.appendChild(canvasWrap);
    host.appendChild(labelHost);

    const btn = document.getElementById('zoom-toggle');
    if (btn) {
      btn.textContent = zoomState === 0 ? '🔍 ズームイン' : zoomState === 1 ? '🔍 もっとズーム' : '↺ もどる';
    }
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('#zoom-toggle')) {
      zoomState = (zoomState + 1) % 3;
      if (window.SFX) window.SFX.click();
      renderZoomDemo();
    }
  });

  // ————————————— SLIDE 8: ポリゴンスライダー —————————————
  function renderPolySvg(level) {
    const svg = document.getElementById('poly-svg');
    if (!svg) return;
    // 4レベル: 5角形(5), 低ポリ(12), 中ポリ(32), 高ポリ(滑らか)
    const cx = 100, cy = 100, r = 80;
    const counts = [5, 12, 32, 200];
    const n = counts[level];
    let html = '';
    // 顔のような形状：球を近似
    if (level < 3) {
      // 多角形を三角形で分割
      const points = [];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        // すこし凸凹（顔っぽく）
        const rr = r * (1 + 0.02 * Math.sin(i * 3));
        points.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
      }
      // 三角形分割（ファン）
      for (let i = 0; i < n; i++) {
        const p1 = points[i];
        const p2 = points[(i+1) % n];
        // 色：光源を左上に
        const mx = (p1[0] + p2[0] + cx) / 3;
        const my = (p1[1] + p2[1] + cy) / 3;
        const light = Math.max(0, 1 - ((mx - 60)**2 + (my - 60)**2) / 20000);
        const base = [230, 180, 150];
        const color = base.map(c => Math.min(255, Math.floor(c * (0.55 + light * 0.5))));
        html += `<polygon points="${cx},${cy} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}" fill="rgb(${color.join(',')})" stroke="#0a0e27" stroke-width="${level === 0 ? 2 : level === 1 ? 1 : 0.5}"/>`;
      }
      // 目（level >=1 で出現）
      if (level >= 1) {
        html += `<circle cx="78" cy="85" r="${level===1?7:5}" fill="#0a0e27"/>`;
        html += `<circle cx="122" cy="85" r="${level===1?7:5}" fill="#0a0e27"/>`;
      }
    } else {
      // 滑らか：グラデーション
      html = `
        <defs>
          <radialGradient id="smooth-g" cx="30%" cy="30%">
            <stop offset="0%" stop-color="#fce0c2"/>
            <stop offset="70%" stop-color="#d9a478"/>
            <stop offset="100%" stop-color="#8b5a3c"/>
          </radialGradient>
        </defs>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#smooth-g)"/>
        <ellipse cx="78" cy="85" rx="5" ry="6" fill="#1a1a2e"/>
        <ellipse cx="122" cy="85" rx="5" ry="6" fill="#1a1a2e"/>
        <circle cx="80" cy="83" r="1.5" fill="#fff"/>
        <circle cx="124" cy="83" r="1.5" fill="#fff"/>
        <path d="M 85 120 Q 100 130 115 120" stroke="#5a3a2e" stroke-width="2" fill="none"/>
      `;
    }
    svg.innerHTML = html;
    const countEl = document.getElementById('poly-count');
    if (countEl) {
      const labels = ['5 枚', '12 枚', '32 枚', '数百万枚'];
      countEl.textContent = labels[level];
    }
  }

  function initPolySlider() {
    const slider = document.getElementById('poly-slider');
    if (!slider) return;
    slider.addEventListener('input', () => {
      if (window.SFX) window.SFX.blip();
      renderPolySvg(parseInt(slider.value, 10));
    });
    renderPolySvg(0);
  }

  // ————————————— SLIDE 9: ドット絵エディタ —————————————
  const EDITOR_SIZE = 16;
  const EDITOR_COLORS = [
    'transparent',
    '#1a1a2e', // 黒（ふち）
    '#e63946', // 赤
    '#ff9f45', // オレンジ
    '#ffdf3d', // 黄
    '#5ff77d', // 緑
    '#5ff1ff', // 水色
    '#2d7dd2', // 青
    '#b95fff', // 紫
    '#ff5fae', // ピンク
    '#ffd89e', // はだ色
    '#8b5a3c', // 茶
    '#ffffff', // 白
  ];
  let editorGrid = null;
  let currentColor = 1;
  let drawing = false;
  let drawMode = 'paint'; // 'paint' or 'erase'

  function initEditor() {
    const editor = document.getElementById('pixel-editor');
    if (!editor || editor.dataset.inited) return;
    editor.dataset.inited = '1';
    editor.style.gridTemplateColumns = `repeat(${EDITOR_SIZE}, 1fr)`;
    editor.style.width = '512px';
    editor.style.height = '512px';

    editorGrid = Array.from({length: EDITOR_SIZE}, () => Array(EDITOR_SIZE).fill(0));

    for (let y = 0; y < EDITOR_SIZE; y++) {
      for (let x = 0; x < EDITOR_SIZE; x++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.dataset.x = x;
        cell.dataset.y = y;
        cell.style.background = 'transparent';
        editor.appendChild(cell);
      }
    }

    function paint(cell) {
      if (!cell || !cell.classList.contains('cell')) return;
      const x = +cell.dataset.x, y = +cell.dataset.y;
      const target = drawMode === 'erase' ? 0 : currentColor;
      if (editorGrid[y][x] === target) return;
      editorGrid[y][x] = target;
      cell.style.background = EDITOR_COLORS[target] === 'transparent' ? 'transparent' : EDITOR_COLORS[target];
      if (window.SFX && Math.random() < 0.4) window.SFX.paint();
    }

    editor.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      drawing = true;
      const cell = e.target.closest('.cell');
      if (cell) {
        // 右クリックまたは同色クリックで消す
        const x = +cell.dataset.x, y = +cell.dataset.y;
        if (e.button === 2 || editorGrid[y][x] === currentColor) {
          drawMode = 'erase';
        } else {
          drawMode = 'paint';
        }
        paint(cell);
      }
    });
    editor.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      const cell = document.elementFromPoint(e.clientX, e.clientY);
      if (cell && cell.classList.contains('cell') && cell.parentElement === editor) {
        paint(cell);
      }
    });
    window.addEventListener('pointerup', () => { drawing = false; });
    editor.addEventListener('contextmenu', (e) => e.preventDefault());

    // スウォッチ
    const sw = document.getElementById('swatches');
    EDITOR_COLORS.forEach((c, i) => {
      if (i === 0) return; // 透明はスキップ
      const d = document.createElement('div');
      d.className = 'swatch' + (i === currentColor ? ' active' : '');
      d.style.background = c;
      d.dataset.color = i;
      d.addEventListener('click', () => {
        currentColor = i;
        document.querySelectorAll('#swatches .swatch').forEach(x => x.classList.toggle('active', +x.dataset.color === i));
        if (window.SFX) window.SFX.click();
      });
      sw.appendChild(d);
    });

    document.getElementById('btn-clear').addEventListener('click', () => {
      for (let y = 0; y < EDITOR_SIZE; y++) for (let x = 0; x < EDITOR_SIZE; x++) editorGrid[y][x] = 0;
      editor.querySelectorAll('.cell').forEach(c => c.style.background = 'transparent');
      if (window.SFX) window.SFX.coin();
    });

    document.getElementById('btn-save').addEventListener('click', () => {
      const c = document.createElement('canvas');
      const PX = 16;
      c.width = c.height = EDITOR_SIZE * PX;
      const ctx = c.getContext('2d');
      for (let y = 0; y < EDITOR_SIZE; y++) {
        for (let x = 0; x < EDITOR_SIZE; x++) {
          const col = EDITOR_COLORS[editorGrid[y][x]];
          if (col !== 'transparent') {
            ctx.fillStyle = col;
            ctx.fillRect(x * PX, y * PX, PX, PX);
          }
        }
      }
      const a = document.createElement('a');
      a.download = 'my-dot-art.png';
      a.href = c.toDataURL('image/png');
      a.click();
      if (window.SFX) window.SFX.success();
    });

    // プリセット
    document.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const kind = btn.dataset.preset;
        if (kind === 'blank') {
          document.getElementById('btn-clear').click();
          return;
        }
        const presetData = kind === 'hero' ? mapPresetToEditor(PA.HERO_16, PA.PALETTES.hero)
                         : mapPresetToEditor(PA.MUSHROOM_16, PA.PALETTES.mushroom);
        editorGrid = presetData;
        editor.querySelectorAll('.cell').forEach(c => {
          const x = +c.dataset.x, y = +c.dataset.y;
          const ci = editorGrid[y][x];
          c.style.background = ci === 0 ? 'transparent' : EDITOR_COLORS[ci];
        });
        if (window.SFX) window.SFX.coin();
      });
    });
  }

  // プリセットのパレットインデックスを、エディタのカラーインデックスにマップ
  function mapPresetToEditor(data, palette) {
    const out = Array.from({length: EDITOR_SIZE}, () => Array(EDITOR_SIZE).fill(0));
    for (let y = 0; y < EDITOR_SIZE; y++) {
      for (let x = 0; x < EDITOR_SIZE; x++) {
        const idx = data[y][x];
        const color = palette[idx];
        if (!color || color === 'transparent') { out[y][x] = 0; continue; }
        // エディタの最も近い色を探す
        let best = 1, bestD = Infinity;
        for (let i = 1; i < EDITOR_COLORS.length; i++) {
          const d = colorDist(color, EDITOR_COLORS[i]);
          if (d < bestD) { bestD = d; best = i; }
        }
        out[y][x] = best;
      }
    }
    return out;
  }
  function hex2rgb(h) {
    const m = h.match(/^#?([0-9a-f]{6})$/i);
    if (!m) return [0,0,0];
    const n = parseInt(m[1], 16);
    return [(n>>16)&255, (n>>8)&255, n&255];
  }
  function colorDist(a, b) {
    const A = hex2rgb(a), B = hex2rgb(b);
    return (A[0]-B[0])**2 + (A[1]-B[1])**2 + (A[2]-B[2])**2;
  }

  // ————————————— ブート —————————————
  function boot() {
    renderAllPixelCanvases();
    renderTitleChars();
    renderZoomDemo();
    initPolySlider();
    initEditor();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  // スライド変更時にSFX
  document.addEventListener('slidechange', (e) => {
    if (window.SFX && e.detail.reason !== 'init') window.SFX.blip();
  });
})();
