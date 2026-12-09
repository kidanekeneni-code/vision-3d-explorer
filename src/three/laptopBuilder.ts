import * as THREE from 'three';
import { LayerPartId } from '../data/hardwareData';
import {
  createGenericBoardTexture,
  createKeyboardTexture,
  createLaptopBatteryTexture,
  createLaptopScreenTexture,
} from './extraTextures';

export interface DeviceLayerNode {
  id: LayerPartId;
  group: THREE.Group;
  basePos: THREE.Vector3;
  explodeOffset: THREE.Vector3;
  meshes: THREE.Mesh[];
  wireframes: THREE.LineSegments[];
}

export interface BuiltDevice {
  root: THREE.Group;
  layerList: DeviceLayerNode[];
  dispose: () => void;
}

export function createPartRegistrar(
  root: THREE.Group,
  isSoftwareGl: boolean,
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
  trackMat: <T extends THREE.Material>(m: T) => T
) {
  const layerList: DeviceLayerNode[] = [];

  const registerPart = (
    id: LayerPartId,
    basePos: [number, number, number],
    explodeOffset: [number, number, number],
    buildFn: (group: THREE.Group, addMesh: (mesh: THREE.Mesh, addEdges?: boolean) => void) => void
  ) => {
    const group = new THREE.Group();
    group.name = id;
    group.userData.partId = id;
    const base = new THREE.Vector3(...basePos);
    const offset = new THREE.Vector3(...explodeOffset);
    group.position.copy(base);

    const meshes: THREE.Mesh[] = [];
    const wireframes: THREE.LineSegments[] = [];

    const addMesh = (mesh: THREE.Mesh, addEdges = false) => {
      mesh.userData.partId = id;
      mesh.castShadow = !isSoftwareGl;
      mesh.receiveShadow = !isSoftwareGl;
      mesh.layers.enable(1);

      const mat = mesh.material as THREE.MeshStandardMaterial;
      mesh.userData.origOpacity = mat.opacity ?? 1;
      mesh.userData.origTransparent = Boolean(mat.transparent);
      mesh.userData.origDepthWrite = mat.depthWrite !== undefined ? mat.depthWrite : true;
      mesh.userData.origEmissive = mat.emissive ? mat.emissive.getHex() : 0x000000;
      mesh.userData.origEmissiveIntensity = mat.emissiveIntensity ?? 0;

      meshes.push(mesh);
      group.add(mesh);

      if (addEdges) {
        const edgeGeo = trackGeo(new THREE.EdgesGeometry(mesh.geometry, 25));
        const edgeMat = trackMat(
          new THREE.LineBasicMaterial({
            color: 0x38bdf8,
            transparent: true,
            opacity: 0,
            depthWrite: false,
          })
        );
        const lines = new THREE.LineSegments(edgeGeo, edgeMat);
        lines.position.copy(mesh.position);
        lines.rotation.copy(mesh.rotation);
        lines.scale.copy(mesh.scale);
        lines.visible = false;
        wireframes.push(lines);
        group.add(lines);
      }
    };

    buildFn(group, addMesh);
    root.add(group);
    layerList.push({ id, group, basePos: base, explodeOffset: offset, meshes, wireframes });
  };

  return { layerList, registerPart };
}

