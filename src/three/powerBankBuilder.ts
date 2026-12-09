import * as THREE from 'three';
import { createGenericBoardTexture, createLaptopBatteryTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';
import { createPowerBankDisplayTexture } from './moreTextures';

export function buildProceduralPowerBank(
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

  const oledTex = trackTex(createPowerBankDisplayTexture(maxAnisotropy));
  const pcbTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'VISION 140W GAN', 'PD 3.1 · 20,000MAH · PPS')
  );
  const cellWrapTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const shellMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x202733,
      metalness: 0.85,
      roughness: 0.3,
      anisotropy: 0.55,
    })
  );
  const aluminumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x7b879a,
      metalness: 0.9,
      roughness: 0.24,
    })
  );
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0f131a,
      roughness: 0.38,
      metalness: 0.55,
    })
  );
  const copperCoilMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd08149,
      metalness: 0.88,
      roughness: 0.25,
    })
  );
  const accentCyanMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.65,
      roughness: 0.25,
    })
  );

  // 1. Anodized Ribbed Outer Chassis
  registerPart('pwr-outer-case', [0, 0, 0], [0, -0.92, 0], (_g, addMesh) => {
    const bottomTray = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.68, 0.14, 1.02)),
      shellMat
    );
    bottomTray.position.y = -0.34;
    addMesh(bottomTray, true);

    const rearWall = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.68, 0.72, 0.1)),
      shellMat
    );
    rearWall.position.set(0, -0.02, -0.46);
    addMesh(rearWall, true);

    const leftCap = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.1, 0.72, 1.02)),
      shellMat
    );
    leftCap.position.set(-1.29, -0.02, 0);
    addMesh(leftCap, true);

    // Machined corner bumper ribs
    [-0.95, 0, 0.95].forEach((x) => {
      const rib = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.08, 0.04, 1.05)),
        aluminumMat
      );
      rib.position.set(x, -0.42, 0);
      addMesh(rib);
    });
  });

  // 2. Four Automotive 21700 Cylindrical Battery Cells (20,000mAh)
  registerPart('pwr-battery-cells', [-0.24, -0.02, 0], [0, 0.2, 0], (_g, addMesh) => {
    const cellMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: cellWrapTex,
        roughness: 0.36,
        metalness: 0.2,
      })
    );
    const offsets: [number, number][] = [
      [-0.14, -0.18],
      [-0.14, 0.18],
      [0.14, -0.18],
      [0.14, 0.18],
    ];
    offsets.forEach(([cy, cz]) => {
      const cyl = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.155, 0.155, 1.72, 24)),
        cellMat
      );
      cyl.rotation.z = Math.PI / 2;
      cyl.position.set(0, cy, cz);
      addMesh(cyl, true);
    });

    // Spot-welded nickel collector busbar
    const busbar = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.05, 0.48, 0.58)),
      aluminumMat
    );
    busbar.position.set(0.88, 0, 0);
    addMesh(busbar);
  });

  // 3. Graphite & Mica Heat Shield / Insulation Layer
  registerPart('pwr-heat-shield', [0, 0.32, 0], [0, 0.66, 0], (_g, addMesh) => {
    const shield = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.38, 0.04, 0.84)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x3b4252,
          metalness: 0.65,
          roughness: 0.35,
        })
      )
    );
    addMesh(shield, true);
  });

  // 4. Qi2 15W Magnetic Wireless Charging Coil
  registerPart('pwr-wireless-coil', [-0.15, 0.44, 0], [0, 1.18, 0], (_g, addMesh) => {
    const topPad = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.42, 0.05, 0.88)),
      darkMetalMat
    );
    topPad.position.y = 0.03;
    addMesh(topPad, true);

    const ferriteBacking = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.36, 0.36, 0.03, 28)),
      darkMetalMat
    );
    ferriteBacking.position.y = -0.01;
    addMesh(ferriteBacking);

    const copperRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.24, 0.045, 14, 32)),
      copperCoilMat
    );
    copperRing.rotation.x = Math.PI / 2;
    copperRing.position.y = -0.025;
    addMesh(copperRing, true);
  });

  // 5. 140W GaN Buck-Boost PCB / Motherboard
  registerPart('pwr-pcb', [0.96, 0, 0], [0.85, 0.14, 0], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.48, 0.56, 0.72)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: pcbTex,
          roughness: 0.38,
          metalness: 0.25,
        })
      )
    );
    addMesh(pcb, true);

    const inductor = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.22, 0.22)),
      darkMetalMat
    );
    inductor.position.set(0.08, 0.1, 0.16);
    addMesh(inductor);
  });

  // 6. Dual 140W PD 3.1 USB-C Input/Output Ports (+X end)
  registerPart('pwr-usbc-port', [1.3, 0.12, 0.12], [1.45, 0.24, 0.28], (_g, addMesh) => {
    [-0.14, 0.14].forEach((zOff) => {
      const sleeve = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.16, 0.1, 0.2)),
        aluminumMat
      );
      sleeve.position.set(0, 0, zOff);
      addMesh(sleeve, true);

      const tongue = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.05, 0.035, 0.12)),
        accentCyanMat
      );
      tongue.position.set(0.06, 0, zOff);
      addMesh(tongue);
    });
  });

  // 7. 22.5W USB-A Output Port (+X end)
  registerPart('pwr-usba-port', [1.3, -0.14, -0.14], [1.45, -0.16, -0.34], (_g, addMesh) => {
    const housing = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.13, 0.28)),
      aluminumMat
    );
    addMesh(housing, true);

    const core = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.05, 0.05, 0.2)),
      accentCyanMat
    );
    core.position.x = 0.07;
    addMesh(core);
  });

  // 8. Smoked OLED Telemetry Screen (+Z front face)
  registerPart('pwr-led-display', [0.35, 0.04, 0.48], [0.32, 0.22, 0.96], (_g, addMesh) => {
    const bezel = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.12, 0.56, 0.05)),
      darkMetalMat
    );
    addMesh(bezel, true);

    const screen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.02, 0.48)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: oledTex,
          emissiveMap: oledTex,
          emissive: 0xffffff,
          emissiveIntensity: 0.42,
          roughness: 0.18,
        })
      )
    );
    screen.position.z = 0.028;
    addMesh(screen);
  });

  // 9. Knurled Power & Low-Current Mode Button
  registerPart('pwr-power-button', [-0.62, 0.06, 0.48], [-0.45, 0.22, 0.94], (_g, addMesh) => {
    const collar = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 24)),
      aluminumMat
    );
    collar.rotation.x = Math.PI / 2;
    addMesh(collar, true);

    const buttonCap = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.07, 24)),
      accentCyanMat
    );
    buttonCap.rotation.x = Math.PI / 2;
    buttonCap.position.z = 0.015;
    addMesh(buttonCap);
  });

  // 10. Integrated 240W Braided USB-C Lanyard Cable (-X side)
  registerPart('pwr-cable', [-1.34, 0.02, 0], [-1.12, 0.15, 0], (_g, addMesh) => {
    const anchorPlug = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.14, 0.22, 0.24)),
      aluminumMat
    );
    addMesh(anchorPlug, true);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.05, 0.04, 0.06),
      new THREE.Vector3(-0.36, 0.12, 0.22),
      new THREE.Vector3(-0.56, 0, 0),
      new THREE.Vector3(-0.36, -0.12, -0.22),
      new THREE.Vector3(-0.05, -0.04, -0.06),
    ]);
    const braid = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(curve, 48, 0.038, 12, false)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72 }))
    );
    addMesh(braid, true);
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
