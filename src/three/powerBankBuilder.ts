import * as THREE from 'three';
import { createGenericBoardTexture, createLaptopBatteryTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';
import { createPowerBankDisplayTexture } from './moreTextures';

export function buildProceduralPowerBank(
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

  const oledTex = trackTex(createPowerBankDisplayTexture(maxAnisotropy));
  const pcbTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'ANKER 737 POWERCORE 24K', '140W PD 3.1 · 24,000MAH')
  );
  const cellWrapTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const shellMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x1e2430,
      metalness: 0.72,
      roughness: 0.34,
      anisotropy: 0.45,
    })
  );
  const aluminumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x7b879a,
      metalness: 0.9,
      roughness: 0.24,
    })
  );
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0f131a,
      roughness: 0.38,
      metalness: 0.55,
    })
  );
  const goldMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xeab308,
      metalness: 0.88,
      roughness: 0.25,
    })
  );
  const accentCyanMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.65,
      roughness: 0.25,
    })
  );

  // Upright Anker 737 PowerCore 24K rectangular prism silhouette

  // 1. Ribbed Graphite Outer Enclosure
  registerPart('pwr-outer-case', [-0.25, 0, 0], [-0.82, 0, -0.35], (_g, addMesh) => {
    const backWall = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.92, 2.38, 0.14)),
      shellMat
    );
    backWall.position.z = -0.34;
    addMesh(backWall, true);

    [-0.41, 0.41].forEach((xSide) => {
      const sidePanel = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.1, 2.38, 0.82)),
        shellMat
      );
      sidePanel.position.x = xSide;
      addMesh(sidePanel, true);
    });

    const bottomBase = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.92, 0.12, 0.82)),
      darkMetalMat
    );
    bottomBase.position.y = -1.14;
    addMesh(bottomBase, true);

    const upperBezelTrim = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.88, 0.08, 0.78)),
      aluminumMat
    );
    upperBezelTrim.position.y = 1.15;
    addMesh(upperBezelTrim, true);
  });

  // 2. Six 21700 High-Density Battery Cells (24,000 mAh / 86.4 Wh)
  registerPart('pwr-battery-cells', [-0.25, -0.22, 0], [-0.25, -0.22, 0.35], (_g, addMesh) => {
    const cellMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: cellWrapTex,
        roughness: 0.36,
        metalness: 0.2,
      })
    );
    const offsets: [number, number][] = [
      [-0.22, -0.14],
      [0, -0.14],
      [0.22, -0.14],
      [-0.22, 0.14],
      [0, 0.14],
      [0.22, 0.14],
    ];
    offsets.forEach(([cx, cz]) => {
      const cyl = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.105, 0.105, 1.56, 20)),
        cellMat
      );
      cyl.position.set(cx, 0, cz);
      addMesh(cyl, true);
    });

    const busbar = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.66, 0.05, 0.44)),
      aluminumMat
    );
    busbar.position.y = 0.8;
    addMesh(busbar);
  });

  // 3. NTC ActiveShield Temperature Sensor Probe
  registerPart('pwr-temp-sensor', [-0.25, 0.28, 0.28], [0.42, 0.28, 0.72], (_g, addMesh) => {
    const flexRibbon = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.06, 0.46, 0.02)),
      goldMat
    );
    addMesh(flexRibbon, true);

    const bead = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.055, 16, 12)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.3 }))
    );
    bead.position.y = -0.22;
    addMesh(bead);
  });

  // 4. Dual-Directional 140W PD 3.1 GaN PCB
  registerPart('pwr-pcb', [-0.25, 0.86, 0], [0.58, 0.86, 0], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.76, 0.44, 0.62)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: pcbTex,
          roughness: 0.38,
          metalness: 0.25,
        })
      )
    );
    addMesh(pcb, true);

    const inductor = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.22, 0.18, 0.22)),
      darkMetalMat
    );
    inductor.position.set(0.18, 0, 0.14);
    addMesh(inductor);
  });

  // 5. USB-C1 Port (140W In/Out PD 3.1)
  registerPart('pwr-usbc-port', [-0.46, 1.2, 0.14], [-0.55, 1.56, 0.28], (_g, addMesh) => {
    const sleeve = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.22, 0.16, 0.11)),
      aluminumMat
    );
    addMesh(sleeve, true);

    const tongue = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.14, 0.06, 0.04)),
      accentCyanMat
    );
    tongue.position.y = 0.06;
    addMesh(tongue);
  });

  // 6. USB-C2 Port (140W Out)
  registerPart('pwr-usbc-port-2', [-0.04, 1.2, 0.14], [0.05, 1.56, 0.28], (_g, addMesh) => {
    const sleeve = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.22, 0.16, 0.11)),
      aluminumMat
    );
    addMesh(sleeve, true);

    const tongue = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.14, 0.06, 0.04)),
      accentCyanMat
    );
    tongue.position.y = 0.06;
    addMesh(tongue);
  });

  // 7. USB-A Port (18W Fast Charge)
  registerPart('pwr-usba-port', [-0.25, 1.2, -0.18], [-0.25, 1.56, -0.42], (_g, addMesh) => {
    const housing = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.32, 0.16, 0.14)),
      aluminumMat
    );
    addMesh(housing, true);

    const core = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.22, 0.06, 0.05)),
      accentCyanMat
    );
    core.position.y = 0.06;
    addMesh(core);
  });

  // 8. Front Smart Digital Telemetry Screen
  registerPart('pwr-led-display', [-0.25, 0.56, 0.39], [-0.25, 0.56, 0.96], (_g, addMesh) => {
    const bezel = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.76, 0.72, 0.06)),
      darkMetalMat
    );
    addMesh(bezel, true);

    const screen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.66, 0.34)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: oledTex,
          emissiveMap: oledTex,
          emissive: 0xffffff,
          emissiveIntensity: 0.45,
          roughness: 0.16,
        })
      )
    );
    screen.position.z = 0.032;
    addMesh(screen);
  });

  // 9. Side Power & Screen Control Button
  registerPart('pwr-power-button', [0.22, 0.56, 0.06], [0.74, 0.56, 0.25], (_g, addMesh) => {
    const collar = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 24)),
      aluminumMat
    );
    collar.rotation.z = Math.PI / 2;
    addMesh(collar, true);

    const buttonCap = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.07, 24)),
      accentCyanMat
    );
    buttonCap.rotation.z = Math.PI / 2;
    buttonCap.position.x = 0.015;
    addMesh(buttonCap);
  });

  // 10. Included 140W USB-C to USB-C Cable (Accessory)
  registerPart('pwr-cable', [0.85, -0.58, 0.12], [1.22, -0.45, 0.35], (_g, addMesh) => {
    const plugA = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.14, 0.26, 0.1)),
      aluminumMat
    );
    plugA.position.set(-0.22, 0.35, 0);
    addMesh(plugA, true);

    const plugB = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.14, 0.26, 0.1)),
      aluminumMat
    );
    plugB.position.set(0.22, 0.35, 0);
    addMesh(plugB, true);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.22, 0.22, 0),
      new THREE.Vector3(-0.34, -0.35, 0.08),
      new THREE.Vector3(0, -0.62, 0.14),
      new THREE.Vector3(0.34, -0.35, 0.08),
      new THREE.Vector3(0.22, 0.22, 0),
    ]);
    const braid = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(curve, 40, 0.036, 12, false)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72 }))
    );
    addMesh(braid, true);
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
