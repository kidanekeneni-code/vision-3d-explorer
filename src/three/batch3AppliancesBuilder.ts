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
// 6. DYSON V15 DETECT ('dyson-v15') — 10 parts
// ============================================================================
export function buildProceduralDysonV15(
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

  const lcdTex = trackTex(
    makeScreenCanvasTexture(maxAnisotropy, 400, 400, (ctx, w, h) => {
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 165, 0, Math.PI * 2);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 64px monospace';
      ctx.fillText('60:00', w / 2, h / 2 + 8);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '600 24px sans-serif';
      ctx.fillText('230 AW · AUTO', w / 2, h / 2 + 58);
    })
  );
  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(root, isSoftwareGl, trackGeo, trackMat);

  const purpleMat = trackMat(
    new THREE.MeshPhysicalMaterial({ color: 0x6d28d9, metalness: 0.45, roughness: 0.3, clearcoat: 0.6 })
  );
  const blueFilterMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x1e40af, metalness: 0.25, roughness: 0.45 })
  );
  const goldWandMat = trackMat(
    new THREE.MeshPhysicalMaterial({ color: 0xd97706, metalness: 0.78, roughness: 0.28 })
  );
  const nickelMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.36 })
  );
  const darkMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x161c26, metalness: 0.3, roughness: 0.5 })
  );
  const clearBinMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.1,
      roughness: 0.2,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xc87442, metalness: 0.88, roughness: 0.24 })
  );
  const greenLaserMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x16a34a,
      emissiveIntensity: 0.85,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    })
  );

  // 1. Hyperdymium Motor (125,000 rpm inside main housing)
  registerPart('v15-motor', [0.72, 0.72, 0], [0.55, 0.65, 0], (_g, addMesh) => {
    const core = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.46, 22)), copperMat);
    core.rotation.z = Math.PI / 2 - 0.35;
    addMesh(core, true);
    const impeller = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.24, 0.22, 0.12, 20)), nickelMat);
    impeller.rotation.z = Math.PI / 2 - 0.35;
    impeller.position.set(0.22, 0.08, 0);
    addMesh(impeller);
  });

  // 2. Laser Dust Detection (green floor beam + optical diode)
  registerPart('v15-laser', [-1.05, -0.92, 0.42], [-0.9, -0.3, 0.65], (_g, addMesh) => {
    const diode = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.1, 0.12)), darkMat);
    addMesh(diode, true);
    const beam = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.02, 0.28, 0.95, 16)), greenLaserMat);
    beam.rotation.z = Math.PI / 2;
    beam.position.set(-0.5, -0.04, 0);
    addMesh(beam);
  });

  // 3. LCD Screen
  registerPart('v15-lcd', [1.14, 0.86, 0], [1.1, 0.65, 0], (_g, addMesh) => {
    const cap = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.17, 0.17, 0.06, 24)), darkMat);
    cap.rotation.z = Math.PI / 2 - 0.35;
    addMesh(cap, true);
    const face = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(0.145, 24)),
      trackMat(new THREE.MeshStandardMaterial({ map: lcdTex, emissive: 0xffffff, emissiveMap: lcdTex, emissiveIntensity: 0.45 }))
    );
    face.rotation.y = Math.PI / 2;
    face.position.set(0.036, 0.012, 0);
    addMesh(face);
  });

  // 4. Battery
  registerPart('v15-battery', [0.82, 0.16, 0], [0.75, -0.75, 0.25], (_g, addMesh) => {
    const pack = new THREE.Mesh(
      trackGeo(makeRoundedBox(0.56, 0.28, 0.06, 0.36, 0.01)),
      trackMat(new THREE.MeshStandardMaterial({ map: batteryTex, roughness: 0.38 }))
    );
    pack.rotation.z = -0.25;
    addMesh(pack, true);
  });

  // 5. Dust Bin 0.77L
  registerPart('v15-bin', [0.22, 0.56, 0], [0, 0.85, 0.45], (_g, addMesh) => {
    const canister = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.32, 0.32, 0.68, 24)), clearBinMat);
    canister.rotation.z = Math.PI / 2 - 0.35;
    addMesh(canister, true);
    const cyclone = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.24, 0.2, 0.48, 16)), purpleMat);
    cyclone.rotation.z = Math.PI / 2 - 0.35;
    cyclone.position.set(0.26, 0.1, 0);
    addMesh(cyclone);
  });

  // 6. Cleaner Head
  registerPart('v15-cleaner-head', [-1.05, -0.94, 0], [-0.95, -0.55, 0], (_g, addMesh) => {
    const head = new THREE.Mesh(trackGeo(makeRoundedBox(0.62, 0.22, 0.08, 0.94, 0.015)), darkMat);
    addMesh(head, true);
    const roller = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.86, 18)), goldWandMat);
    roller.rotation.x = Math.PI / 2;
    roller.position.set(-0.08, -0.02, 0);
    addMesh(roller);
  });

  // 7. Wand
  registerPart('v15-wand', [-0.42, -0.18, 0], [-0.65, 0.25, -0.25], (_g, addMesh) => {
    const tube = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.085, 0.085, 1.55, 20)), goldWandMat);
    tube.rotation.z = -0.68;
    addMesh(tube, true);
  });

  // 8. Filter
  registerPart('v15-filter', [0.95, 0.8, 0], [1.15, 0.45, -0.35], (_g, addMesh) => {
    const cone = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.18, 0.28, 0.34, 22)), blueFilterMat);
    cone.rotation.z = Math.PI / 2 - 0.35;
    addMesh(cone, true);
  });

  // 9. Trigger & Grip
  registerPart('v15-trigger', [0.76, 0.46, 0], [0.45, -0.45, 0.55], (_g, addMesh) => {
    const grip = new THREE.Mesh(trackGeo(makeRoundedBox(0.16, 0.48, 0.05, 0.16, 0.01)), darkMat);
    grip.rotation.z = -0.28;
    addMesh(grip, true);
    const redTrigger = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.08, 0.16, 0.08)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 }))
    );
    redTrigger.position.set(-0.08, 0.1, 0);
    addMesh(redTrigger);
  });

  // 10. Charging Dock
  registerPart('v15-charging-dock', [1.52, 0.48, -0.58], [1.45, 0.1, -1.05], (_g, addMesh) => {
    const plate = new THREE.Mesh(trackGeo(makeRoundedBox(0.12, 0.92, 0.06, 0.52, 0.01)), nickelMat);
    addMesh(plate, true);
    const cradle = new THREE.Mesh(trackGeo(makeRoundedBox(0.28, 0.24, 0.04, 0.32, 0.008)), darkMat);
    cradle.position.set(-0.14, 0.25, 0);
    addMesh(cradle);
  });

  return {
    root,
    layerList,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}

