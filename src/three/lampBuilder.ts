import * as THREE from 'three';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';

export function buildProceduralLamp(
  _maxAnisotropy: number,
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

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const aluminumMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2a3342,
      metalness: 0.84,
      roughness: 0.28,
    })
  );
  const brightSteelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xa6b3c4,
      metalness: 0.92,
      roughness: 0.2,
    })
  );
  const darkMatteMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x11151d,
      metalness: 0.25,
      roughness: 0.72,
    })
  );
  const ledEmissiveMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfff7e6,
      emissive: 0xfde68a,
      emissiveIntensity: 1.05,
      metalness: 0.1,
      roughness: 0.2,
    })
  );
  const diffuserMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0xfef3c7,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.62,
      roughness: 0.32,
      depthWrite: false,
    })
  );
  const mcpcbMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.35,
      roughness: 0.4,
    })
  );
  const cyanAccentMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.65,
      metalness: 0.4,
      roughness: 0.25,
    })
  );

  // 1. Lamp Base (Weighted aluminum cylinder + non-slip pad)
  registerPart('lamp-base', [0, -0.92, 0], [0, -0.58, 0], (_g, addMesh) => {
    const disc = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.68, 0.72, 0.14, 42)),
      aluminumMat
    );
    addMesh(disc, true);

    const rubberFoot = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.71, 0.71, 0.03, 42)),
      darkMatteMat
    );
    rubberFoot.position.y = -0.075;
    addMesh(rubberFoot);

    const chamferRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.67, 0.015, 10, 42)),
      brightSteelMat
    );
    chamferRing.rotation.x = Math.PI / 2;
    chamferRing.position.y = 0.068;
    addMesh(chamferRing);
  });

  // 2. Lamp Arm (Dual articulated aluminum struts)
  registerPart('lamp-arm', [0, 0, 0], [-0.68, 0.28, 0], (_g, addMesh) => {
    // Lower twin-bar riser
    [-0.045, 0.045].forEach((zOff) => {
      const lowerStrut = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.065, 1.15, 0.032)),
        aluminumMat
      );
      lowerStrut.position.set(-0.36, -0.28, zOff);
      lowerStrut.rotation.z = 0.24;
      addMesh(lowerStrut, true);
    });

    // Upper forward boom
    const upperBoom = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.12, 0.055, 0.075)),
      aluminumMat
    );
    upperBoom.position.set(0.02, 0.62, 0);
    upperBoom.rotation.z = 0.54;
    addMesh(upperBoom, true);
  });

  // 3. Lamp Head (Finned aluminum LED chassis)
  registerPart('lamp-head', [0.58, 0.92, 0], [0.55, 0.85, 0], (_g, addMesh) => {
    const body = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.92, 0.075, 0.24)),
      aluminumMat
    );
    addMesh(body, true);

    for (let i = -5; i <= 5; i++) {
      const fin = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.035, 0.025, 0.2)),
        brightSteelMat
      );
      fin.position.set(i * 0.072, 0.046, 0);
      addMesh(fin);
    }
  });

  // 4. LED Bulb / Panel (MCPCB + dual-CCT emitters)
  registerPart('lamp-led-panel', [0.58, 0.86, 0], [0.78, 0.34, 0], (_g, addMesh) => {
    const board = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.84, 0.018, 0.18)),
      mcpcbMat
    );
    addMesh(board, true);

    for (let r = -1; r <= 1; r += 2) {
      for (let c = -5; c <= 5; c++) {
        const die = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.04, 0.012, 0.035)),
          ledEmissiveMat
        );
        die.position.set(c * 0.07, -0.012, r * 0.042);
        addMesh(die);
      }
    }
  });

  // 5. Power Switch (Illuminated tactile base button)
  registerPart('lamp-power-switch', [-0.26, -0.83, 0.34], [-0.32, -0.65, 0.82], (_g, addMesh) => {
    const bezel = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.078, 0.082, 0.03, 24)),
      brightSteelMat
    );
    addMesh(bezel, true);

    const cap = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.062, 0.062, 0.036, 24)),
      darkMatteMat
    );
    cap.position.y = 0.012;
    addMesh(cap);

    const ring = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.064, 0.008, 8, 24)),
      cyanAccentMat
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.025;
    addMesh(ring);
  });

  // 6. Power Cable (Braided 24V cord)
  registerPart('lamp-power-cable', [0, -0.94, 0], [-1.05, -0.42, -0.45], (_g, addMesh) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.68, 0, -0.06),
      new THREE.Vector3(-0.98, -0.03, -0.22),
      new THREE.Vector3(-1.26, -0.04, 0.08),
      new THREE.Vector3(-1.52, -0.04, -0.18),
    ]);
    const cord = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(curve, 32, 0.024, 10, false)),
      darkMatteMat
    );
    addMesh(cord, true);

    const grommet = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.042, 0.042, 0.08, 12)),
      brightSteelMat
    );
    grommet.rotation.z = Math.PI / 2;
    grommet.position.set(-0.68, 0, -0.06);
    addMesh(grommet);
  });

  // 7. Shade (Micro-prismatic diffuser + glare baffle cowl)
  registerPart('lamp-shade', [0.58, 0.8, 0], [0.95, -0.16, 0], (_g, addMesh) => {
    const diffuser = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.86, 0.025, 0.2)),
      diffuserMat
    );
    addMesh(diffuser, true);

    [-0.115, 0.115].forEach((zOff) => {
      const baffle = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.9, 0.058, 0.02)),
        darkMatteMat
      );
      baffle.position.set(0, -0.01, zOff);
      addMesh(baffle);
    });
  });

  // 8. Hinge / Joint (3 machined stainless friction clutches)
  registerPart('lamp-hinge', [0, 0, 0], [-0.25, 0.68, -0.82], (_g, addMesh) => {
    const buildJoint = (x: number, y: number, w: number) => {
      const barrel = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.055, 0.055, w, 20)),
        brightSteelMat
      );
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(x, y, 0);
      addMesh(barrel, true);

      [-w / 2 - 0.01, w / 2 + 0.01].forEach((zEnd) => {
        const cap = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.036, 0.036, 0.018, 14)),
          aluminumMat
        );
        cap.rotation.x = Math.PI / 2;
        cap.position.set(x, y, zEnd);
        addMesh(cap);
      });
    };

    buildJoint(-0.48, -0.8, 0.16);
    buildJoint(-0.24, 0.3, 0.14);
    buildJoint(0.24, 0.88, 0.14);
  });

  // 9. USB Charging Port
  registerPart('lamp-usb-port', [0.44, -0.92, 0.5], [0.68, -0.64, 0.72], (_g, addMesh) => {
    const housing = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.14, 0.065, 0.12)),
      brightSteelMat
    );
    housing.rotation.y = 0.75;
    addMesh(housing, true);

    const cavity = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.1, 0.03, 0.06)),
      darkMatteMat
    );
    cavity.rotation.y = 0.75;
    cavity.position.set(0.02, 0, 0.02);
    addMesh(cavity);

    const tongue = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.08, 0.01, 0.04)),
      cyanAccentMat
    );
    tongue.rotation.y = 0.75;
    tongue.position.set(0.02, 0, 0.02);
    addMesh(tongue);
  });

  // 10. Dimmer Control (Knurled rotary encoder dial)
  registerPart('lamp-dimmer', [0.22, -0.82, 0.28], [0.32, -0.22, 0.92], (_g, addMesh) => {
    const knob = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.115, 0.125, 0.09, 32)),
      brightSteelMat
    );
    addMesh(knob, true);

    const topCap = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.105, 0.105, 0.015, 32)),
      aluminumMat
    );
    topCap.position.y = 0.048;
    addMesh(topCap);

    const indicator = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.016, 0.016, 0.05)),
      cyanAccentMat
    );
    indicator.position.set(0, 0.056, 0.055);
    addMesh(indicator);
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
