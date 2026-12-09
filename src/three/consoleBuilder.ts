import * as THREE from 'three';
import { createConsolePsuTexture, createGenericBoardTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';

export function buildProceduralConsole(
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
    createGenericBoardTexture(maxAnisotropy, 'VISION PLAY APU', '12 TFLOPS · 16GB GDDR6', '#0c1f1a')
  );
  const psuTex = trackTex(createConsolePsuTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const shellMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1a1f28,
      roughness: 0.44,
      metalness: 0.25,
    })
  );
  const trimMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x525b68,
      metalness: 0.88,
      roughness: 0.24,
      anisotropy: 0.6,
    })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc2713e,
      metalness: 0.88,
      roughness: 0.25,
    })
  );

  const cx = -0.68;

  // 1. Console Body (outer sculpted shroud + base feet + accent strip)
  registerPart('play-console-body', [cx, 0.05, 0], [0, 1.32, 0], (_g, addMesh) => {
    const topShroud = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.36, 0.2, 1.96)), shellMat);
    topShroud.position.y = 0.28;
    addMesh(topShroud, true);

    const sideWallL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 0.54, 1.96)), shellMat);
    sideWallL.position.set(-1.12, -0.02, 0);
    addMesh(sideWallL);

    const sideWallR = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 0.54, 1.96)), shellMat);
    sideWallR.position.set(1.12, -0.02, 0);
    addMesh(sideWallR);

    const accentTrim = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.38, 0.06, 0.08)), trimMat);
    accentTrim.position.set(0, 0.18, 0.96);
    addMesh(accentTrim);

    // Subtle static status indicator line
    const ledMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.75,
        roughness: 0.2,
      })
    );
    const statusStrip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.65, 0.025, 0.02)), ledMat);
    statusStrip.position.set(0, 0.2, 1.0);
    addMesh(statusStrip);
  });

  // 2. Motherboard / GPU
  registerPart('play-motherboard', [cx, -0.02, 0], [0, -0.08, 0], (_g, addMesh) => {
    const pcbMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: moboTex,
        roughness: 0.48,
        metalness: 0.3,
      })
    );
    const pcb = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.96, 0.04, 1.62)), pcbMat);
    addMesh(pcb, true);

    // Custom 12-TFLOP APU Die (Liquid-Metal finish)
    const apuMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.96, roughness: 0.12 })
    );
    const apu = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.46, 0.045, 0.46)), apuMat);
    apu.position.set(0.1, 0.04, -0.05);
    addMesh(apu, true);

    // Surrounding GDDR6 chips
    const memMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x11151b, roughness: 0.4, metalness: 0.25 })
    );
    const offsets: [number, number][] = [
      [-0.25, -0.25],
      [0.1, -0.38],
      [0.45, -0.25],
      [0.45, 0.15],
      [0.1, 0.28],
      [-0.25, 0.15],
    ];
    offsets.forEach(([ox, oz]) => {
      const chip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.03, 0.14)), memMat);
      chip.position.set(ox, 0.032, oz);
      addMesh(chip);
    });
  });

  // 3. Cooling Fan & Vapor Chamber
  registerPart('play-cooling-fan', [cx - 0.12, 0.12, -0.15], [-0.32, 0.72, -0.32], (_g, addMesh) => {
    const blower = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.56, 0.56, 0.16, 36)),
      trimMat
    );
    blower.position.set(-0.28, 0, 0);
    addMesh(blower, true);

    const hub = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.18, 24)),
      shellMat
    );
    hub.position.set(-0.28, 0.01, 0);
    addMesh(hub);

    // Copper heatsink fin stack
    const fins = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.68, 0.18, 0.78)), copperMat);
    fins.position.set(0.48, -0.01, 0.05);
    addMesh(fins, true);
  });

  // 4. SSD Storage (1TB NVMe)
  registerPart('play-ssd', [cx + 0.55, 0.06, 0.48], [0.32, 0.55, 0.45], (_g, addMesh) => {
    const hs = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.68, 0.055, 0.24)), trimMat);
    addMesh(hs, true);
  });

  // 5. Power Supply (350W GaN PSU)
  registerPart('play-psu', [cx, -0.24, -0.2], [-0.28, -0.92, 0], (_g, addMesh) => {
    const psuMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: psuTex,
        roughness: 0.42,
        metalness: 0.3,
      })
    );
    const brick = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.82, 0.22, 0.78)), psuMat);
    addMesh(brick, true);
  });

  // 6. Disc Drive (4K Ultra-HD Slot Load)
  registerPart('play-disc-drive', [cx - 0.18, -0.18, 0.48], [-0.82, -0.28, 0.68], (_g, addMesh) => {
    const cage = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.48, 0.16, 0.76)), trimMat);
    addMesh(cage, true);

    const slot = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.18, 0.03, 0.04)), shellMat);
    slot.position.set(0, 0.01, 0.38);
    addMesh(slot);
  });

  // =========================================================================
  // WIRELESS CONTROLLER (positioned cleanly beside console)
  // =========================================================================
  const ctrlX = 1.62;
  const ctrlY = -0.16;
  const ctrlZ = 0.55;
  const ctrlTiltX = 0.38;

  // 7. Controller Body
  registerPart(
    'play-controller-body',
    [ctrlX, ctrlY, ctrlZ],
    [0, -0.32, 0],
    (_g, addMesh) => {
      const centerDeck = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.96, 0.22, 0.64)),
        shellMat
      );
      centerDeck.rotation.x = ctrlTiltX;
      addMesh(centerDeck, true);

      // Left & right ergonomic grips
      [-0.54, 0.54].forEach((gx) => {
        const gripGeo = trackGeo(new THREE.CapsuleGeometry(0.14, 0.52, 8, 18));
        gripGeo.rotateX(Math.PI / 2 + 0.42);
        gripGeo.rotateZ(gx > 0 ? -0.22 : 0.22);
        const grip = new THREE.Mesh(gripGeo, shellMat);
        grip.position.set(gx, -0.14, 0.24);
        addMesh(grip, true);
      });

      // Touchpad center plate
      const touchPlate = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.42, 0.03, 0.26)),
        trimMat
      );
      touchPlate.rotation.x = ctrlTiltX;
      touchPlate.position.set(0, 0.13, -0.05);
      addMesh(touchPlate);
    }
  );

  // 8. Joysticks (Twin Hall-Effect Thumbsticks)
  registerPart('play-joysticks', [ctrlX, ctrlY + 0.14, ctrlZ + 0.18], [0, 0.58, 0.35], (_g, addMesh) => {
    const capMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x0f1218, roughness: 0.72, metalness: 0.15 })
    );
    [-0.24, 0.24].forEach((jx) => {
      const shaft = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.05, 0.06, 0.12, 20)),
        trimMat
      );
      shaft.rotation.x = ctrlTiltX;
      shaft.position.set(jx, 0, 0);
      addMesh(shaft);

      const cap = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.12, 0.1, 0.045, 24)),
        capMat
      );
      cap.rotation.x = ctrlTiltX;
      cap.position.set(jx, 0.055, 0.025);
      addMesh(cap, true);
    });
  });

  // 9. Buttons (D-Pad + 4 Face Action Switches)
  registerPart('play-buttons', [ctrlX, ctrlY + 0.16, ctrlZ - 0.04], [0, 0.46, 0.48], (_g, addMesh) => {
    const btnMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        roughness: 0.3,
        metalness: 0.35,
      })
    );
    // D-pad cross on left
    const dpadH = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.04, 0.08)), trimMat);
    dpadH.rotation.x = ctrlTiltX;
    dpadH.position.set(-0.38, 0, 0);
    addMesh(dpadH, true);

    const dpadV = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.04, 0.24)), trimMat);
    dpadV.rotation.x = ctrlTiltX;
    dpadV.position.set(-0.38, 0, 0);
    addMesh(dpadV);

    // 4 Face Buttons on right
    const faceOffsets: [number, number][] = [
      [0.38, -0.11],
      [0.38, 0.11],
      [0.27, 0],
      [0.49, 0],
    ];
    faceOffsets.forEach(([bx, bz]) => {
      const btn = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.048, 0.048, 0.042, 20)),
        btnMat
      );
      btn.rotation.x = ctrlTiltX;
      btn.position.set(bx, 0, bz);
      addMesh(btn, true);
    });
  });

  // 10. Triggers (L1/R1 Bumpers & Adaptive L2/R2 Triggers)
  registerPart('play-triggers', [ctrlX, ctrlY + 0.04, ctrlZ - 0.34], [0, 0.52, -0.58], (_g, addMesh) => {
    [-0.38, 0.38].forEach((tx) => {
      const bumper = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.26, 0.06, 0.12)), trimMat);
      bumper.rotation.x = ctrlTiltX;
      bumper.position.set(tx, 0.06, 0);
      addMesh(bumper, true);

      const trigger = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.22, 0.12, 0.16)),
        shellMat
      );
      trigger.rotation.x = ctrlTiltX - 0.45;
      trigger.position.set(tx, -0.04, -0.05);
      addMesh(trigger, true);
    });
  });

  return {
    root,
    layerList,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}
