import * as THREE from 'three';
import { createConsolePsuTexture, createGenericBoardTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';
import { createTvRemoteTexture, createTvScreenTexture } from './moreTextures';

export function buildProceduralTv(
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

  const tvScreenTex = trackTex(createTvScreenTexture(maxAnisotropy));
  const pqBoardTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'LG ALPHA 9 GEN8', '4K 144HZ · WEBOS 25 · HDMI 2.1')
  );
  const psuTex = trackTex(createConsolePsuTexture(maxAnisotropy));
  const remoteTex = trackTex(createTvRemoteTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const aluminumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x5c6675,
      metalness: 0.88,
      roughness: 0.25,
      anisotropy: 0.6,
    })
  );
  const matteBackMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x181d26,
      roughness: 0.56,
      metalness: 0.2,
    })
  );
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x10141b,
      roughness: 0.42,
      metalness: 0.5,
    })
  );

  // 1. 65" Display Panel
  registerPart('view-display-panel', [0, 0.25, 0.08], [0, 0.2, 1.4], (_g, addMesh) => {
    const frame = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(4.56, 2.6, 0.055)),
      aluminumMat
    );
    addMesh(frame, true);

    const oledScreen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(4.46, 2.5)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: tvScreenTex,
          emissive: 0xffffff,
          emissiveMap: tvScreenTex,
          emissiveIntensity: 0.44,
          roughness: 0.14,
        })
      )
    );
    oledScreen.position.z = 0.03;
    addMesh(oledScreen);
  });

  // 2. Motherboard / Processor
  registerPart('view-motherboard', [-0.62, -0.15, -0.05], [-0.42, -0.05, -0.35], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.12, 0.72, 0.04)),
      trackMat(new THREE.MeshStandardMaterial({ map: pqBoardTex, roughness: 0.48, metalness: 0.28 }))
    );
    addMesh(pcb, true);

    const heatsink = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.42, 0.42, 0.05)),
      aluminumMat
    );
    heatsink.position.set(0.1, 0, -0.035);
    addMesh(heatsink, true);
  });

  // 3. Power Supply
  registerPart('view-power-supply', [0.68, -0.15, -0.05], [0.42, -0.05, -0.35], (_g, addMesh) => {
    const board = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.12, 0.72, 0.045)),
      trackMat(new THREE.MeshStandardMaterial({ map: psuTex, roughness: 0.48, metalness: 0.25 }))
    );
    addMesh(board, true);

    const transformer = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.28, 0.28, 0.11)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.4, metalness: 0.2 }))
    );
    transformer.position.set(0.2, 0.06, -0.06);
    addMesh(transformer);
  });

  // 4. Speakers
  registerPart('view-speakers', [0, -0.78, -0.04], [0, -0.58, -0.15], (_g, addMesh) => {
    const bar = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.2, 0.24, 0.12)),
      darkMetalMat
    );
    addMesh(bar, true);

    const driverMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.6, roughness: 0.32 })
    );
    [-1.25, -0.45, 0.45, 1.25].forEach((px) => {
      const cone = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.085, 0.085, 0.13, 20)),
        driverMat
      );
      cone.rotation.x = Math.PI / 2;
      cone.position.set(px, 0, 0);
      addMesh(cone);
    });
  });

  // 5. Wi-Fi / Bluetooth Module
  registerPart('view-wifi-bt', [-1.42, 0.32, -0.06], [-0.82, 0.22, -0.45], (_g, addMesh) => {
    const shield = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.36, 0.28, 0.04)),
      aluminumMat
    );
    addMesh(shield, true);

    const antL = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.22, 0.05, 0.015)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3 }))
    );
    antL.position.set(-0.26, 0.06, 0);
    addMesh(antL);
  });

  // 6. HDMI / USB Ports
  registerPart('view-hdmi-usb', [-1.64, -0.18, -0.07], [-0.95, -0.1, -0.48], (_g, addMesh) => {
    const hub = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.24, 0.72, 0.08)),
      darkMetalMat
    );
    addMesh(hub, true);

    for (let i = 0; i < 4; i++) {
      const port = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.08, 0.1, 0.05)),
        aluminumMat
      );
      port.position.set(-0.1, 0.22 - i * 0.15, 0);
      addMesh(port);
    }
  });

  // 7. Back Cover
  registerPart('view-back-cover', [0, 0.1, -0.15], [0, 0.05, -1.1], (_g, addMesh) => {
    const upperSheet = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(4.5, 2.54, 0.025)),
      matteBackMat
    );
    upperSheet.position.set(0, 0.15, 0.02);
    addMesh(upperSheet, true);

    const electronicsBelly = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.45, 1.32, 0.12)),
      matteBackMat
    );
    electronicsBelly.position.set(0, -0.35, -0.04);
    addMesh(electronicsBelly, true);
  });

  // 8. Wall Mount (VESA 300x300)
  registerPart('view-wall-mount', [0, 0.2, -0.25], [0, 0.15, -1.72], (_g, addMesh) => {
    const crossBar = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.75, 0.18, 0.055)),
      aluminumMat
    );
    addMesh(crossBar, true);

    [-0.65, 0.65].forEach((px) => {
      const rail = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.14, 1.25, 0.06)),
        darkMetalMat
      );
      rail.position.set(px, -0.05, -0.03);
      addMesh(rail, true);
    });
  });

  // 9. Stand / Feet
  registerPart('view-stand-feet', [0, -1.24, 0], [0, -0.85, 0.25], (_g, addMesh) => {
    [-1.48, 1.48].forEach((px) => {
      const neck = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.14, 0.42, 0.16)),
        aluminumMat
      );
      neck.position.set(px, 0.14, -0.04);
      addMesh(neck, true);

      const foot = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.16, 0.07, 0.96)),
        aluminumMat
      );
      foot.position.set(px, -0.06, 0.02);
      addMesh(foot, true);
    });
  });

  // 10. Remote Control
  registerPart('view-remote', [2.58, -0.94, 0.85], [0.45, -0.2, 0.65], (_g, addMesh) => {
    const body = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.32, 0.08, 1.02)),
      aluminumMat
    );
    body.rotation.y = -0.32;
    addMesh(body, true);

    const face = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.28, 0.96)),
      trackMat(new THREE.MeshStandardMaterial({ map: remoteTex, roughness: 0.35, metalness: 0.18 }))
    );
    face.rotation.x = -Math.PI / 2;
    face.rotation.z = -0.32;
    face.position.y = 0.045;
    addMesh(face);
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
