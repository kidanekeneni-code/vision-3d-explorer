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

export function createTabletScreenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(1024, 720);

  const bg = ctx.createLinearGradient(0, 0, 1024, 720);
  bg.addColorStop(0, '#070b14');
  bg.addColorStop(0.5, '#0e192c');
  bg.addColorStop(1, '#070b12');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 720);

  // Studio grid
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1024; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 720);
    ctx.stroke();
  }
  for (let y = 0; y <= 720; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Status bar
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fillRect(0, 0, 1024, 36);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 14px sans-serif';
  ctx.fillText('Vision Tab OS · 09:41', 26, 23);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('Wi-Fi 7 · 120Hz Tandem OLED · 96%', 998, 23);

  // Glowing abstract graphic
  ctx.save();
  ctx.translate(512, 345);
  const rad = ctx.createRadialGradient(0, 0, 20, 0, 0, 220);
  rad.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
  rad.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = rad;
  ctx.beginPath();
  ctx.arc(0, 0, 220, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(0, 0, 190 - i * 42, 110 - i * 24, (i * Math.PI) / 6, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(56, 189, 248, ${0.4 - i * 0.08})`;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 40px sans-serif';
  ctx.fillText('VISION TAB 11', 0, -6);
  ctx.fillStyle = '#38bdf8';
  ctx.font = '500 17px monospace';
  ctx.fillText('11" TANDEM OLED · 2560 × 1600 · M1', 0, 28);
  ctx.restore();

  // Floating Dock
  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.beginPath();
  ctx.roundRect(302, 646, 420, 50, 14);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i === 1 ? '#38bdf8' : 'rgba(148, 163, 184, 0.35)';
    ctx.beginPath();
    ctx.roundRect(328 + i * 64, 657, 38, 28, 8);
    ctx.fill();
  }

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createWatchFaceTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 600);

  ctx.fillStyle = '#040609';
  ctx.fillRect(0, 0, 512, 600);

  // Outer dial ticks
  ctx.save();
  ctx.translate(256, 260);
  for (let i = 0; i < 60; i++) {
    const angle = (i / 60) * Math.PI * 2;
    const isMajor = i % 5 === 0;
    const r1 = isMajor ? 168 : 176;
    const r2 = 188;
    ctx.strokeStyle = isMajor ? 'rgba(226, 232, 240, 0.7)' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = isMajor ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * r1, Math.sin(angle) * r1);
    ctx.lineTo(Math.cos(angle) * r2, Math.sin(angle) * r2);
    ctx.stroke();
  }

  // Activity Ring arcs
  ctx.lineCap = 'round';
  ctx.lineWidth = 14;
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
  ctx.beginPath();
  ctx.arc(0, 0, 138, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(0, 0, 138, -Math.PI / 2, Math.PI * 1.12);
  ctx.stroke();

  ctx.strokeStyle = '#34d399';
  ctx.beginPath();
  ctx.arc(0, 0, 114, -Math.PI / 2, Math.PI * 0.85);
  ctx.stroke();

  // Digital time
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 68px sans-serif';
  ctx.fillText('09:41', 0, 18);

  ctx.fillStyle = '#38bdf8';
  ctx.font = '600 18px monospace';
  ctx.fillText('VISION WATCH', 0, -48);
  ctx.restore();

  // Heart rate bottom widget
  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.beginPath();
  ctx.roundRect(76, 466, 360, 86, 18);
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#f87171';
  ctx.font = '700 26px monospace';
  ctx.fillText('72 BPM', 102, 518);

  // Waveform line
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 3;
  ctx.beginPath();
  const pts = [0, 0, -14, 18, -6, 0, 0, -22, 14, 0, 0];
  pts.forEach((dy, i) => {
    const x = 235 + i * 18;
    const y = 510 + dy;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createTvScreenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(1280, 720);

  const bg = ctx.createLinearGradient(0, 0, 1280, 720);
  bg.addColorStop(0, '#04070d');
  bg.addColorStop(0.45, '#0b1829');
  bg.addColorStop(0.75, '#0f2744');
  bg.addColorStop(1, '#05080f');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1280, 720);

  // Luminous horizon waves
  for (let w = 0; w < 5; w++) {
    ctx.beginPath();
    ctx.moveTo(0, 420 + w * 28);
    for (let x = 0; x <= 1280; x += 40) {
      const y = 400 + w * 26 + Math.sin(x * 0.006 + w * 0.8) * 58;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(56, 189, 248, ${0.42 - w * 0.07})`;
    ctx.lineWidth = 3 - w * 0.4;
    ctx.stroke();
  }

  // Center calibration glow
  const glow = ctx.createRadialGradient(640, 310, 15, 640, 310, 340);
  glow.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
  glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1280, 720);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 62px sans-serif';
  ctx.fillText('VISION VIEW 65', 640, 300);

  ctx.fillStyle = '#38bdf8';
  ctx.font = '600 22px monospace';
  ctx.fillText('65" 4K QD-OLED · 144HZ · DOLBY VISION & HDR10+', 640, 348);

  // Bottom HUD pill bar
  ctx.fillStyle = 'rgba(15, 23, 42, 0.84)';
  ctx.beginPath();
  ctx.roundRect(390, 622, 500, 52, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '500 16px monospace';
  ctx.fillText('HDMI 2.1 · PQ1 AI UPSCALING · 2200 NITS PEAK', 640, 654);

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createCameraScreenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(640, 420);

  const bg = ctx.createLinearGradient(0, 0, 640, 420);
  bg.addColorStop(0, '#0c1624');
  bg.addColorStop(0.55, '#19324d');
  bg.addColorStop(1, '#09101a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 640, 420);

  // Rule-of-thirds grid
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 1;
  [213, 426].forEach((x) => {
    ctx.beginPath();
    ctx.moveTo(x, 42);
    ctx.lineTo(x, 365);
    ctx.stroke();
  });
  [140, 280].forEach((y) => {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(640, y);
    ctx.stroke();
  });

  // AF Focus box
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(268, 158, 104, 88);

  // Top telemetry bar
  ctx.fillStyle = 'rgba(6, 10, 16, 0.85)';
  ctx.fillRect(0, 0, 640, 42);
  ctx.fillStyle = '#f8fafc';
  ctx.font = '600 15px monospace';
  ctx.fillText('AF-C · 45MP RAW · IBIS ON', 18, 26);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#34d399';
  ctx.fillText('CFexpress 820', 622, 26);

  // Bottom exposure strip
  ctx.fillStyle = 'rgba(6, 10, 16, 0.88)';
  ctx.fillRect(0, 366, 640, 54);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 18px monospace';
  ctx.fillText('1/250    F1.4    ISO 200    +0.0 EV', 320, 399);

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createTvRemoteTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 768);

  ctx.fillStyle = '#181d26';
  ctx.fillRect(0, 0, 256, 768);

  // Power button
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(68, 66, 18, 0, Math.PI * 2);
  ctx.fill();

  // Input button
  ctx.fillStyle = '#2d3646';
  ctx.beginPath();
  ctx.arc(188, 66, 18, 0, Math.PI * 2);
  ctx.fill();

  // D-Pad outer ring
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(128, 210, 74, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#242c3a';
  ctx.beginPath();
  ctx.arc(128, 210, 32, 0, Math.PI * 2);
  ctx.fill();

  // Action buttons
  [0, 1, 2].forEach((row) => {
    [0, 1].forEach((col) => {
      ctx.fillStyle = '#262f3e';
      ctx.beginPath();
      ctx.roundRect(42 + col * 98, 336 + row * 68, 74, 44, 10);
      ctx.fill();
    });
  });

  // Solar strip at bottom
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(36, 590, 184, 130);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 590, 184, 130);
  ctx.fillStyle = '#64748b';
  ctx.font = '600 14px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('VISION SOLAR', 128, 660);

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createAcousticKnitTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#1b2029';
  ctx.fillRect(0, 0, 512, 512);

  // Diagonal micro-knit weave pattern
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 2;
  for (let i = -512; i < 1024; i += 14) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 512, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i, 512);
    ctx.lineTo(i + 512, 0);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
  for (let y = 0; y < 512; y += 14) {
    for (let x = 0; x < 512; x += 14) {
      ctx.fillRect(x, y, 4, 4);
    }
  }

  const tex = finalizeTexture(canvas, maxAnisotropy, true);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  return tex;
}

