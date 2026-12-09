import * as THREE from 'three';

function makeCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  maxAnisotropy: number,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = Math.min(8, maxAnisotropy || 1);
  tex.needsUpdate = true;
  return tex;
}

export function createLaptopScreenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(1024, 640);

  const bg = ctx.createLinearGradient(0, 0, 1024, 640);
  bg.addColorStop(0, '#070b12');
  bg.addColorStop(0.5, '#0e1726');
  bg.addColorStop(1, '#06090f');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 640);

  // Subtle architectural grid
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1024; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 640);
    ctx.stroke();
  }
  for (let y = 0; y <= 640; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Top bar
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fillRect(0, 0, 1024, 34);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 14px sans-serif';
  ctx.fillText('Vision OS Workstation', 22, 22);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('M1 12-Core · 120Hz OLED · 98%', 1002, 22);

  // Center CAD visualization graphic
  ctx.textAlign = 'center';
  ctx.save();
  ctx.translate(512, 315);
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(0, 0, 68 + i * 38, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(56, 189, 248, ${0.32 - i * 0.06})`;
    ctx.lineWidth = i === 0 ? 2.5 : 1.2;
    ctx.stroke();
  }
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 38px sans-serif';
  ctx.fillText('VISION BOOK 14', 0, -4);
  ctx.fillStyle = '#38bdf8';
  ctx.font = '500 16px monospace';
  ctx.fillText('14.2" 3K TANDEM OLED · 2880 × 1800', 0, 28);
  ctx.restore();

  // Dock bar
  ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
  ctx.beginPath();
  ctx.roundRect(332, 574, 360, 46, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i === 2 ? '#38bdf8' : 'rgba(148, 163, 184, 0.35)';
    ctx.beginPath();
    ctx.roundRect(356 + i * 54, 585, 34, 24, 6);
    ctx.fill();
  }

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createKeyboardTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(1024, 440);
  ctx.fillStyle = '#11151c';
  ctx.fillRect(0, 0, 1024, 440);

  const rows = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.4],
    [1.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1.7, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.7],
    [2.1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.3],
    [1.2, 1.2, 1.2, 5.2, 1.2, 1.2, 1.1, 1.1, 1.1],
  ];

  const padX = 20;
  const padY = 18;
  const gap = 8;
  const rowH = 72;

  rows.forEach((row, rIdx) => {
    const totalUnits = row.reduce((a, b) => a + b, 0);
    const availW = 1024 - padX * 2 - gap * (row.length - 1);
    const unitW = availW / totalUnits;
    let curX = padX;
    const y = padY + rIdx * (rowH + gap);

    row.forEach((units) => {
      const w = units * unitW;
      ctx.fillStyle = '#1d232e';
      ctx.beginPath();
      ctx.roundRect(curX, y, w, rowH, 8);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Subtle keycap legend glow dot/line
      ctx.fillStyle = 'rgba(226, 232, 240, 0.45)';
      ctx.fillRect(curX + 10, y + 14, Math.min(18, w * 0.35), 3);

      curX += w + gap;
    });
  });

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createLaptopBatteryTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(768, 384);
  ctx.fillStyle = '#151a22';
  ctx.fillRect(0, 0, 768, 384);

  // 4 segmented pouch ribs
  for (let i = 0; i < 4; i++) {
    const x = 18 + i * 186;
    ctx.fillStyle = '#1b212c';
    ctx.fillRect(x, 22, 174, 340);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, 22, 174, 340);
  }

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 34px sans-serif';
  ctx.fillText('VISION BOOK CELL · 72 Wh', 40, 94);
  ctx.fillStyle = '#38bdf8';
  ctx.font = '600 20px monospace';
  ctx.fillText('4,680 mAh · 15.4 V · 4-CELL SI-CARBON LI-PO', 40, 134);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 16px monospace';
  ctx.fillText('MODEL VB14-72WH · 100W USB-PD FAST CHARGE', 40, 326);

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createGenericBoardTexture(
  maxAnisotropy: number,
  title: string,
  subtitle: string,
  baseHex = '#101d28'
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(640, 480);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 640, 480);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 640; x += 20) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 480);
    ctx.stroke();
  }
  for (let y = 0; y < 480; y += 20) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(640, y);
    ctx.stroke();
  }

  ctx.strokeStyle = '#c49a45';
  ctx.lineWidth = 2;
  for (let i = 0; i < 32; i++) {
    const sx = 24 + ((i * 47) % 520);
    const sy = 24 + ((i * 71) % 380);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + 55, sy);
    ctx.lineTo(sx + 80, sy + 25);
    ctx.stroke();
  }

  ctx.fillStyle = '#e2b84c';
  for (let i = 0; i < 70; i++) {
    const px = 18 + ((i * 59) % 604);
    const py = 18 + ((i * 83) % 444);
    ctx.beginPath();
    ctx.arc(px, py, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = 'rgba(241, 245, 249, 0.82)';
  ctx.font = '700 20px monospace';
  ctx.fillText(title, 28, 44);
  ctx.fillStyle = '#38bdf8';
  ctx.font = '500 14px monospace';
  ctx.fillText(subtitle, 28, 68);

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createConsolePsuTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 256);
  ctx.fillStyle = '#181d26';
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(12, 12, 488, 232);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 28px sans-serif';
  ctx.fillText('VISION 350W GaN PSU', 32, 72);
  ctx.fillStyle = '#38bdf8';
  ctx.font = '600 18px monospace';
  ctx.fillText('INPUT: 100-240V ~ 50/60Hz', 32, 124);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '500 18px monospace';
  ctx.fillText('OUTPUT: +12V 29.2A · 93% EFF', 32, 164);

  return finalizeTexture(canvas, maxAnisotropy, true);
}
