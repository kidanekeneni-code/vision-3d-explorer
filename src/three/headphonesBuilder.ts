import * as THREE from 'three';
import { createGenericBoardTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';

export function buildProceduralHeadphones(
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

  const btBoardTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'SONY WH-1000XM5', 'BT 5.2 · V1 + QN1 ANC', '#141129')
  );

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const alumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x525b68,
      metalness: 0.88,
      roughness: 0.26,
      anisotropy: 0.7,
    })
  );
  const darkShellMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e242e,
      metalness: 0.45,
      roughness: 0.42,
    })
  );
  const cushionMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x171a21,
      metalness: 0.05,
      roughness: 0.85,
    })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc87d44,
      metalness: 0.88,
      roughness: 0.24,
    })
  );

  // 1. Headband
  registerPart('sound-headband', [0, 0.65, 0], [0, 1.05, 0], (_g, addMesh) => {
    // Upper spring-steel arch
    const archGeo = trackGeo(new THREE.TorusGeometry(1.18, 0.075, 16, 48, Math.PI));
    const arch = new THREE.Mesh(archGeo, alumMat);
    addMesh(arch, true);

    // Suspended acoustic knit cushion band
    const knitGeo = trackGeo(new THREE.TorusGeometry(1.06, 0.055, 14, 48, Math.PI * 0.84));
    const knit = new THREE.Mesh(knitGeo, cushionMat);
    knit.rotation.z = Math.PI * 0.08;
    addMesh(knit);

    // Telescopic stainless stems + yokes down to cups
    [-1.18, 1.18].forEach((sx) => {
      const stem = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.042, 0.042, 0.65, 18)),
        alumMat
      );
      stem.position.set(sx, -0.32, 0);
      addMesh(stem);

      const yoke = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.36, 0.14)), darkShellMat);
      yoke.position.set(sx, -0.72, 0);
      addMesh(yoke);
    });
  });

  // Helper for cup shell + attached cushion orientation
  const makeCupAssembly = (side: -1 | 1, addMesh: (m: THREE.Mesh, edges?: boolean) => void) => {
    const shellGeo = trackGeo(new THREE.CylinderGeometry(0.62, 0.52, 0.34, 36));
    shellGeo.rotateZ(side * (Math.PI / 2));
    const shell = new THREE.Mesh(shellGeo, alumMat);
    addMesh(shell, true);

    const trimGeo = trackGeo(new THREE.TorusGeometry(0.55, 0.03, 12, 36));
    trimGeo.rotateY(Math.PI / 2);
    const trim = new THREE.Mesh(trimGeo, darkShellMat);
    trim.position.x = side * 0.14;
    addMesh(trim);

    const padGeo = trackGeo(new THREE.TorusGeometry(0.46, 0.17, 20, 40));
    padGeo.rotateY(Math.PI / 2);
    const pad = new THREE.Mesh(padGeo, cushionMat);
    pad.position.x = -side * 0.34;
    addMesh(pad, true);
  };

  // 2. Left Earcup & Cushion
  registerPart('sound-left-cup', [-1.18, -0.38, 0], [-1.15, 0, 0], (_g, addMesh) => {
    makeCupAssembly(-1, addMesh);
  });

  // 3. Right Earcup & Touch Panel
  registerPart('sound-right-cup', [1.18, -0.38, 0], [1.15, 0, 0], (_g, addMesh) => {
    makeCupAssembly(1, addMesh);
  });

  // 4 & 5. Left & Right 30mm Audio Drivers
  const magMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.92, roughness: 0.2 })
  );
  const diaphragmMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x8b5cf6,
      metalness: 0.65,
      roughness: 0.25,
      clearcoat: 0.6,
    })
  );

  const buildSingleDriver = (side: -1 | 1, addMesh: (m: THREE.Mesh, edges?: boolean) => void) => {
    const baffleGeo = trackGeo(new THREE.CylinderGeometry(0.48, 0.48, 0.04, 32));
    baffleGeo.rotateZ(Math.PI / 2);
    const baffle = new THREE.Mesh(baffleGeo, darkShellMat);
    addMesh(baffle, true);

    const magnetGeo = trackGeo(new THREE.CylinderGeometry(0.28, 0.28, 0.09, 28));
    magnetGeo.rotateZ(Math.PI / 2);
    const magnet = new THREE.Mesh(magnetGeo, magMat);
    magnet.position.x = side * 0.04;
    addMesh(magnet);

    const coilGeo = trackGeo(new THREE.TorusGeometry(0.2, 0.025, 12, 28));
    coilGeo.rotateY(Math.PI / 2);
    const coil = new THREE.Mesh(coilGeo, copperMat);
    coil.position.x = -side * 0.02;
    addMesh(coil);

    const coneGeo = trackGeo(new THREE.CylinderGeometry(0.32, 0.22, 0.04, 28));
    coneGeo.rotateZ(side * (Math.PI / 2));
    const cone = new THREE.Mesh(coneGeo, diaphragmMat);
    cone.position.x = -side * 0.04;
    addMesh(cone);
  };

  registerPart('sound-left-driver', [-0.99, -0.38, 0], [-0.55, 0, 0.35], (_g, addMesh) => {
    buildSingleDriver(-1, addMesh);
  });

  registerPart('sound-right-driver', [0.99, -0.38, 0], [0.55, 0, 0.35], (_g, addMesh) => {
    buildSingleDriver(1, addMesh);
  });

  // 7. Battery (850 mAh Li-Po inside left cup)
  registerPart('sound-battery', [-1.1, -0.38, 0], [-0.78, 0.35, -0.45], (_g, addMesh) => {
    const cellMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x242c38, metalness: 0.55, roughness: 0.35 })
    );
    const cell = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.09, 0.56, 0.42)), cellMat);
    addMesh(cell, true);

    const flex = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.03, 0.14, 0.08)), copperMat);
    flex.position.set(0.04, 0.28, 0);
    addMesh(flex);
  });

  // 8. Bluetooth Module (DSP + ANC board inside right cup)
  registerPart('sound-bluetooth', [1.1, -0.38, 0], [0.78, 0.35, -0.45], (_g, addMesh) => {
    const pcbMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: btBoardTex,
        roughness: 0.45,
        metalness: 0.35,
      })
    );
    const pcb = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.58, 0.46)), pcbMat);
    addMesh(pcb, true);

    const rfShield = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.04, 0.26, 0.26)),
      alumMat
    );
    rfShield.position.set(-0.04, 0.06, 0);
    addMesh(rfShield);
  });

  // 9. Microphone Array
  registerPart('sound-microphone', [0, -0.78, 0.36], [0, -0.75, 0.62], (_g, addMesh) => {
    const micMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.22 })
    );
    [-1.12, 1.12].forEach((mx) => {
      const capsuleGeo = trackGeo(new THREE.CylinderGeometry(0.048, 0.048, 0.1, 18));
      capsuleGeo.rotateX(Math.PI / 2);
      const capsule = new THREE.Mesh(capsuleGeo, micMat);
      capsule.position.set(mx, 0, 0);
      addMesh(capsule, true);
    });
  });

  // 10. USB-C Port & Digital Crown Controls (right cup rim)
  registerPart('sound-usb-controls', [1.24, -0.75, -0.22], [0.95, -0.75, -0.28], (_g, addMesh) => {
    const crownGeo = trackGeo(new THREE.CylinderGeometry(0.085, 0.085, 0.08, 24));
    crownGeo.rotateZ(Math.PI / 2);
    const crown = new THREE.Mesh(crownGeo, alumMat);
    crown.position.set(0.04, 0.65, -0.15);
    addMesh(crown, true);

    const ancBtn = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.14, 0.08)), darkShellMat);
    ancBtn.position.set(0.03, 0.42, -0.24);
    addMesh(ancBtn);

    const usbShell = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.07, 0.18)), alumMat);
    usbShell.position.set(-0.06, -0.16, 0.12);
    addMesh(usbShell, true);
  });

  // 10. Carrying Case (Included Accessory)
  registerPart('sound-carrying-case', [0, -0.18, -1.65], [0, -0.22, -1.15], (_g, addMesh) => {
    const fabricMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x1e222b, roughness: 0.85, metalness: 0.08 })
    );
    const caseGeo = trackGeo(new THREE.CylinderGeometry(1.18, 1.18, 0.48, 36));
    caseGeo.rotateX(Math.PI / 2);
    caseGeo.scale(1.0, 1.18, 1.0);
    const shell = new THREE.Mesh(caseGeo, fabricMat);
    addMesh(shell, true);

    const zipRingGeo = trackGeo(new THREE.TorusGeometry(1.16, 0.032, 12, 42));
    zipRingGeo.scale(1.0, 1.18, 1.0);
    const zipRing = new THREE.Mesh(zipRingGeo, alumMat);
    addMesh(zipRing);
  });

  return {
    root,
    layerList,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}
