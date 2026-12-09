import * as THREE from 'three';
import { createConsolePsuTexture, createGenericBoardTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';
import { createMonitorScreenTexture } from './moreTextures';

export function buildProceduralMonitor(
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

  const screenTex = trackTex(createMonitorScreenTexture(maxAnisotropy));
  const scalerTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'DELL U2723QE HUB', '4K IPS BLACK · 90W USB-C HUB')
  );
  const psuTex = trackTex(createConsolePsuTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const aluminumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x9aa4b2,
      metalness: 0.88,
      roughness: 0.24,
      anisotropy: 0.6,
    })
  );
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x11151d,
      roughness: 0.38,
      metalness: 0.55,
    })
  );
  const steelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.88,
      roughness: 0.26,
    })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc27a48,
      metalness: 0.82,
      roughness: 0.3,
    })
  );

  // 1. 27-inch 4K IPS Black Display Panel (+Z front)
  registerPart('mon-display-panel', [0, 0.42, 0.08], [0, 0.16, 1.38], (_g, addMesh) => {
    const bezelFrame = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(4.56, 2.6, 0.06)),
      darkMetalMat
    );
    addMesh(bezelFrame, true);

    const activePanel = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(4.42, 2.48)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: screenTex,
          emissiveMap: screenTex,
          emissive: 0xffffff,
          emissiveIntensity: 0.34,
          roughness: 0.22,
          metalness: 0.05,
        })
      )
    );
    activePanel.position.z = 0.032;
    addMesh(activePanel);
  });

  // 2. Ergonomic Silver Stand Column & Flat Aluminum Base Plate
  registerPart('mon-stand', [0, -0.35, -0.44], [0, -0.35, -1.78], (_g, addMesh) => {
    const column = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.42, 2.15, 0.12)),
      aluminumMat
    );
    column.rotation.x = -0.06;
    addMesh(column, true);

    const hingeArm = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.46, 0.26, 0.34)),
      aluminumMat
    );
    hingeArm.position.set(0, 0.78, 0.18);
    addMesh(hingeArm, true);

    const cableSlot = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.14, 0.36, 0.14)),
      darkMetalMat
    );
    cableSlot.position.set(0, -0.52, 0);
    addMesh(cableSlot);

    const footPlate = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.75, 0.06, 1.05)),
      aluminumMat
    );
    footPlate.position.set(0, -1.09, 0.3);
    addMesh(footPlate, true);
  });

  // 3. Dell Platinum Silver Back Cover (No Speakers!)
  registerPart('mon-back-cover', [0, 0.42, -0.14], [0, 0.12, -1.16], (_g, addMesh) => {
    const rearShell = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(4.5, 2.54, 0.1)),
      aluminumMat
    );
    addMesh(rearShell, true);

    const rearCenterBulge = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.6, 1.55, 0.09)),
      aluminumMat
    );
    rearCenterBulge.position.z = -0.06;
    addMesh(rearCenterBulge, true);

    const ventBar = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.3, 0.06, 0.04)),
      darkMetalMat
    );
    ventBar.position.set(0, 0.74, -0.1);
    addMesh(ventBar);
  });

  // 4. 4K Scaler & Built-In USB-C / RJ45 Hub Board
  registerPart('mon-scaler-board', [-0.62, 0.38, -0.02], [-0.58, 0.18, -0.44], (_g, addMesh) => {
    const board = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.42, 0.92, 0.045)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: scalerTex,
          roughness: 0.38,
          metalness: 0.25,
        })
      )
    );
    addMesh(board, true);

    for (let i = -3; i <= 3; i++) {
      const fin = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.035, 0.44, 0.06)),
        darkMetalMat
      );
      fin.position.set(i * 0.075, 0.06, -0.045);
      addMesh(fin);
    }
  });

  // 5. Internal Switching Power Supply
  registerPart('mon-psu', [0.92, 0.38, -0.03], [0.76, 0.18, -0.44], (_g, addMesh) => {
    const psuBoard = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.22, 0.88, 0.085)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: psuTex,
          roughness: 0.4,
          metalness: 0.25,
        })
      )
    );
    addMesh(psuBoard, true);

    const transformer = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.34, 0.34, 0.14)),
      copperMat
    );
    transformer.position.set(-0.22, 0.08, -0.05);
    addMesh(transformer);
  });

  // 6. USB-C Hub Port Bank (90W PD Upstream + USB-A 10Gbps + RJ45)
  registerPart('mon-ports', [-0.42, -0.22, -0.18], [-0.48, -0.36, -0.84], (_g, addMesh) => {
    const hubBlock = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.86, 0.18, 0.16)),
      darkMetalMat
    );
    addMesh(hubBlock, true);

    const usbcUp = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.16, 0.07, 0.06)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.25 }))
    );
    usbcUp.position.set(-0.26, 0, -0.08);
    addMesh(usbcUp);

    const rj45 = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.2, 0.12, 0.07)),
      steelMat
    );
    rj45.position.set(0.24, 0, -0.08);
    addMesh(rj45, true);
  });

  // 7. DisplayPort 1.4 In + DisplayPort Out (MST Daisy Chain)
  registerPart('mon-displayport', [0.35, -0.22, -0.18], [0.35, -0.36, -0.84], (_g, addMesh) => {
    const dpBlock = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.52, 0.18, 0.16)),
      darkMetalMat
    );
    addMesh(dpBlock, true);

    [-0.12, 0.12].forEach((x) => {
      const dpPort = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.16, 0.08, 0.06)),
        steelMat
      );
      dpPort.position.set(x, 0, -0.08);
      addMesh(dpPort);
    });
  });

  // 8. HDMI 2.0 Input & Audio Line-Out Jack
  registerPart('mon-hdmi-port', [0.88, -0.22, -0.18], [0.92, -0.36, -0.84], (_g, addMesh) => {
    const hdmiBlock = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.42, 0.18, 0.16)),
      darkMetalMat
    );
    addMesh(hdmiBlock, true);

    const hdmiPort = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.16, 0.075, 0.06)),
      steelMat
    );
    hdmiPort.position.set(-0.08, 0, -0.08);
    addMesh(hdmiPort);

    const audioJack = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.035, 0.035, 0.06, 14)),
      copperMat
    );
    audioJack.rotation.x = Math.PI / 2;
    audioJack.position.set(0.12, 0, -0.08);
    addMesh(audioJack);
  });

  // 9. Rear 5-Way OSD Joystick Control
  registerPart('mon-controls', [1.85, -0.58, -0.16], [0.85, -0.44, -0.86], (_g, addMesh) => {
    const plate = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.24, 0.26, 0.05)),
      darkMetalMat
    );
    addMesh(plate, true);

    const stick = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.042, 0.052, 0.12, 18)),
      aluminumMat
    );
    stick.rotation.x = Math.PI / 2;
    stick.position.z = -0.065;
    addMesh(stick, true);
  });

  // 10. 100×100mm Steel VESA Mount Plate
  registerPart('mon-vesa-mount', [0, 0.42, -0.25], [0, 0.24, -1.62], (_g, addMesh) => {
    const plate = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.76, 0.76, 0.05)),
      steelMat
    );
    addMesh(plate, true);

    [
      [-0.28, 0.28],
      [0.28, 0.28],
      [-0.28, -0.28],
      [0.28, -0.28],
    ].forEach(([bx, by]) => {
      const bolt = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.032, 0.032, 0.08, 12)),
        darkMetalMat
      );
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(bx, by, -0.03);
      addMesh(bolt);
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
