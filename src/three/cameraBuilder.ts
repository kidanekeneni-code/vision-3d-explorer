import * as THREE from 'three';
import { createGenericBoardTexture, createLaptopBatteryTexture } from './extraTextures';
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
  const processorTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'SONY BIONZ XR', '33MP EXMOR R · CFEXPRESS A')
  );

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const magBodyMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x181c23,
      roughness: 0.52,
      metalness: 0.44,
    })
  );
  const leatherGripMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x101318,
      roughness: 0.85,
      metalness: 0.08,
    })
  );
  const brushedSilverMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x8f98a6,
      metalness: 0.92,
      roughness: 0.22,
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
  const sonyOrangeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xea580c,
      roughness: 0.35,
      metalness: 0.35,
    })
  );
  const goldMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xeab308,
      metalness: 0.92,
      roughness: 0.2,
    })
  );

  // 1. Sony E-Mount Bayonet Flange
  registerPart('cam-lens', [0.22, -0.08, 0.52], [0, 0, 1.35], (_g, addMesh) => {
    const outerFlange = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.68, 0.68, 0.12, 36)),
      brushedSilverMat
    );
    outerFlange.rotation.x = Math.PI / 2;
    addMesh(outerFlange, true);

    const innerThroat = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.54, 0.54, 0.14, 32)),
      magBodyMat
    );
    innerThroat.rotation.x = Math.PI / 2;
    addMesh(innerThroat);

    // Signature Sony Alpha cinnabar orange mount ring
    const orangeRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.66, 0.022, 10, 40)),
      sonyOrangeMat
    );
    orangeRing.position.z = -0.04;
    addMesh(orangeRing);

    // Gold E-mount electronic pogo contacts along bottom inner lip
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI * 0.72 + (i / 7) * Math.PI * 0.44;
      const pin = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.032, 0.042, 0.04)),
        goldMat
      );
      pin.position.set(Math.cos(a) * 0.52, Math.sin(a) * 0.52, 0.04);
      addMesh(pin);
    }
  });

  // 2. 33MP Exmor R Full-Frame Sensor + 5-Axis IBIS
  registerPart('cam-sensor', [0.22, -0.08, 0.3], [0, 0, 0.78], (_g, addMesh) => {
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

  // 3. BIONZ XR Image Processor PCB
  registerPart('cam-processor', [0.22, -0.1, -0.16], [0, -0.1, -0.68], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.42, 0.96, 0.055)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: processorTex,
          roughness: 0.46,
          metalness: 0.28,
        })
      )
    );
    addMesh(pcb, true);

    const bionzDie = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.42, 0.42, 0.045)),
      brushedSilverMat
    );
    bionzDie.position.set(-0.18, 0.05, 0.045);
    addMesh(bionzDie, true);
  });

  // 4. Body / Magnesium Chassis & Deep Grip
  registerPart('cam-body-grip', [0, -0.08, 0], [0, 0, 0], (_g, addMesh) => {
    const mainChassis = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.68, 1.64, 0.86)),
      magBodyMat
    );
    addMesh(mainChassis, true);

    const topPlate = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.68, 0.14, 0.86)),
      magBodyMat
    );
    topPlate.position.y = 0.87;
    addMesh(topPlate, true);

    // Deep sculpted Alpha A7 IV grip
    const grip = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.4, 0.42, 1.58, 22)),
      leatherGripMat
    );
    grip.position.set(-1.12, -0.02, 0.36);
    addMesh(grip, true);

    // Exposure / mode dials molded into top plate
    const modeDial = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.22, 0.23, 0.14, 24)),
      magBodyMat
    );
    modeDial.position.set(-0.58, 0.98, -0.14);
    addMesh(modeDial, true);
  });

  // 5. Shutter Release Button & Front Control Dial
  registerPart('cam-shutter-button', [-1.06, 0.88, 0.28], [-0.42, 0.72, 0.35], (_g, addMesh) => {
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

    const movieRecBtn = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 20)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 }))
    );
    movieRecBtn.position.set(0.28, 0.04, -0.12);
    addMesh(movieRecBtn);
  });

  // 6. Multi-Interface Hot Shoe
  registerPart('cam-hot-shoe', [0.22, 1.24, 0.06], [0, 1.08, 0.2], (_g, addMesh) => {
    const shoeBase = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.46, 0.08, 0.44)),
      brushedSilverMat
    );
    addMesh(shoeBase, true);

    [-0.19, 0.19].forEach((rx) => {
      const rail = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.06, 0.07, 0.44)),
        brushedSilverMat
      );
      rail.position.set(rx, 0.06, 0);
      addMesh(rail, true);
    });

    const miContacts = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.24, 0.03, 0.08)),
      goldMat
    );
    miContacts.position.set(0, 0.045, 0.16);
    addMesh(miContacts);
  });

  // 7. 3.68M-Dot OLED Viewfinder (EVF Hump)
  registerPart('cam-viewfinder', [0.22, 1.0, -0.14], [0, 0.82, -0.45], (_g, addMesh) => {
    const evfHump = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.84, 0.42, 0.78)),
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

  // 8. 3-inch Vari-Angle Touch LCD
  registerPart('cam-display-screen', [0.22, -0.1, -0.5], [0.15, -0.1, -1.35], (_g, addMesh) => {
    const frame = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.72, 1.14, 0.08)),
      magBodyMat
    );
    addMesh(frame, true);

    const lcd = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.58, 1.02)),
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

  // 9. NP-FZ100 Battery Pack
  registerPart('cam-battery', [-1.05, -0.35, -0.04], [-0.4, -1.08, 0], (_g, addMesh) => {
    const pack = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.44, 0.84, 0.52)),
      trackMat(
        new THREE.MeshStandardMaterial({ map: batteryTex, roughness: 0.48, metalness: 0.22 })
      )
    );
    addMesh(pack, true);
  });

  // 10. Dual CFexpress Type A / SD Card Slot
  registerPart('cam-sd-slot', [-1.38, -0.05, -0.12], [-0.95, 0, -0.2], (_g, addMesh) => {
    const door = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.08, 0.72, 0.42)),
      leatherGripMat
    );
    addMesh(door, true);

    const sdCard = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.3, 0.42, 0.045)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.2 }))
    );
    sdCard.position.set(0.14, 0.1, 0.08);
    addMesh(sdCard, true);

    const cfeCard = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.28, 0.36, 0.045)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.32, metalness: 0.4 }))
    );
    cfeCard.position.set(0.14, -0.16, -0.06);
    addMesh(cfeCard, true);
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
