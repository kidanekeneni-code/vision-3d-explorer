import * as THREE from 'three';
import { createGenericBoardTexture, createLaptopBatteryTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';

function makeRoundedShape(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  const cr = Math.min(r, w / 2 - 0.001, h / 2 - 0.001);
  s.moveTo(x + cr, y);
  s.lineTo(x + w - cr, y);
  s.quadraticCurveTo(x + w, y, x + w, y + cr);
  s.lineTo(x + w, y + h - cr);
  s.quadraticCurveTo(x + w, y + h, x + w - cr, y + h);
  s.lineTo(x + cr, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - cr);
  s.lineTo(x, y + cr);
  s.quadraticCurveTo(x, y, x + cr, y);
  return s;
}

function makeRoundedBox(
  w: number,
  h: number,
  r: number,
  depth: number,
  bevel = 0.014
): THREE.ExtrudeGeometry {
  const geo = new THREE.ExtrudeGeometry(makeRoundedShape(w, h, r), {
    depth,
    bevelEnabled: bevel > 0,
    bevelSegments: 3,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
    curveSegments: 14,
  });
  geo.center();
  return geo;
}

function makeScreenCanvasTexture(
  maxAnisotropy: number,
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  draw(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, maxAnisotropy || 1);
  tex.needsUpdate = true;
  return tex;
}

// ============================================================================
// 1. APPLE IPHONE 17 PRO ('iphone-17-pro') — 10 parts
// ============================================================================
export function buildProceduralIPhone17Pro(
  maxAnisotropy: number,
  isSoftwareGl: boolean
): BuiltDevice {
  const root = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    disposables.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    disposables.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    disposables.push(t);
    return t;
  };

  const screenTex = trackTex(
    makeScreenCanvasTexture(maxAnisotropy, 540, 1140, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#09091c');
      g.addColorStop(0.5, '#1e1b4b');
      g.addColorStop(1, '#090d16');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(w / 2, h * 0.48, 85 + i * 44, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(167, 139, 250, ${0.35 - i * 0.06})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.textAlign = 'center';
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 34px sans-serif';
      ctx.fillText('iPhone 17 Pro', w / 2, h * 0.47);
      ctx.fillStyle = '#a78bfa';
      ctx.font = '600 18px monospace';
      ctx.fillText('6.3" LTPO XDR · 120Hz', w / 2, h * 0.515);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 15px sans-serif';
      ctx.fillText('Apple A19 Pro · iOS 26', w / 2, h * 0.555);

      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.beginPath();
      ctx.roundRect(w / 2 - 75, h - 30, 150, 6, 3);
      ctx.fill();
    })
  );
  const boardTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'APPLE A19 PRO', '12GB RAM · 256GB BASE', '#111827')
  );
  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(root, isSoftwareGl, trackGeo, trackMat);

  const titaniumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x767d87,
      metalness: 0.88,
      roughness: 0.28,
      clearcoat: 0.25,
    })
  );
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x1b2230, metalness: 0.78, roughness: 0.34 })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xc87442, metalness: 0.88, roughness: 0.24 })
  );
  const lensGlassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x0b1528,
      metalness: 0.25,
      roughness: 0.08,
      clearcoat: 1,
      transmission: 0,
    })
  );

  // 1. Display
  registerPart('ip17-display', [0, 0, 0.125], [0, 0, 1.35], (_g, addMesh) => {
    const bezel = new THREE.Mesh(
      trackGeo(makeRoundedBox(1.52, 3.16, 0.22, 0.032, 0.008)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x0a0d14,
          roughness: 0.1,
          metalness: 0.06,
          clearcoat: 1,
        })
      )
    );
    addMesh(bezel, true);

    const screen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.38, 2.98)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: screenTex,
          emissive: 0xffffff,
          emissiveMap: screenTex,
          emissiveIntensity: 0.42,
          roughness: 0.18,
        })
      )
    );
    screen.position.z = 0.026;
    addMesh(screen);

    const island = new THREE.Mesh(
      trackGeo(makeRoundedBox(0.42, 0.11, 0.055, 0.012, 0.004)),
      darkMetalMat
    );
    island.position.set(0, 1.33, 0.028);
    addMesh(island);
  });

  // 2. Titanium Unibody
  registerPart('ip17-unibody', [0, 0, -0.05], [0, 0, -1.25], (_g, addMesh) => {
    const body = new THREE.Mesh(
      trackGeo(makeRoundedBox(1.56, 3.22, 0.24, 0.14, 0.016)),
      titaniumMat
    );
    addMesh(body, true);

    const innerCavity = new THREE.Mesh(
      trackGeo(makeRoundedBox(1.4, 3.04, 0.18, 0.02, 0.004)),
      darkMetalMat
    );
    innerCavity.position.z = 0.078;
    addMesh(innerCavity);

    // MagSafe coil ring on rear unibody
    const ring = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.38, 0.024, 12, 36)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.28 }))
    );
    ring.position.set(0, -0.08, -0.088);
    addMesh(ring);
  });

  // 3. A19 Pro Board
  registerPart('ip17-a19-board', [-0.26, 0.35, 0.025], [-0.95, 0.25, 0.45], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(makeRoundedBox(0.74, 1.48, 0.05, 0.045, 0.006)),
      trackMat(new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.36, metalness: 0.28 }))
    );
    addMesh(pcb, true);

    const soc = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.36, 0.36, 0.04)), darkMetalMat);
    soc.position.set(0, 0.18, 0.036);
    addMesh(soc);
  });

  // 4. Battery
  registerPart('ip17-battery', [0.14, -0.45, 0.02], [0.85, -0.25, 0.4], (_g, addMesh) => {
    const cell = new THREE.Mesh(
      trackGeo(makeRoundedBox(0.86, 1.62, 0.06, 0.065, 0.008)),
      trackMat(new THREE.MeshStandardMaterial({ map: batteryTex, roughness: 0.38, metalness: 0.18 }))
    );
    addMesh(cell, true);
  });

  // 5. Rear Camera Module (48MP Fusion + 48MP Ultrawide + 48MP 4x Telephoto)
  registerPart('ip17-rear-camera', [-0.24, 1.02, -0.15], [-0.7, 0.45, -1.75], (_g, addMesh) => {
    const plateau = new THREE.Mesh(
      trackGeo(makeRoundedBox(0.84, 0.84, 0.14, 0.06, 0.012)),
      titaniumMat
    );
    addMesh(plateau, true);

    const positions: [number, number][] = [
      [-0.18, 0.18],
      [-0.18, -0.18],
      [0.18, 0.0],
    ];
    positions.forEach(([x, y]) => {
      const bezel = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.145, 0.145, 0.055, 24)),
        darkMetalMat
      );
      bezel.rotation.x = Math.PI / 2;
      bezel.position.set(x, y, -0.042);
      addMesh(bezel);

      const glass = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 24)),
        lensGlassMat
      );
      glass.rotation.x = Math.PI / 2;
      glass.position.set(x, y, -0.046);
      addMesh(glass);
    });

    const flash = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 16)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xfde68a, emissiveIntensity: 0.3 }))
    );
    flash.rotation.x = Math.PI / 2;
    flash.position.set(0.22, 0.24, -0.036);
    addMesh(flash);
  });

  // 6. Front Camera (18MP Center Stage)
  registerPart('ip17-front-camera', [0.06, 1.32, 0.07], [0.25, 0.85, 1.0], (_g, addMesh) => {
    const housing = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.12, 0.045)), darkMetalMat);
    addMesh(housing, true);
    const lens = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 18)), lensGlassMat);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0.08, 0, 0.01);
    addMesh(lens);
  });

  // 7. Speaker
  registerPart('ip17-speaker', [0.34, -1.36, 0.02], [0.75, -0.75, 0.45], (_g, addMesh) => {
    const chamber = new THREE.Mesh(trackGeo(makeRoundedBox(0.46, 0.22, 0.04, 0.05, 0.006)), darkMetalMat);
    addMesh(chamber, true);
  });

  // 8. USB-C Port
  registerPart('ip17-usbc-port', [0, -1.52, -0.02], [0, -0.95, 0.25], (_g, addMesh) => {
    const shell = new THREE.Mesh(trackGeo(makeRoundedBox(0.26, 0.11, 0.04, 0.11, 0.006)), darkMetalMat);
    addMesh(shell, true);
    const tongue = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.025, 0.08)), copperMat);
    addMesh(tongue);
  });

  // 9. Action Button
  registerPart('ip17-action-button', [-0.8, 0.72, -0.02], [-1.15, 0.25, 0.2], (_g, addMesh) => {
    const btn = new THREE.Mesh(trackGeo(makeRoundedBox(0.06, 0.18, 0.02, 0.06, 0.006)), titaniumMat);
    addMesh(btn, true);
  });

  // 10. SIM Tray / eSIM
  registerPart('ip17-sim-esim', [-0.79, -0.42, 0.01], [-1.25, -0.35, 0.25], (_g, addMesh) => {
    const tray = new THREE.Mesh(trackGeo(makeRoundedBox(0.06, 0.34, 0.02, 0.14, 0.005)), titaniumMat);
    addMesh(tray, true);
    const esimChip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.16, 0.03)), copperMat);
    esimChip.position.set(0.12, 0, 0);
    addMesh(esimChip);
  });

  return {
    root,
    layerList,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}

