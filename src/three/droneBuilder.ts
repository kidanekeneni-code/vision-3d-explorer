import * as THREE from 'three';
import { createGenericBoardTexture, createLaptopBatteryTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';

export function buildProceduralDrone(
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

  const fcTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'DJI MINI 4 PRO', 'SUB-249G · O4 20KM · 4K60')
  );
  const rcScreenTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'DJI RC 2 LINK', 'O4 HD VIDEO · 20KM MAX', '#0f172a')
  );
  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const shellMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x9aa3b2,
      roughness: 0.44,
      metalness: 0.25,
    })
  );
  const carbonMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x202632,
      roughness: 0.48,
      metalness: 0.35,
    })
  );
  const brushedMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x7c8696,
      metalness: 0.9,
      roughness: 0.24,
      anisotropy: 0.6,
    })
  );
  const bladeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x161b24,
      roughness: 0.36,
      metalness: 0.22,
    })
  );

  const buildRotorPair = (
    mirror: number,
    px: number,
    py: number,
    pz: number,
    addMesh: (mesh: THREE.Mesh, addEdges?: boolean) => void
  ) => {
    const hub = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.11, 0.13, 0.08, 20)),
      brushedMat
    );
    hub.position.set(px, py, pz);
    addMesh(hub, true);

    const bladeA = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.18, 0.018, 0.12)), bladeMat);
    bladeA.position.set(px, py, pz);
    bladeA.rotation.y = mirror * 0.25;
    bladeA.rotation.x = mirror * 0.08;
    addMesh(bladeA, true);

    const tipA = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.14, 0.02, 0.12)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.3 }))
    );
    tipA.position.set(px + 0.54, py, pz + mirror * -0.14);
    tipA.rotation.y = mirror * 0.25;
    addMesh(tipA);
  };

  // 1. Sub-249g Foldable Airframe & Internal Flight Board
  registerPart('drone-body', [0, 0, 0], [0, 0, 0], (_g, addMesh) => {
    const fuselage = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.92, 0.36, 1.82)),
      shellMat
    );
    addMesh(fuselage, true);

    const fcBoard = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.7, 0.06, 1.25)),
      trackMat(new THREE.MeshStandardMaterial({ map: fcTex, roughness: 0.48, metalness: 0.28 }))
    );
    fcBoard.position.y = -0.02;
    addMesh(fcBoard, true);

    const arms: [number, number, number, number][] = [
      [-0.88, 0.08, 0.82, -0.68],
      [0.88, 0.08, 0.82, 0.68],
      [-0.88, -0.02, -0.82, 0.68],
      [0.88, -0.02, -0.82, -0.68],
    ];
    arms.forEach(([ax, ay, az, rotY]) => {
      const arm = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.09, 1.38)), shellMat);
      arm.position.set(ax, ay, az);
      arm.rotation.y = rotY;
      addMesh(arm, true);
    });

    // Integrated front landing legs
    const legCoords: [number, number][] = [
      [-1.12, 1.08],
      [1.12, 1.08],
    ];
    legCoords.forEach(([lx, lz]) => {
      const strut = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.04, 0.03, 0.42, 12)),
        shellMat
      );
      strut.position.set(lx, -0.18, lz);
      addMesh(strut, true);
    });
  });

  // 2–5. Four Brushless Motors
  const motorSpecs: [
    'drone-motor-fl' | 'drone-motor-fr' | 'drone-motor-rl' | 'drone-motor-rr',
    [number, number, number],
    [number, number, number]
  ][] = [
    ['drone-motor-fl', [-1.36, 0.14, 1.32], [-0.45, 0.6, 0.45]],
    ['drone-motor-fr', [1.36, 0.14, 1.32], [0.45, 0.6, 0.45]],
    ['drone-motor-rl', [-1.36, 0.04, -1.32], [-0.45, 0.6, -0.45]],
    ['drone-motor-rr', [1.36, 0.04, -1.32], [0.45, 0.6, -0.45]],
  ];
  motorSpecs.forEach(([id, pos, exp]) => {
    registerPart(id, pos, exp, (_g, addMesh) => {
      const bell = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.16, 24)),
        brushedMat
      );
      addMesh(bell, true);
    });
  });

  // 6. Quick-Release Low-Noise Propellers (All 4 Rotors)
  registerPart('drone-propellers', [0, 0.24, 0], [0, 1.08, 0], (_g, addMesh) => {
    buildRotorPair(1, -1.36, 0.02, 1.32, addMesh);
    buildRotorPair(-1, 1.36, 0.02, 1.32, addMesh);
    buildRotorPair(-1, -1.36, -0.08, -1.32, addMesh);
    buildRotorPair(1, 1.36, -0.08, -1.32, addMesh);
  });

  // 7. 3-Axis 4K/60fps HDR Camera Gimbal
  registerPart('drone-gimbal', [0, -0.18, 1.04], [0, -0.32, 1.18], (_g, addMesh) => {
    const yoke = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.42, 0.28, 0.22)),
      brushedMat
    );
    addMesh(yoke, true);

    const camHousing = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.36, 0.28, 0.34)),
      carbonMat
    );
    camHousing.position.set(0, -0.06, 0.12);
    addMesh(camHousing, true);

    const lens = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.12, 24)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x0b1628,
          roughness: 0.06,
          metalness: 0.4,
          clearcoat: 1,
        })
      )
    );
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, -0.06, 0.32);
    addMesh(lens);
  });

  // 8. Intelligent Flight Battery
  registerPart('drone-battery', [0, 0.24, -0.18], [0, 1.12, -0.78], (_g, addMesh) => {
    const pack = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.76, 0.26, 1.18)),
      trackMat(new THREE.MeshStandardMaterial({ map: batteryTex, roughness: 0.45, metalness: 0.2 }))
    );
    addMesh(pack, true);
  });

  // 9. Omnidirectional Vision Obstacle Sensors
  registerPart('drone-obstacle-sensors', [0, 0.08, 0.96], [0, 0.48, 1.12], (_g, addMesh) => {
    const bracket = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.72, 0.16, 0.16)),
      carbonMat
    );
    addMesh(bracket, true);

    const eyeMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0ea5e9,
        roughness: 0.08,
        metalness: 0.4,
        clearcoat: 1,
      })
    );
    [-0.24, 0.24].forEach((ex) => {
      const eye = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.065, 16, 14)), eyeMat);
      eye.position.set(ex, 0, 0.08);
      addMesh(eye);
    });
  });

  // 10. DJI RC 2 / RC-N2 Remote Controller (Accessory)
  registerPart('drone-remote-controller', [2.15, -0.25, 0.35], [0.85, -0.35, 0.55], (_g, addMesh) => {
    const body = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.18, 0.2, 0.78)),
      carbonMat
    );
    body.rotation.x = -0.35;
    addMesh(body, true);

    const screen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.9, 0.52)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: rcScreenTex,
          emissive: 0xffffff,
          emissiveMap: rcScreenTex,
          emissiveIntensity: 0.35,
          roughness: 0.18,
        })
      )
    );
    screen.rotation.x = -Math.PI / 2 - 0.35;
    screen.position.set(0, 0.11, -0.02);
    addMesh(screen);

    [-0.42, 0.42].forEach((sx) => {
      const stick = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.035, 0.045, 0.18, 12)),
        brushedMat
      );
      stick.position.set(sx, 0.16, 0.22);
      addMesh(stick);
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
