import * as THREE from 'three';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';

export function buildProceduralCycle(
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

  const carbonFrameMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e2633,
      metalness: 0.62,
      roughness: 0.28,
    })
  );
  const accentFrameMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      metalness: 0.55,
      roughness: 0.3,
    })
  );
  const tireMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x12151b,
      metalness: 0.06,
      roughness: 0.88,
    })
  );
  const alloyMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xadb8c9,
      metalness: 0.9,
      roughness: 0.22,
    })
  );
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.82,
      roughness: 0.3,
    })
  );
  const leatherMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1a1f29,
      metalness: 0.12,
      roughness: 0.72,
    })
  );
  const frontLightMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.9,
      metalness: 0.2,
      roughness: 0.14,
    })
  );
  const tailLightMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.85,
      metalness: 0.2,
      roughness: 0.18,
    })
  );

  const makeTubeBetween = (
    p1: THREE.Vector3,
    p2: THREE.Vector3,
    radius: number,
    mat: THREE.Material,
    addMesh: (mesh: THREE.Mesh, addEdges?: boolean) => void,
    edges = false
  ) => {
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
    const geo = trackGeo(new THREE.CylinderGeometry(radius, radius, len, 14));
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(mid);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    addMesh(mesh, edges);
  };

  const frontAxle = new THREE.Vector3(1.06, -0.25, 0);
  const rearAxle = new THREE.Vector3(-1.06, -0.25, 0);
  const bottomBracket = new THREE.Vector3(-0.14, -0.32, 0);
  const seatCluster = new THREE.Vector3(-0.38, 0.48, 0);
  const headTop = new THREE.Vector3(0.62, 0.56, 0);
  const headBottom = new THREE.Vector3(0.68, 0.34, 0);

  // 1. Frame & Fork
  registerPart('cycle-frame', [0, 0, 0], [0, 0.58, 0], (_g, addMesh) => {
    // Top tube, down tube, seat tube, head tube
    makeTubeBetween(seatCluster, headTop, 0.036, carbonFrameMat, addMesh, true);
    makeTubeBetween(bottomBracket, headBottom, 0.044, carbonFrameMat, addMesh, true);
    makeTubeBetween(bottomBracket, seatCluster, 0.038, carbonFrameMat, addMesh);
    makeTubeBetween(headBottom, headTop, 0.044, accentFrameMat, addMesh);

    // Seatstays & chainstays
    [-0.075, 0.075].forEach((zOff) => {
      const rDrop = new THREE.Vector3(rearAxle.x, rearAxle.y, zOff);
      const sTop = new THREE.Vector3(seatCluster.x, seatCluster.y - 0.05, zOff * 0.4);
      const bbSide = new THREE.Vector3(bottomBracket.x, bottomBracket.y, zOff * 0.5);
      makeTubeBetween(sTop, rDrop, 0.02, carbonFrameMat, addMesh);
      makeTubeBetween(bbSide, rDrop, 0.024, carbonFrameMat, addMesh);

      // Bladed fork legs
      const fCrown = new THREE.Vector3(headBottom.x, headBottom.y, zOff * 0.65);
      const fDrop = new THREE.Vector3(frontAxle.x, frontAxle.y, zOff);
      makeTubeBetween(fCrown, fDrop, 0.026, carbonFrameMat, addMesh);
    });

    // Bottom bracket shell
    const bbMesh = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.14, 18)),
      darkMetalMat
    );
    bbMesh.rotation.x = Math.PI / 2;
    bbMesh.position.copy(bottomBracket);
    addMesh(bbMesh);
  });

  const buildWheel = (
    center: THREE.Vector3,
    addMesh: (mesh: THREE.Mesh, addEdges?: boolean) => void
  ) => {
    const tire = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.62, 0.048, 16, 48)),
      tireMat
    );
    tire.position.copy(center);
    addMesh(tire, true);

    const rim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.555, 0.032, 12, 48)),
      carbonFrameMat
    );
    rim.position.copy(center);
    addMesh(rim, true);

    const hub = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.048, 0.048, 0.14, 16)),
      alloyMat
    );
    hub.rotation.x = Math.PI / 2;
    hub.position.copy(center);
    addMesh(hub);

    for (let i = 0; i < 8; i++) {
      const spoke = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.005, 0.005, 1.08, 6)),
        alloyMat
      );
      spoke.position.copy(center);
      spoke.rotation.z = (i * Math.PI) / 8;
      addMesh(spoke);
    }
  };

  // 2. Front Wheel
  registerPart('cycle-front-wheel', [0, 0, 0], [1.05, 0, 0], (_g, addMesh) => {
    buildWheel(frontAxle, addMesh);
  });

  // 3. Rear Wheel
  registerPart('cycle-rear-wheel', [0, 0, 0], [-1.05, 0, 0], (_g, addMesh) => {
    buildWheel(rearAxle, addMesh);
  });

  // 4. Handlebars & Stem
  registerPart('cycle-handlebars', [0.62, 0.68, 0], [0.75, 0.92, 0], (_g, addMesh) => {
    const steerer = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.025, 0.025, 0.14, 12)),
      darkMetalMat
    );
    steerer.position.set(-0.02, -0.04, 0);
    addMesh(steerer);

    const stem = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.04, 0.045)),
      darkMetalMat
    );
    stem.position.set(0.06, 0.02, 0);
    addMesh(stem, true);

    const topBar = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.68, 14)),
      carbonFrameMat
    );
    topBar.rotation.x = Math.PI / 2;
    topBar.position.set(0.14, 0.02, 0);
    addMesh(topBar, true);

    // Drop extensions & brake hoods
    [-0.33, 0.33].forEach((zOff) => {
      const drop = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.09, 0.018, 10, 18, Math.PI * 1.15)),
        leatherMat
      );
      drop.position.set(0.18, -0.07, zOff);
      drop.rotation.z = -Math.PI / 2;
      addMesh(drop);

      const hood = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.09, 0.07, 0.042)),
        leatherMat
      );
      hood.position.set(0.24, 0.05, zOff);
      addMesh(hood);
    });
  });

  // 5. Saddle & Seatpost
  registerPart('cycle-saddle', [-0.42, 0.66, 0], [-0.4, 0.92, 0], (_g, addMesh) => {
    const post = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.025, 0.025, 0.34, 12)),
      carbonFrameMat
    );
    post.position.set(0.02, -0.1, 0);
    post.rotation.z = 0.22;
    addMesh(post);

    const rail = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.16, 0.016, 0.06)),
      alloyMat
    );
    rail.position.set(-0.02, 0.06, 0);
    addMesh(rail);

    const shell = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.38, 0.048, 0.19)),
      leatherMat
    );
    shell.position.set(-0.02, 0.095, 0);
    addMesh(shell, true);

    const nose = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.12, 0.042, 0.085)),
      leatherMat
    );
    nose.position.set(0.18, 0.092, 0);
    addMesh(nose);
  });

  // 6. Chain / Drivetrain
  registerPart('cycle-drivetrain', [0, 0, 0], [0, -0.42, 0.88], (_g, addMesh) => {
    const ringOuter = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.014, 28)),
      darkMetalMat
    );
    ringOuter.rotation.x = Math.PI / 2;
    ringOuter.position.set(bottomBracket.x, bottomBracket.y, 0.095);
    addMesh(ringOuter, true);

    const ringInner = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.12, 0.12, 0.014, 24)),
      alloyMat
    );
    ringInner.rotation.x = Math.PI / 2;
    ringInner.position.set(bottomBracket.x, bottomBracket.y, 0.078);
    addMesh(ringInner);

    // Crank arms
    const rCrank = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.04, 0.28, 0.022)),
      darkMetalMat
    );
    rCrank.position.set(bottomBracket.x, bottomBracket.y - 0.13, 0.11);
    addMesh(rCrank);

    const lCrank = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.04, 0.28, 0.022)),
      darkMetalMat
    );
    lCrank.position.set(bottomBracket.x, bottomBracket.y + 0.13, -0.11);
    addMesh(lCrank);

    // Top & bottom chain spans
    makeTubeBetween(
      new THREE.Vector3(rearAxle.x, rearAxle.y + 0.09, 0.085),
      new THREE.Vector3(bottomBracket.x, bottomBracket.y + 0.17, 0.095),
      0.01,
      alloyMat,
      addMesh
    );
    makeTubeBetween(
      new THREE.Vector3(rearAxle.x, rearAxle.y - 0.09, 0.085),
      new THREE.Vector3(bottomBracket.x, bottomBracket.y - 0.17, 0.095),
      0.01,
      alloyMat,
      addMesh
    );
  });

  // 7. Pedals
  registerPart('cycle-pedals', [bottomBracket.x, bottomBracket.y, 0], [0, -0.68, -0.85], (_g, addMesh) => {
    const buildPedal = (yOff: number, zOff: number) => {
      const spindle = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.012, 0.012, 0.09, 10)),
        alloyMat
      );
      spindle.rotation.x = Math.PI / 2;
      spindle.position.set(0, yOff, zOff);
      addMesh(spindle);

      const cage = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.14, 0.026, 0.11)),
        darkMetalMat
      );
      cage.position.set(0, yOff, zOff + (zOff > 0 ? 0.04 : -0.04));
      addMesh(cage, true);
    };

    buildPedal(-0.25, 0.14);
    buildPedal(0.25, -0.14);
  });

  // 8. Brakes (Disc Rotors + Hydraulic Calipers)
  registerPart('cycle-brakes', [0, 0, 0], [0, -0.22, -1.05], (_g, addMesh) => {
    [frontAxle, rearAxle].forEach((axle) => {
      const rotor = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.15, 0.15, 0.012, 24)),
        alloyMat
      );
      rotor.rotation.x = Math.PI / 2;
      rotor.position.set(axle.x, axle.y, -0.085);
      addMesh(rotor, true);

      const caliper = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.075, 0.09, 0.055)),
        accentFrameMat
      );
      caliper.position.set(axle.x - 0.08, axle.y + 0.11, -0.085);
      addMesh(caliper);
    });
  });

  // 9. Gears / Derailleur & Cassette
  registerPart('cycle-derailleur', [rearAxle.x, rearAxle.y, 0.08], [-0.92, -0.45, 0.85], (_g, addMesh) => {
    for (let c = 0; c < 5; c++) {
      const radius = 0.105 - c * 0.015;
      const cog = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(radius, radius, 0.01, 20)),
        alloyMat
      );
      cog.rotation.x = Math.PI / 2;
      cog.position.set(0, 0, c * 0.012);
      addMesh(cog, c === 0);
    }

    const cage = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.045, 0.17, 0.032)),
      carbonFrameMat
    );
    cage.position.set(0.02, -0.13, 0.04);
    cage.rotation.z = -0.25;
    addMesh(cage, true);

    [-0.08, -0.18].forEach((yOff) => {
      const jockey = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.028, 0.028, 0.014, 14)),
        accentFrameMat
      );
      jockey.rotation.x = Math.PI / 2;
      jockey.position.set(0.02, yOff, 0.04);
      addMesh(jockey);
    });
  });

  // 10. Lights (Front Headlight + Rear Tail Light)
  registerPart('cycle-lights', [0, 0, 0], [0.42, 1.15, 0.55], (_g, addMesh) => {
    const fBody = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.038, 0.038, 0.12, 16)),
      darkMetalMat
    );
    fBody.rotation.z = Math.PI / 2;
    fBody.position.set(0.76, 0.65, 0);
    addMesh(fBody, true);

    const fLens = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.033, 0.033, 0.015, 16)),
      frontLightMat
    );
    fLens.rotation.z = Math.PI / 2;
    fLens.position.set(0.825, 0.65, 0);
    addMesh(fLens);

    const rBody = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.04, 0.095, 0.042)),
      darkMetalMat
    );
    rBody.position.set(-0.45, 0.52, 0);
    addMesh(rBody, true);

    const rLens = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.014, 0.075, 0.034)),
      tailLightMat
    );
    rLens.position.set(-0.475, 0.52, 0);
    addMesh(rLens);
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
