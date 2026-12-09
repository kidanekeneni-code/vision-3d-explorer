import * as THREE from 'three';
import { createGenericBoardTexture, createLaptopBatteryTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';
import { createWatchFaceTexture } from './moreTextures';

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
  bevel = 0.02
): THREE.ExtrudeGeometry {
  const geo = new THREE.ExtrudeGeometry(createRoundedRectShape(w, h, r), {
    depth,
    bevelEnabled: bevel > 0,
    bevelSegments: 4,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

export function buildProceduralWatch(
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

  const faceTex = trackTex(createWatchFaceTexture(maxAnisotropy));
  const sipTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'APPLE S10 SiP', '64GB · WATCHOS 11', '#141129')
  );
  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const titaniumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x767f8d,
      metalness: 0.9,
      roughness: 0.25,
      anisotropy: 0.65,
    })
  );
  const strapMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1c222d,
      roughness: 0.72,
      metalness: 0.08,
    })
  );
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x141820,
      roughness: 0.38,
      metalness: 0.55,
    })
  );
  const goldMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xeab308,
      metalness: 0.92,
      roughness: 0.22,
    })
  );

  // 1. Display / Touchscreen
  registerPart('watch-display', [0, 0, 0.23], [0, 0, 1.28], (_g, addMesh) => {
    const sapphireBezel = new THREE.Mesh(
      trackGeo(createExtrudedRoundedBox(1.32, 1.62, 0.34, 0.055, 0.025)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x070a0f,
          roughness: 0.06,
          metalness: 0.05,
          clearcoat: 1,
          clearcoatRoughness: 0.04,
        })
      )
    );
    addMesh(sapphireBezel, true);

    const screen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.12, 1.34)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: faceTex,
          emissive: 0xffffff,
          emissiveMap: faceTex,
          emissiveIntensity: 0.52,
          roughness: 0.16,
        })
      )
    );
    screen.position.z = 0.055;
    addMesh(screen);
  });

  // 2. Watch Case
  registerPart('watch-case', [0, 0, 0], [0, 0, 0.35], (_g, addMesh) => {
    const outer = createRoundedRectShape(1.48, 1.8, 0.38);
    outer.holes.push(createRoundedRectPath(1.18, 1.48, 0.26));
    const bodyGeo = trackGeo(
      new THREE.ExtrudeGeometry(outer, {
        depth: 0.38,
        bevelEnabled: true,
        bevelSegments: 4,
        steps: 1,
        bevelSize: 0.025,
        bevelThickness: 0.025,
        curveSegments: 16,
      })
    );
    bodyGeo.center();
    const caseMesh = new THREE.Mesh(bodyGeo, titaniumMat);
    addMesh(caseMesh, true);
  });

  // 3. Digital Crown
  registerPart('watch-crown', [0.78, 0.2, 0.02], [0.82, 0.15, 0.12], (_g, addMesh) => {
    const crownShaft = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.13, 0.13, 0.16, 24)),
      titaniumMat
    );
    crownShaft.rotation.z = Math.PI / 2;
    addMesh(crownShaft, true);

    const crownAccent = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.1, 0.1, 0.03, 24)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.25, metalness: 0.5 }))
    );
    crownAccent.rotation.z = Math.PI / 2;
    crownAccent.position.x = 0.075;
    addMesh(crownAccent);
  });

  // 4. Side Button
  registerPart('watch-side-button', [0.76, -0.32, 0.02], [0.82, -0.28, 0.12], (_g, addMesh) => {
    const sideButton = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.09, 0.36, 0.14)),
      titaniumMat
    );
    addMesh(sideButton, true);
  });

  // 5. Speaker / Microphone
  registerPart('watch-speaker-mic', [-0.75, 0, 0.02], [-0.74, 0, 0.05], (_g, addMesh) => {
    const chamber = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.14, 0.62, 0.22)),
      darkMetalMat
    );
    addMesh(chamber, true);

    const grille = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.04, 0.42, 0.07)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x8b5cf6, metalness: 0.6, roughness: 0.3 }))
    );
    grille.position.x = -0.065;
    addMesh(grille);
  });

  // 5. Motherboard / Chip
  registerPart('watch-motherboard', [0, 0.02, 0.07], [0, 0.15, 0.0], (_g, addMesh) => {
    const sip = new THREE.Mesh(
      trackGeo(createExtrudedRoundedBox(0.96, 1.12, 0.16, 0.075, 0.008)),
      trackMat(new THREE.MeshStandardMaterial({ map: sipTex, roughness: 0.45, metalness: 0.35 }))
    );
    addMesh(sip, true);

    const taptic = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.68, 0.22, 0.085)),
      titaniumMat
    );
    taptic.position.set(0, -0.34, 0.045);
    addMesh(taptic);
  });

  // 6. Battery
  registerPart('watch-battery', [0, -0.02, -0.08], [0, -0.15, -0.45], (_g, addMesh) => {
    const cell = new THREE.Mesh(
      trackGeo(createExtrudedRoundedBox(0.84, 0.92, 0.14, 0.11, 0.01)),
      trackMat(
        new THREE.MeshStandardMaterial({ map: batteryTex, roughness: 0.5, metalness: 0.22 })
      )
    );
    addMesh(cell, true);
  });

  // 7. Heart-Rate Sensor
  registerPart('watch-hr-sensor', [0, 0, -0.21], [0, 0, -1.0], (_g, addMesh) => {
    const dome = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.46, 0.52, 0.1, 32)),
      darkMetalMat
    );
    dome.rotation.x = Math.PI / 2;
    addMesh(dome, true);

    const greenMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x22c55e,
        emissive: 0x22c55e,
        emissiveIntensity: 0.95,
        roughness: 0.2,
      })
    );
    const redMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0xef4444,
        emissiveIntensity: 0.9,
        roughness: 0.2,
      })
    );

    const diodes: [number, number, boolean][] = [
      [0, 0.18, true],
      [0, -0.18, true],
      [0.18, 0, false],
      [-0.18, 0, false],
    ];
    diodes.forEach(([dx, dy, isGreen]) => {
      const led = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 16)),
        isGreen ? greenMat : redMat
      );
      led.rotation.x = Math.PI / 2;
      led.position.set(dx, dy, -0.05);
      addMesh(led);
    });
  });

  // 8. Charging Contacts
  registerPart('watch-charging-contacts', [0, 0, -0.27], [0, 0, -1.45], (_g, addMesh) => {
    const coilRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.36, 0.04, 12, 32)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0xc87442, metalness: 0.88, roughness: 0.24 }))
    );
    addMesh(coilRing, true);

    [-0.15, -0.05, 0.05, 0.15].forEach((px) => {
      const pad = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.028, 0.028, 0.04, 14)),
        goldMat
      );
      pad.rotation.x = Math.PI / 2;
      pad.position.set(px, -0.46, 0);
      addMesh(pad);
    });
  });

  // 10. Watch Strap (Top & Bottom Fluoroelastomer Bands)
  registerPart('watch-strap', [0, 0, -0.02], [0, 0, -0.95], (_g, addMesh) => {
    const topLug = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.92, 0.16, 0.22)),
      titaniumMat
    );
    topLug.position.y = 0.94;
    addMesh(topLug, true);

    const topBand = new THREE.Mesh(
      trackGeo(createExtrudedRoundedBox(0.86, 1.05, 0.14, 0.12, 0.02)),
      strapMat
    );
    topBand.rotation.x = -0.18;
    topBand.position.set(0, 1.51, -0.1);
    addMesh(topBand, true);

    const botLug = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.92, 0.16, 0.22)),
      titaniumMat
    );
    botLug.position.y = -0.94;
    addMesh(botLug, true);

    const botBand = new THREE.Mesh(
      trackGeo(createExtrudedRoundedBox(0.86, 1.05, 0.14, 0.12, 0.02)),
      strapMat
    );
    botBand.rotation.x = 0.18;
    botBand.position.set(0, -1.51, -0.1);
    addMesh(botBand, true);

    const claspPin = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 16)),
      titaniumMat
    );
    claspPin.rotation.x = Math.PI / 2;
    claspPin.position.set(0, -1.71, -0.14);
    addMesh(claspPin);
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
