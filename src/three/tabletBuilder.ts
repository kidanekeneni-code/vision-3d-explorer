import * as THREE from 'three';
import { createGenericBoardTexture, createLaptopBatteryTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';
import { createTabletScreenTexture } from './moreTextures';

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function createRoundedRectPath(width: number, height: number, radius: number): THREE.Path {
  const path = new THREE.Path();
  const x = -width / 2;
  const y = -height / 2;
  path.moveTo(x + radius, y);
  path.lineTo(x + width - radius, y);
  path.quadraticCurveTo(x + width, y, x + width, y + radius);
  path.lineTo(x + width, y + height - radius);
  path.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  path.lineTo(x + radius, y + height);
  path.quadraticCurveTo(x, y + height, x, y + height - radius);
  path.lineTo(x, y + radius);
  path.quadraticCurveTo(x, y, x + radius, y);
  return path;
}

function createExtrudedRoundedBox(
  w: number,
  h: number,
  r: number,
  depth: number,
  bevel = 0.012
): THREE.ExtrudeGeometry {
  const geo = new THREE.ExtrudeGeometry(createRoundedRectShape(w, h, r), {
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

export function buildProceduralTablet(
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

  const screenTex = trackTex(createTabletScreenTexture(maxAnisotropy));
  const moboTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'APPLE M3', '8-CORE CPU · 8GB UNIFIED', '#141129')
  );
  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const aluminumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x626b7a,
      metalness: 0.9,
      roughness: 0.24,
      anisotropy: 0.5,
    })
  );
  const darkTrimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x161b24,
      roughness: 0.4,
      metalness: 0.3,
    })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc87442,
      metalness: 0.88,
      roughness: 0.24,
    })
  );

  // 1. Display Panel
  registerPart('tab-display-panel', [0, 0, 0.11], [0, 0, 1.35], (_g, addMesh) => {
    const glassBezel = new THREE.Mesh(
      trackGeo(createExtrudedRoundedBox(3.22, 2.22, 0.14, 0.03, 0.008)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x0b0e14,
          roughness: 0.1,
          metalness: 0.05,
          clearcoat: 1,
          clearcoatRoughness: 0.06,
        })
      )
    );
    addMesh(glassBezel, true);

    const screenMesh = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(3.0, 2.02)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: screenTex,
          emissive: 0xffffff,
          emissiveMap: screenTex,
          emissiveIntensity: 0.38,
          roughness: 0.2,
        })
      )
    );
    screenMesh.position.z = 0.025;
    addMesh(screenMesh);
  });

  // 2. Front Camera
  registerPart('tab-front-camera', [0, 1.06, 0.12], [0, 0.55, 1.1], (_g, addMesh) => {
    const camBar = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.44, 0.08, 0.035)),
      darkTrimMat
    );
    addMesh(camBar, true);

    const lens = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 20)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x0f172a,
          metalness: 0.5,
          roughness: 0.08,
          clearcoat: 1,
        })
      )
    );
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, 0, 0.015);
    addMesh(lens);

    const irSensor = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.02, 0.02, 0.04, 16)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x1e3a8a, metalness: 0.4, roughness: 0.2 }))
    );
    irSensor.rotation.x = Math.PI / 2;
    irSensor.position.set(-0.12, 0, 0.015);
    addMesh(irSensor);
  });

  // 3. Aluminium Enclosure (Frame + Rear Unibody Plate)
  registerPart('tab-frame', [0, 0, 0], [0, 0, -0.55], (_g, addMesh) => {
    const outer = createRoundedRectShape(3.32, 2.32, 0.17);
    outer.holes.push(createRoundedRectPath(3.08, 2.08, 0.11));
    const frameGeo = trackGeo(
      new THREE.ExtrudeGeometry(outer, {
        depth: 0.16,
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 1,
        bevelSize: 0.01,
        bevelThickness: 0.01,
        curveSegments: 14,
      })
    );
    frameGeo.center();
    const frameMesh = new THREE.Mesh(frameGeo, aluminumMat);
    addMesh(frameMesh, true);

    const backPlate = new THREE.Mesh(
      trackGeo(createExtrudedRoundedBox(3.26, 2.26, 0.16, 0.035, 0.01)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x262c36,
          metalness: 0.84,
          roughness: 0.34,
        })
      )
    );
    backPlate.position.z = -0.095;
    addMesh(backPlate, true);
  });

  // 4. Motherboard / Chip
  registerPart('tab-motherboard', [0, 0.38, 0.01], [0, 0.25, 0.08], (_g, addMesh) => {
    const pcbMat = trackMat(
      new THREE.MeshStandardMaterial({ map: moboTex, roughness: 0.5, metalness: 0.28 })
    );
    const pcb = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.35, 0.62, 0.045)), pcbMat);
    addMesh(pcb, true);

    const chip = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.38, 0.38, 0.05)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0xdbe2ea, metalness: 0.94, roughness: 0.14 }))
    );
    chip.position.set(-0.22, 0, 0.03);
    addMesh(chip, true);

    const copperVapor = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.85, 0.22, 0.025)),
      copperMat
    );
    copperVapor.position.set(0.48, 0, 0.03);
    addMesh(copperVapor);
  });

  // 5. Battery
  registerPart('tab-battery', [0, -0.34, 0], [0, -0.32, -0.35], (_g, addMesh) => {
    const batMat = trackMat(
      new THREE.MeshStandardMaterial({ map: batteryTex, roughness: 0.52, metalness: 0.16 })
    );
    const cellA = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.22, 0.88, 0.065)), batMat);
    cellA.position.x = -0.66;
    addMesh(cellA, true);

    const cellB = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.22, 0.88, 0.065)), batMat);
    cellB.position.x = 0.66;
    addMesh(cellB, true);

    const bmsBridge = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.45, 0.18, 0.03)),
      darkTrimMat
    );
    bmsBridge.position.set(0, 0.45, 0.02);
    addMesh(bmsBridge);
  });

  // 6. Quad Speakers
  registerPart('tab-speakers', [0, 0, 0.01], [0, 0, -0.15], (_g, addMesh) => {
    const positions: [number, number][] = [
      [-1.4, 0.72],
      [-1.4, -0.72],
      [1.4, 0.72],
      [1.4, -0.72],
    ];
    const driverMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x8b5cf6, metalness: 0.6, roughness: 0.35 })
    );

    positions.forEach(([px, py]) => {
      const box = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.24, 0.42, 0.055)),
        darkTrimMat
      );
      box.position.set(px, py, 0);
      addMesh(box, true);

      const cone = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.065, 20)),
        driverMat
      );
      cone.rotation.x = Math.PI / 2;
      cone.position.set(px, py, 0);
      addMesh(cone);
    });
  });

  // 7. USB-C Port
  registerPart('tab-usbc-port', [1.56, 0, 0], [0.72, 0, -0.05], (_g, addMesh) => {
    const housing = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.28, 0.075)),
      aluminumMat
    );
    addMesh(housing, true);

    const slot = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.05, 0.18, 0.045)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x05070a, roughness: 0.7 }))
    );
    slot.position.x = 0.075;
    addMesh(slot);

    const flex = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.22, 0.09, 0.015)),
      copperMat
    );
    flex.position.x = -0.18;
    addMesh(flex);
  });

  // 8. Buttons
  registerPart('tab-buttons', [-1.05, 1.17, 0], [-0.22, 0.62, 0.25], (_g, addMesh) => {
    const powerBtn = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.24, 0.045, 0.06)),
      aluminumMat
    );
    powerBtn.position.set(-0.28, 0, 0);
    addMesh(powerBtn, true);

    const volUp = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.045, 0.055)),
      aluminumMat
    );
    volUp.position.set(0.12, 0, 0);
    addMesh(volUp, true);

    const volDown = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.045, 0.055)),
      aluminumMat
    );
    volDown.position.set(0.35, 0, 0);
    addMesh(volDown, true);
  });

  // 9. Rear Camera
  registerPart('tab-rear-camera', [1.14, 0.72, -0.11], [0.45, 0.35, -1.0], (_g, addMesh) => {
    const island = new THREE.Mesh(
      trackGeo(createExtrudedRoundedBox(0.56, 0.56, 0.1, 0.055, 0.008)),
      darkTrimMat
    );
    addMesh(island, true);

    const lensRing = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.14, 0.14, 0.07, 24)),
      aluminumMat
    );
    lensRing.rotation.x = Math.PI / 2;
    lensRing.position.set(-0.1, 0.1, -0.025);
    addMesh(lensRing, true);

    const glass = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.1, 0.1, 0.075, 24)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x0b1220,
          roughness: 0.08,
          metalness: 0.4,
          clearcoat: 1,
        })
      )
    );
    glass.rotation.x = Math.PI / 2;
    glass.position.set(-0.1, 0.1, -0.028);
    addMesh(glass);

    const lidar = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.065, 0.065, 0.06, 20)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x05080f, roughness: 0.25 }))
    );
    lidar.rotation.x = Math.PI / 2;
    lidar.position.set(0.12, -0.1, -0.02);
    addMesh(lidar);
  });

  // 10. Smart Connector (3-Pin Magnetic Keyboard Interface)
  registerPart('tab-smart-connector', [0, -0.82, -0.125], [0, -0.38, -1.25], (_g, addMesh) => {
    const strip = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.48, 0.08, 0.025)),
      darkTrimMat
    );
    addMesh(strip, true);

    [-0.14, 0, 0.14].forEach((px) => {
      const pin = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.024, 0.024, 0.032, 16)),
        copperMat
      );
      pin.rotation.x = Math.PI / 2;
      pin.position.set(px, 0, -0.01);
      addMesh(pin);
    });
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