// ============================================================================
// 2. SAMSUNG GALAXY Z FOLD7 ('galaxy-z-fold7') — 10 parts
// ============================================================================
export function buildProceduralGalaxyZFold7(
  maxAnisotropy: number,
  isSoftwareGl: boolean
): BuiltDevice {
  const root = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    disposables.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    disposables.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    disposables.push(t);
    return t;
  };

  const mainTex = trackTex(
    makeScreenCanvasTexture(maxAnisotropy, 1024, 900, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#091124');
      g.addColorStop(0.5, '#1e1b4b');
      g.addColorStop(1, '#311042');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(139, 92, 246, 0.22)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(w / 2, 0);
      ctx.lineTo(w / 2, h);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 44px sans-serif';
      ctx.fillText('Galaxy Z Fold7', w / 2, h * 0.48);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '600 22px monospace';
      ctx.fillText('8.0" DYNAMIC AMOLED 2X · 120Hz', w / 2, h * 0.55);
    })
  );
  const coverTex = trackTex(
    makeScreenCanvasTexture(maxAnisotropy, 480, 960, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#0f172a');
      g.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 28px sans-serif';
      ctx.fillText('6.5" Cover', w / 2, h * 0.48);
      ctx.fillStyle = '#a78bfa';
      ctx.font = '500 16px monospace';
      ctx.fillText('215g · IP48', w / 2, h * 0.54);
    })
  );
  const boardTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'SNAPDRAGON 8 ELITE', '12GB RAM · 256/512GB', '#0f1f2e')
  );
  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(root, isSoftwareGl, trackGeo, trackMat);

  const frameMat = trackMat(
    new THREE.MeshPhysicalMaterial({ color: 0x4b5563, metalness: 0.85, roughness: 0.28 })
  );
  const darkMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x161b26, metalness: 0.65, roughness: 0.38 })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xc87442, metalness: 0.88, roughness: 0.25 })
  );
  const glassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x0b1528,
      metalness: 0.25,
      roughness: 0.08,
      clearcoat: 1,
      transmission: 0,
    })
  );

  // 1. Main Folding Display (8-inch)
  registerPart('fold7-main-display', [0, 0, 0.09], [0, 0, 1.3], (_g, addMesh) => {
    const bezel = new THREE.Mesh(
      trackGeo(makeRoundedBox(3.04, 2.74, 0.14, 0.025, 0.008)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x0a0d14, roughness: 0.14 }))
    );
    addMesh(bezel, true);
    const panel = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(2.88, 2.58)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: mainTex,
          emissive: 0xffffff,
          emissiveMap: mainTex,
          emissiveIntensity: 0.4,
          roughness: 0.18,
        })
      )
    );
    panel.position.z = 0.021;
    addMesh(panel);
  });

  // 2. Cover Display (6.5-inch exterior rear-left wing)
  registerPart('fold7-cover-display', [-0.78, 0, -0.11], [-0.65, 0, -1.45], (_g, addMesh) => {
    const coverGlass = new THREE.Mesh(
      trackGeo(makeRoundedBox(1.32, 2.66, 0.1, 0.024, 0.006)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x0a0d14, roughness: 0.12 }))
    );
    addMesh(coverGlass, true);
    const screen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.18, 2.48)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: coverTex,
          emissive: 0xffffff,
          emissiveMap: coverTex,
          emissiveIntensity: 0.38,
        })
      )
    );
    screen.rotation.y = Math.PI;
    screen.position.z = -0.019;
    addMesh(screen);
  });

  // 3. Hinge Spine
  registerPart('fold7-hinge', [0, 0, -0.02], [0, 0.45, -0.6], (_g, addMesh) => {
    const spine = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.068, 0.068, 2.78, 18)),
      frameMat
    );
    addMesh(spine, true);
    [-1.0, 0, 1.0].forEach((y) => {
      const gearBlock = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.18, 0.24, 0.09)), copperMat);
      gearBlock.position.set(0, y, 0.01);
      addMesh(gearBlock);
    });
  });

  // 4. Snapdragon 8 Elite Board
  registerPart('fold7-board', [0.76, 0.35, 0.01], [0.95, 0.35, 0.45], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(makeRoundedBox(1.06, 1.48, 0.05, 0.04, 0.006)),
      trackMat(new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.36, metalness: 0.28 }))
    );
    addMesh(pcb, true);
  });

  // 5. Battery 4400 mAh (dual split cells)
  registerPart('fold7-battery', [0, -0.35, 0.01], [0, -0.45, 0.45], (_g, addMesh) => {
    const cellL = new THREE.Mesh(
      trackGeo(makeRoundedBox(1.04, 1.65, 0.05, 0.05, 0.006)),
      trackMat(new THREE.MeshStandardMaterial({ map: batteryTex, roughness: 0.38 }))
    );
    cellL.position.x = -0.76;
    addMesh(cellL, true);

    const cellR = new THREE.Mesh(
      trackGeo(makeRoundedBox(1.0, 0.92, 0.05, 0.05, 0.006)),
      trackMat(new THREE.MeshStandardMaterial({ map: batteryTex, roughness: 0.38 }))
    );
    cellR.position.set(0.76, -0.35, 0);
    addMesh(cellR, true);
  });

  // 6. Rear Camera Module (200MP + 12MP + 10MP 3x)
  registerPart('fold7-rear-camera', [1.06, 0.72, -0.12], [0.95, 0.3, -1.65], (_g, addMesh) => {
    const island = new THREE.Mesh(trackGeo(makeRoundedBox(0.36, 0.96, 0.14, 0.06, 0.01)), frameMat);
    addMesh(island, true);
    [0.28, 0, -0.28].forEach((y) => {
      const lens = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 20)), glassMat);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(0, y, -0.042);
      addMesh(lens);
    });
  });

  // 7. Front Camera
  registerPart('fold7-front-camera', [0.78, 1.24, 0.05], [0.55, 0.85, 0.95], (_g, addMesh) => {
    const cam = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.045, 18)), glassMat);
    cam.rotation.x = Math.PI / 2;
    addMesh(cam, true);
  });

  // 8. Speaker
  registerPart('fold7-speaker', [-0.78, 1.24, -0.02], [-0.85, 0.85, 0.3], (_g, addMesh) => {
    const spkTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.45, 0.16, 0.05)), darkMat);
    addMesh(spkTop, true);
    const spkBot = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.45, 0.16, 0.05)), darkMat);
    spkBot.position.y = -2.48;
    addMesh(spkBot);
  });

  // 9. USB-C Port
  registerPart('fold7-usbc-port', [0.76, -1.32, -0.02], [0.65, -0.9, 0.25], (_g, addMesh) => {
    const port = new THREE.Mesh(trackGeo(makeRoundedBox(0.24, 0.1, 0.04, 0.1, 0.005)), darkMat);
    addMesh(port, true);
    const pin = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 0.025, 0.07)), copperMat);
    addMesh(pin);
  });

  // 10. Frame (IP48 dual-wing chassis)
  registerPart('fold7-frame', [0, 0, -0.05], [0, 0, -1.05], (_g, addMesh) => {
    const wingL = new THREE.Mesh(trackGeo(makeRoundedBox(1.48, 2.78, 0.12, 0.08, 0.01)), frameMat);
    wingL.position.x = -0.79;
    addMesh(wingL, true);
    const wingR = new THREE.Mesh(trackGeo(makeRoundedBox(1.48, 2.78, 0.12, 0.08, 0.01)), frameMat);
    wingR.position.x = 0.79;
    addMesh(wingR, true);
  });

  return {
    root,
    layerList,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}

