import * as THREE from 'three';
import { createGenericBoardTexture, createLaptopBatteryTexture } from './extraTextures';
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
  const h3Tex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'APPLE H3 SIP', 'ANC 2X · HEART RATE · SPATIAL')
  );

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const whiteGlossMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xe8ecf4,
      roughness: 0.14,
      metalness: 0.08,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    })
  );
  const caseWhiteMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xdce2ee,
      roughness: 0.18,
      metalness: 0.06,
      clearcoat: 0.85,
    })
  );
  const siliconeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xcfd6e4,
      roughness: 0.65,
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
      whiteGlossMat
    );
    head.scale.set(1, 1.08, 0.92);
    addMesh(head, true);

    const stem = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.085, 0.072, 0.56, 20)),
      whiteGlossMat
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

  // 1. Left Earbud
  registerPart('buds-left-earbud', [-0.62, 0.55, 0.08], [-0.95, 0.65, 0], (_g, addMesh) => {
    buildEarbudShell(-1, addMesh);
  });

  // 2. Right Earbud
  registerPart('buds-right-earbud', [0.62, 0.55, 0.08], [0.95, 0.65, 0], (_g, addMesh) => {
    buildEarbudShell(1, addMesh);
  });

  // 3. Foam-Infused Silicone Ear Tips (Left + Right)
  registerPart('buds-ear-tips', [0, 0.62, 0.44], [0, 0.85, 0.96], (_g, addMesh) => {
    [-0.72, 0.72].forEach((tx) => {
      const outerSkirt = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.14, 0.24, 0.24, 24, 1, true)),
        siliconeMat
      );
      outerSkirt.rotation.x = Math.PI / 2;
      outerSkirt.position.x = tx;
      addMesh(outerSkirt, true);

      const innerNozzle = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.09, 0.1, 0.22, 20)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 }))
      );
      innerNozzle.rotation.x = Math.PI / 2;
      innerNozzle.position.x = tx;
      addMesh(innerNozzle);
    });
  });

  // 4. Custom High-Excursion Acoustic Drivers (Left + Right)
  registerPart('buds-drivers', [0, 0.58, 0.24], [0, 0.78, 0.55], (_g, addMesh) => {
    [-0.66, 0.66].forEach((dx) => {
      const basket = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.18, 0.13, 0.12, 24)),
        brushedMetalMat
      );
      basket.rotation.x = Math.PI / 2;
      basket.position.x = dx;
      addMesh(basket, true);

      const dome = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.13, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2)),
        trackMat(
          new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.7, roughness: 0.2 })
        )
      );
      dome.rotation.x = Math.PI / 2;
      dome.position.set(dx, 0, 0.04);
      addMesh(dome);
    });
  });

  // 5. Heart-Rate & Skin-Detect Optical Sensors
  registerPart('buds-hr-sensor', [0, 0.44, -0.14], [0, 0.5, -0.78], (_g, addMesh) => {
    const glassMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x059669,
        emissiveIntensity: 0.65,
        roughness: 0.14,
      })
    );
    [-0.6, 0.6].forEach((sx) => {
      const opticalWindow = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.16, 0.12, 0.05)),
        glassMat
      );
      opticalWindow.position.x = sx;
      addMesh(opticalWindow, true);
    });
  });

  // 6. H3 Audio Chip & Main Logic Boards
  registerPart('buds-h3-board', [0, 0.26, 0.02], [0, 0.22, -0.45], (_g, addMesh) => {
    [-0.56, 0.56].forEach((bx) => {
      const sip = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.18, 0.36, 0.04)),
        trackMat(new THREE.MeshStandardMaterial({ map: h3Tex, roughness: 0.45, metalness: 0.3 }))
      );
      sip.position.x = bx;
      addMesh(sip, true);
    });
  });

  // 7. Dual Beamforming Microphones & Acoustic Vents
  registerPart('buds-microphones', [0, 0.68, -0.02], [0, 1.05, -0.2], (_g, addMesh) => {
    [-0.62, 0.62].forEach((mx) => {
      const outerMesh = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 18)),
        trackMat(new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55 }))
      );
      outerMesh.rotation.z = mx < 0 ? 0.5 : -0.5;
      outerMesh.position.x = mx + (mx < 0 ? -0.16 : 0.16);
      addMesh(outerMesh, true);
    });
  });

  // 8. MagSafe / U2 Charging Case (White Open Hinged Case)
  registerPart('buds-charging-case', [0, -0.45, 0], [0, -0.82, -0.42], (_g, addMesh) => {
    const lowerTub = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.15, 0.82, 1.05)),
      caseWhiteMat
    );
    addMesh(lowerTub, true);

    const cradleDeck = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.98, 0.08, 0.92)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 }))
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

    const lanyardLoop = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.06, 0.015, 8, 16)),
      brushedMetalMat
    );
    lanyardLoop.position.set(1.08, 0.1, 0);
    lanyardLoop.rotation.y = Math.PI / 2;
    addMesh(lanyardLoop);

    const openLid = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.15, 0.34, 1.05)),
      caseWhiteMat
    );
    openLid.position.set(0, 0.96, -0.92);
    openLid.rotation.x = -1.28;
    addMesh(openLid, true);
  });

  // 9. Case Reserve Battery
  registerPart('buds-case-battery', [0, -0.52, 0.04], [0, -1.25, 0.42], (_g, addMesh) => {
    const pouch = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.22, 0.56, 0.36)),
      trackMat(new THREE.MeshStandardMaterial({ map: batteryTex, roughness: 0.48, metalness: 0.2 }))
    );
    addMesh(pouch, true);
  });

  // 10. USB-C Charging Port & Speaker Holes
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
