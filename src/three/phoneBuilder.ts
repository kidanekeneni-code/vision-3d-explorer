import * as THREE from 'three';
import { LayerPartId } from '../data/hardwareData';
import {
  createBackGlassTexture,
  createBatteryLabelTexture,
  createLogicBoardTexture,
  createOledScreenTexture,
  createSoCChipTexture,
  createSpeakerMeshTexture,
  createWirelessCoilTexture,
} from './textures';

export interface LayerNode {
  id: LayerPartId;
  group: THREE.Group;
  baseZ: number;
  explodeZ: number;
  meshes: THREE.Mesh[];
  wireframes: THREE.LineSegments[];
}

export interface BuiltPhone {
  root: THREE.Group;
  layers: Record<LayerPartId, LayerNode>;
  layerList: LayerNode[];
  dispose: () => void;
}

const PHONE_W = 1.92;
const PHONE_H = 4.02;
const CORNER_R = 0.24;

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function createRoundedRectPath(width: number, height: number, radius: number): THREE.Path {
  const path = new THREE.Path();
  const x = -width / 2;
  const y = -height / 2;
  path.moveTo(x + radius, y);
  path.lineTo(x + width - radius, y);
  path.quadraticCurveTo(x + width, y, x + width, y + radius);
  path.lineTo(x + width, y + height - radius);
  path.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  path.lineTo(x + radius, y + height);
  path.quadraticCurveTo(x, y + height, x, y + height - radius);
  path.lineTo(x, y + radius);
  path.quadraticCurveTo(x, y, x + radius, y);
  return path;
}

