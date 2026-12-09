import * as THREE from 'three';
import { createGenericBoardTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';

export function buildProceduralLamp(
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

  const driverTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'HUE E27 DRIVER', '230V AC · CONSTANT CURRENT')
  );

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const frostedGlassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      emissive: 0xa78bfa,
      emissiveIntensity: 0.25,
      transparent: true,
      opacity: 0.56,
      roughness: 0.28,
      depthWrite: false,
    })
  );
  const diffuserMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xfbbf24,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.64,
      roughness: 0.38,
      depthWrite: false,
    })
  );
  const whiteBodyMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.12,
      roughness: 0.32,
    })
  );
  const aluminumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x9aa6b8,
      metalness: 0.88,
      roughness: 0.24,
    })
  );
  const nickelThreadMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.92,
      roughness: 0.2,
    })
  );
  const brassContactMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xeab308,
      metalness: 0.9,
      roughness: 0.22,
    })
  );
  const darkInsulatorMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x11151d,
      roughness: 0.65,
      metalness: 0.1,
    })
  );
  const rgbLedMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfff7e6,
      emissive: 0xfde047,
      emissiveIntensity: 1.0,
      roughness: 0.2,
    })
  );
  const cyanLedMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.85,
      roughness: 0.2,
    })
  );

  // Philips Hue White and Color Ambiance E27 smart bulb centered at X = -0.35, plus Hue Bridge at X = +1.05

  // 1. Frosted A60 Outer Bulb Dome
  registerPart('lamp-bulb-glass', [-0.35, 0.52, 0], [-0.35, 1.24, 0], (_g, addMesh) => {
    const dome = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.66, 36, 28, 0, Math.PI * 2, 0, Math.PI * 0.68)),
      frostedGlassMat
    );
    addMesh(dome, true);
  });

  // 2. Internal Optical Mixing Diffuser Dome
  registerPart('lamp-shade', [-0.35, 0.44, 0], [-0.35, 0.92, 0.45], (_g, addMesh) => {
    const innerOptic = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.46, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.58)),
      diffuserMat
    );
    addMesh(innerOptic, true);
  });

  // 3. RGB + Dual-CCT LED Array MCPCB
  registerPart('lamp-led-panel', [-0.35, 0.2, 0], [-0.35, 0.62, 0], (_g, addMesh) => {
    const board = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.44, 0.44, 0.04, 32)),
      whiteBodyMat
    );
    addMesh(board, true);

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const emitter = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.08, 0.025, 0.08)),
        i % 2 === 0 ? rgbLedMat : cyanLedMat
      );
      emitter.position.set(Math.cos(a) * 0.24, 0.032, Math.sin(a) * 0.24);
      addMesh(emitter);
    }
  });

  // 4. Precision Color-Mixing Controller Chip
  registerPart('lamp-color-chip', [-0.35, 0.16, 0], [-0.88, 0.34, 0.32], (_g, addMesh) => {
    const ic = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.16, 0.045, 0.16)),
      darkInsulatorMat
    );
    addMesh(ic, true);

    const leadFrame = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.2, 0.02, 0.2)),
      brassContactMat
    );
    leadFrame.position.y = -0.01;
    addMesh(leadFrame);
  });

  // 5. Zigbee & Bluetooth LE Dual Wireless Module
  registerPart('lamp-wireless-module', [-0.35, -0.04, 0.12], [-0.95, 0.04, 0.48], (_g, addMesh) => {
    const rfBoard = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.32, 0.28, 0.04)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x0f2738, roughness: 0.4 }))
    );
    addMesh(rfBoard, true);

    const ant = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.24, 0.06, 0.02)),
      brassContactMat
    );
    ant.position.y = 0.16;
    addMesh(ant);
  });

  // 6. Constant-Current AC/DC Power Driver Board
  registerPart('lamp-driver-board', [-0.35, -0.24, -0.04], [0.22, -0.18, 0.35], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.38, 0.42, 0.05)),
      trackMat(new THREE.MeshStandardMaterial({ map: driverTex, roughness: 0.45, metalness: 0.25 }))
    );
    addMesh(pcb, true);

    const capacitor = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.24, 16)),
      darkInsulatorMat
    );
    capacitor.position.set(-0.08, 0.02, 0.1);
    addMesh(capacitor, true);
  });

  // 7. Thermal Aluminum & Polycarbonate Heatsink Collar
  registerPart('lamp-head', [-0.35, -0.16, 0], [-0.35, -0.16, -0.68], (_g, addMesh) => {
    const collar = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.56, 0.34, 0.56, 36)),
      whiteBodyMat
    );
    addMesh(collar, true);

    const silverRing = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.58, 0.56, 0.08, 36)),
      aluminumMat
    );
    silverRing.position.y = 0.28;
    addMesh(silverRing, true);
  });

  // 8. E27 Edison Screw Threaded Base
  registerPart('lamp-base', [-0.35, -0.66, 0], [-0.35, -0.82, 0], (_g, addMesh) => {
    const cylinder = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.28, 0.27, 0.42, 32)),
      nickelThreadMat
    );
    addMesh(cylinder, true);

    for (let t = -2; t <= 2; t++) {
      const thread = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.285, 0.022, 10, 32)),
        nickelThreadMat
      );
      thread.rotation.x = Math.PI / 2;
      thread.position.y = t * 0.068;
      addMesh(thread);
    }
  });

  // 9. Bottom AC Power Eyelet Contact & Insulator
  registerPart('lamp-power-contacts', [-0.35, -0.94, 0], [-0.35, -1.32, 0], (_g, addMesh) => {
    const insulator = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.25, 0.14, 0.12, 24)),
      darkInsulatorMat
    );
    addMesh(insulator, true);

    const solderEyelet = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.11, 0.09, 0.06, 20)),
      brassContactMat
    );
    solderEyelet.position.y = -0.07;
    addMesh(solderEyelet, true);
  });

  // 10. Optional Philips Hue Bridge Accessory (separate white square hub)
  registerPart('lamp-hue-bridge', [1.18, -0.35, 0], [1.45, -0.35, 0.35], (_g, addMesh) => {
    const body = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.98, 0.22, 0.98)),
      whiteBodyMat
    );
    addMesh(body, true);

    const centerButton = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.22, 0.22, 0.03, 28)),
      whiteBodyMat
    );
    centerButton.position.y = 0.12;
    addMesh(centerButton);

    const statusRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.22, 0.018, 10, 32)),
      cyanLedMat
    );
    statusRing.rotation.x = Math.PI / 2;
    statusRing.position.y = 0.125;
    addMesh(statusRing);

    const ethernetPort = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.22, 0.12, 0.08)),
      darkInsulatorMat
    );
    ethernetPort.position.set(0, -0.02, -0.49);
    addMesh(ethernetPort);
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
