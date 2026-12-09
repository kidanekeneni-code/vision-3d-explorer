import * as THREE from 'three';
import { createLaptopBatteryTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';
import { createCameraScreenTexture } from './moreTextures';

export function buildProceduralCamera(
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

  const lcdTex = trackTex(createCameraScreenTexture(maxAnisotropy));
  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const magBodyMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1a1f27,
      roughness: 0.52,
      metalness: 0.42,
    })
  );
  const leatherGripMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x11151b,
      roughness: 0.84,
      metalness: 0.08,
    })
  );
  const brushedSilverMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x7c8594,
      metalness: 0.9,
      roughness: 0.24,
      anisotropy: 0.65,
    })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc87442,
      metalness: 0.88,
      roughness: 0.24,
    })
  );

  // 1. Lens (50mm f/1.4 Prime)
  registerPart('cam-lens', [0.22, -0.08, 0.85], [0, 0, 1.55], (_g, addMesh) => {
    const mountRing = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.68, 0.68, 0.14, 36)),
      brushedSilverMat
    );
    mountRing.rotation.x = Math.PI / 2;
    mountRing.position.z = -0.32;
    addMesh(mountRing, true);

    const barrel = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.7, 0.68, 0.72, 36)),
      magBodyMat
    );
    barrel.rotation.x = Math.PI / 2;
    barrel.position.z = 0.08;
    addMesh(barrel, true);

    const focusRing = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.73, 0.73, 0.28, 36)),
      leatherGripMat
    );
    focusRing.rotation.x = Math.PI / 2;
    focusRing.position.z = 0.18;
    addMesh(focusRing);

    const cinemaRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.71, 0.018, 10, 36)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.25, metalness: 0.5 }))
    );
    cinemaRing.position.z = 0.36;
    addMesh(cinemaRing);

    const frontGlass = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.54, 0.54, 0.05, 32)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x0b1628,
          roughness: 0.05,
          metalness: 0.4,
          clearcoat: 1,
          clearcoatRoughness: 0.04,
        })
      )
    );
    frontGlass.rotation.x = Math.PI / 2;
    frontGlass.position.z = 0.44;
    addMesh(frontGlass);
  });

  // 2. Image Sensor (45MP Full-Frame IBIS)
  registerPart('cam-sensor', [0.22, -0.08, 0.36], [0, 0, 0.72], (_g, addMesh) => {
    const ibisFrame = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.95, 0.74, 0.08)),
      copperMat
    );
    addMesh(ibisFrame, true);

    const cmosDie = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.68, 0.46, 0.05)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x10b981,
          metalness: 0.85,
          roughness: 0.08,
          iridescence: 1,
          iridescenceIOR: 1.5,
          clearcoat: 1,
        })
      )
    );
    cmosDie.position.z = 0.05;
    addMesh(cmosDie, true);
  });

  // 3. Grip / Body (Magnesium Alloy Unibody)
  registerPart('cam-body-grip', [0, -0.08, 0], [0, 0, 0], (_g, addMesh) => {
    const mainChassis = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.72, 1.66, 0.88)),
      magBodyMat
    );
    addMesh(mainChassis, true);

    const topDeck = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.72, 0.16, 0.88)),
      brushedSilverMat
    );
    topDeck.position.y = 0.88;
    addMesh(topDeck, true);

    // Sculpted photographer's right-hand grip (left side when facing +Z lens)
    const grip = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.38, 0.4, 1.58, 20)),
      leatherGripMat
    );
    grip.position.set(-1.12, -0.02, 0.34);
    addMesh(grip, true);
  });

  // 4. Shutter Button
  registerPart('cam-shutter-button', [-1.06, 0.9, 0.24], [-0.35, 0.72, 0.25], (_g, addMesh) => {
    const collar = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.17, 0.18, 0.08, 24)),
      magBodyMat
    );
    addMesh(collar, true);

    const releaseBtn = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.12, 0.12, 0.12, 24)),
      brushedSilverMat
    );
    releaseBtn.position.y = 0.05;
    addMesh(releaseBtn, true);
  });

  // 5. Mode Dial
  registerPart('cam-mode-dial', [-0.62, 0.92, -0.14], [-0.15, 0.85, -0.1], (_g, addMesh) => {
    const dial = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.24, 0.25, 0.14, 28)),
      magBodyMat
    );
    addMesh(dial, true);

    const cap = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 24)),
      brushedSilverMat
    );
    cap.position.y = 0.075;
    addMesh(cap);
  });

  // 6. Viewfinder (EVF Hump)
  registerPart('cam-viewfinder', [0.22, 1.0, -0.14], [0, 0.85, -0.45], (_g, addMesh) => {
    const evfHump = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.86, 0.42, 0.78)),
      magBodyMat
    );
    addMesh(evfHump, true);

    const eyecup = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.24, 0.26, 0.22, 24)),
      leatherGripMat
    );
    eyecup.rotation.x = Math.PI / 2;
    eyecup.position.set(0, -0.02, -0.44);
    addMesh(eyecup, true);
  });

  // 7. Flash & Hot Shoe
  registerPart('cam-flash', [0.22, 1.26, 0.14], [0, 1.15, 0.42], (_g, addMesh) => {
    const flashHead = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.68, 0.22, 0.34)),
      magBodyMat
    );
    addMesh(flashHead, true);

    const xenonWindow = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.54, 0.14)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xe0f2fe,
          emissive: 0xbae6fd,
          emissiveIntensity: 0.45,
          roughness: 0.15,
        })
      )
    );
    xenonWindow.position.z = 0.175;
    addMesh(xenonWindow);

    const hotShoe = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.42, 0.04, 0.36)),
      brushedSilverMat
    );
    hotShoe.position.set(0, -0.13, -0.12);
    addMesh(hotShoe);
  });

  // 8. Display Screen (Rear Vari-Angle LCD)
  registerPart('cam-display-screen', [0.22, -0.1, -0.5], [0.15, -0.1, -1.35], (_g, addMesh) => {
    const frame = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.76, 1.18, 0.08)),
      magBodyMat
    );
    addMesh(frame, true);

    const lcd = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.62, 1.06)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: lcdTex,
          emissive: 0xffffff,
          emissiveMap: lcdTex,
          emissiveIntensity: 0.46,
          roughness: 0.18,
        })
      )
    );
    lcd.rotation.y = Math.PI;
    lcd.position.z = -0.045;
    addMesh(lcd);
  });

  // 9. Battery
  registerPart('cam-battery', [-1.05, -0.35, -0.04], [-0.4, -1.08, 0], (_g, addMesh) => {
    const pack = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.44, 0.84, 0.52)),
      trackMat(
        new THREE.MeshStandardMaterial({ map: batteryTex, roughness: 0.48, metalness: 0.22 })
      )
    );
    addMesh(pack, true);
  });

  // 10. Memory Card Slot
  registerPart('cam-sd-slot', [-1.4, -0.05, -0.12], [-0.95, 0, -0.2], (_g, addMesh) => {
    const door = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.08, 0.72, 0.42)),
      leatherGripMat
    );
    addMesh(door, true);

    const card = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.32, 0.46, 0.045)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.2 }))
    );
    card.position.set(0.14, 0, 0.08);
    addMesh(card, true);
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
