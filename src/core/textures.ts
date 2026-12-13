import * as THREE from 'three';

export interface TextureBundle {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness?: THREE.CanvasTexture;
}

let maxAnisotropy = 8;

export function setTextureMaxAnisotropy(aniso: number): void {
  maxAnisotropy = Math.max(1, Math.min(16, aniso));
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas context unavailable');
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function seededRand(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

let cachedGround: TextureBundle | null = null;
export function getGroundTextures(): TextureBundle {
  if (cachedGround) return cachedGround;
  const size = 512;
  const [cAlb, ctxA] = makeCanvas(size, size);
  const [cBmp, ctxB] = makeCanvas(size, size);
  const rand = seededRand(101);

  ctxA.fillStyle = '#9b8b69';
  ctxA.fillRect(0, 0, size, size);
  ctxB.fillStyle = '#808080';
  ctxB.fillRect(0, 0, size, size);

  for (let i = 0; i < 4200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 1.5 + rand() * 5.5;
    const pick = rand();
    if (pick < 0.45) {
      ctxA.fillStyle = `rgba(122, 118, 72, ${0.15 + rand() * 0.25})`;
    } else if (pick < 0.8) {
      ctxA.fillStyle = `rgba(182, 166, 134, ${0.15 + rand() * 0.25})`;
    } else {
      ctxA.fillStyle = `rgba(110, 92, 68, ${0.14 + rand() * 0.2})`;
    }
    ctxA.beginPath();
    ctxA.arc(x, y, r, 0, Math.PI * 2);
    ctxA.fill();

    const g = Math.floor(95 + rand() * 75);
    ctxB.fillStyle = `rgba(${g},${g},${g},0.35)`;
    ctxB.beginPath();
    ctxB.arc(x, y, r * 0.8, 0, Math.PI * 2);
    ctxB.fill();
  }

  // Limestone scree pebbles
  for (let i = 0; i < 240; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rx = 2 + rand() * 4;
    const ry = 1.5 + rand() * 3;
    ctxA.fillStyle = 'rgba(210, 198, 178, 0.48)';
    ctxA.beginPath();
    ctxA.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
    ctxA.fill();
    ctxB.fillStyle = 'rgba(215, 215, 215, 0.55)';
    ctxB.beginPath();
    ctxB.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctxB.fill();
  }

  cachedGround = {
    albedo: configureTexture(cAlb, true, 36, 36),
    bump: configureTexture(cBmp, false, 36, 36),
  };
  return cachedGround;
}

let cachedLimestone: TextureBundle | null = null;
export function getAshlarLimestoneTextures(repeatX = 2, repeatY = 2): TextureBundle {
  if (!cachedLimestone) {
    const size = 512;
    const [cAlb, ctxA] = makeCanvas(size, size);
    const [cBmp, ctxB] = makeCanvas(size, size);
    const [cRgh, ctxR] = makeCanvas(size, size);
    const rand = seededRand(202);

    ctxA.fillStyle = '#c8b698';
    ctxA.fillRect(0, 0, size, size);
    ctxB.fillStyle = '#525252';
    ctxB.fillRect(0, 0, size, size);
    ctxR.fillStyle = '#d4d4d4';
    ctxR.fillRect(0, 0, size, size);

    const rows = 8;
    const rowH = size / rows;
    for (let r = 0; r < rows; r++) {
      const cols = r % 2 === 0 ? 4 : 5;
      const offset = r % 2 === 0 ? 0 : (size / cols) * 0.5;
      const colW = size / cols;
      for (let c = -1; c <= cols; c++) {
        const bx = c * colW + offset;
        const by = r * rowH;
        const tone = 188 + Math.floor((rand() - 0.5) * 28);
        const warmR = Math.min(255, tone + 24);
        const warmG = Math.min(255, tone + 10);
        const warmB = Math.max(0, tone - 18);

        ctxA.fillStyle = `rgb(${warmR},${warmG},${warmB})`;
        ctxA.fillRect(bx + 2, by + 2, colW - 4, rowH - 4);

        const bVal = 175 + Math.floor((rand() - 0.5) * 35);
        ctxB.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
        ctxB.fillRect(bx + 2, by + 2, colW - 4, rowH - 4);

        const rVal = 185 + Math.floor((rand() - 0.5) * 30);
        ctxR.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
        ctxR.fillRect(bx + 2, by + 2, colW - 4, rowH - 4);
      }
    }

    // Weathering speckles and subtle Anatolian patina
    for (let i = 0; i < 3600; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const rad = 1 + rand() * 3.5;
      ctxA.fillStyle =
        rand() > 0.5
          ? `rgba(115, 95, 70, ${0.05 + rand() * 0.08})`
          : `rgba(245, 236, 218, ${0.05 + rand() * 0.08})`;
      ctxA.fillRect(x, y, rad, rad);

      const g = Math.floor(110 + rand() * 90);
      ctxB.fillStyle = `rgba(${g},${g},${g},0.16)`;
      ctxB.fillRect(x, y, rad, rad);
    }

    cachedLimestone = {
      albedo: configureTexture(cAlb, true, repeatX, repeatY),
      bump: configureTexture(cBmp, false, repeatX, repeatY),
      roughness: configureTexture(cRgh, false, repeatX, repeatY),
    };
  }
  return cachedLimestone;
}

let cachedMarble: TextureBundle | null = null;
export function getMarbleTextures(): TextureBundle {
  if (cachedMarble) return cachedMarble;
  const size = 512;
  const [cAlb, ctxA] = makeCanvas(size, size);
  const [cBmp, ctxB] = makeCanvas(size, size);
  const rand = seededRand(303);

  ctxA.fillStyle = '#efe8dc';
  ctxA.fillRect(0, 0, size, size);
  ctxB.fillStyle = '#c8c8c8';
  ctxB.fillRect(0, 0, size, size);

  // Subtle marble clouding
  for (let i = 0; i < 90; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 30 + rand() * 70;
    const grad = ctxA.createRadialGradient(x, y, 2, x, y, r);
    grad.addColorStop(0, 'rgba(220, 210, 195, 0.18)');
    grad.addColorStop(1, 'rgba(220, 210, 195, 0)');
    ctxA.fillStyle = grad;
    ctxA.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Delicate mineral veins
  for (let v = 0; v < 18; v++) {
    ctxA.beginPath();
    ctxB.beginPath();
    let vx = rand() * size;
    let vy = rand() * size;
    ctxA.moveTo(vx, vy);
    ctxB.moveTo(vx, vy);
    const steps = 16;
    for (let s = 0; s < steps; s++) {
      vx += (rand() - 0.35) * 34;
      vy += (rand() - 0.35) * 34;
      ctxA.lineTo(vx, vy);
      ctxB.lineTo(vx, vy);
    }
    ctxA.strokeStyle =
      v % 3 === 0 ? 'rgba(182, 152, 108, 0.25)' : 'rgba(150, 146, 140, 0.22)';
    ctxA.lineWidth = 0.8 + rand() * 1.8;
    ctxA.stroke();

    ctxB.strokeStyle = 'rgba(110, 110, 110, 0.18)';
    ctxB.lineWidth = 1.2;
    ctxB.stroke();
  }

  cachedMarble = {
    albedo: configureTexture(cAlb, true, 1, 1),
    bump: configureTexture(cBmp, false, 1, 1),
  };
  return cachedMarble;
}

let cachedPaving: TextureBundle | null = null;
export function getRomanPavingTextures(): TextureBundle {
  if (cachedPaving) return cachedPaving;
  const size = 512;
  const [cAlb, ctxA] = makeCanvas(size, size);
  const [cBmp, ctxB] = makeCanvas(size, size);
  const rand = seededRand(404);

  ctxA.fillStyle = '#736552';
  ctxA.fillRect(0, 0, size, size);
  ctxB.fillStyle = '#383838';
  ctxB.fillRect(0, 0, size, size);

  const rows = 6;
  const rowH = size / rows;
  for (let r = 0; r < rows; r++) {
    let x = 0;
    while (x < size) {
      const w = 52 + rand() * 58;
      const drawW = Math.min(w, size - x);
      const tone = 175 + Math.floor((rand() - 0.5) * 38);
      ctxA.fillStyle = `rgb(${tone + 15}, ${tone + 5}, ${tone - 14})`;
      ctxA.fillRect(x + 3, r * rowH + 3, Math.max(4, drawW - 6), rowH - 6);

      const bv = 190 + Math.floor((rand() - 0.5) * 40);
      ctxB.fillStyle = `rgb(${bv},${bv},${bv})`;
      ctxB.fillRect(x + 3, r * rowH + 3, Math.max(4, drawW - 6), rowH - 6);

      // Subtle wheel rut / surface wear
      ctxA.fillStyle = 'rgba(105, 92, 74, 0.14)';
      ctxA.fillRect(x + 6, r * rowH + 10, Math.max(2, drawW - 12), rowH * 0.35);
      x += w;
    }
  }

  cachedPaving = {
    albedo: configureTexture(cAlb, true, 4, 4),
    bump: configureTexture(cBmp, false, 4, 4),
  };
  return cachedPaving;
}

let cachedTerracotta: TextureBundle | null = null;
export function getTerracottaTextures(): TextureBundle {
  if (cachedTerracotta) return cachedTerracotta;
  const size = 512;
  const [cAlb, ctxA] = makeCanvas(size, size);
  const [cBmp, ctxB] = makeCanvas(size, size);
  const rand = seededRand(505);

  ctxA.fillStyle = '#a34f35';
  ctxA.fillRect(0, 0, size, size);
  ctxB.fillStyle = '#606060';
  ctxB.fillRect(0, 0, size, size);

  const cols = 12;
  const rows = 10;
  const cw = size / cols;
  const rh = size / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cw;
      const y = r * rh;
      const v = rand() * 28 - 14;
      const cr = Math.min(255, Math.max(0, 172 + v));
      const cg = Math.min(255, Math.max(0, 84 + v * 0.6));
      const cb = Math.min(255, Math.max(0, 56 + v * 0.4));
      ctxA.fillStyle = `rgb(${cr | 0},${cg | 0},${cb | 0})`;
      ctxA.fillRect(x + 2, y + 2, cw - 4, rh - 3);

      // Imbrex ridge gradient
      const gA = ctxA.createLinearGradient(x, y, x + cw, y);
      gA.addColorStop(0, 'rgba(60, 20, 10, 0.35)');
      gA.addColorStop(0.5, 'rgba(240, 175, 130, 0.24)');
      gA.addColorStop(1, 'rgba(50, 15, 8, 0.38)');
      ctxA.fillStyle = gA;
      ctxA.fillRect(x, y, cw, rh);

      const gB = ctxB.createLinearGradient(x, y, x + cw, y);
      gB.addColorStop(0, '#3a3a3a');
      gB.addColorStop(0.5, '#eaeaea');
      gB.addColorStop(1, '#3a3a3a');
      ctxB.fillStyle = gB;
      ctxB.fillRect(x, y + 1, cw, rh - 2);
    }
  }

  cachedTerracotta = {
    albedo: configureTexture(cAlb, true, 3, 3),
    bump: configureTexture(cBmp, false, 3, 3),
  };
  return cachedTerracotta;
}

let cachedBrick: TextureBundle | null = null;
export function getRomanBrickTextures(): TextureBundle {
  if (cachedBrick) return cachedBrick;
  const size = 512;
  const [cAlb, ctxA] = makeCanvas(size, size);
  const [cBmp, ctxB] = makeCanvas(size, size);
  const rand = seededRand(606);

  ctxA.fillStyle = '#c5b49b';
  ctxA.fillRect(0, 0, size, size);
  ctxB.fillStyle = '#484848';
  ctxB.fillRect(0, 0, size, size);

  const rows = 18;
  const rh = size / rows;
  for (let r = 0; r < rows; r++) {
    const cols = 6;
    const cw = size / cols;
    const off = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + off;
      const y = r * rh;
      const d = (rand() - 0.5) * 32;
      ctxA.fillStyle = `rgb(${(158 + d) | 0}, ${(78 + d * 0.5) | 0}, ${(58 + d * 0.4) | 0})`;
      ctxA.fillRect(x + 2, y + 3, cw - 4, rh - 6);
      ctxB.fillStyle = '#d2d2d2';
      ctxB.fillRect(x + 2, y + 3, cw - 4, rh - 6);
    }
  }

  cachedBrick = {
    albedo: configureTexture(cAlb, true, 2, 2),
    bump: configureTexture(cBmp, false, 2, 2),
  };
  return cachedBrick;
}