// ============================================================================
// 7. SEGWAY NINEBOT MAX G2 ('ninebot-max-g2') — 10 parts
// ============================================================================
export function buildProceduralNinebotMaxG2(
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

  const dashTex = trackTex(
    makeScreenCanvasTexture(maxAnisotropy, 320, 180, (ctx, w, h) => {
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#38bdf8';
      ctx.font = '700 44px monospace';
      ctx.fillText('25 km/h', w / 2, h * 0.48);
      ctx.fillStyle = '#fbbf24';
      ctx.font = '600 20px sans-serif';
      ctx.fillText('FIND MY · S', w / 2, h * 0.78);
    })
  );
  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(root, isSoftwareGl, trackGeo, trackMat);

  const chassisMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x1f2530, metalness: 0.45, roughness: 0.42 })
  );
  const tyreMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x11151d, metalness: 0.08, roughness: 0.86 })
  );
  const rimMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.72, roughness: 0.3 })
  );
  const amberMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.35, roughness: 0.35 })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xc87442, metalness: 0.88, roughness: 0.24 })
  );

  // 1. Motor (1000W peak rear hub)
  registerPart('nb2-motor', [-1.25, -0.78, 0], [-1.05, -0.45, 0.55], (_g, addMesh) => {
    const hub = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.24, 0.24, 0.22, 24)), rimMat);
    hub.rotation.x = Math.PI / 2;
    addMesh(hub, true);
    const stator = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.24, 18)), copperMat);
    stator.rotation.x = Math.PI / 2;
    addMesh(stator);
  });

  // 2. Battery 551Wh
  registerPart('nb2-battery', [-0.08, -0.72, 0], [0, -0.75, 0.45], (_g, addMesh) => {
    const pack = new THREE.Mesh(
      trackGeo(makeRoundedBox(1.58, 0.14, 0.04, 0.38, 0.008)),
      trackMat(new THREE.MeshStandardMaterial({ map: batteryTex, roughness: 0.38 }))
    );
    addMesh(pack, true);
  });

  // 3. Front Wheel (10-inch self-healing tyre)
  registerPart('nb2-front-wheel', [1.28, -0.78, 0], [0.85, -0.45, 0], (_g, addMesh) => {
    const tyre = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.32, 0.095, 16, 30)), tyreMat);
    addMesh(tyre, true);
    const rim = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 20)), rimMat);
    rim.rotation.x = Math.PI / 2;
    addMesh(rim);
  });

  // 4. Rear Wheel (10-inch self-healing tyre)
  registerPart('nb2-rear-wheel', [-1.25, -0.78, 0], [-0.85, -0.45, -0.45], (_g, addMesh) => {
    const tyre = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.32, 0.095, 16, 30)), tyreMat);
    addMesh(tyre, true);
  });

  // 5. Handlebar and Display (Apple Find My support)
  registerPart('nb2-handlebar-display', [0.82, 1.15, 0], [0.45, 0.85, 0], (_g, addMesh) => {
    const bar = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.05, 0.05, 1.15, 16)), chassisMat);
    bar.rotation.x = Math.PI / 2;
    addMesh(bar, true);
    const pod = new THREE.Mesh(trackGeo(makeRoundedBox(0.24, 0.09, 0.03, 0.26, 0.006)), chassisMat);
    pod.position.set(0.04, 0.04, 0);
    addMesh(pod);
    const screen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.18, 0.2)),
      trackMat(new THREE.MeshStandardMaterial({ map: dashTex, emissive: 0xffffff, emissiveMap: dashTex, emissiveIntensity: 0.4 }))
    );
    screen.rotation.x = -Math.PI / 2;
    screen.rotation.z = -Math.PI / 2;
    screen.position.set(0.04, 0.095, 0);
    addMesh(screen);
  });

  // 6. Brake Lever
  registerPart('nb2-brake-lever', [0.92, 1.12, 0.34], [0.65, 0.85, 0.75], (_g, addMesh) => {
    const lever = new THREE.Mesh(trackGeo(makeRoundedBox(0.16, 0.04, 0.015, 0.22, 0.004)), rimMat);
    addMesh(lever, true);
  });

  // 7. Folding Mechanism
  registerPart('nb2-folding-mechanism', [1.06, -0.36, 0], [0.75, 0.2, 0.45], (_g, addMesh) => {
    const collar = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.24, 18)), amberMat);
    collar.rotation.z = 0.24;
    addMesh(collar, true);
    const neckTube = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.075, 0.085, 1.56, 18)), chassisMat);
    neckTube.rotation.z = 0.24;
    neckTube.position.set(-0.15, 0.74, 0);
    addMesh(neckTube);
  });

  // 8. Deck (IPX5 sealed)
  registerPart('nb2-deck', [-0.02, -0.66, 0], [0, -0.15, -0.55], (_g, addMesh) => {
    const deck = new THREE.Mesh(trackGeo(makeRoundedBox(1.88, 0.14, 0.06, 0.48, 0.012)), chassisMat);
    addMesh(deck, true);
    const accent = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.66, 0.03, 0.5)), amberMat);
    accent.position.y = 0.06;
    addMesh(accent);
    const neckJoint = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.16, 0.2)), chassisMat);
    neckJoint.rotation.z = 0.45;
    neckJoint.position.set(0.95, 0.15, 0);
    addMesh(neckJoint);
  });

  // 9. Front Light
  registerPart('nb2-front-light', [0.98, 0.94, 0], [0.95, 0.55, 0], (_g, addMesh) => {
    const lamp = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.055, 0.065, 0.12, 16)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 0.7 }))
    );
    lamp.rotation.z = Math.PI / 2;
    addMesh(lamp, true);
  });

  // 10. Rear Light
  registerPart('nb2-rear-light', [-1.46, -0.48, 0], [-1.25, 0.25, 0], (_g, addMesh) => {
    const fender = new THREE.Mesh(trackGeo(makeRoundedBox(0.44, 0.12, 0.05, 0.24, 0.008)), chassisMat);
    fender.rotation.z = 0.28;
    fender.position.set(0.16, 0.02, 0);
    addMesh(fender, true);
    const tailLed = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.06, 0.09, 0.12)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.8 }))
    );
    addMesh(tailLed, true);
  });

  return {
    root,
    layerList,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}