export function createSpeakerTouchTopTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#131820';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle concentric ring
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(256, 256, 175, 0, Math.PI * 2);
  ctx.stroke();

  // Touch '+' and '-' glyphs
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 48px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('+', 372, 256);
  ctx.fillText('−', 140, 256);

  // Center play/pause dot cluster
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(256, 256, 18, 0, Math.PI * 2);
  ctx.fill();

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createRouterStatusBarTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 64);
  ctx.fillStyle = '#090c12';
  ctx.fillRect(0, 0, 512, 64);

  const labels = ['PWR', 'WAN', '5GHz', '6GHz', 'MESH'];
  labels.forEach((lbl, idx) => {
    const x = 62 + idx * 96;
    ctx.fillStyle = idx === 1 ? '#34d399' : '#38bdf8';
    ctx.beginPath();
    ctx.roundRect(x - 16, 16, 32, 8, 4);
    ctx.fill();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(lbl, x, 46);
  });

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createMonitorScreenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(1024, 576);

  const bg = ctx.createLinearGradient(0, 0, 1024, 576);
  bg.addColorStop(0, '#05080f');
  bg.addColorStop(0.55, '#0c1524');
  bg.addColorStop(1, '#060a12');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 576);

  // Studio reference color gamut grid
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1024; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 576);
    ctx.stroke();
  }
  for (let y = 0; y <= 576; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Top studio HUD bar
  ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
  ctx.fillRect(0, 0, 1024, 34);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 13px sans-serif';
  ctx.fillText('VISION STUDIO REFERENCE · 5K', 20, 22);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#38bdf8';
  ctx.font = '500 13px monospace';
  ctx.fillText('5120 × 2880 · 99% DCI-P3 · ΔE < 1', 1004, 22);

  // Center concentric optical calibration rings
  ctx.textAlign = 'center';
  ctx.save();
  ctx.translate(512, 276);
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(0, 0, 74 + i * 36, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(56, 189, 248, ${0.32 - i * 0.06})`;
    ctx.lineWidth = i === 0 ? 2 : 1.2;
    ctx.stroke();
  }
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 42px sans-serif';
  ctx.fillText('VISION DISPLAY 27', 0, -6);
  ctx.fillStyle = '#38bdf8';
  ctx.font = '500 16px monospace';
  ctx.fillText('IPS BLACK 2000:1 · 600 NITS · 96W USB-C', 0, 28);
  ctx.restore();

  // Reference color calibration swatches along bottom
  const swatches = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#a855f7', '#f8fafc'];
  const swW = 54;
  const startX = 512 - (swatches.length * swW + (swatches.length - 1) * 10) / 2;
  swatches.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.roundRect(startX + i * (swW + 10), 506, swW, 24, 5);
    ctx.fill();
  });

  return finalizeTexture(canvas, maxAnisotropy, true);
}

export function createPowerBankDisplayTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 256);
  ctx.fillStyle = '#070a10';
  ctx.fillRect(0, 0, 512, 256);

  // Thin crisp border
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, 492, 236);

  // Main percentage
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 92px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('98%', 34, 128);

  // PD wattage telemetry
  ctx.fillStyle = '#38bdf8';
  ctx.font = '700 36px monospace';
  ctx.textAlign = 'right';
  ctx.fillText('140W', 474, 84);
  ctx.fillStyle = '#34d399';
  ctx.font = '600 22px monospace';
  ctx.fillText('PD 3.1 OUT', 474, 122);

  // Bottom bar telemetry
  ctx.textAlign = 'left';
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 20px monospace';
  ctx.fillText('C1: 28V 5.0A', 34, 206);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#e2e8f0';
  ctx.fillText('34°C · 1h 42m', 474, 206);

  return finalizeTexture(canvas, maxAnisotropy, true);
}