let cachedSand: TextureBundle | null = null;
export function getArenaSandTextures(): TextureBundle {
  if (cachedSand) return cachedSand;
  const size = 512;
  const [cAlb, ctxA] = makeCanvas(size, size);
  const [cBmp, ctxB] = makeCanvas(size, size);
  const rand = seededRand(707);

  ctxA.fillStyle = '#cdb082';
  ctxA.fillRect(0, 0, size, size);
  ctxB.fillStyle = '#808080';
  ctxB.fillRect(0, 0, size, size);

  for (let i = 0; i < 6000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 1 + rand() * 2.5;
    ctxA.fillStyle =
      rand() > 0.5 ? 'rgba(180, 145, 96, 0.24)' : 'rgba(232, 208, 165, 0.24)';
    ctxA.fillRect(x, y, r, r);
    const g = (105 + rand() * 55) | 0;
    ctxB.fillStyle = `rgb(${g},${g},${g})`;
    ctxB.fillRect(x, y, r, r);
  }

  cachedSand = {
    albedo: configureTexture(cAlb, true, 8, 18),
    bump: configureTexture(cBmp, false, 8, 18),
  };
  return cachedSand;
}

let cachedMedusa: TextureBundle | null = null;
export function getMedusaMosaicTextures(): TextureBundle {
  if (cachedMedusa) return cachedMedusa;

  const size = 2048;
  const cx = size / 2;
  const cy = size / 2;
  const [cAlb, ctxA] = makeCanvas(size, size);
  const [cBmp, ctxB] = makeCanvas(size, size);
  const [cRgh, ctxR] = makeCanvas(size, size);
  const rand = seededRand(888);

  // Outer marble surround
  ctxA.fillStyle = '#dfd4c1';
  ctxA.fillRect(0, 0, size, size);
  ctxB.fillStyle = '#c8c8c8';
  ctxB.fillRect(0, 0, size, size);
  ctxR.fillStyle = '#404040';
  ctxR.fillRect(0, 0, size, size);

  // Helper for drawing crisp opus sectile marble cut-stone plate
  const drawCutPlate = (
    drawPath: (c: CanvasRenderingContext2D) => void,
    fill: string,
    veinColor: string,
    roughVal = '#383838'
  ) => {
    ctxA.save();
    drawPath(ctxA);
    ctxA.fillStyle = fill;
    ctxA.fill();
    ctxA.strokeStyle = 'rgba(42, 34, 26, 0.85)';
    ctxA.lineWidth = 3.2;
    ctxA.stroke();
    ctxA.clip();
    // Subtle natural marble veining inside tile
    for (let i = 0; i < 3; i++) {
      ctxA.beginPath();
      const x0 = rand() * size;
      const y0 = rand() * size;
      ctxA.moveTo(x0, y0);
      ctxA.quadraticCurveTo(cx + (rand() - 0.5) * 400, cy + (rand() - 0.5) * 400, rand() * size, rand() * size);
      ctxA.strokeStyle = veinColor;
      ctxA.lineWidth = 1.6;
      ctxA.stroke();
    }
    ctxA.restore();

    ctxB.save();
    drawPath(ctxB);
    ctxB.fillStyle = '#dedede';
    ctxB.fill();
    ctxB.strokeStyle = '#303030';
    ctxB.lineWidth = 3.6;
    ctxB.stroke();
    ctxB.restore();

    ctxR.save();
    drawPath(ctxR);
    ctxR.fillStyle = roughVal;
    ctxR.fill();
    ctxR.restore();
  };

  // Concentric opus sectile outer rings (11m mosaic geometry)
  const palette = [
    '#7c2422', // Porphyry red
    '#e8dfcf', // Ivory marble
    '#274436', // Serpentine green
    '#c69a4b', // Golden giallo antico breccia
    '#4f5a65', // Slate blue-grey marble
    '#9a5837', // Sienna marble
  ];

  // Outer guilloche/triangle border (R = 920..1005)
  const borderCount = 72;
  for (let i = 0; i < borderCount; i++) {
    const a0 = (i / borderCount) * Math.PI * 2;
    const a1 = ((i + 1) / borderCount) * Math.PI * 2;
    const am = (a0 + a1) * 0.5;
    drawCutPlate(
      (c) => {
        c.beginPath();
        c.moveTo(cx + Math.cos(a0) * 915, cy + Math.sin(a0) * 915);
        c.lineTo(cx + Math.cos(a1) * 915, cy + Math.sin(a1) * 915);
        c.lineTo(cx + Math.cos(am) * 1004, cy + Math.sin(am) * 1004);
        c.closePath();
      },
      i % 2 === 0 ? '#7c2422' : '#274436',
      'rgba(255,255,255,0.12)'
    );
    drawCutPlate(
      (c) => {
        c.beginPath();
        c.moveTo(cx + Math.cos(a1) * 915, cy + Math.sin(a1) * 915);
        c.lineTo(cx + Math.cos(am) * 1004, cy + Math.sin(am) * 1004);
        c.lineTo(cx + Math.cos(((i + 1.5) / borderCount) * Math.PI * 2) * 1004, cy + Math.sin(((i + 1.5) / borderCount) * Math.PI * 2) * 1004);
        c.closePath();
      },
      '#e8dfcf',
      'rgba(120,110,95,0.15)'
    );
  }

  // Radiating Aegis scale/feather rings (Athena's Aegis surrounding Medusa)
  const rings = [
    { r0: 760, r1: 910, count: 48, colors: ['#e8dfcf', '#4f5a65', '#c69a4b', '#7c2422'] },
    { r0: 615, r1: 760, count: 40, colors: ['#274436', '#e8dfcf', '#7c2422', '#c69a4b'] },
    { r0: 480, r1: 615, count: 32, colors: ['#7c2422', '#c69a4b', '#e8dfcf', '#4f5a65'] },
    { r0: 360, r1: 480, count: 28, colors: ['#4f5a65', '#e8dfcf', '#274436', '#9a5837'] },
    { r0: 255, r1: 360, count: 24, colors: ['#c69a4b', '#7c2422', '#e8dfcf', '#274436'] },
  ];

  rings.forEach((ring, rIdx) => {
    const twist = (rIdx % 2) * (Math.PI / ring.count);
    for (let i = 0; i < ring.count; i++) {
      const a0 = (i / ring.count) * Math.PI * 2 + twist;
      const a1 = ((i + 1) / ring.count) * Math.PI * 2 + twist;
      const am = (a0 + a1) * 0.5;
      const col = ring.colors[i % ring.colors.length];

      // Pointed opus sectile scale (curved feather shield pattern)
      drawCutPlate(
        (c) => {
          c.beginPath();
          c.moveTo(cx + Math.cos(a0) * ring.r0, cy + Math.sin(a0) * ring.r0);
          c.quadraticCurveTo(
            cx + Math.cos(a0) * ((ring.r0 + ring.r1) * 0.52),
            cy + Math.sin(a0) * ((ring.r0 + ring.r1) * 0.52),
            cx + Math.cos(am) * ring.r1,
            cy + Math.sin(am) * ring.r1
          );
          c.quadraticCurveTo(
            cx + Math.cos(a1) * ((ring.r0 + ring.r1) * 0.52),
            cy + Math.sin(a1) * ((ring.r0 + ring.r1) * 0.52),
            cx + Math.cos(a1) * ring.r0,
            cy + Math.sin(a1) * ring.r0
          );
          c.closePath();
        },
        col,
        'rgba(255,248,235,0.14)'
      );

      // Interlocking dark triangle between tips
      drawCutPlate(
        (c) => {
          const an = ((i + 1.5) / ring.count) * Math.PI * 2 + twist;
          c.beginPath();
          c.moveTo(cx + Math.cos(am) * ring.r1, cy + Math.sin(am) * ring.r1);
          c.lineTo(cx + Math.cos(a1) * ring.r0, cy + Math.sin(a1) * ring.r0);
          c.lineTo(cx + Math.cos(an) * ring.r1, cy + Math.sin(an) * ring.r1);
          c.closePath();
        },
        palette[(i + rIdx + 2) % palette.length],
        'rgba(255,255,255,0.1)'
      );
    }
  });

  // Central Gorgon Medallion Ring (R = 258)
  drawCutPlate(
    (c) => {
      c.beginPath();
      c.arc(cx, cy, 258, 0, Math.PI * 2);
    },
    '#2a211b',
    'rgba(180,140,90,0.1)'
  );
  drawCutPlate(
    (c) => {
      c.beginPath();
      c.arc(cx, cy, 232, 0, Math.PI * 2);
    },
    '#5c2320',
    'rgba(240,180,150,0.14)'
  );

  // Coiled Gorgon Serpents around Medusa's head
  const snakeAngles = [-2.5, -2.05, -1.55, -1.05, -0.6, 0.55, 1.05, 2.05, 2.55];
  snakeAngles.forEach((ang, idx) => {
    const dir = idx % 2 === 0 ? 1 : -1;
    const baseR = 148;
    const sx = cx + Math.cos(ang) * baseR;
    const sy = cy + Math.sin(ang) * baseR;
    const tx = cx + Math.cos(ang + dir * 0.28) * 218;
    const ty = cy + Math.sin(ang + dir * 0.28) * 218;
    const mx = cx + Math.cos(ang - dir * 0.22) * 185;
    const my = cy + Math.sin(ang - dir * 0.22) * 185;

    ctxA.save();
    ctxA.beginPath();
    ctxA.moveTo(sx, sy);
    ctxA.quadraticCurveTo(mx, my, tx, ty);
    ctxA.lineCap = 'round';
    ctxA.strokeStyle = '#1f1914';
    ctxA.lineWidth = 22;
    ctxA.stroke();
    ctxA.strokeStyle = idx % 2 === 0 ? '#3f6e4e' : '#856b38';
    ctxA.lineWidth = 15;
    ctxA.stroke();

    // Serpent head
    ctxA.beginPath();
    ctxA.ellipse(tx, ty, 13, 8, ang + dir * 0.3, 0, Math.PI * 2);
    ctxA.fillStyle = '#4c8058';
    ctxA.fill();
    ctxA.strokeStyle = '#1f1914';
    ctxA.lineWidth = 2.5;
    ctxA.stroke();
    ctxA.restore();

    ctxB.save();
    ctxB.beginPath();
    ctxB.moveTo(sx, sy);
    ctxB.quadraticCurveTo(mx, my, tx, ty);
    ctxB.lineCap = 'round';
    ctxB.strokeStyle = '#f0f0f0';
    ctxB.lineWidth = 16;
    ctxB.stroke();
    ctxB.restore();
  });

  // Sculpted opus sectile Medusa face (cut marble inlays)
  // Face oval base
  drawCutPlate(
    (c) => {
      c.beginPath();
      c.ellipse(cx, cy + 12, 118, 146, 0, 0, Math.PI * 2);
    },
    '#eadbc2',
    'rgba(180,145,105,0.16)'
  );

  // Subtle marble cheek / chin shading pieces
  drawCutPlate(
    (c) => {
      c.beginPath();
      c.moveTo(cx - 88, cy + 10);
      c.quadraticCurveTo(cx - 70, cy + 115, cx, cy + 148);
      c.quadraticCurveTo(cx - 28, cy + 80, cx - 55, cy + 5);
      c.closePath();
    },
    '#d9c3a2',
    'rgba(140,115,85,0.1)'
  );
  drawCutPlate(
    (c) => {
      c.beginPath();
      c.moveTo(cx + 88, cy + 10);
      c.quadraticCurveTo(cx + 70, cy + 115, cx, cy + 148);
      c.quadraticCurveTo(cx + 28, cy + 80, cx + 55, cy + 5);
      c.closePath();
    },
    '#d9c3a2',
    'rgba(140,115,85,0.1)'
  );

  // Wavy marble hair locks framing forehead
  for (let i = -3; i <= 3; i++) {
    const hx = cx + i * 32;
    const hy = cy - 102 + Math.abs(i) * 14;
    drawCutPlate(
      (c) => {
        c.beginPath();
        c.ellipse(hx, hy, 28, 20, i * 0.25, 0, Math.PI * 2);
      },
      i % 2 === 0 ? '#b88c52' : '#8a6234',
      'rgba(240,210,160,0.2)'
    );
  }

  // Brow ridges
  [-1, 1].forEach((side) => {
    ctxA.beginPath();
    ctxA.moveTo(cx + side * 12, cy - 22);
    ctxA.quadraticCurveTo(cx + side * 46, cy - 42, cx + side * 80, cy - 24);
    ctxA.strokeStyle = '#4e3b2b';
    ctxA.lineWidth = 7;
    ctxA.lineCap = 'round';
    ctxA.stroke();

    // Almond eye (white sclera, bronze-amber iris, dark obsidian pupil)
    drawCutPlate(
      (c) => {
        c.beginPath();
        c.moveTo(cx + side * 18, cy - 4);
        c.quadraticCurveTo(cx + side * 46, cy - 22, cx + side * 74, cy - 4);
        c.quadraticCurveTo(cx + side * 46, cy + 12, cx + side * 18, cy - 4);
        c.closePath();
      },
      '#f7f3eb',
      'rgba(0,0,0,0)'
    );

    ctxA.beginPath();
    ctxA.arc(cx + side * 46, cy - 5, 11, 0, Math.PI * 2);
    ctxA.fillStyle = '#5c4128';
    ctxA.fill();
    ctxA.beginPath();
    ctxA.arc(cx + side * 46, cy - 5, 5.5, 0, Math.PI * 2);
    ctxA.fillStyle = '#15120f';
    ctxA.fill();
    ctxA.beginPath();
    ctxA.arc(cx + side * 43, cy - 8, 2.2, 0, Math.PI * 2);
    ctxA.fillStyle = '#fff5df';
    ctxA.fill();
  });

  // Sculpted classical nose bridge
  drawCutPlate(
    (c) => {
      c.beginPath();
      c.moveTo(cx - 10, cy - 24);
      c.lineTo(cx + 10, cy - 24);
      c.lineTo(cx + 17, cy + 44);
      c.quadraticCurveTo(cx, cy + 54, cx - 17, cy + 44);
      c.closePath();
    },
    '#f2e5ce',
    'rgba(180,150,115,0.15)'
  );

  // Parted classical lips in red porphyry stone
  drawCutPlate(
    (c) => {
      c.beginPath();
      c.moveTo(cx - 32, cy + 78);
      c.quadraticCurveTo(cx - 10, cy + 68, cx, cy + 74);
      c.quadraticCurveTo(cx + 10, cy + 68, cx + 32, cy + 78);
      c.quadraticCurveTo(cx, cy + 96, cx - 32, cy + 78);
      c.closePath();
    },
    '#8f3a32',
    'rgba(220,150,130,0.18)'
  );

  // Subtle knotted snakes under the chin
  ctxA.beginPath();
  ctxA.arc(cx - 16, cy + 148, 12, 0, Math.PI * 2);
  ctxA.arc(cx + 16, cy + 148, 12, 0, Math.PI * 2);
  ctxA.fillStyle = '#3f6e4e';
  ctxA.fill();
  ctxA.strokeStyle = '#1f1914';
  ctxA.lineWidth = 3;
  ctxA.stroke();

  const albedo = configureTexture(cAlb, true, 1, 1);
  albedo.wrapS = THREE.ClampToEdgeWrapping;
  albedo.wrapT = THREE.ClampToEdgeWrapping;
  const bump = configureTexture(cBmp, false, 1, 1);
  bump.wrapS = THREE.ClampToEdgeWrapping;
  bump.wrapT = THREE.ClampToEdgeWrapping;
  const roughness = configureTexture(cRgh, false, 1, 1);
  roughness.wrapS = THREE.ClampToEdgeWrapping;
  roughness.wrapT = THREE.ClampToEdgeWrapping;

  cachedMedusa = { albedo, bump, roughness };
  return cachedMedusa;
}

