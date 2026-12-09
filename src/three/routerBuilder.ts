import * as THREE from 'three';
import { createConsolePsuTexture, createGenericBoardTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';
import { createRouterStatusBarTexture } from './moreTextures';

export function buildProceduralRouter(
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

  const moboTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'ARCHER BE550 BE9300', 'TRI-BAND WI-FI 7 · 5X 2.5G')
  );
  const psuTex = trackTex(createConsolePsuTexture(maxAnisotropy));
  const ledBarTex = trackTex(createRouterStatusBarTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const shellMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x161a22,
      roughness: 0.48,
      metalness: 0.24,
    })
  );
  const glossAccentMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x0b0e14,
      roughness: 0.16,
      metalness: 0.2,
      clearcoat: 0.85,
    })
  );
  const aluminumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x737d8f,
      metalness: 0.9,
      roughness: 0.24,
      anisotropy: 0.6,
    })
  );
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x10141c,
      roughness: 0.36,
      metalness: 0.55,
    })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc87442,
      metalness: 0.88,
      roughness: 0.24,
    })
  );

  // 1. Archer BE550 Upright Wedge Enclosure
  registerPart('air-body', [0, 0.12, 0], [0, 0, 1.1], (_g, addMesh) => {
    const outerWedge = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.92, 2.38, 1.88)),
      shellMat
    );
    outerWedge.rotation.x = -0.05;
    addMesh(outerWedge, true);

    const frontTrim = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.28, 2.34, 0.08)),
      glossAccentMat
    );
    frontTrim.position.set(0, 0, 0.94);
    frontTrim.rotation.x = -0.05;
    addMesh(frontTrim, true);

    const baseFoot = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.06, 0.08, 1.98)),
      darkMetalMat
    );
    baseFoot.position.set(0, -1.2, 0.02);
    addMesh(baseFoot, true);
  });

  // 2. 6 Internal High-Gain Wi-Fi 7 Antenna Blades
  registerPart('air-antennas', [0, 0.68, 0.1], [0, 1.18, 0.1], (_g, addMesh) => {
    const offsets: [number, number, number][] = [
      [-0.28, -0.52, 0.14],
      [0.28, -0.52, -0.14],
      [-0.28, 0.02, 0.1],
      [0.28, 0.02, -0.1],
      [-0.24, 0.56, 0.08],
      [0.24, 0.56, -0.08],
    ];
    offsets.forEach(([ax, az, tiltZ]) => {
      const pcbBlade = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.05, 0.72, 0.24)),
        copperMat
      );
      pcbBlade.position.set(ax, 0, az);
      pcbBlade.rotation.z = tiltZ;
      addMesh(pcbBlade, true);
    });
  });

  // 3. Main Logic Board & Network Processor
  registerPart('air-motherboard', [0, -0.04, 0.04], [-0.95, 0.02, 0.04], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.06, 1.75, 1.48)),
      trackMat(new THREE.MeshStandardMaterial({ map: moboTex, roughness: 0.48, metalness: 0.3 }))
    );
    addMesh(pcb, true);

    const heatsink = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.14, 0.88, 0.72)),
      aluminumMat
    );
    heatsink.position.set(-0.08, -0.1, 0.12);
    addMesh(heatsink, true);
  });

  // 4. Tri-Band Wi-Fi 7 Radio Front-End (2.4 / 5 / 6 GHz)
  registerPart('air-wifi-radio', [0.16, 0.18, 0.18], [0.92, 0.24, 0.25], (_g, addMesh) => {
    [-0.45, 0, 0.45].forEach((rz) => {
      const rfCan = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.1, 0.54, 0.36)),
        aluminumMat
      );
      rfCan.position.z = rz;
      addMesh(rfCan, true);
    });
  });

  // 5. 5× 2.5GbE WAN/LAN + USB 3.0 Port Array
  registerPart('air-ethernet-ports', [0, -0.45, -0.84], [0, -0.45, -1.32], (_g, addMesh) => {
    for (let i = 0; i < 5; i++) {
      const isWan = i === 0;
      const cage = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.24, 0.22, 0.26)),
        isWan
          ? trackMat(
              new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.7, roughness: 0.28 })
            )
          : aluminumMat
      );
      cage.position.set(0, -0.48 + i * 0.26, 0);
      addMesh(cage, true);
    }

    const usbPort = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.12, 0.24, 0.22)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.3 }))
    );
    usbPort.position.set(0, 0.84, 0);
    addMesh(usbPort, true);
  });

  // 6. Power Delivery Stage & DC Input
  registerPart('air-psu', [0, -0.92, -0.42], [0.68, -0.95, -0.78], (_g, addMesh) => {
    const board = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.38, 0.36, 0.54)),
      trackMat(new THREE.MeshStandardMaterial({ map: psuTex, roughness: 0.46, metalness: 0.25 }))
    );
    addMesh(board, true);

    const dcJack = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.18, 16)),
      darkMetalMat
    );
    dcJack.rotation.x = Math.PI / 2;
    dcJack.position.set(0, -0.05, -0.32);
    addMesh(dcJack);
  });

  // 7. Slim Vertical Front LED Status Bar
  registerPart('air-led-indicators', [0, 0.16, 0.99], [0, 0.16, 1.38], (_g, addMesh) => {
    const lightBar = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.08, 1.48, 0.05)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: ledBarTex,
          emissive: 0xffffff,
          emissiveMap: ledBarTex,
          emissiveIntensity: 0.55,
          roughness: 0.2,
        })
      )
    );
    lightBar.rotation.x = -0.05;
    addMesh(lightBar, true);
  });

  // 8. Top & Side Cooling Louvers
  registerPart('air-cooling-vents', [0, 1.32, 0], [0, 1.56, 0], (_g, addMesh) => {
    for (let i = -4; i <= 4; i++) {
      const fin = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.76, 0.06, 0.06)),
        darkMetalMat
      );
      fin.position.set(0, 0, i * 0.16);
      addMesh(fin, true);
    }
  });

  // 9. Rear WPS / Wi-Fi / LED / Reset Buttons
  registerPart('air-reset-button', [0.22, -0.78, -0.88], [0.48, -0.78, -1.25], (_g, addMesh) => {
    const plate = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.56, 0.08)),
      darkMetalMat
    );
    addMesh(plate, true);

    [0.16, 0, -0.16].forEach((by, idx) => {
      const btn = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.045, 0.045, 0.09, 14)),
        idx === 0
          ? trackMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3 }))
          : aluminumMat
      );
      btn.rotation.x = Math.PI / 2;
      btn.position.set(0, by, -0.04);
      addMesh(btn);
    });
  });

  // 10. Rear Keyhole Wall-Mount Slots
  registerPart('air-wall-mount', [-0.28, 0.25, -0.96], [-0.48, 0.25, -1.42], (_g, addMesh) => {
    const mountPlate = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.38, 1.24, 0.05)),
      aluminumMat
    );
    addMesh(mountPlate, true);

    [-0.36, 0.36].forEach((ky) => {
      const slot = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.065, 0.065, 0.06, 16)),
        darkMetalMat
      );
      slot.rotation.x = Math.PI / 2;
      slot.position.set(0, ky, -0.01);
      addMesh(slot);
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