function createExtrudedPanel(
  width: number,
  height: number,
  radius: number,
  depth: number,
  bevelSize = 0.012,
  bevelThickness = 0.012
): THREE.ExtrudeGeometry {
  const shape = createRoundedRectShape(width, height, radius);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevelSize > 0,
    bevelSegments: 3,
    steps: 1,
    bevelSize,
    bevelThickness,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

export function buildProceduralSmartphone(
  maxAnisotropy: number,
  isSoftwareGl: boolean
): BuiltPhone {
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

  // Textures
  const oledTex = trackTex(createOledScreenTexture(maxAnisotropy));
  const backGlassTex = trackTex(createBackGlassTexture(maxAnisotropy));
  const coilTex = trackTex(createWirelessCoilTexture(maxAnisotropy));
  const batteryTex = trackTex(createBatteryLabelTexture(maxAnisotropy));
  const pcbTex = trackTex(createLogicBoardTexture(maxAnisotropy));
  const socTex = trackTex(createSoCChipTexture(maxAnisotropy));
  const speakerTex = trackTex(createSpeakerMeshTexture(maxAnisotropy));

  // Helper to attach part metadata + subtle wireframe overlay
  const layers = {} as Record<LayerPartId, LayerNode>;

  const registerLayer = (
    id: LayerPartId,
    baseZ: number,
    explodeZ: number,
    buildFn: (group: THREE.Group, addMesh: (mesh: THREE.Mesh, addEdges?: boolean) => void) => void
  ) => {
    const group = new THREE.Group();
    group.name = id;
    group.userData.partId = id;
    group.position.z = baseZ;

    const meshes: THREE.Mesh[] = [];
    const wireframes: THREE.LineSegments[] = [];

    const addMesh = (mesh: THREE.Mesh, addEdges = false) => {
      mesh.userData.partId = id;
      mesh.castShadow = !isSoftwareGl;
      mesh.receiveShadow = !isSoftwareGl;
      mesh.layers.enable(1); // Raycastable layer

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
            color: 0x8b5cf6,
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
    layers[id] = { id, group, baseZ, explodeZ, meshes, wireframes };
  };

  // =========================================================================
  // 0. TITANIUM FRAME & REAR GLASS ENCLOSURE
  // =========================================================================
  registerLayer('frame', -0.02, -1.7, (_group, addMesh) => {
    const outerShape = createRoundedRectShape(PHONE_W, PHONE_H, CORNER_R);
    outerShape.holes.push(createRoundedRectPath(PHONE_W - 0.16, PHONE_H - 0.16, CORNER_R - 0.05));

    const titaniumMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x525b68,
        metalness: 0.9,
        roughness: 0.28,
        anisotropy: 0.75,
      })
    );
    const railGeo = trackGeo(
      new THREE.ExtrudeGeometry(outerShape, {
        depth: 0.18,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: 0.014,
        bevelThickness: 0.014,
        curveSegments: 16,
      })
    );
    railGeo.center();
    const rails = new THREE.Mesh(railGeo, titaniumMat);
    addMesh(rails, true);

    // Rear frosted Gorilla Armor 2 backplate unified onto frame shell
    const backGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x1e242e,
        roughness: 0.42,
        metalness: 0.12,
        clearcoat: 0.85,
        clearcoatRoughness: 0.15,
      })
    );
    const backPlate = new THREE.Mesh(
      trackGeo(createExtrudedPanel(PHONE_W - 0.04, PHONE_H - 0.04, CORNER_R - 0.02, 0.025, 0.01, 0.01)),
      backGlassMat
    );
    backPlate.position.z = -0.088;
    addMesh(backPlate, true);

    const decalMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: backGlassTex,
        roughness: 0.55,
        metalness: 0.08,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );
    const decalPlane = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(PHONE_W - 0.1, PHONE_H - 0.1)),
      decalMat
    );
    decalPlane.rotation.y = Math.PI;
    decalPlane.position.z = -0.112;
    addMesh(decalPlane);

    // Wireless charging copper induction coil inside rear plate
    const coilMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: coilTex,
        transparent: true,
        roughness: 0.35,
        metalness: 0.75,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      })
    );
    const coilDisc = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(0.56, 48)), coilMat);
    coilDisc.position.set(0, -0.05, -0.064);
    addMesh(coilDisc);

    // Internal CNC midplate spine
    const midplateMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x262c36,
        metalness: 0.72,
        roughness: 0.45,
      })
    );
    const midplate = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(PHONE_W - 0.14, PHONE_H - 0.18, 0.022)),
      midplateMat
    );
    midplate.position.z = -0.015;
    addMesh(midplate);

    // Copper vapor-chamber thermal inlay on midplate
    const copperMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xb86f42,
        metalness: 0.85,
        roughness: 0.28,
      })
    );
    const vaporChamber = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.12, 2.25, 0.012)),
      copperMat
    );
    vaporChamber.position.set(-0.08, 0.15, -0.002);
    addMesh(vaporChamber);

    // Antenna band polymer splits (6 segments)
    const bandMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1b2029,
        roughness: 0.7,
        metalness: 0.1,
      })
    );
    const bandPositions: [number, number, number, number][] = [
      [-PHONE_W / 2 - 0.002, 1.48, 0.03, 0.04],
      [PHONE_W / 2 + 0.002, 1.48, 0.03, 0.04],
      [-PHONE_W / 2 - 0.002, -1.48, 0.03, 0.04],
      [PHONE_W / 2 + 0.002, -1.48, 0.03, 0.04],
      [-0.52, PHONE_H / 2 + 0.002, 0.04, 0.03],
      [0.52, -PHONE_H / 2 - 0.002, 0.04, 0.03],
    ];
    bandPositions.forEach(([bx, by, bw, bh]) => {
      const band = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(bw, bh, 0.18)), bandMat);
      band.position.set(bx, by, 0);
      addMesh(band);
    });

    // Tactile Titanium Side Buttons (Power + Volume Rocker)
    const btnMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x6b7687,
        metalness: 0.92,
        roughness: 0.22,
      })
    );
    const powerBtn = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.038, 0.34, 0.065)), btnMat);
    powerBtn.position.set(PHONE_W / 2 + 0.016, 0.52, 0);
    addMesh(powerBtn);

    const volUpBtn = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.038, 0.26, 0.062)), btnMat);
    volUpBtn.position.set(-PHONE_W / 2 - 0.016, 0.74, 0);
    addMesh(volUpBtn);

    const volDownBtn = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.038, 0.26, 0.062)), btnMat);
    volDownBtn.position.set(-PHONE_W / 2 - 0.016, 0.38, 0);
    addMesh(volDownBtn);
  });

  // =========================================================================
  // 1. SIM TRAY (Nano-SIM Card Bay)
  // =========================================================================
  registerLayer('sim-tray', -0.01, -1.2, (_group, addMesh) => {
    const trayMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x7c8696,
        metalness: 0.9,
        roughness: 0.24,
      })
    );
    const sledMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1e2430,
        metalness: 0.4,
        roughness: 0.5,
      })
    );
    const cap = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.036, 0.38, 0.085)), trayMat);
    cap.position.set(-PHONE_W / 2 - 0.01, -0.82, 0);
    addMesh(cap, true);

    const sled = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.34, 0.028)), sledMat);
    sled.position.set(-PHONE_W / 2 + 0.15, -0.82, 0);
    addMesh(sled, true);
  });

  // =========================================================================
  // 2. USB-C CHARGING PORT (Super Fast Charging 2.0)
  // =========================================================================
  registerLayer('charging-port', -0.01, -0.62, (_group, addMesh) => {
    const usbHousingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x475569,
        metalness: 0.85,
        roughness: 0.28,
      })
    );
    const usbPort = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.34, 0.14, 0.098)), usbHousingMat);
    usbPort.position.set(0, -PHONE_H / 2 + 0.04, 0);
    addMesh(usbPort, true);

    const goldContactMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        metalness: 0.95,
        roughness: 0.18,
      })
    );
    const usbTongue = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.22, 0.045, 0.028)), goldContactMat);
    usbTongue.position.set(0, -PHONE_H / 2 + 0.018, 0);
    addMesh(usbTongue);

    const flexMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xc27824, metalness: 0.65, roughness: 0.3 })
    );
    const daughterPcb = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.46, 0.12, 0.022)), flexMat);
    daughterPcb.position.set(0, -PHONE_H / 2 + 0.16, 0);
    addMesh(daughterPcb);
  });

  // =========================================================================
  // 2. BATTERY (5000 mAh Si-C Pouch)
  // =========================================================================
  registerLayer('battery', -0.01, -0.85, (_group, addMesh) => {
    const pouchMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x202630,
        metalness: 0.55,
        roughness: 0.38,
      })
    );
    const cellBody = new THREE.Mesh(
      trackGeo(createExtrudedPanel(1.16, 2.04, 0.06, 0.072, 0.014, 0.012)),
      pouchMat
    );
    cellBody.position.set(-0.2, -0.38, 0);
    addMesh(cellBody, true);

    // Technical battery label facing front (+Z) and rear (-Z)
    const labelMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: batteryTex,
        roughness: 0.42,
        metalness: 0.2,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      })
    );
    const labelFront = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(1.06, 1.9)), labelMat);
    labelFront.position.set(-0.2, -0.38, 0.049);
    addMesh(labelFront);

    const labelBack = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(1.06, 1.9)), labelMat);
    labelBack.rotation.y = Math.PI;
    labelBack.position.set(-0.2, -0.38, -0.049);
    addMesh(labelBack);

    // BMS top protection strip + gold flex ribbon
    const bmsMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.45,
        metalness: 0.3,
      })
    );
    const bmsStrip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.08, 0.08, 0.045)), bmsMat);
    bmsStrip.position.set(-0.2, 0.68, 0.01);
    addMesh(bmsStrip);

    const flexMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xc27824,
        metalness: 0.6,
        roughness: 0.32,
      })
    );
    const flexRibbon = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.24, 0.015)), flexMat);
    flexRibbon.position.set(0.18, 0.78, 0.025);
    addMesh(flexRibbon);
  });

  // =========================================================================
  // 3. LOGIC BOARD (12-Layer Stacked PCB + Vision X1 SoC)
  // =========================================================================
  registerLayer('logic-board', 0.02, 0.0, (_group, addMesh) => {
    // L-shaped flagship PCB silhouette around the camera bay
    const pcbShape = new THREE.Shape();
    pcbShape.moveTo(-0.82, 1.72);
    pcbShape.lineTo(0.06, 1.72);
    pcbShape.lineTo(0.06, 0.86);
    pcbShape.lineTo(0.82, 0.86);
    pcbShape.lineTo(0.82, -1.05);
    pcbShape.lineTo(0.45, -1.05);
    pcbShape.lineTo(0.45, 0.56);
    pcbShape.lineTo(-0.82, 0.56);
    pcbShape.closePath();

    const pcbGeo = trackGeo(
      new THREE.ExtrudeGeometry(pcbShape, {
        depth: 0.028,
        bevelEnabled: false,
      })
    );
    pcbGeo.center();

    // Shift back to true coordinates after center()
    const pcbMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: pcbTex,
        color: 0x13382c,
        roughness: 0.52,
        metalness: 0.28,
      })
    );
    const pcbMesh = new THREE.Mesh(pcbGeo, pcbMat);
    pcbMesh.position.set(0.0, 0.34, 0);
    addMesh(pcbMesh, true);

    // Vision X1 8-Core SoC Die Package
    const socMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: socTex,
        roughness: 0.3,
        metalness: 0.65,
      })
    );
    const socMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.34, 0.34, 0.028)), socMat);
    socMesh.position.set(-0.32, 0.86, 0.024);
    addMesh(socMesh, true);

    // Stamped Nickel-Silver EMI Shields
    const shieldMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        metalness: 0.88,
        roughness: 0.24,
      })
    );
    const upperShield = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.44, 0.36, 0.026)),
      shieldMat
    );
    upperShield.position.set(-0.36, 1.32, 0.024);
    addMesh(upperShield);

    const sideShield = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.28, 0.72, 0.024)),
      shieldMat
    );
    sideShield.position.set(0.64, 0.04, 0.024);
    addMesh(sideShield);

    // UFS 4.0 NAND Flash Chip
    const nandMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x181b20,
        roughness: 0.42,
        metalness: 0.22,
      })
    );
    const nandChip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.28, 0.022)), nandMat);
    nandChip.position.set(0.64, -0.52, 0.024);
    addMesh(nandChip);

    // Gold-plated B2B Connectors & MEMS Sensor IC
    const goldMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe2b84c,
        metalness: 0.94,
        roughness: 0.2,
      })
    );
    const b2b1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.16, 0.06, 0.02)), goldMat);
    b2b1.position.set(0.58, -0.84, 0.024);
    addMesh(b2b1);

    const sensorIc = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.11, 0.11, 0.02)), goldMat);
    sensorIc.position.set(-0.62, 0.84, 0.024);
    addMesh(sensorIc);
  });

  // =========================================================================
  // 4. BUILT-IN S PEN (Precision Stylus)
  // =========================================================================
  registerLayer('phone-s-pen', -0.01, 0.48, (_group, addMesh) => {
    const barrelMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x262c38,
        metalness: 0.6,
        roughness: 0.3,
      })
    );
    const accentMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        metalness: 0.75,
        roughness: 0.25,
      })
    );
    const shaft = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.044, 0.042, 1.48, 20)),
      barrelMat
    );
    shaft.position.set(-0.68, -0.78, 0);
    addMesh(shaft, true);

    const clickerCap = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.048, 0.048, 0.16, 20)),
      accentMat
    );
    clickerCap.position.set(-0.68, -1.58, 0);
    addMesh(clickerCap, true);

    const nib = new THREE.Mesh(
      trackGeo(new THREE.ConeGeometry(0.038, 0.18, 18)),
      accentMat
    );
    nib.position.set(-0.68, 0.05, 0);
    addMesh(nib);
  });

  // =========================================================================
  // 5. REAR CAMERA MODULE (200MP Quad-Lens Optical Array)
  // =========================================================================
  registerLayer('camera-module', -0.03, 0.92, (_group, addMesh) => {
    const housingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1b2028,
        metalness: 0.75,
        roughness: 0.32,
      })
    );
    const bracket = new THREE.Mesh(
      trackGeo(createExtrudedPanel(0.76, 0.96, 0.12, 0.095, 0.01, 0.01)),
      housingMat
    );
    bracket.position.set(0.42, 1.32, 0);
    addMesh(bracket, true);

    const barrelMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x64748b,
        metalness: 0.92,
        roughness: 0.18,
      })
    );
    const glassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x102a43,
        metalness: 0.15,
        roughness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        iridescence: 0.85,
        iridescenceIOR: 1.45,
      })
    );
    const sensorBackMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0b1220,
        metalness: 0.4,
        roughness: 0.25,
      })
    );

    const lenses: [number, number, number][] = [
      [0.25, 1.56, 0.125], // 200MP Main Wide
      [0.25, 1.24, 0.11],  // 50MP Ultrawide
      [0.25, 0.94, 0.115], // 50MP 5x Telephoto
      [0.57, 1.24, 0.105], // 10MP 3x Telephoto
    ];

    lenses.forEach(([lx, ly, r]) => {
      const ringGeo = trackGeo(new THREE.CylinderGeometry(r, r, 0.12, 32));
      ringGeo.rotateX(Math.PI / 2);
      const barrel = new THREE.Mesh(ringGeo, barrelMat);
      barrel.position.set(lx, ly, -0.015);
      addMesh(barrel);

      const coreGeo = trackGeo(new THREE.CylinderGeometry(r * 0.72, r * 0.72, 0.128, 28));
      coreGeo.rotateX(Math.PI / 2);
      const core = new THREE.Mesh(coreGeo, sensorBackMat);
      core.position.set(lx, ly, -0.015);
      addMesh(core);

      const opticGeo = trackGeo(new THREE.CylinderGeometry(r * 0.62, r * 0.62, 0.02, 28));
      opticGeo.rotateX(Math.PI / 2);
      const optic = new THREE.Mesh(opticGeo, glassMat);
      optic.position.set(lx, ly, -0.072);
      addMesh(optic);
    });

    const flashMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xfef3c7,
        emissive: 0xfde68a,
        emissiveIntensity: 0.25,
        roughness: 0.25,
      })
    );
    const flashGeo = trackGeo(new THREE.CylinderGeometry(0.052, 0.052, 0.05, 20));
    flashGeo.rotateX(Math.PI / 2);
    const flash = new THREE.Mesh(flashGeo, flashMat);
    flash.position.set(0.57, 1.56, -0.045);
    addMesh(flash);
  });

  // =========================================================================
  // 5. SPEAKER (Acoustic Box & Top Earpiece)
  // =========================================================================
  registerLayer('speaker', 0.01, 1.7, (_group, addMesh) => {
    const chamberMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1a1f28,
        roughness: 0.62,
        metalness: 0.25,
      })
    );
    const bottomBox = new THREE.Mesh(
      trackGeo(createExtrudedPanel(1.06, 0.34, 0.06, 0.075, 0.008, 0.008)),
      chamberMat
    );
    bottomBox.position.set(-0.24, -1.66, 0);
    addMesh(bottomBox, true);

    // Copper voice coil & neodymium magnet ring
    const magnetMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        metalness: 0.9,
        roughness: 0.22,
      })
    );
    const driverGeo = trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.082, 28));
    driverGeo.rotateX(Math.PI / 2);
    const driver = new THREE.Mesh(driverGeo, magnetMat);
    driver.position.set(-0.48, -1.66, 0);
    addMesh(driver);

    const coilMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xc87d44,
        metalness: 0.85,
        roughness: 0.25,
      })
    );
    const voiceCoil = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.08, 0.014, 12, 28)), coilMat);
    voiceCoil.position.set(-0.48, -1.66, 0.044);
    addMesh(voiceCoil);

    // Hydrophobic acoustic mesh grille
    const meshGrilleMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: speakerTex,
        roughness: 0.75,
        metalness: 0.15,
      })
    );
    const grille = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(0.46, 0.22)), meshGrilleMat);
    grille.position.set(-0.04, -1.66, 0.046);
    addMesh(grille);

    // Top earpiece acoustic unit
    const earpiece = new THREE.Mesh(
      trackGeo(createExtrudedPanel(0.48, 0.12, 0.04, 0.05, 0.006, 0.006)),
      chamberMat
    );
    earpiece.position.set(0, 1.84, 0.02);
    addMesh(earpiece, true);
  });

  // =========================================================================
  // 8. FRONT CAMERA (12MP Punch-Hole Selfie Module)
  // =========================================================================
  registerLayer('phone-front-camera', 0.095, 2.02, (_group, addMesh) => {
    const modHousing = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.18, 0.065)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x1e242e, metalness: 0.6, roughness: 0.35 }))
    );
    modHousing.position.set(0, 1.82, 0);
    addMesh(modHousing, true);

    const selfieLensGeo = trackGeo(new THREE.CylinderGeometry(0.05, 0.05, 0.075, 24));
    selfieLensGeo.rotateX(Math.PI / 2);
    const selfieLens = new THREE.Mesh(
      selfieLensGeo,
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x0f172a,
          metalness: 0.45,
          roughness: 0.08,
          clearcoat: 1.0,
        })
      )
    );
    selfieLens.position.set(0, 1.82, 0.01);
    addMesh(selfieLens);
  });

  // =========================================================================
  // 9. FRONT DISPLAY (6.9-inch Dynamic AMOLED 2X + Gorilla Armor 2)
  // =========================================================================
  registerLayer('front-display', 0.11, 2.55, (_group, addMesh) => {
    const bezelMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0b0e14,
        roughness: 0.25,
        metalness: 0.45,
      })
    );
    const displayChassis = new THREE.Mesh(
      trackGeo(createExtrudedPanel(PHONE_W - 0.04, PHONE_H - 0.04, CORNER_R - 0.02, 0.026, 0.01, 0.01)),
      bezelMat
    );
    addMesh(displayChassis, true);

    const screenMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: oledTex,
        emissiveMap: oledTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.65,
        roughness: 0.16,
        metalness: 0.05,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      })
    );
    const oledPlane = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(PHONE_W - 0.14, PHONE_H - 0.14)),
      screenMat
    );
    oledPlane.position.z = 0.024;
    addMesh(oledPlane);

    const copperBackMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xa45e33,
        metalness: 0.8,
        roughness: 0.34,
      })
    );
    const backFoil = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(PHONE_W - 0.24, PHONE_H - 0.28)),
      copperBackMat
    );
    backFoil.rotation.y = Math.PI;
    backFoil.position.z = -0.024;
    addMesh(backFoil);

    const coverGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0,
        roughness: 0.06,
        transparent: true,
        opacity: isSoftwareGl ? 0.12 : 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        depthWrite: false,
      })
    );
    const coverGlass = new THREE.Mesh(
      trackGeo(createExtrudedPanel(PHONE_W - 0.05, PHONE_H - 0.05, CORNER_R - 0.02, 0.008, 0.005, 0.005)),
      coverGlassMat
    );
    coverGlass.position.z = 0.027;
    coverGlass.renderOrder = 2;
    addMesh(coverGlass);
  });

  const layerList: LayerNode[] = [
    layers['frame'],
    layers['sim-tray'],
    layers['charging-port'],
    layers['battery'],
    layers['phone-s-pen'],
    layers['logic-board'],
    layers['camera-module'],
    layers['speaker'],
    layers['phone-front-camera'],
    layers['front-display'],
  ];

  const dispose = () => {
    disposables.forEach((d) => d.dispose());
  };

  return { root, layers, layerList, dispose };
}
