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

export function createOledScreenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 1080);

  // Deep obsidian OLED gradient
  const bg = ctx.createLinearGradient(0, 0, 512, 1080);
  bg.addColorStop(0, '#070a10');
  bg.addColorStop(0.45, '#0c1524');
  bg.addColorStop(1, '#06080d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 1080);

  // Subtle radial architectural glow behind center graphic
  const rad = ctx.createRadialGradient(256, 560, 20, 256, 560, 260);
  rad.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
  rad.addColorStop(0.55, 'rgba(14, 116, 144, 0.09)');
  rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, 512, 1080);

  // Precision concentric geometric rings
  ctx.save();
  ctx.translate(256, 565);
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(0, 0, 56 + i * 32, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(125, 211, 252, ${0.24 - i * 0.04})`;
    ctx.lineWidth = i === 1 ? 2 : 1;
    ctx.stroke();
  }
  // Crosshair ticks
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-210, 0);
  ctx.lineTo(-175, 0);
  ctx.moveTo(175, 0);
  ctx.lineTo(210, 0);
  ctx.moveTo(0, -210);
  ctx.lineTo(0, -175);
  ctx.moveTo(0, 175);
  ctx.lineTo(0, 210);
  ctx.stroke();
  ctx.restore();

  // Status bar
  ctx.fillStyle = 'rgba(241, 245, 249, 0.72)';
  ctx.font = '600 18px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('VISION OS', 42, 54);
  ctx.textAlign = 'right';
  ctx.fillText('5G · 94%', 470, 54);

  // Clock typography
  ctx.fillStyle = '#f8fafc';
  ctx.font = '600 96px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('09:41', 256, 215);

  ctx.fillStyle = 'rgba(148, 163, 184, 0.85)';
  ctx.font = '500 22px sans-serif';
  ctx.fillText('VISION ONE · LTPO 120HZ', 256, 258);

  // Fingerprint zone indicator near bottom
  ctx.beginPath();
  ctx.arc(256, 890, 28, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(256, 890, 16, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Home indicator bar
  ctx.fillStyle = 'rgba(248, 250, 252, 0.55)';
  ctx.beginPath();
  ctx.roundRect(176, 1028, 160, 6, 3);
  ctx.fill();

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createBackGlassTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 1080);

  // Matte obsidian micro-etched glass gradient
  const grad = ctx.createLinearGradient(0, 0, 512, 1080);
  grad.addColorStop(0, '#161a22');
  grad.addColorStop(0.5, '#12161d');
  grad.addColorStop(1, '#0e1117');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 1080);

  // Subtle fine micro-grain
  ctx.fillStyle = 'rgba(255, 255, 255, 0.015)';
  for (let i = 0; i < 2400; i++) {
    const x = (i * 73) % 512;
    const y = (i * 197) % 1080;
    ctx.fillRect(x, y, 2, 2);
  }

  // Subtle etched alignment emblem
  ctx.save();
  ctx.translate(256, 540);
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.14)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-14, -8);
  ctx.lineTo(0, 12);
  ctx.lineTo(14, -8);
  ctx.stroke();
  ctx.restore();

  // Subtle bottom model mark
  ctx.fillStyle = 'rgba(203, 213, 225, 0.22)';
  ctx.font = '600 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('VISION ONE', 256, 940);
  ctx.font = '400 11px monospace';
  ctx.fillText('DESIGNED FOR PRECISION · TITANIUM', 256, 965);

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createWirelessCoilTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  ctx.clearRect(0, 0, 512, 512);

  // Dark ferrite backing disc
  ctx.beginPath();
  ctx.arc(256, 256, 210, 0, Math.PI * 2);
  ctx.fillStyle = '#181c24';
  ctx.fill();

  // Concentric wound copper induction turns
  for (let r = 82; r <= 194; r += 7) {
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.strokeStyle = r % 14 === 0 ? '#c87d44' : '#a86231';
    ctx.lineWidth = 4;
    ctx.stroke();
  }

  // Magnetic alignment ring segments
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 8;
  ctx.setLineDash([28, 12]);
  ctx.beginPath();
  ctx.arc(256, 256, 224, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Bottom alignment pill magnet
  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.roundRect(246, 466, 20, 42, 8);
  ctx.fill();

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createBatteryLabelTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 860);

  // Dark anodized metallic foil pouch
  const bg = ctx.createLinearGradient(0, 0, 512, 860);
  bg.addColorStop(0, '#1e242d');
  bg.addColorStop(0.5, '#171c24');
  bg.addColorStop(1, '#12161d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 860);

  // Subtle foil border highlight
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, 488, 836);

  // Header band
  ctx.fillStyle = '#0ea5e9';
  ctx.fillRect(42, 68, 84, 8);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 32px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('VISION CELL', 42, 118);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 18px monospace';
  ctx.fillText('SI-C LI-ION POLYMER BATTERY', 42, 148);

  // Key capacity callout
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 58px sans-serif';
  ctx.fillText('5000 mAh', 42, 246);

  ctx.fillStyle = '#38bdf8';
  ctx.font = '600 22px monospace';
  ctx.fillText('19.35 Wh  ·  3.87 V NOMINAL', 42, 286);

  // Technical spec block
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(42, 330);
  ctx.lineTo(470, 330);
  ctx.stroke();

  const lines = [
    'MODEL: V1-B5000SC',
    'MAX CHARGE: 4.48 V / 65 W PPS',
    'CELL: DUAL SILICON-CARBON',
    'TEMP RANGE: 0°C TO 45°C',
    'BMS PROTECTION: INTEGRATED',
  ];
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '500 17px monospace';
  lines.forEach((line, idx) => {
    ctx.fillText(line, 42, 376 + idx * 34);
  });

  // Safety & Recycling geometric badges
  ctx.strokeStyle = 'rgba(203, 213, 225, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 690, 86, 86);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '700 26px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CE', 85, 742);

  ctx.strokeRect(148, 690, 86, 86);
  ctx.font = '600 20px monospace';
  ctx.fillText('Li-Ion', 191, 740);

  // Mini QR matrix graphic
  ctx.fillStyle = '#e2e8f0';
  const qrX = 368;
  const qrY = 678;
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      if ((r * 7 + c * 13) % 3 !== 0) {
        ctx.fillRect(qrX + c * 10, qrY + r * 10, 8, 8);
      }
    }
  }

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createLogicBoardTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 768);

  // Matte deep emerald-charcoal solder mask
  ctx.fillStyle = '#0c231c';
  ctx.fillRect(0, 0, 512, 768);

  // Subtle fiberglass weave grid
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 16) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 768);
    ctx.stroke();
  }
  for (let y = 0; y < 768; y += 16) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Copper/gold PCB signal traces
  ctx.strokeStyle = '#b48a3e';
  ctx.lineWidth = 2;
  for (let i = 0; i < 42; i++) {
    const startX = 24 + ((i * 37) % 460);
    const startY = 24 + ((i * 53) % 680);
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(startX + 44, startY);
    ctx.lineTo(startX + 74, startY + 30);
    ctx.lineTo(startX + 74, startY + 95);
    ctx.stroke();
  }

  // Gold plated ENIG test pads & vias
  ctx.fillStyle = '#d4af37';
  for (let i = 0; i < 90; i++) {
    const px = 20 + ((i * 61) % 472);
    const py = 20 + ((i * 89) % 728);
    ctx.beginPath();
    ctx.arc(px, py, i % 4 === 0 ? 4.5 : 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Silkscreen labels
  ctx.fillStyle = 'rgba(241, 245, 249, 0.75)';
  ctx.font = '600 18px monospace';
  ctx.fillText('VISION X1 MAINBOARD', 30, 52);
  ctx.font = '500 13px monospace';
  ctx.fillText('12L-HDI · REV 1.4', 30, 74);
  ctx.fillText('UFS 4.0 · LPDDR5X', 30, 732);

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createSoCChipTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);

  ctx.fillStyle = '#181b20';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.strokeRect(14, 14, 228, 228);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('VISION X1', 128, 108);

  ctx.fillStyle = '#38bdf8';
  ctx.font = '600 17px monospace';
  ctx.fillText('8-CORE · 3NM', 128, 142);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 14px monospace';
  ctx.fillText('12GB LPDDR5X PoP', 128, 174);

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createSpeakerMeshTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 128);
  ctx.fillStyle = '#15181e';
  ctx.fillRect(0, 0, 256, 128);

  ctx.fillStyle = '#07090c';
  for (let y = 8; y < 120; y += 10) {
    for (let x = 8; x < 248; x += 10) {
      ctx.beginPath();
      ctx.arc(x + ((y / 10) % 2) * 4, y, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
  grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.28)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