// ============================================================================
// 3. NINTENDO SWITCH 2 ('switch-2') — 10 parts
// ============================================================================
export function buildProceduralSwitch2(
  maxAnisotropy: number,
  isSoftwareGl: boolean
): BuiltDevice {
  const root = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    disposables.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    disposables.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    disposables.push(t);
    return t;
  };

  const screenTex = trackTex(
    makeScreenCanvasTexture(maxAnisotropy, 960, 540, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#0b1020');
      g.addColorStop(0.5, '#19133a');
      g.addColorStop(1, '#080c18');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.lineWidth = 3;
      ctx.strokeRect(26, 26, w - 52, h - 52);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 44px sans-serif';
      ctx.fillText('Nintendo Switch 2', w / 2, h * 0.46);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '600 20px monospace';
      ctx.fillText('7.9" 1080p LCD · 120Hz · HDR', w / 2, h * 0.56);
    })
  );
  const boardTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'CUSTOM NVIDIA', '256GB INTERNAL · microSD EXPRESS', '#12221a')
  );
  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(root, isSoftwareGl, trackGeo, trackMat);

  const consoleDarkMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x1a202c, metalness: 0.35, roughness: 0.45 })
  );
  const joyconMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x202736, metalness: 0.28, roughness: 0.42 })
  );
  const cyanMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35 })
  );
  const coralMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xfb7185, emissive: 0xe11d48, emissiveIntensity: 0.35 })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xc87442, metalness: 0.88, roughness: 0.25 })
  );

  // 1. Display (7.9-inch 1080p 120Hz HDR)
  registerPart('sw2-display', [0, 0, 0.1], [0, 0, 1.3], (_g, addMesh) => {
    const glass = new THREE.Mesh(
      trackGeo(makeRoundedBox(2.96, 1.72, 0.09, 0.03, 0.008)),
      trackMat(new THREE.MeshPhysicalMaterial({ color: 0x090c12, roughness: 0.1, clearcoat: 1 }))
    );
    addMesh(glass, true);
    const screen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(2.74, 1.54)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: screenTex,
          emissive: 0xffffff,
          emissiveMap: screenTex,
          emissiveIntensity: 0.42,
        })
      )
    );
    screen.position.z = 0.023;
    addMesh(screen);
  });

  // 2. Joy-Con 2 Left (Magnetic)
  registerPart('sw2-joycon-left', [-1.86, 0, 0], [-1.35, 0, 0.25], (_g, addMesh) => {
    const body = new THREE.Mesh(trackGeo(makeRoundedBox(0.68, 1.72, 0.22, 0.2, 0.016)), joyconMat);
    addMesh(body, true);
    const stickBase = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.14, 0.16, 0.07, 20)), consoleDarkMat);
    stickBase.rotation.x = Math.PI / 2;
    stickBase.position.set(0, 0.36, 0.12);
    addMesh(stickBase);
    const magRail = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.05, 1.3, 0.14)), cyanMat);
    magRail.position.set(0.35, 0, 0);
    addMesh(magRail);
  });

  // 3. Joy-Con 2 Right (Magnetic)
  registerPart('sw2-joycon-right', [1.86, 0, 0], [1.35, 0, 0.25], (_g, addMesh) => {
    const body = new THREE.Mesh(trackGeo(makeRoundedBox(0.68, 1.72, 0.22, 0.2, 0.016)), joyconMat);
    addMesh(body, true);
    const stickBase = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.14, 0.16, 0.07, 20)), consoleDarkMat);
    stickBase.rotation.x = Math.PI / 2;
    stickBase.position.set(0, -0.22, 0.12);
    addMesh(stickBase);
    const magRail = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.05, 1.3, 0.14)), coralMat);
    magRail.position.set(-0.35, 0, 0);
    addMesh(magRail);
  });

  // 4. Main Board (Custom Nvidia + 256GB)
  registerPart('sw2-main-board', [-0.35, 0.05, -0.01], [-0.45, 0.3, 0.45], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(makeRoundedBox(1.5, 1.25, 0.06, 0.045, 0.006)),
      trackMat(new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.36, metalness: 0.25 }))
    );
    addMesh(pcb, true);
    const heatpipe = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.95, 0.12, 0.04)), copperMat);
    heatpipe.position.set(0.1, 0.22, 0.045);
    addMesh(heatpipe);
  });

  // 5. Battery
  registerPart('sw2-battery', [0.75, -0.1, -0.02], [0.65, -0.35, 0.45], (_g, addMesh) => {
    const pack = new THREE.Mesh(
      trackGeo(makeRoundedBox(0.95, 1.15, 0.06, 0.065, 0.008)),
      trackMat(new THREE.MeshStandardMaterial({ map: batteryTex, roughness: 0.38 }))
    );
    addMesh(pack, true);
  });

  // 6. Dock (4K Output Dock — sits neatly alongside rear right)
  registerPart('sw2-dock', [2.6, -0.32, -0.95], [1.45, -0.15, -1.2], (_g, addMesh) => {
    const backWall = new THREE.Mesh(trackGeo(makeRoundedBox(1.5, 1.25, 0.12, 0.14, 0.01)), consoleDarkMat);
    backWall.position.z = -0.16;
    addMesh(backWall, true);
    const frontWall = new THREE.Mesh(trackGeo(makeRoundedBox(1.5, 1.12, 0.12, 0.1, 0.01)), consoleDarkMat);
    frontWall.position.set(0, -0.05, 0.18);
    addMesh(frontWall);
    const base = new THREE.Mesh(trackGeo(makeRoundedBox(1.5, 0.16, 0.08, 0.48, 0.008)), consoleDarkMat);
    base.position.set(0, -0.56, 0);
    addMesh(base);
  });

  // 7. USB-C Port
  registerPart('sw2-usbc-port', [0, -0.82, -0.02], [0, -0.9, 0.25], (_g, addMesh) => {
    const port = new THREE.Mesh(trackGeo(makeRoundedBox(0.24, 0.1, 0.04, 0.12, 0.005)), consoleDarkMat);
    addMesh(port, true);
    const pin = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 0.025, 0.08)), copperMat);
    addMesh(pin);
  });

  // 8. Speakers
  registerPart('sw2-speakers', [0, -0.74, 0.04], [0, -0.65, 0.85], (_g, addMesh) => {
    [-0.95, 0.95].forEach((x) => {
      const spk = new THREE.Mesh(trackGeo(makeRoundedBox(0.38, 0.14, 0.04, 0.06, 0.005)), consoleDarkMat);
      spk.position.x = x;
      addMesh(spk, true);
    });
  });

  // 9. Kickstand & Rear Housing
  registerPart('sw2-kickstand', [0, -0.38, -0.13], [0, -0.25, -1.35], (_g, addMesh) => {
    const backShell = new THREE.Mesh(trackGeo(makeRoundedBox(2.96, 1.72, 0.09, 0.08, 0.01)), consoleDarkMat);
    backShell.position.set(0, 0.38, 0.03);
    addMesh(backShell, true);
    const stand = new THREE.Mesh(trackGeo(makeRoundedBox(2.2, 0.65, 0.06, 0.04, 0.006)), joyconMat);
    stand.position.set(0, -0.04, -0.05);
    addMesh(stand, true);
  });

  // 10. Game Card Slot (and microSD Express slot)
  registerPart('sw2-game-card-slot', [0.85, 0.82, -0.02], [0.65, 0.85, -0.3], (_g, addMesh) => {
    const slot = new THREE.Mesh(trackGeo(makeRoundedBox(0.48, 0.14, 0.03, 0.18, 0.005)), copperMat);
    addMesh(slot, true);
  });

  return {
    root,
    layerList,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}