// ============================================================================
// 8. KITCHENAID ARTISAN STAND MIXER 5KSM125 ('kitchenaid-artisan') — 10 parts
// ============================================================================
export function buildProceduralKitchenAid(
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

  const motorTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, '300W PLANETARY', '10 SPEEDS · 59-POINT ACTION', '#220b10')
  );

  const { layerList, registerPart } = createPartRegistrar(root, isSoftwareGl, trackGeo, trackMat);

  const redEnamelMat = trackMat(
    new THREE.MeshPhysicalMaterial({ color: 0xc81e1e, metalness: 0.3, roughness: 0.24, clearcoat: 0.9 })
  );
  const chromeMat = trackMat(
    new THREE.MeshPhysicalMaterial({ color: 0xd1d5db, metalness: 0.94, roughness: 0.16, clearcoat: 0.5 })
  );
  const darkMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x181c24, metalness: 0.35, roughness: 0.5 })
  );

  // 1. Motor Head (300W)
  registerPart('ka-motor-head', [0.05, 0.68, 0], [0, 0.95, 0], (_g, addMesh) => {
    const head = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.36, 1.05, 12, 24)), redEnamelMat);
    head.rotation.z = Math.PI / 2;
    addMesh(head, true);
    const band = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.52, 0.08, 0.74)), chromeMat);
    band.position.y = -0.08;
    addMesh(band);
    const motorBlock = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.68, 0.28, 0.38)),
      trackMat(new THREE.MeshStandardMaterial({ map: motorTex, roughness: 0.4 }))
    );
    motorBlock.position.set(0.1, 0.04, 0);
    addMesh(motorBlock);
  });

  // 2. Stainless Bowl 4.8L
  registerPart('ka-bowl', [-0.36, -0.34, 0], [-0.85, 0.2, 0.55], (_g, addMesh) => {
    const bowl = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.6, 0.4, 0.88, 28, 1, false)), chromeMat);
    addMesh(bowl, true);
    const handle = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.2, 0.036, 10, 20, Math.PI)), chromeMat);
    handle.rotation.z = Math.PI / 2;
    handle.position.set(-0.6, 0.04, 0);
    addMesh(handle);
  });

  // 3. Flat Beater
  registerPart('ka-flat-beater', [-0.36, -0.18, 0], [-0.45, 0.55, 0.85], (_g, addMesh) => {
    const shaft = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.04, 0.04, 0.42, 14)), chromeMat);
    shaft.position.y = 0.26;
    addMesh(shaft, true);
    const paddle = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.22, 0.034, 10, 20)), chromeMat);
    paddle.scale.set(0.85, 1.25, 1);
    addMesh(paddle, true);
    const crossBar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.05, 0.05)), chromeMat);
    addMesh(crossBar);
  });

  // 4. Dough Hook (included standard tool staged beside bowl)
  registerPart('ka-dough-hook', [-1.25, -0.68, 0.45], [-1.15, -0.15, 0.85], (_g, addMesh) => {
    const hook = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.18, 0.036, 10, 20, Math.PI * 1.35)), chromeMat);
    addMesh(hook, true);
    const stem = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.038, 0.038, 0.24, 12)), chromeMat);
    stem.position.y = 0.22;
    addMesh(stem);
  });

  // 5. Wire Whisk (included standard tool staged beside bowl)
  registerPart('ka-wire-whisk', [-1.25, -0.64, -0.45], [-1.15, -0.15, -0.85], (_g, addMesh) => {
    const collar = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.14, 14)), chromeMat);
    collar.position.y = 0.22;
    addMesh(collar, true);
    [0, Math.PI / 3, (2 * Math.PI) / 3].forEach((rot) => {
      const wire = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.16, 0.015, 8, 18)), chromeMat);
      wire.rotation.y = rot;
      wire.scale.set(0.75, 1.2, 1);
      addMesh(wire);
    });
  });

  // 6. Speed Lever (10 speeds)
  registerPart('ka-speed-lever', [0.08, 0.62, 0.42], [0.1, 0.75, 0.95], (_g, addMesh) => {
    const slot = new THREE.Mesh(trackGeo(makeRoundedBox(0.54, 0.1, 0.03, 0.04, 0.005)), chromeMat);
    addMesh(slot, true);
    const knob = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.065, 16, 16)), darkMat);
    knob.position.set(0.12, 0, 0.04);
    addMesh(knob);
  });

  // 7. Hub Cover
  registerPart('ka-hub-cover', [-0.74, 0.68, 0], [-1.25, 0.85, 0], (_g, addMesh) => {
    const cap = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 22)), chromeMat);
    cap.rotation.z = Math.PI / 2;
    addMesh(cap, true);
  });

  // 8. Tilt-Head Mechanism (5KSM125 tilt-head hinge + lock)
  registerPart('ka-tilt-mechanism', [0.58, 0.34, 0], [0.75, 0.45, 0.35], (_g, addMesh) => {
    const pivotPin = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.09, 0.09, 0.56, 18)), chromeMat);
    pivotPin.rotation.x = Math.PI / 2;
    addMesh(pivotPin, true);
    const lockLever = new THREE.Mesh(trackGeo(makeRoundedBox(0.22, 0.07, 0.02, 0.06, 0.005)), darkMat);
    lockLever.position.set(0, 0.02, -0.34);
    addMesh(lockLever);
  });

  // 9. Power Cord
  registerPart('ka-power-cord', [0.98, -0.78, -0.22], [1.25, -0.35, -0.85], (_g, addMesh) => {
    const grommet = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.06, 0.07, 0.18, 14)), darkMat);
    grommet.rotation.z = Math.PI / 2;
    addMesh(grommet, true);
    const tail = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.28, 0.032, 10, 24, Math.PI)), darkMat);
    tail.position.set(0.28, -0.02, 0);
    addMesh(tail);
  });

  // 10. Base
  registerPart('ka-base', [0.12, -0.44, 0], [0.25, -0.65, -0.45], (_g, addMesh) => {
    const plinth = new THREE.Mesh(trackGeo(makeRoundedBox(1.88, 0.24, 0.42, 0.98, 0.02)), redEnamelMat);
    plinth.position.y = -0.38;
    addMesh(plinth, true);
    const neck = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.26, 0.36, 0.82, 20)), redEnamelMat);
    neck.rotation.z = 0.18;
    neck.position.set(0.48, 0.1, 0);
    addMesh(neck, true);
  });

  return {
    root,
    layerList,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}

