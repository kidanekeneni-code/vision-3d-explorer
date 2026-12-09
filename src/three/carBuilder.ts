import * as THREE from 'three';
import { createGenericBoardTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';

export function buildProceduralCar(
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

  const inverterTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'MODEL 3 AWD DRIVE', 'DUAL MOTOR · AUTOPILOT')
  );

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const paintMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.78,
      roughness: 0.22,
    })
  );
  const darkTrimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x10141b,
      metalness: 0.35,
      roughness: 0.62,
    })
  );
  const alloyMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x9aa6b8,
      metalness: 0.9,
      roughness: 0.22,
    })
  );
  const darkAlloyMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.85,
      roughness: 0.28,
    })
  );
  const rubberMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x111318,
      metalness: 0.08,
      roughness: 0.86,
    })
  );
  const caliperMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      metalness: 0.65,
      roughness: 0.28,
    })
  );
  const glassMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      metalness: 0.25,
      roughness: 0.06,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    })
  );
  const batteryCellMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1b2b3d,
      metalness: 0.55,
      roughness: 0.35,
    })
  );
  const orangeHvMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf97316,
      metalness: 0.3,
      roughness: 0.45,
    })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd97736,
      metalness: 0.88,
      roughness: 0.26,
    })
  );
  const headlightMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.9,
      metalness: 0.2,
      roughness: 0.12,
    })
  );
  const taillightMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.85,
      metalness: 0.2,
      roughness: 0.18,
    })
  );
  const seatMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x262f3d,
      metalness: 0.15,
      roughness: 0.72,
    })
  );
  const dashScreenMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.55,
      metalness: 0.2,
      roughness: 0.15,
    })
  );
  const inverterBoardMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: inverterTex,
      metalness: 0.4,
      roughness: 0.38,
    })
  );

  // 1. Body / Chassis (Model 3 Highland profile + lighting + interior seating)
  registerPart('car-body-chassis', [0, 0, 0], [0, 0.82, 0], (_g, addMesh) => {
    const profile = new THREE.Shape();
    profile.moveTo(-1.95, -0.22);
    profile.lineTo(1.96, -0.22);
    profile.quadraticCurveTo(2.12, -0.2, 2.12, -0.02);
    profile.quadraticCurveTo(2.05, 0.16, 1.72, 0.22);
    profile.lineTo(0.88, 0.28);
    profile.quadraticCurveTo(0.28, 0.62, -0.35, 0.6);
    profile.quadraticCurveTo(-1.12, 0.56, -1.78, 0.28);
    profile.quadraticCurveTo(-2.02, 0.24, -2.04, 0.02);
    profile.quadraticCurveTo(-2.04, -0.2, -1.95, -0.22);

    const bodyGeo = trackGeo(
      new THREE.ExtrudeGeometry(profile, {
        depth: 1.56,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.05,
        bevelSegments: 4,
        curveSegments: 16,
      })
    );
    bodyGeo.translate(0, 0, -0.78);
    addMesh(new THREE.Mesh(bodyGeo, paintMat), true);

    const under = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(4.12, 0.08, 1.64)),
      darkTrimMat
    );
    under.position.set(0.02, -0.24, 0);
    addMesh(under);

    // Side mirrors
    [-0.86, 0.86].forEach((zPos) => {
      const mirror = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.14, 0.07, 0.16)),
        paintMat
      );
      mirror.position.set(0.68, 0.31, zPos);
      addMesh(mirror);
    });

    // Sleek Matrix LED Headlights & C-shaped Taillights
    [-0.56, 0.56].forEach((zPos) => {
      const pod = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.14, 0.06, 0.34)),
        headlightMat
      );
      pod.position.set(1.94, 0.06, zPos);
      pod.rotation.y = zPos > 0 ? -0.22 : 0.22;
      addMesh(pod);

      const tail = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.08, 0.05, 0.34)),
        taillightMat
      );
      tail.position.set(-1.98, 0.12, zPos);
      addMesh(tail);
    });

    // Minimalist Cabin Seats & Center Console
    const buildSeat = (x: number, z: number) => {
      const cushion = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.42, 0.1, 0.42)),
        seatMat
      );
      cushion.position.set(x, -0.02, z);
      addMesh(cushion);

      const backrest = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.12, 0.46, 0.4)),
        seatMat
      );
      backrest.position.set(x - 0.17, 0.22, z);
      backrest.rotation.z = 0.22;
      addMesh(backrest);
    };
    buildSeat(0.12, -0.36);
    buildSeat(0.12, 0.36);
    buildSeat(-0.62, -0.36);
    buildSeat(-0.62, 0.36);
  });

  const buildWheelPair = (
    xPos: number,
    _g: THREE.Group,
    addMesh: (mesh: THREE.Mesh, addEdges?: boolean) => void
  ) => {
    const tireGeo = trackGeo(new THREE.CylinderGeometry(0.36, 0.36, 0.24, 32));
    tireGeo.rotateX(Math.PI / 2);

    const rimGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.24, 0.25, 24));
    rimGeo.rotateX(Math.PI / 2);

    const rotorGeo = trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.04, 20));
    rotorGeo.rotateX(Math.PI / 2);

    const spokeGeo = trackGeo(new THREE.BoxGeometry(0.42, 0.036, 0.03));
    const calGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.15, 0.08));

    [-0.78, 0.78].forEach((zSide) => {
      const sign = zSide > 0 ? 1 : -1;

      const tire = new THREE.Mesh(tireGeo, rubberMat);
      tire.position.set(xPos, -0.26, zSide);
      addMesh(tire, true);

      const rim = new THREE.Mesh(rimGeo, darkAlloyMat);
      rim.position.set(xPos, -0.26, zSide);
      addMesh(rim);

      const rotor = new THREE.Mesh(rotorGeo, alloyMat);
      rotor.position.set(xPos, -0.26, zSide - sign * 0.05);
      addMesh(rotor);

      const cal = new THREE.Mesh(calGeo, caliperMat);
      cal.position.set(xPos - 0.09, -0.21, zSide - sign * 0.04);
      addMesh(cal);

      for (let i = 0; i < 5; i++) {
        const spoke = new THREE.Mesh(spokeGeo, alloyMat);
        spoke.position.set(xPos, -0.26, zSide + sign * 0.12);
        spoke.rotation.z = (i * Math.PI) / 5;
        addMesh(spoke);
      }
    });

    const axle = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.04, 0.04, 1.48, 12)),
      darkAlloyMat
    );
    axle.rotation.x = Math.PI / 2;
    axle.position.set(xPos, -0.26, 0);
    addMesh(axle);
  };

  // 2. Front Wheels
  registerPart('car-front-wheels', [0, 0, 0], [0.62, -0.26, 0], (g, addMesh) => {
    buildWheelPair(1.26, g, addMesh);
  });

  // 3. Rear Wheels
  registerPart('car-rear-wheels', [0, 0, 0], [-0.62, -0.26, 0], (g, addMesh) => {
    buildWheelPair(-1.26, g, addMesh);
  });

  // 4. Underfloor Structural High-Voltage Battery Pack
  registerPart('car-battery-pack', [0, -0.22, 0], [0, -0.92, 0], (_g, addMesh) => {
    const tray = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.86, 0.1, 1.24)),
      darkAlloyMat
    );
    addMesh(tray, true);

    for (let m = 0; m < 4; m++) {
      const mod = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.38, 0.09, 1.1)),
        batteryCellMat
      );
      mod.position.set(-0.66 + m * 0.44, 0.05, 0);
      addMesh(mod);
    }

    const busbar = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.72, 0.035, 0.1)),
      orangeHvMat
    );
    busbar.position.set(0, 0.1, 0);
    addMesh(busbar);
  });

  // 5. Front Electric Motor (AWD Induction Unit)
  registerPart('car-front-motor', [1.24, -0.14, 0], [1.24, 0.16, 0], (_g, addMesh) => {
    const stator = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.16, 0.16, 0.4, 24)),
      alloyMat
    );
    stator.rotation.x = Math.PI / 2;
    addMesh(stator, true);

    [-0.21, 0.21].forEach((zOff) => {
      const coil = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.11, 0.025, 10, 20)),
        copperMat
      );
      coil.position.z = zOff;
      addMesh(coil);
    });
  });

  // 6. Rear Electric Motor & Inverter
  registerPart('car-electric-motor', [-1.24, -0.14, 0], [-1.24, 0.16, 0], (_g, addMesh) => {
    const stator = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.44, 24)),
      alloyMat
    );
    stator.rotation.x = Math.PI / 2;
    addMesh(stator, true);

    [-0.23, 0.23].forEach((zOff) => {
      const coil = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.12, 0.03, 10, 20)),
        copperMat
      );
      coil.position.z = zOff;
      addMesh(coil);
    });

    const inverter = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.38, 0.1, 0.34)),
      inverterBoardMat
    );
    inverter.position.set(0.05, 0.21, 0);
    addMesh(inverter, true);
  });

  // 7. 15.4-inch Center Touchscreen Display
  registerPart('car-touchscreen', [0.64, 0.18, 0], [0.72, 0.72, 0.48], (_g, addMesh) => {
    const bezel = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.05, 0.24, 0.4)),
      darkTrimMat
    );
    bezel.rotation.z = -0.18;
    addMesh(bezel, true);

    const screen = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.02, 0.21, 0.36)),
      dashScreenMat
    );
    screen.position.x = -0.022;
    screen.rotation.z = -0.18;
    addMesh(screen);
  });

  // 8. Panoramic All-Glass Roof & Windshield
  registerPart('car-windshield-glass', [0, 0.44, 0], [0.16, 1.32, 0], (_g, addMesh) => {
    const windshield = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.86, 0.04, 1.32)),
      glassMat
    );
    windshield.position.set(0.45, -0.02, 0);
    windshield.rotation.z = -0.44;
    addMesh(windshield, true);

    const panoRoof = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.06, 0.04, 1.26)),
      glassMat
    );
    panoRoof.position.set(-0.34, 0.15, 0);
    panoRoof.rotation.z = 0.06;
    addMesh(panoRoof);

    const rearGlass = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.68, 0.035, 1.24)),
      glassMat
    );
    rearGlass.position.set(-1.12, -0.01, 0);
    rearGlass.rotation.z = 0.38;
    addMesh(rearGlass);
  });

  // 9. Minimalist Steering Wheel (Stalkless Controls)
  registerPart('car-steering-wheel', [0.5, 0.2, -0.36], [0.42, 0.5, 1.18], (_g, addMesh) => {
    const column = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.035, 0.04, 0.32, 12)),
      darkAlloyMat
    );
    column.rotation.z = Math.PI / 2 - 0.32;
    column.position.set(0.08, -0.04, 0);
    addMesh(column);

    const rim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.15, 0.024, 12, 28)),
      darkTrimMat
    );
    rim.rotation.y = Math.PI / 2;
    rim.rotation.x = 0.22;
    rim.position.set(-0.06, 0.02, 0);
    addMesh(rim, true);

    const hub = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 18)),
      alloyMat
    );
    hub.rotation.z = Math.PI / 2;
    hub.position.set(-0.05, 0.02, 0);
    addMesh(hub);
  });

  // 10. Rear Left Charging Port (250 kW Supercharging)
  registerPart('car-charging-port', [-1.52, 0.14, -0.78], [-0.82, 0.42, -1.12], (_g, addMesh) => {
    const housing = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.2, 0.16, 0.08)),
      darkTrimMat
    );
    addMesh(housing, true);

    const socket = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.09, 18)),
      orangeHvMat
    );
    socket.rotation.x = Math.PI / 2;
    socket.position.set(0, 0, -0.02);
    addMesh(socket);

    const statusRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.068, 0.01, 8, 24)),
      headlightMat
    );
    statusRing.position.set(0, 0, -0.055);
    addMesh(statusRing);
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