export function buildProceduralLaptop(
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

  const screenTex = trackTex(createLaptopScreenTexture(maxAnisotropy));
  const keyboardTex = trackTex(createKeyboardTexture(maxAnisotropy));
  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));
  const moboTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'VISION M1 MAINBOARD', '12-CORE · 24GB LPDDR5X')
  );

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const alumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x4b5563,
      metalness: 0.86,
      roughness: 0.3,
      anisotropy: 0.65,
    })
  );
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e242d,
      metalness: 0.72,
      roughness: 0.36,
    })
  );

  const baseY = -0.65;
  // Lid open at realistic ~110 deg angle (tilted -0.34 rad back from vertical)
  const lidTiltX = -0.34;
  const hingeY = baseY + 0.08;
  const hingeZ = -1.08;

  // 1. Bottom Case
  registerPart('book-bottom-case', [0, baseY - 0.05, 0], [0, -1.25, 0], (_g, addMesh) => {
    const basePlate = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.36, 0.1, 2.28)), alumMat);
    addMesh(basePlate, true);

    const rubberMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x0b0d12, roughness: 0.85, metalness: 0.05 })
    );
    const feetCoords: [number, number][] = [
      [-1.4, -0.9],
      [1.4, -0.9],
      [-1.4, 0.9],
      [1.4, 0.9],
    ];
    feetCoords.forEach(([fx, fz]) => {
      const foot = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.09, 0.09, 0.025, 20)), rubberMat);
      foot.position.set(fx, -0.06, fz);
      addMesh(foot);
    });

    // Rear intake vent slot strip
    const vent = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.1, 0.02, 0.12)), darkMetalMat);
    vent.position.set(0, -0.052, -0.95);
    addMesh(vent);
  });

  // 2. Battery (72 Wh 4-Cell)
  registerPart('book-battery', [0, baseY + 0.02, 0.42], [0, -0.62, 0.42], (_g, addMesh) => {
    const batMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: batteryTex,
        roughness: 0.38,
        metalness: 0.25,
      })
    );
    const pack = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.75, 0.07, 1.02)), batMat);
    addMesh(pack, true);
  });

  // 3. Motherboard / CPU
  registerPart('book-motherboard', [0, baseY + 0.025, -0.52], [0, -0.22, -0.28], (_g, addMesh) => {
    const pcbMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: moboTex,
        roughness: 0.48,
        metalness: 0.32,
      })
    );
    const pcb = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.55, 0.03, 0.82)), pcbMat);
    addMesh(pcb, true);

    // Vision M1 Silicon Die + 2 Unified RAM packages
    const dieMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.92, roughness: 0.16 })
    );
    const soc = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.36, 0.032, 0.36)), dieMat);
    soc.position.set(-0.2, 0.028, 0);
    addMesh(soc, true);

    const ramMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x161b22, metalness: 0.35, roughness: 0.4 })
    );
    [-0.46, 0.06].forEach((rx) => {
      const ram = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 0.026, 0.26)), ramMat);
      ram.position.set(rx, 0.026, 0);
      addMesh(ram);
    });

    // Side USB-C / Thunderbolt port blocks
    const portMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.9, roughness: 0.2 })
    );
    const leftPorts = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.18, 0.055, 0.32)), portMat);
    leftPorts.position.set(-1.32, 0.02, 0.08);
    addMesh(leftPorts);
  });

  // 4. SSD Storage (M.2 2280 NVMe)
  registerPart('book-ssd', [0.78, baseY + 0.06, -0.35], [0.45, 0.35, 0.12], (_g, addMesh) => {
    const ssdMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.35 })
    );
    const blade = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.68, 0.022, 0.22)), ssdMat);
    addMesh(blade, true);

    const goldMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xe2b84c, metalness: 0.95, roughness: 0.18 })
    );
    const pins = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.024, 0.2)), goldMat);
    pins.position.set(-0.34, 0, 0);
    addMesh(pins);
  });

  // 5. Cooling Fan & Heatpipes
  registerPart('book-cooling-fan', [-0.45, baseY + 0.07, -0.68], [-0.35, 0.52, -0.35], (_g, addMesh) => {
    const copperMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xc2713e, metalness: 0.88, roughness: 0.24 })
    );
    // Copper cold plate + dual heatpipes
    const coldPlate = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.024, 0.42)), copperMat);
    coldPlate.position.set(0.25, -0.01, 0.16);
    addMesh(coldPlate);

    const pipe1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.95, 0.022, 0.055)), copperMat);
    pipe1.position.set(-0.18, 0.005, 0.08);
    addMesh(pipe1);

    const pipe2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.95, 0.022, 0.055)), copperMat);
    pipe2.position.set(-0.18, 0.005, 0.2);
    addMesh(pipe2);

    // Radial blower housing & impeller
    const shroud = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.32, 0.32, 0.055, 32)),
      darkMetalMat
    );
    shroud.position.set(-0.52, 0.005, 0);
    addMesh(shroud, true);

    const hub = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.062, 24)),
      alumMat
    );
    hub.position.set(-0.52, 0.008, 0);
    addMesh(hub);
  });

  // 6. Speakers (Quad Array)
  registerPart('book-speakers', [0, baseY + 0.06, -0.15], [0, 0.44, 0.25], (_g, addMesh) => {
    [-1.48, 1.48].forEach((sx) => {
      const box = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.065, 1.15)), darkMetalMat);
      box.position.set(sx, 0, 0);
      addMesh(box, true);

      const cone = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.072, 20)),
        alumMat
      );
      cone.position.set(sx, 0.004, 0.25);
      addMesh(cone);
    });
  });

  // 7. Trackpad
  registerPart('book-trackpad', [0, baseY + 0.085, 0.65], [0, 0.72, 0.55], (_g, addMesh) => {
    const glassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x262d38,
        roughness: 0.22,
        metalness: 0.2,
        clearcoat: 0.9,
      })
    );
    const pad = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.16, 0.025, 0.72)), glassMat);
    addMesh(pad, true);
  });

  // 8. Keyboard
  registerPart('book-keyboard', [0, baseY + 0.085, -0.22], [0, 0.98, 0.12], (_g, addMesh) => {
    const kbDeck = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.34, 0.032, 2.26)), alumMat);
    kbDeck.position.set(0, -0.015, 0.22);
    addMesh(kbDeck);

    const kbMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: keyboardTex,
        roughness: 0.55,
        metalness: 0.1,
      })
    );
    const keybed = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.58, 0.028, 0.96)), kbMat);
    keybed.position.set(0, 0.008, 0);
    addMesh(keybed, true);
  });

  // 9. Hinge
  registerPart('book-hinge', [0, hingeY, hingeZ], [0, 0.45, -0.45], (_g, addMesh) => {
    const hingeGeo = trackGeo(new THREE.CylinderGeometry(0.065, 0.065, 2.25, 24));
    hingeGeo.rotateZ(Math.PI / 2);
    const hingeBar = new THREE.Mesh(hingeGeo, darkMetalMat);
    addMesh(hingeBar, true);
  });

  // 10. Display Panel (tilted at realistic open laptop angle)
  const lidCenterY = hingeY + 1.12 * Math.cos(lidTiltX);
  const lidCenterZ = hingeZ + 1.12 * Math.sin(lidTiltX);

  registerPart(
    'book-display-panel',
    [0, lidCenterY, lidCenterZ],
    [0, 1.35, -0.75],
    (_g, addMesh) => {
      const lidHolder = new THREE.Group();
      // Rotate submeshes around local origin
      const lidShell = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.34, 2.18, 0.06)), alumMat);
      lidShell.rotation.x = lidTiltX;
      addMesh(lidShell, true);

      const screenMat = trackMat(
        new THREE.MeshStandardMaterial({
          map: screenTex,
          emissiveMap: screenTex,
          emissive: new THREE.Color(0xffffff),
          emissiveIntensity: 0.6,
          roughness: 0.16,
          metalness: 0.05,
        })
      );
      const oledPlane = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(3.16, 1.98)), screenMat);
      oledPlane.rotation.x = lidTiltX;
      oledPlane.position.set(
        0,
        -0.032 * Math.sin(lidTiltX),
        0.033 * Math.cos(lidTiltX)
      );
      addMesh(oledPlane);
      void lidHolder;
    }
  );

  // 11. Webcam (top bezel of open display)
  const camDistFromHinge = 2.14;
  const camY = hingeY + camDistFromHinge * Math.cos(lidTiltX);
  const camZ = hingeZ + camDistFromHinge * Math.sin(lidTiltX) + 0.038;

  registerPart('book-webcam', [0, camY, camZ], [0, 1.72, -0.95], (_g, addMesh) => {
    const bar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.46, 0.07, 0.03)), darkMetalMat);
    bar.rotation.x = lidTiltX;
    addMesh(bar, true);

    const lensMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0f2942,
        metalness: 0.2,
        roughness: 0.08,
        clearcoat: 1.0,
      })
    );
    const lensGeo = trackGeo(new THREE.CylinderGeometry(0.024, 0.024, 0.036, 20));
    lensGeo.rotateX(Math.PI / 2 + lidTiltX);
    const lens = new THREE.Mesh(lensGeo, lensMat);
    addMesh(lens);
  });

  // Shift whole laptop down slightly for balanced framing
  root.position.y = -0.1;

  return {
    root,
    layerList,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}