// ============================================================================
// 9. DYSON SUPERSONIC HAIR DRYER ('dyson-supersonic') — 10 parts
// ============================================================================
export function buildProceduralDysonSupersonic(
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

  const ctrlTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'INTELLIGENT HEAT', '1600W · V9 110,000 RPM', '#260b20')
  );

  const { layerList, registerPart } = createPartRegistrar(root, isSoftwareGl, trackGeo, trackMat);

  const fuchsiaMat = trackMat(
    new THREE.MeshPhysicalMaterial({ color: 0xdb2777, metalness: 0.4, roughness: 0.28, clearcoat: 0.7 })
  );
  const ironMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.75, roughness: 0.3 })
  );
  const darkMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x161c26, metalness: 0.35, roughness: 0.45 })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xc87442, metalness: 0.88, roughness: 0.24 })
  );

  // 1. V9 Digital Motor (in handle, up to 110,000 rpm)
  registerPart('sup-v9-motor', [0, -0.35, 0], [-0.85, -0.25, 0.35], (_g, addMesh) => {
    const motor = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.14, 0.14, 0.46, 20)), copperMat);
    addMesh(motor, true);
  });

  // 2. Heating Element (1600W ring inside hollow head)
  registerPart('sup-heating-element', [0.06, 0.65, 0], [0, 0.95, 0.45], (_g, addMesh) => {
    const coil = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.28, 0.048, 12, 28)), copperMat);
    coil.rotation.y = Math.PI / 2;
    addMesh(coil, true);
  });

  // 3. Airflow Fan
  registerPart('sup-airflow-fan', [0, -0.68, 0], [0.75, -0.35, 0.45], (_g, addMesh) => {
    const fan = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.15, 0.13, 0.18, 18)), ironMat);
    addMesh(fan, true);
  });

  // 4. Magnetic Attachments (5 magnetic styling attachments representation)
  registerPart('sup-attachments', [1.18, 0.65, 0], [1.25, 0.45, 0.4], (_g, addMesh) => {
    const concentrator = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.32, 0.44, 0.36, 24)), darkMat);
    concentrator.rotation.z = Math.PI / 2;
    addMesh(concentrator, true);
    const diffuserBowl = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.42, 0.24, 0.26, 20)), darkMat);
    diffuserBowl.rotation.z = Math.PI / 2;
    diffuserBowl.position.set(0.55, -0.48, 0);
    addMesh(diffuserBowl);
  });

  // 5. Heat Control Board
  registerPart('sup-heat-board', [0, 0.12, 0], [0.75, 0.15, -0.45], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.42, 0.06)),
      trackMat(new THREE.MeshStandardMaterial({ map: ctrlTex, roughness: 0.38 }))
    );
    addMesh(pcb, true);
  });

  // 6. Power Cord
  registerPart('sup-power-cord', [0, -1.25, 0], [0, -1.15, -0.45], (_g, addMesh) => {
    const boot = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.065, 0.045, 0.26, 14)), darkMat);
    addMesh(boot, true);
    const cordLoop = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.24, 0.03, 10, 22, Math.PI)), darkMat);
    cordLoop.position.set(-0.22, -0.14, 0);
    addMesh(cordLoop);
  });

  // 7. Filter (perforated lower handle sleeve)
  registerPart('sup-filter', [0, -0.92, 0], [0, -0.95, 0.55], (_g, addMesh) => {
    const sleeve = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.21, 0.21, 0.38, 22)), ironMat);
    addMesh(sleeve, true);
  });

  // 8. Temperature Controls
  registerPart('sup-temp-controls', [-0.6, 0.65, 0], [-1.15, 0.55, 0], (_g, addMesh) => {
    const cap = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 24)), darkMat);
    cap.rotation.z = Math.PI / 2;
    addMesh(cap, true);
    [0.14, -0.14].forEach((z) => {
      const btn = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 14)), fuchsiaMat);
      btn.rotation.z = Math.PI / 2;
      btn.position.set(-0.02, 0, z);
      addMesh(btn);
    });
  });

  // 9. Dryer Body (hollow barrel + handle)
  registerPart('sup-body', [0, 0.65, 0], [-0.45, 0.35, -0.55], (_g, addMesh) => {
    // Hollow ring head built cleanly with CylinderGeometry openEnded + outer sleeve + front lip
    const outerBarrel = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.46, 0.46, 1.12, 28, 1, true)), fuchsiaMat);
    outerBarrel.rotation.z = Math.PI / 2;
    addMesh(outerBarrel, true);
    const innerTunnel = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.22, 0.22, 1.14, 24, 1, true)), darkMat);
    innerTunnel.rotation.z = Math.PI / 2;
    addMesh(innerTunnel);
    const frontFace = new THREE.Mesh(trackGeo(new THREE.RingGeometry(0.22, 0.46, 28)), ironMat);
    frontFace.rotation.y = Math.PI / 2;
    frontFace.position.x = 0.56;
    addMesh(frontFace);
    const handle = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.19, 0.19, 1.38, 22)), ironMat);
    handle.position.set(0, -1.06, 0);
    addMesh(handle, true);
  });

  // 10. Cool Shot Button
  registerPart('sup-cool-shot', [0.2, 0.08, 0], [0.75, 0.1, 0.65], (_g, addMesh) => {
    const btn = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 16)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35 }))
    );
    btn.rotation.z = Math.PI / 2;
    addMesh(btn, true);
  });

  return {
    root,
    layerList,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}