// ============================================================================
// 4. META QUEST 3S ('quest-3s') — 10 parts
// ============================================================================
export function buildProceduralQuest3S(
  maxAnisotropy: number,
  isSoftwareGl: boolean
): BuiltDevice {
  const root = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    disposables.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    disposables.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    disposables.push(t);
    return t;
  };

  const eyeTex = trackTex(
    makeScreenCanvasTexture(maxAnisotropy, 512, 512, (ctx, w, h) => {
      const rg = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w / 2);
      rg.addColorStop(0, '#38bdf8');
      rg.addColorStop(0.55, '#6d28d9');
      rg.addColorStop(1, '#090d16');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 28px monospace';
      ctx.fillText('1832×1920', w / 2, h / 2 + 8);
    })
  );
  const boardTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'SNAPDRAGON XR2 GEN 2', '128GB / 256GB · QUEST 3S', '#14172b')
  );
  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(root, isSoftwareGl, trackGeo, trackMat);

  const whiteShellMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.1, roughness: 0.36 })
  );
  const darkMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x161c28, metalness: 0.35, roughness: 0.45 })
  );
  const fabricMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.05, roughness: 0.85 })
  );
  const lensMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      metalness: 0.2,
      roughness: 0.08,
      clearcoat: 1,
      transmission: 0,
    })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xc87442, metalness: 0.88, roughness: 0.24 })
  );

  // 1. Left Display Lens (1832x1920 LCD)
  registerPart('q3s-left-lens', [-0.44, 0, -0.14], [-0.45, 0, -1.05], (_g, addMesh) => {
    const cup = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.32, 0.36, 0.16, 28)), darkMat);
    cup.rotation.x = Math.PI / 2;
    addMesh(cup, true);
    const lcd = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(0.28, 28)),
      trackMat(new THREE.MeshStandardMaterial({ map: eyeTex, emissive: 0xffffff, emissiveMap: eyeTex, emissiveIntensity: 0.35 }))
    );
    lcd.rotation.y = Math.PI;
    lcd.position.z = -0.09;
    addMesh(lcd);
  });

  // 2. Right Display Lens (1832x1920 LCD)
  registerPart('q3s-right-lens', [0.44, 0, -0.14], [0.45, 0, -1.05], (_g, addMesh) => {
    const cup = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.32, 0.36, 0.16, 28)), darkMat);
    cup.rotation.x = Math.PI / 2;
    addMesh(cup, true);
    const lcd = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(0.28, 28)),
      trackMat(new THREE.MeshStandardMaterial({ map: eyeTex, emissive: 0xffffff, emissiveMap: eyeTex, emissiveIntensity: 0.35 }))
    );
    lcd.rotation.y = Math.PI;
    lcd.position.z = -0.09;
    addMesh(lcd);
  });

  // 3. Snapdragon XR2 Gen 2 Board
  registerPart('q3s-board', [0, 0.08, 0.16], [0, 0.55, 0.45], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(makeRoundedBox(1.42, 0.64, 0.06, 0.05, 0.008)),
      trackMat(new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.35 }))
    );
    addMesh(pcb, true);
  });

  // 4. Battery (~2.5 hours)
  registerPart('q3s-battery', [0, -0.22, 0.2], [0, -0.65, 0.55], (_g, addMesh) => {
    const pack = new THREE.Mesh(
      trackGeo(makeRoundedBox(1.18, 0.34, 0.06, 0.14, 0.008)),
      trackMat(new THREE.MeshStandardMaterial({ map: batteryTex, roughness: 0.38 }))
    );
    addMesh(pack, true);
  });

  // 5. Touch Plus Left Controller
  registerPart('q3s-controller-left', [-1.82, -0.78, 0.32], [-0.95, -0.35, 0.6], (_g, addMesh) => {
    const grip = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.14, 0.12, 0.72, 18)), darkMat);
    grip.rotation.z = 0.25;
    addMesh(grip, true);
    const disc = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.28, 0.26, 0.12, 22)), darkMat);
    disc.position.set(-0.08, 0.35, 0.04);
    addMesh(disc);
  });

  // 6. Touch Plus Right Controller
  registerPart('q3s-controller-right', [1.82, -0.78, 0.32], [0.95, -0.35, 0.6], (_g, addMesh) => {
    const grip = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.14, 0.12, 0.72, 18)), darkMat);
    grip.rotation.z = -0.25;
    addMesh(grip, true);
    const disc = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.28, 0.26, 0.12, 22)), darkMat);
    disc.position.set(0.08, 0.35, 0.04);
    addMesh(disc);
  });

  // 7. Head Strap & White Visor Body
  registerPart('q3s-head-strap', [0, 0, -0.52], [0, 0.35, -1.2], (_g, addMesh) => {
    const visorBody = new THREE.Mesh(
      trackGeo(makeRoundedBox(1.88, 1.02, 0.36, 0.74, 0.03)),
      whiteShellMat
    );
    visorBody.position.set(0, 0, 0.65);
    addMesh(visorBody, true);

    const strapBand = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.95, 0.085, 12, 36, Math.PI * 1.15)),
      fabricMat
    );
    strapBand.rotation.x = Math.PI / 2;
    strapBand.rotation.z = -Math.PI * 0.08;
    strapBand.position.set(0, 0.04, -0.05);
    addMesh(strapBand, true);
  });

  // 8. Front Tracking Cameras (dual triangular sensor clusters)
  registerPart('q3s-tracking-cameras', [0, 0.02, 0.56], [0, 0, 1.35], (_g, addMesh) => {
    [-0.48, 0.48].forEach((x) => {
      const pod = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.28, 0.34, 0.08, 3)), darkMat);
      pod.rotation.x = Math.PI / 2;
      pod.position.set(x, 0, 0);
      addMesh(pod, true);

      [
        [0, 0.12],
        [-0.1, -0.08],
        [0.1, -0.08],
      ].forEach(([lx, ly]) => {
        const cam = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.09, 16)), lensMat);
        cam.rotation.x = Math.PI / 2;
        cam.position.set(x + lx, ly, 0.015);
        addMesh(cam);
      });
    });
  });

  // 9. Speaker (side strap arms)
  registerPart('q3s-speaker', [0, -0.04, -0.2], [0, -0.4, -0.4], (_g, addMesh) => {
    [-0.98, 0.98].forEach((x) => {
      const arm = new THREE.Mesh(trackGeo(makeRoundedBox(0.1, 0.22, 0.04, 0.72, 0.008)), whiteShellMat);
      arm.position.x = x;
      addMesh(arm, true);
    });
  });

  // 10. USB-C Port
  registerPart('q3s-usbc-port', [-0.96, -0.04, 0.24], [-1.25, -0.2, 0.3], (_g, addMesh) => {
    const port = new THREE.Mesh(trackGeo(makeRoundedBox(0.1, 0.12, 0.03, 0.22, 0.005)), copperMat);
    addMesh(port, true);
  });

  return {
    root,
    layerList,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}