let cachedGladiator: TextureBundle | null = null;
export function getGladiatorReliefTextures(): TextureBundle {
  if (cachedGladiator) return cachedGladiator;
  const w = 1024;
  const h = 512;
  const [cAlb, ctxA] = makeCanvas(w, h);
  const [cBmp, ctxB] = makeCanvas(w, h);

  // Carved warm limestone background
  ctxA.fillStyle = '#cdbb9d';
  ctxA.fillRect(0, 0, w, h);
  ctxB.fillStyle = '#707070';
  ctxB.fillRect(0, 0, w, h);

  // Outer carved cornice borders
  ctxA.fillStyle = '#b9a382';
  ctxA.fillRect(0, 0, w, 46);
  ctxA.fillRect(0, h - 44, w, 44);
  ctxB.fillStyle = '#d4d4d4';
  ctxB.fillRect(0, 0, w, 46);
  ctxB.fillRect(0, h - 44, w, 44);

  // Classical frieze title band
  ctxA.fillStyle = '#5e4931';
  ctxA.font = 'bold 26px Georgia, serif';
  ctxA.textAlign = 'center';
  ctxA.fillText('KIBYRA  •  CIVITAS GLADIATORUM  •  GLADYATÖRLER ŞEHRİ', w / 2, 31);

  // Draw 3 sculpted gladiator combat panels
  const drawGladiatorSilhouette = (
    cx: number,
    cy: number,
    pose: 'murmillo' | 'retiarius' | 'thraex'
  ) => {
    const drawOn = (c: CanvasRenderingContext2D, fill: string, stroke: string) => {
      c.save();
      c.translate(cx, cy);
      c.fillStyle = fill;
      c.strokeStyle = stroke;
      c.lineWidth = 4;

      // Ground plinth
      c.fillRect(-105, 118, 210, 14);

      // Torso & legs (heroic stance)
      c.beginPath();
      c.arc(0, -68, 22, 0, Math.PI * 2); // helmet/head
      c.fill();
      c.stroke();

      // Helmet crest
      if (pose !== 'retiarius') {
        c.beginPath();
        c.arc(0, -76, 26, Math.PI, Math.PI * 2);
        c.fill();
      }

      // Muscular torso
      c.beginPath();
      c.moveTo(-28, -42);
      c.lineTo(28, -42);
      c.lineTo(22, 24);
      c.lineTo(-22, 24);
      c.closePath();
      c.fill();
      c.stroke();

      // Legs
      c.lineWidth = 18;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-14, 24);
      c.lineTo(-42, 114);
      c.moveTo(14, 24);
      c.lineTo(44, 114);
      c.stroke();

      // Weapon & Shield per class
      if (pose === 'murmillo') {
        // Large rectangular Scutum shield
        c.lineWidth = 4;
        c.fillRect(-72, -38, 52, 92);
        c.strokeRect(-72, -38, 52, 92);
        // Gladius thrust
        c.lineWidth = 8;
        c.beginPath();
        c.moveTo(26, -24);
        c.lineTo(86, -42);
        c.stroke();
      } else if (pose === 'retiarius') {
        // Long Trident
        c.lineWidth = 6;
        c.beginPath();
        c.moveTo(-55, 65);
        c.lineTo(75, -75);
        c.stroke();
        // Prongs
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(64, -86);
        c.lineTo(88, -62);
        c.moveTo(75, -75);
        c.lineTo(95, -95);
        c.stroke();
        // Shoulder Galerus guard
        c.fillRect(-38, -48, 22, 34);
      } else {
        // Thraex curved Sica + round Parma shield
        c.beginPath();
        c.arc(54, -12, 30, 0, Math.PI * 2);
        c.fill();
        c.stroke();
        c.lineWidth = 7;
        c.beginPath();
        c.moveTo(-26, -24);
        c.quadraticCurveTo(-76, -54, -82, -88);
        c.stroke();
      }
      c.restore();
    };

    drawOn(ctxA, '#dfd1b8', '#7d684c');
    drawOn(ctxB, '#ebebeb', '#a8a8a8');
  };

  // Recessed frame panels + separating pilasters
  [0, 1, 2].forEach((idx) => {
    const px = 42 + idx * 326;
    ctxA.strokeStyle = '#927b5c';
    ctxA.lineWidth = 8;
    ctxA.strokeRect(px, 66, 288, 380);
    ctxB.strokeStyle = '#c8c8c8';
    ctxB.lineWidth = 8;
    ctxB.strokeRect(px, 66, 288, 380);
  });

  drawGladiatorSilhouette(186, 275, 'murmillo');
  drawGladiatorSilhouette(512, 275, 'retiarius');
  drawGladiatorSilhouette(838, 275, 'thraex');

  cachedGladiator = {
    albedo: configureTexture(cAlb, true, 1, 1),
    bump: configureTexture(cBmp, false, 1, 1),
  };
  return cachedGladiator;
}
