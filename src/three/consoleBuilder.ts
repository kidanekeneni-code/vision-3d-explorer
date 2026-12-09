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
    createGenericBoardTexture(maxAnisotropy, 'PS5 AMD ZEN 2', 'RDNA 2 10.28 TFLOPS · 16GB', '#141129')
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
        color: 0x8b5cf6,
        emissive: 0x8b5cf6,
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

  // 3. Cooling Fan
  registerPart('play-cooling-fan', [cx - 0.35, 0.14, -0.15], [-0.45, 0.72, -0.28], (_g, addMesh) => {
    const blower = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.56, 0.56, 0.16, 36)),
      trimMat
    );
    addMesh(blower, true);

    const hub = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.18, 24)),
      shellMat
    );
    hub.position.set(0, 0.01, 0);
    addMesh(hub);
  });

  // 4. Heatsink (Copper Fin Stack)
  registerPart('play-heatsink', [cx + 0.38, 0.11, -0.1], [0.42, 0.65, -0.35], (_g, addMesh) => {
    const fins = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.68, 0.18, 0.78)), copperMat);
    addMesh(fins, true);

    const pipe = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.76, 0.04, 0.12)), trimMat);
    pipe.position.y = -0.09;
    addMesh(pipe);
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

  // 8. Front USB Ports (USB-C & USB-A SuperSpeed)
  registerPart('play-usb-ports', [cx + 0.35, -0.02, 0.86], [0.35, 0.25, 0.72], (_g, addMesh) => {
    const shield = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.48, 0.14, 0.18)), trimMat);
    addMesh(shield, true);

    const portHole = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.16, 0.05, 0.06)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x05070a, roughness: 0.7 }))
    );
    portHole.position.set(-0.1, 0, 0.08);
    addMesh(portHole);

    const usbcHole = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.1, 0.035, 0.06)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.3 }))
    );
    usbcHole.position.set(0.12, 0, 0.08);
    addMesh(usbcHole);
  });

  // 9. Rear HDMI 2.1 Port
  registerPart('play-hdmi-port', [cx - 0.15, -0.01, -0.84], [-0.25, 0.25, -0.78], (_g, addMesh) => {
    const housing = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.1, 0.18)), trimMat);
    addMesh(housing, true);

    const goldContacts = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.035, 0.06)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0xe2b84c, metalness: 0.94, roughness: 0.2 }))
    );
    goldContacts.position.set(0, 0, -0.075);
    addMesh(goldContacts);
  });

  // =========================================================================
  // 10. DUALSENSE WIRELESS CONTROLLER (Complete Assembly)
  // =========================================================================
  const ctrlX = 1.62;
  const ctrlY = -0.16;
  const ctrlZ = 0.55;
  const ctrlTiltX = 0.38;

  registerPart(
    'play-controller-body',
    [ctrlX, ctrlY, ctrlZ],
    [0.25, 0.25, 0.32],
    (_g, addMesh) => {
      const centerDeck = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.96, 0.22, 0.64)),
        shellMat
      );
      centerDeck.rotation.x = ctrlTiltX;
      addMesh(centerDeck, true);

      [-0.54, 0.54].forEach((gx) => {
        const gripGeo = trackGeo(new THREE.CapsuleGeometry(0.14, 0.52, 8, 18));
        gripGeo.rotateX(Math.PI / 2 + 0.42);
        gripGeo.rotateZ(gx > 0 ? -0.22 : 0.22);
        const grip = new THREE.Mesh(gripGeo, shellMat);
        grip.position.set(gx, -0.14, 0.24);
        addMesh(grip, true);
      });

      const touchPlate = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.42, 0.03, 0.26)),
        trimMat
      );
      touchPlate.rotation.x = ctrlTiltX;
      touchPlate.position.set(0, 0.13, -0.05);
      addMesh(touchPlate);

      // Joysticks
      const capMat = trackMat(
        new THREE.MeshStandardMaterial({ color: 0x0f1218, roughness: 0.72, metalness: 0.15 })
      );
      [-0.24, 0.24].forEach((jx) => {
        const shaft = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.05, 0.06, 0.12, 20)),
          trimMat
        );
        shaft.rotation.x = ctrlTiltX;
        shaft.position.set(jx, 0.14, 0.18);
        addMesh(shaft);

        const cap = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.12, 0.1, 0.045, 24)),
          capMat
        );
        cap.rotation.x = ctrlTiltX;
        cap.position.set(jx, 0.195, 0.205);
        addMesh(cap);
      });

      // D-pad & 4 Face Buttons
      const btnMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x8b5cf6,
          roughness: 0.3,
          metalness: 0.35,
        })
      );
      const dpadH = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.04, 0.08)), trimMat);
      dpadH.rotation.x = ctrlTiltX;
      dpadH.position.set(-0.38, 0.16, -0.04);
      addMesh(dpadH);

      const dpadV = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.04, 0.24)), trimMat);
      dpadV.rotation.x = ctrlTiltX;
      dpadV.position.set(-0.38, 0.16, -0.04);
      addMesh(dpadV);

      const faceOffsets: [number, number][] = [
        [0.38, -0.15],
        [0.38, 0.07],
        [0.27, -0.04],
        [0.49, -0.04],
      ];
      faceOffsets.forEach(([bx, bz]) => {
        const btn = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.048, 0.048, 0.042, 20)),
          btnMat
        );
        btn.rotation.x = ctrlTiltX;
        btn.position.set(bx, 0.16, bz);
        addMesh(btn);
      });

      // Bumpers & Adaptive Triggers
      [-0.38, 0.38].forEach((tx) => {
        const bumper = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.26, 0.06, 0.12)), trimMat);
        bumper.rotation.x = ctrlTiltX;
        bumper.position.set(tx, 0.1, -0.34);
        addMesh(bumper);

        const trigger = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.22, 0.12, 0.16)),
          shellMat
        );
        trigger.rotation.x = ctrlTiltX - 0.45;
        trigger.position.set(tx, 0.0, -0.39);
        addMesh(trigger);
      });
    }
  );

  return {
    root,
    layerList,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}
