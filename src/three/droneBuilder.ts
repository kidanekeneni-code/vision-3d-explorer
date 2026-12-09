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
    createGenericBoardTexture(maxAnisotropy, 'VISION FLIGHT AVIONICS', 'DUAL IMU · 4-IN-1 ESC')
  );
  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const carbonMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x202632,
      roughness: 0.46,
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
      color: 0x11161f,
      roughness: 0.38,
      metalness: 0.22,
    })
  );

  const buildRotorPair = (
    mirror: number,
    addMesh: (mesh: THREE.Mesh, addEdges?: boolean) => void
  ) => {
    const hub = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.11, 0.13, 0.08, 20)),
      brushedMat
    );
    addMesh(hub, true);

    const bladeA = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.18, 0.018, 0.12)), bladeMat);
    bladeA.rotation.y = mirror * 0.25;
    bladeA.rotation.x = mirror * 0.08;
    addMesh(bladeA, true);

    const tipA = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.14, 0.02, 0.12)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3 }))
    );
    tipA.position.set(0.54, 0, mirror * -0.14);
    tipA.rotation.y = mirror * 0.25;
    addMesh(tipA);
  };

  // 1. Drone Body (Central Carbon Chassis + 4 Arms + 4 Motor Bells)
  registerPart('drone-body', [0, 0, 0], [0, 0, 0], (_g, addMesh) => {
    const fuselage = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.95, 0.36, 1.85)),
      carbonMat
    );
    addMesh(fuselage, true);

    const arms: [number, number, number, number][] = [
      [-0.88, 0.08, 0.82, -0.68],
      [0.88, 0.08, 0.82, 0.68],
      [-0.88, -0.02, -0.82, 0.68],
      [0.88, -0.02, -0.82, -0.68],
    ];
    arms.forEach(([ax, ay, az, rotY]) => {
      const arm = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.09, 1.38)), carbonMat);
      arm.position.set(ax, ay, az);
      arm.rotation.y = rotY;
      addMesh(arm, true);
    });

    const motors: [number, number, number][] = [
      [-1.36, 0.14, 1.32],
      [1.36, 0.14, 1.32],
      [-1.36, 0.04, -1.32],
      [1.36, 0.04, -1.32],
    ];
    motors.forEach(([mx, my, mz]) => {
      const bell = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.16, 24)),
        brushedMat
      );
      bell.position.set(mx, my, mz);
      addMesh(bell, true);
    });
  });

  // 2–5. Four Propellers
  registerPart('drone-prop-fl', [-1.36, 0.26, 1.32], [-0.45, 1.02, 0.42], (_g, addMesh) => {
    buildRotorPair(1, addMesh);
  });
  registerPart('drone-prop-fr', [1.36, 0.26, 1.32], [0.45, 1.02, 0.42], (_g, addMesh) => {
    buildRotorPair(-1, addMesh);
  });
  registerPart('drone-prop-rl', [-1.36, 0.16, -1.32], [-0.45, 1.02, -0.42], (_g, addMesh) => {
    buildRotorPair(-1, addMesh);
  });
  registerPart('drone-prop-rr', [1.36, 0.16, -1.32], [0.45, 1.02, -0.42], (_g, addMesh) => {
    buildRotorPair(1, addMesh);
  });

  // 6. Camera / Gimbal (3-Axis Stabilized 4K HDR)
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

  // 7. Battery (3,850 mAh 4S Smart Pack)
  registerPart('drone-battery', [0, 0.24, -0.18], [0, 1.12, -0.62], (_g, addMesh) => {
    const pack = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.76, 0.26, 1.18)),
      trackMat(new THREE.MeshStandardMaterial({ map: batteryTex, roughness: 0.45, metalness: 0.2 }))
    );
    addMesh(pack, true);
  });

  // 8. Motherboard / Flight Controller
  registerPart('drone-flight-controller', [0, -0.02, 0], [0, -0.58, 0], (_g, addMesh) => {
    const fcBoard = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.76, 0.05, 1.35)),
      trackMat(new THREE.MeshStandardMaterial({ map: fcTex, roughness: 0.48, metalness: 0.28 }))
    );
    addMesh(fcBoard, true);

    const imuCube = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.24, 0.08, 0.24)),
      brushedMat
    );
    imuCube.position.y = 0.05;
    addMesh(imuCube);
  });

  // 9. Landing Legs
  registerPart('drone-landing-legs', [0, -0.35, 0], [0, -0.95, 0], (_g, addMesh) => {
    const legCoords: [number, number][] = [
      [-1.12, 1.08],
      [1.12, 1.08],
      [-0.48, -0.78],
      [0.48, -0.78],
    ];
    legCoords.forEach(([lx, lz]) => {
      const strut = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.045, 0.035, 0.48, 12)),
        carbonMat
      );
      strut.position.set(lx, 0, lz);
      addMesh(strut, true);
    });
  });

  // 10. Obstacle Sensors (Forward Stereo Vision + Downward ToF)
  registerPart('drone-obstacle-sensors', [0, 0.08, 0.98], [0, 0.48, 1.12], (_g, addMesh) => {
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

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
