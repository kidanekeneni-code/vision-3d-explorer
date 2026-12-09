import * as THREE from 'three';
import { createGenericBoardTexture, createLaptopBatteryTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';

export function buildProceduralKeyboard(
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

  const pcbTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'VISION KEYS QMK PCB', 'HOT-SWAP · 1000HZ · ARM M4')
  );
  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const anodizedCaseMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x222936,
      metalness: 0.85,
      roughness: 0.3,
      anisotropy: 0.55,
    })
  );
  const brassWeightMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc29346,
      metalness: 0.9,
      roughness: 0.26,
    })
  );
  const keycapDarkMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1b212c,
      roughness: 0.62,
      metalness: 0.08,
    })
  );
  const keycapAlphaMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2a3342,
      roughness: 0.6,
      metalness: 0.08,
    })
  );
  const keycapAccentMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      roughness: 0.45,
      metalness: 0.12,
    })
  );
  const switchPlateMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.82,
      roughness: 0.28,
    })
  );
  const switchBodyMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      roughness: 0.32,
      metalness: 0.05,
      transparent: true,
      opacity: 0.88,
    })
  );
  const switchStemMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.35,
      metalness: 0.1,
    })
  );
  const rgbMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.85,
      roughness: 0.22,
    })
  );
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x11151d,
      metalness: 0.68,
      roughness: 0.34,
    })
  );

  // Subtle ergonomic 5.5-degree typing tilt wrapper? Keep parts cleanly aligned horizontally
  // with subtle angled bezel & wrist rest for crisp axial explosion clarity.

  // 1. CNC Aluminum Keyboard Case / Frame
  registerPart('keys-case', [0, 0, 0], [0, -0.82, 0], (_g, addMesh) => {
    const baseTray = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.46, 0.16, 1.46)),
      anodizedCaseMat
    );
    baseTray.position.y = -0.06;
    addMesh(baseTray, true);

    // Bezel frame walls
    const backWall = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.46, 0.26, 0.1)),
      anodizedCaseMat
    );
    backWall.position.set(0, 0.08, -0.68);
    addMesh(backWall, true);

    const frontWall = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.46, 0.18, 0.1)),
      anodizedCaseMat
    );
    frontWall.position.set(0, 0.04, 0.68);
    addMesh(frontWall, true);

    [-1.68, 1.68].forEach((x) => {
      const sideWall = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.1, 0.22, 1.26)),
        anodizedCaseMat
      );
      sideWall.position.set(x, 0.06, 0);
      addMesh(sideWall, true);
    });

    // Machined brass bottom acoustic weight
    const brassWeight = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.75, 0.03, 0.56)),
      brassWeightMat
    );
    brassWeight.position.set(0, -0.15, 0.02);
    addMesh(brassWeight);
  });

  // 2. Sculpted 75% PBT Keycap Set
  registerPart('keys-keycaps', [0, 0.24, 0], [0, 1.32, 0], (_g, addMesh) => {
    const unitStep = 0.21;
    const keyH = 0.1;
    const keyDepth = 0.175;
    const rows: number[][] = [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], // Function + Del
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2], // Number + Backspace
      [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5], // Tab + QWERTY
      [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25], // Caps + Enter
      [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75, 1, 1], // Shifts + Up
      [1.25, 1.25, 1.25, 6.25, 1, 1, 1, 1, 1], // Spacebar + Arrows
    ];

    const geoCache = new Map<number, THREE.BoxGeometry>();
    const getKeyGeo = (u: number) => {
      let geo = geoCache.get(u);
      if (!geo) {
        geo = trackGeo(new THREE.BoxGeometry(u * unitStep - 0.022, keyH, keyDepth));
        geoCache.set(u, geo);
      }
      return geo;
    };

    const startZ = -0.5;
    rows.forEach((row, rIdx) => {
      const z = startZ + rIdx * 0.2;
      let curU = 0;
      const totalU = row.reduce((a, b) => a + b, 0);
      const startX = -(totalU * unitStep) / 2;

      row.forEach((u, kIdx) => {
        const cx = startX + (curU + u / 2) * unitStep;
        curU += u;

        const isEsc = rIdx === 0 && kIdx === 0;
        const isEnter = rIdx === 3 && kIdx === row.length - 1;
        const isMod = u > 1.05 && !(rIdx === 5 && kIdx === 3);
        const mat =
          isEsc || isEnter ? keycapAccentMat : isMod ? keycapDarkMat : keycapAlphaMat;

        const cap = new THREE.Mesh(getKeyGeo(u), mat);
        cap.position.set(cx, (5 - rIdx) * 0.008, z);
        addMesh(cap);
      });
    });

    // CNC rotary volume knob at top-right corner
    const knob = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.085, 0.09, 0.14, 24)),
      brassWeightMat
    );
    knob.position.set(1.46, 0.05, -0.5);
    addMesh(knob, true);
  });

  // 3. Hot-Swap Mechanical Switches & Brushed Plate
  registerPart('keys-switches', [0, 0.14, 0], [0, 0.78, 0], (_g, addMesh) => {
    const plate = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.2, 0.022, 1.2)),
      switchPlateMat
    );
    addMesh(plate, true);

    const housingGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.075, 0.11));
    const stemGeo = trackGeo(new THREE.BoxGeometry(0.045, 0.055, 0.045));

    for (let r = 0; r < 6; r++) {
      const z = -0.5 + r * 0.2;
      for (let c = 0; c < 14; c++) {
        if (r === 5 && c >= 4 && c <= 8 && c !== 6) continue;
        const x = -1.36 + c * 0.21;
        const housing = new THREE.Mesh(housingGeo, switchBodyMat);
        housing.position.set(x, 0.032, z);
        addMesh(housing);

        const stem = new THREE.Mesh(stemGeo, switchStemMat);
        stem.position.set(x, 0.082, z);
        addMesh(stem);
      }
    }
  });

  // 4. Gold-Plated Screw-In Stabilisers
  registerPart('keys-stabilisers', [0, 0.1, 0.2], [0, 0.45, 0.48], (_g, addMesh) => {
    const wireGeoShort = trackGeo(new THREE.CylinderGeometry(0.01, 0.01, 0.36, 10));
    const wireGeoLong = trackGeo(new THREE.CylinderGeometry(0.011, 0.011, 1.05, 10));
    const stabHousingGeo = trackGeo(new THREE.BoxGeometry(0.06, 0.08, 0.12));

    // Spacebar stabiliser
    const spaceWire = new THREE.Mesh(wireGeoLong, brassWeightMat);
    spaceWire.rotation.z = Math.PI / 2;
    spaceWire.position.set(-0.2, 0.02, 0.3);
    addMesh(spaceWire);

    [-0.72, 0.32].forEach((x) => {
      const h = new THREE.Mesh(stabHousingGeo, darkMetalMat);
      h.position.set(x, 0.03, 0.3);
      addMesh(h, true);
    });

    // Enter & Left Shift stabiliser bars
    [
      { x: 1.24, z: -0.1 },
      { x: -1.32, z: 0.1 },
      { x: 1.32, z: -0.5 },
    ].forEach((pos) => {
      const w = new THREE.Mesh(wireGeoShort, brassWeightMat);
      w.rotation.z = Math.PI / 2;
      w.position.set(pos.x, 0.02, pos.z);
      addMesh(w);

      [-0.17, 0.17].forEach((dx) => {
        const h = new THREE.Mesh(stabHousingGeo, darkMetalMat);
        h.position.set(pos.x + dx, 0.03, pos.z);
        addMesh(h);
      });
    });
  });

  // 5. QMK/VIA Hot-Swap PCB / Motherboard
  registerPart('keys-pcb', [0, 0.03, 0], [0, 0.15, 0], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.18, 0.03, 1.18)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: pcbTex,
          roughness: 0.38,
          metalness: 0.25,
        })
      )
    );
    addMesh(pcb, true);

    const mcu = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.24, 0.035, 0.24)),
      darkMetalMat
    );
    mcu.position.set(-0.55, 0.025, -0.35);
    addMesh(mcu);
  });

  // 6. Underglow / Per-Key RGB LED Strip
  registerPart('keys-rgb-strip', [0, 0.02, 0], [0, -0.3, 0.42], (_g, addMesh) => {
    const frontStrip = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.26, 0.04, 0.055)),
      rgbMat
    );
    frontStrip.position.set(0, 0, 0.62);
    addMesh(frontStrip);

    [-1.62, 1.62].forEach((x) => {
      const sideStrip = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.055, 0.04, 1.24)),
        rgbMat
      );
      sideStrip.position.set(x, 0, 0);
      addMesh(sideStrip);
    });
  });

  // 7. Coiled Braided USB-C Cable & Port
  registerPart('keys-usbc-cable', [-1.05, 0.08, -0.78], [-0.3, 0.32, -0.82], (_g, addMesh) => {
    const portHousing = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.075, 0.16)),
      anodizedCaseMat
    );
    portHousing.position.set(0, 0, 0.04);
    addMesh(portHousing, true);

    const plug = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.13, 0.06, 0.18)),
      darkMetalMat
    );
    plug.position.set(0, 0, -0.14);
    addMesh(plug, true);

    // Coiled aviator section
    const coilPts: THREE.Vector3[] = [];
    const turns = 7;
    const samples = 90;
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const angle = t * Math.PI * 2 * turns;
      const cx = t * 0.95;
      const cy = Math.sin(angle) * 0.085;
      const cz = -0.36 + Math.cos(angle) * 0.085;
      coilPts.push(new THREE.Vector3(cx, cy, cz));
    }
    const curve = new THREE.CatmullRomCurve3(coilPts);
    const coil = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(curve, 96, 0.024, 10, false)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72 }))
    );
    addMesh(coil);

    // Metal GX16 aviator barrel
    const aviator = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.052, 0.052, 0.24, 18)),
      switchPlateMat
    );
    aviator.rotation.z = Math.PI / 2;
    aviator.position.set(1.12, 0, -0.36);
    addMesh(aviator, true);
  });

  // 8. Magnetic Ergonomic Wrist Rest
  registerPart('keys-wrist-rest', [0, -0.05, 1.12], [0, -0.16, 0.88], (_g, addMesh) => {
    const restBody = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.44, 0.14, 0.62)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x161b23, roughness: 0.78 }))
    );
    restBody.rotation.x = 0.09;
    addMesh(restBody, true);

    // Rear magnetic alignment bar
    const magStrip = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.6, 0.05, 0.04)),
      anodizedCaseMat
    );
    magStrip.position.set(0, 0.02, -0.32);
    addMesh(magStrip);
  });

  // 9. Twin 4000mAh Li-Po Wireless Batteries
  registerPart('keys-battery', [0, -0.04, 0.16], [0, -0.46, 0.05], (_g, addMesh) => {
    const cellMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: batteryTex,
        roughness: 0.42,
        metalness: 0.18,
      })
    );
    [-0.78, 0.78].forEach((x) => {
      const cell = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(1.18, 0.05, 0.42)),
        cellMat
      );
      cell.position.set(x, 0, 0);
      addMesh(cell, true);
    });
  });

  // 10. Tri-Mode Bluetooth 5.3 & 2.4GHz RF Module
  registerPart('keys-bluetooth', [1.15, 0.05, -0.44], [0.65, 0.25, -0.52], (_g, addMesh) => {
    const rfBoard = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.42, 0.035, 0.24)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x0f2738, roughness: 0.4 }))
    );
    addMesh(rfBoard, true);

    const shield = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.2, 0.045, 0.16)),
      switchPlateMat
    );
    shield.position.set(-0.06, 0.03, 0);
    addMesh(shield);

    const ceramicAnt = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.08, 0.035, 0.04)),
      keycapAccentMat
    );
    ceramicAnt.position.set(0.14, 0.028, 0.06);
    addMesh(ceramicAnt);
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