// ============================================================================
// 10. INSTANT POT DUO 5.7L ('instant-pot-duo') — 10 parts
// ============================================================================
export function buildProceduralInstantPotDuo(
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

  const panelTex = trackTex(
    makeScreenCanvasTexture(maxAnisotropy, 440, 480, (ctx, w, h) => {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#060a12';
      ctx.fillRect(105, 50, 230, 88);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.strokeRect(105, 50, 230, 88);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#38bdf8';
      ctx.font = '700 44px monospace';
      ctx.fillText('07:01', w / 2, 110);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '600 18px sans-serif';
      ctx.fillText('7-IN-1 · 1000W · 5.7L', w / 2, 185);
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          ctx.fillStyle = r === 1 && c === 1 ? '#dc2626' : '#334155';
          ctx.beginPath();
          ctx.roundRect(78 + c * 98, 230 + r * 62, 82, 42, 8);
          ctx.fill();
        }
      }
    })
  );

  const { layerList, registerPart } = createPartRegistrar(root, isSoftwareGl, trackGeo, trackMat);

  const steelMat = trackMat(
    new THREE.MeshPhysicalMaterial({ color: 0xb0b8c4, metalness: 0.9, roughness: 0.24, clearcoat: 0.2 })
  );
  const darkMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x181d26, metalness: 0.25, roughness: 0.48 })
  );
  const redSiliconeMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.05, roughness: 0.65 })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xc87442, metalness: 0.88, roughness: 0.24 })
  );

  // 1. Stainless Inner Pot 5.7L
  registerPart('ipd-inner-pot', [0, 0.02, 0], [0, 0.85, 0], (_g, addMesh) => {
    const pot = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.84, 0.82, 1.24, 30)), steelMat);
    addMesh(pot, true);
  });

  // 2. Lid
  registerPart('ipd-lid', [0, 0.78, 0], [0, 1.55, 0], (_g, addMesh) => {
    const lid = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.86, 1.0, 0.24, 30)), darkMat);
    addMesh(lid, true);
    const grip = new THREE.Mesh(trackGeo(makeRoundedBox(0.74, 0.16, 0.06, 0.26, 0.01)), darkMat);
    grip.position.y = 0.16;
    addMesh(grip);
  });

  // 3. Steam Release Valve
  registerPart('ipd-steam-valve', [0.36, 0.96, -0.18], [0.45, 1.85, -0.35], (_g, addMesh) => {
    const valve = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.11, 0.13, 0.18, 18)), darkMat);
    addMesh(valve, true);
  });

  // 4. Heating Element (1000W circular base heater)
  registerPart('ipd-heating-element', [0, -0.62, 0], [0, -0.65, 0.45], (_g, addMesh) => {
    const plate = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.76, 0.76, 0.08, 28)), copperMat);
    addMesh(plate, true);
  });

  // 5. Control Panel (7-in-1)
  registerPart('ipd-control-panel', [0, -0.06, 0.98], [0, 0, 1.35], (_g, addMesh) => {
    const frame = new THREE.Mesh(trackGeo(makeRoundedBox(0.92, 0.96, 0.12, 0.08, 0.01)), darkMat);
    addMesh(frame, true);
    const face = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.78, 0.84)),
      trackMat(new THREE.MeshStandardMaterial({ map: panelTex, emissive: 0xffffff, emissiveMap: panelTex, emissiveIntensity: 0.38 }))
    );
    face.position.z = 0.048;
    addMesh(face);
  });

  // 6. Pressure Sensor
  registerPart('ipd-pressure-sensor', [0, -0.54, 0], [0, -0.35, 0.75], (_g, addMesh) => {
    const probe = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.14, 0.16, 0.16, 18)), steelMat);
    addMesh(probe, true);
  });

  // 7. Sealing Ring
  registerPart('ipd-sealing-ring', [0, 0.64, 0], [0, 1.2, 0.35], (_g, addMesh) => {
    const gasket = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.84, 0.045, 12, 34)), redSiliconeMat);
    gasket.rotation.x = Math.PI / 2;
    addMesh(gasket, true);
  });

  // 8. Condensation Collector
  registerPart('ipd-condensation-collector', [0, 0.32, -1.04], [0, 0.35, -1.55], (_g, addMesh) => {
    const cup = new THREE.Mesh(trackGeo(makeRoundedBox(0.28, 0.36, 0.06, 0.14, 0.008)), darkMat);
    addMesh(cup, true);
  });

  // 9. Power Cord
  registerPart('ipd-power-cord', [0.55, -0.68, -0.92], [0.85, -0.65, -1.35], (_g, addMesh) => {
    const plug = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.18, 0.14, 0.22)), darkMat);
    addMesh(plug, true);
    const cable = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.24, 0.028, 10, 20, Math.PI)), darkMat);
    cable.position.set(0.2, -0.1, -0.12);
    addMesh(cable);
  });

  // 10. Outer Housing (with side handles)
  registerPart('ipd-outer-housing', [0, -0.12, 0], [0, -0.75, -0.45], (_g, addMesh) => {
    const shell = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.98, 0.96, 1.44, 32, 1, true)), steelMat);
    addMesh(shell, true);
    const baseCap = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.96, 0.92, 0.22, 30)), darkMat);
    baseCap.position.y = -0.68;
    addMesh(baseCap);
    [-1.08, 1.08].forEach((x) => {
      const handle = new THREE.Mesh(trackGeo(makeRoundedBox(0.2, 0.18, 0.05, 0.38, 0.01)), darkMat);
      handle.position.set(x, 0.45, 0);
      addMesh(handle);
    });
  });

  return {
    root,
    layerList,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}
