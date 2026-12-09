import * as THREE from 'three';
import { createLaptopBatteryTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';

export function buildProceduralBuds(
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

  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const shellMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x212733,
      roughness: 0.24,
      metalness: 0.18,
      clearcoat: 0.75,
      clearcoatRoughness: 0.14,
    })
  );
  const caseMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x171c25,
      roughness: 0.42,
      metalness: 0.25,
    })
  );
  const siliconeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x384152,
      roughness: 0.68,
      metalness: 0.04,
    })
  );
  const brushedMetalMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x8b95a5,
      metalness: 0.92,
      roughness: 0.22,
      anisotropy: 0.55,
    })
  );
  const goldMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xeab308,
      metalness: 0.92,
      roughness: 0.2,
    })
  );

  const buildEarbudShell = (
    side: -1 | 1,
    addMesh: (mesh: THREE.Mesh, addEdges?: boolean) => void
  ) => {
    const head = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.32, 24, 20)),
      shellMat
    );
    head.scale.set(1, 1.08, 0.92);
    addMesh(head, true);

    const stem = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.085, 0.072, 0.56, 20)),
      shellMat
    );
    stem.position.set(side * 0.08, -0.36, -0.04);
    stem.rotation.z = side * -0.22;
    addMesh(stem, true);

    const chargeRing = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 20)),
      goldMat
    );
    chargeRing.position.set(side * 0.14, -0.62, -0.04);
    chargeRing.rotation.z = side * -0.22;
    addMesh(chargeRing);
  };

  const buildEarTip = (
    addMesh: (mesh: THREE.Mesh, addEdges?: boolean) => void
  ) => {
    const outerSkirt = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.14, 0.24, 0.24, 24, 1, true)),
      siliconeMat
    );
    outerSkirt.rotation.x = Math.PI / 2;
    addMesh(outerSkirt, true);

    const innerNozzle = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.09, 0.1, 0.22, 20)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x0b0e14, roughness: 0.5 }))
    );
    innerNozzle.rotation.x = Math.PI / 2;
    addMesh(innerNozzle);
  };

  const buildMicroDriver = (
    addMesh: (mesh: THREE.Mesh, addEdges?: boolean) => void
  ) => {
    const basket = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.19, 0.14, 0.12, 24)),
      brushedMetalMat
    );
    basket.rotation.x = Math.PI / 2;
    addMesh(basket, true);

    const dome = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.14, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.7, roughness: 0.2 }))
    );
    dome.rotation.x = Math.PI / 2;
    dome.position.z = 0.04;
    addMesh(dome);
  };

  // 1. Left Earbud
  registerPart('buds-left-earbud', [-0.62, 0.55, 0.08], [-0.88, 0.65, 0], (_g, addMesh) => {
    buildEarbudShell(-1, addMesh);
  });

  // 2. Right Earbud
  registerPart('buds-right-earbud', [0.62, 0.55, 0.08], [0.88, 0.65, 0], (_g, addMesh) => {
    buildEarbudShell(1, addMesh);
  });

  // 3. Left Ear Tip
  registerPart('buds-left-tip', [-0.72, 0.62, 0.44], [-1.32, 0.8, 0.92], (_g, addMesh) => {
    buildEarTip(addMesh);
  });

  // 4. Right Ear Tip
  registerPart('buds-right-tip', [0.72, 0.62, 0.44], [1.32, 0.8, 0.92], (_g, addMesh) => {
    buildEarTip(addMesh);
  });

  // 5. Left Speaker Driver
  registerPart('buds-left-driver', [-0.66, 0.58, 0.24], [-1.1, 0.72, 0.48], (_g, addMesh) => {
    buildMicroDriver(addMesh);
  });

  // 6. Right Speaker Driver
  registerPart('buds-right-driver', [0.66, 0.58, 0.24], [1.1, 0.72, 0.48], (_g, addMesh) => {
    buildMicroDriver(addMesh);
  });

  // 7. Battery (Per Earbud — Twin Steel Coin Cells)
  registerPart('buds-battery', [0, 0.45, -0.06], [0, 0.48, -0.98], (_g, addMesh) => {
    [-0.56, 0.56].forEach((px) => {
      const coinCell = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 24)),
        brushedMetalMat
      );
      coinCell.rotation.x = Math.PI / 2;
      coinCell.position.x = px;
      addMesh(coinCell, true);
    });
  });

  // 8. Charging Case (Lower Pebble Dock + Open Hinged Lid)
  registerPart('buds-charging-case', [0, -0.45, 0], [0, -0.82, -0.42], (_g, addMesh) => {
    const lowerTub = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.15, 0.82, 1.05)),
      caseMat
    );
    addMesh(lowerTub, true);

    const cradleDeck = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.98, 0.08, 0.92)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x0e1218, roughness: 0.6 }))
    );
    cradleDeck.position.y = 0.42;
    addMesh(cradleDeck);

    const hingeBar = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.06, 0.06, 0.96, 16)),
      brushedMetalMat
    );
    hingeBar.rotation.z = Math.PI / 2;
    hingeBar.position.set(0, 0.44, -0.52);
    addMesh(hingeBar);

    const openLid = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.15, 0.34, 1.05)),
      caseMat
    );
    openLid.position.set(0, 0.96, -0.92);
    openLid.rotation.x = -1.28;
    addMesh(openLid, true);
  });

  // 9. Case Battery (600 mAh Reserve Pouch)
  registerPart('buds-case-battery', [0, -0.52, 0.04], [0, -1.25, 0.42], (_g, addMesh) => {
    const pouch = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.22, 0.56, 0.36)),
      trackMat(new THREE.MeshStandardMaterial({ map: batteryTex, roughness: 0.48, metalness: 0.2 }))
    );
    addMesh(pouch, true);
  });

  // 10. USB-C Charging Port
  registerPart('buds-usbc-port', [0, -0.88, 0.08], [0, -1.55, 0.82], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.68, 0.08, 0.44)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x0f2720, roughness: 0.48, metalness: 0.25 }))
    );
    addMesh(pcb, true);

    const receptacle = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.3, 0.11, 0.22)),
      brushedMetalMat
    );
    receptacle.position.y = -0.06;
    addMesh(receptacle, true);
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