// ============================================================================
// 5. GOPRO HERO13 BLACK ('gopro-hero13') — 10 parts
// ============================================================================
export function buildProceduralGoProHero13(
  maxAnisotropy: number,
  isSoftwareGl: boolean
): BuiltDevice {
  const root = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    disposables.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    disposables.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    disposables.push(t);
    return t;
  };

  const frontTex = trackTex(
    makeScreenCanvasTexture(maxAnisotropy, 400, 400, (ctx, w, h) => {
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#38bdf8';
      ctx.font = '700 44px monospace';
      ctx.fillText('5.3K60', w / 2, h * 0.45);
      ctx.fillStyle = '#f8fafc';
      ctx.font = '600 24px sans-serif';
      ctx.fillText('27MP · 10-bit', w / 2, h * 0.62);
    })
  );
  const rearTex = trackTex(
    makeScreenCanvasTexture(maxAnisotropy, 720, 480, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#091124');
      g.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 36px sans-serif';
      ctx.fillText('HERO13 Black', w / 2, h * 0.46);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '600 22px monospace';
      ctx.fillText('HyperSmooth 6.0 · 4K120', w / 2, h * 0.6);
    })
  );
  const boardTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'HERO13 PROCESSOR', '5.3K60 · 10-BIT · HYPERSMOOTH 6.0', '#111827')
  );
  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(root, isSoftwareGl, trackGeo, trackMat);

  const ruggedMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x1e242d, metalness: 0.25, roughness: 0.62 })
  );
  const sealMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.15, roughness: 0.45 })
  );
  const lensGlassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x0a1628,
      metalness: 0.2,
      roughness: 0.08,
      clearcoat: 1,
      transmission: 0,
    })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xc87442, metalness: 0.88, roughness: 0.24 })
  );

  // 1. Image Sensor 27MP
  registerPart('gp13-sensor', [0.46, 0.06, 0.28], [0.45, 0.2, 0.85], (_g, addMesh) => {
    const sensor = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.46, 0.38, 0.06)), copperMat);
    addMesh(sensor, true);
    const die = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.22, 0.07)), lensGlassMat);
    addMesh(die);
  });

  // 2. Lens (HB-series lens mod mount)
  registerPart('gp13-lens', [0.46, 0.06, 0.56], [0.45, 0.2, 1.55], (_g, addMesh) => {
    const bezel = new THREE.Mesh(trackGeo(makeRoundedBox(0.92, 0.92, 0.16, 0.22, 0.015)), ruggedMat);
    addMesh(bezel, true);
    const barrel = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.32, 0.34, 0.24, 24)), ruggedMat);
    barrel.rotation.x = Math.PI / 2;
    addMesh(barrel);
    const glass = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.25, 0.25, 0.26, 24)), lensGlassMat);
    glass.rotation.x = Math.PI / 2;
    addMesh(glass);
  });

  // 3. Front Display
  registerPart('gp13-front-display', [-0.48, 0.08, 0.46], [-0.45, 0.1, 1.25], (_g, addMesh) => {
    const bezel = new THREE.Mesh(trackGeo(makeRoundedBox(0.76, 0.76, 0.06, 0.05, 0.008)), ruggedMat);
    addMesh(bezel, true);
    const screen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.64, 0.64)),
      trackMat(new THREE.MeshStandardMaterial({ map: frontTex, emissive: 0xffffff, emissiveMap: frontTex, emissiveIntensity: 0.42 }))
    );
    screen.position.z = 0.035;
    addMesh(screen);
  });

  // 4. Rear Touchscreen
  registerPart('gp13-rear-touchscreen', [0, 0, -0.45], [0, 0, -1.3], (_g, addMesh) => {
    const bezel = new THREE.Mesh(trackGeo(makeRoundedBox(2.02, 1.34, 0.1, 0.05, 0.008)), ruggedMat);
    addMesh(bezel, true);
    const screen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.86, 1.18)),
      trackMat(new THREE.MeshStandardMaterial({ map: rearTex, emissive: 0xffffff, emissiveMap: rearTex, emissiveIntensity: 0.4 }))
    );
    screen.rotation.y = Math.PI;
    screen.position.z = -0.035;
    addMesh(screen);
  });

  // 5. Enduro Battery 1900 mAh
  registerPart('gp13-battery', [-0.66, -0.05, 0.02], [-1.35, -0.1, 0.15], (_g, addMesh) => {
    const cell = new THREE.Mesh(
      trackGeo(makeRoundedBox(0.56, 1.05, 0.06, 0.48, 0.01)),
      trackMat(new THREE.MeshStandardMaterial({ map: batteryTex, roughness: 0.38 }))
    );
    addMesh(cell, true);
  });

  // 6. Processor Board
  registerPart('gp13-processor', [0.32, -0.02, 0.02], [0.45, -0.15, -0.35], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(makeRoundedBox(1.15, 0.95, 0.05, 0.08, 0.006)),
      trackMat(new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.36 }))
    );
    addMesh(pcb, true);
  });

  // 7. Memory Card Slot
  registerPart('gp13-sd-slot', [-0.32, -0.44, -0.05], [-0.95, -0.55, -0.25], (_g, addMesh) => {
    const slot = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.12, 0.32)), copperMat);
    addMesh(slot, true);
  });

  // 8. USB-C Port
  registerPart('gp13-usbc-port', [-0.94, 0.18, 0], [-1.4, 0.35, 0.15], (_g, addMesh) => {
    const port = new THREE.Mesh(trackGeo(makeRoundedBox(0.14, 0.24, 0.04, 0.18, 0.005)), copperMat);
    addMesh(port, true);
  });

  // 9. Mounting Fingers
  registerPart('gp13-mounting-fingers', [0, -0.82, 0], [0, -1.15, 0], (_g, addMesh) => {
    [-0.18, 0.18].forEach((x) => {
      const finger = new THREE.Mesh(trackGeo(makeRoundedBox(0.08, 0.3, 0.04, 0.3, 0.006)), ruggedMat);
      finger.position.x = x;
      addMesh(finger, true);
    });
  });

  // 10. Waterproof Housing Seal
  registerPart('gp13-waterproof-seal', [0, 0, 0], [0, 0.45, -0.5], (_g, addMesh) => {
    const body = new THREE.Mesh(trackGeo(makeRoundedBox(2.14, 1.46, 0.16, 0.82, 0.024)), ruggedMat);
    addMesh(body, true);
    const gasket = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.55, 0.032, 10, 28)), sealMat);
    gasket.rotation.y = Math.PI / 2;
    gasket.position.set(-1.08, 0, 0);
    addMesh(gasket);
  });

  return {
    root,
    layerList,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}
