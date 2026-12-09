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
    createGenericBoardTexture(maxAnisotropy, 'VISION AIR BE12000', 'QUAD 2.2GHZ · 1GB DDR4')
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
      color: 0x1a1f28,
      roughness: 0.46,
      metalness: 0.28,
    })
  );
  const aluminumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x6c7687,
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

  const buildAntennaBlade = (
    tiltZ: number,
    addMesh: (mesh: THREE.Mesh, addEdges?: boolean) => void
  ) => {
    const knuckle = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.16, 18)),
      aluminumMat
    );
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.y = -0.78;
    addMesh(knuckle, true);

    const blade = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 1.56, 0.09)),
      shellMat
    );
    blade.rotation.z = tiltZ;
    addMesh(blade, true);

    const accentStripe = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.04, 0.95, 0.095)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.28 }))
    );
    accentStripe.rotation.z = tiltZ;
    accentStripe.position.y = 0.1;
    addMesh(accentStripe);
  };

  // 1. Router Body
  registerPart('air-body', [0, 0, 0], [0, -0.82, 0], (_g, addMesh) => {
    const topLid = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.15, 0.12, 1.85)),
      shellMat
    );
    topLid.position.y = 0.24;
    addMesh(topLid, true);

    const lowerBase = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.15, 0.1, 1.85)),
      shellMat
    );
    lowerBase.position.y = -0.24;
    addMesh(lowerBase, true);

    const frontTrim = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.15, 0.38, 0.08)),
      aluminumMat
    );
    frontTrim.position.set(0, 0, 0.9);
    addMesh(frontTrim);
  });

  // 2–4. Three External Antennas
  registerPart('air-antenna-1', [-1.14, 0.92, -0.78], [-0.55, 0.95, -0.38], (_g, addMesh) => {
    buildAntennaBlade(0.22, addMesh);
  });
  registerPart('air-antenna-2', [0, 0.96, -0.82], [0, 1.05, -0.38], (_g, addMesh) => {
    buildAntennaBlade(0, addMesh);
  });
  registerPart('air-antenna-3', [1.14, 0.92, -0.78], [0.55, 0.95, -0.38], (_g, addMesh) => {
    buildAntennaBlade(-0.22, addMesh);
  });

  // 5. Motherboard / Processor
  registerPart('air-motherboard', [0, 0.02, 0.06], [0, 0.45, 0.15], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.72, 0.05, 1.48)),
      trackMat(new THREE.MeshStandardMaterial({ map: moboTex, roughness: 0.48, metalness: 0.3 }))
    );
    addMesh(pcb, true);

    const heatsink = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.15, 0.14, 0.72)),
      darkMetalMat
    );
    heatsink.position.set(-0.25, 0.09, 0.2);
    addMesh(heatsink, true);
  });

  // 6. Wi-Fi Radio Module
  registerPart('air-wifi-radio', [0, 0.14, -0.34], [0, 0.95, 0.35], (_g, addMesh) => {
    [-0.78, 0, 0.78].forEach((rx) => {
      const rfCan = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.64, 0.1, 0.44)),
        aluminumMat
      );
      rfCan.position.x = rx;
      addMesh(rfCan, true);
    });
  });

  // 7. Ethernet Ports (1× 10GbE WAN + 4× 2.5GbE LAN)
  registerPart('air-ethernet-ports', [-0.28, -0.02, -0.78], [-0.28, -0.15, -1.08], (_g, addMesh) => {
    for (let i = 0; i < 5; i++) {
      const isWan = i === 0;
      const cage = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.26, 0.22, 0.3)),
        isWan
          ? trackMat(new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.7, roughness: 0.28 }))
          : aluminumMat
      );
      cage.position.x = -0.68 + i * 0.34;
      addMesh(cage, true);
    }
  });

  // 8. Power Supply (48W Low-Ripple DC Stage)
  registerPart('air-psu', [1.02, -0.02, -0.58], [0.85, -0.15, -0.68], (_g, addMesh) => {
    const board = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.54, 0.08, 0.54)),
      trackMat(new THREE.MeshStandardMaterial({ map: psuTex, roughness: 0.46, metalness: 0.25 }))
    );
    addMesh(board, true);

    const dcJack = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.18, 16)),
      darkMetalMat
    );
    dcJack.rotation.x = Math.PI / 2;
    dcJack.position.set(0.14, 0.05, -0.26);
    addMesh(dcJack);
  });

  // 9. LED Indicators
  registerPart('air-led-indicators', [0, -0.02, 0.96], [0, 0.1, 1.18], (_g, addMesh) => {
    const lightBar = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.85, 0.14, 0.06)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: ledBarTex,
          emissive: 0xffffff,
          emissiveMap: ledBarTex,
          emissiveIntensity: 0.5,
          roughness: 0.2,
        })
      )
    );
    addMesh(lightBar, true);
  });

  // 10. Power Button & WPS Control Tab
  registerPart('air-power-button', [0.72, 0.04, -0.88], [0.68, 0.16, -1.08], (_g, addMesh) => {
    const powerRocker = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.14, 0.1)),
      aluminumMat
    );
    addMesh(powerRocker, true);

    const wpsBtn = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 16)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3 }))
    );
    wpsBtn.rotation.x = Math.PI / 2;
    wpsBtn.position.x = -0.22;
    addMesh(wpsBtn, true);
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
