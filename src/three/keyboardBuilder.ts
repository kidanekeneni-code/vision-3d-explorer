import * as THREE from 'three';
import { createGenericBoardTexture, createLaptopBatteryTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';

export function buildProceduralKeyboard(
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

  const pcbTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'LOGITECH MX KEYS S', 'SCISSOR DECK · LOGI BOLT')
  );
  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const anodizedCaseMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x3b424f,
      metalness: 0.78,
      roughness: 0.32,
      anisotropy: 0.55,
    })
  );
  const keycapDarkMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1a1f28,
      roughness: 0.58,
      metalness: 0.08,
    })
  );
  const keycapGraphiteMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x262d3a,
      roughness: 0.56,
      metalness: 0.08,
    })
  );
  const switchPlateMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x737d8e,
      metalness: 0.84,
      roughness: 0.28,
    })
  );
  const scissorPlasticMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.42,
      metalness: 0.05,
    })
  );
  const whiteBacklightMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0xe2e8f0,
      emissiveIntensity: 0.75,
      roughness: 0.2,
    })
  );
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x11151d,
      metalness: 0.68,
      roughness: 0.34,
    })
  );

  // 1. Slim Anodized Graphite Top Case & Internal Logic Frame
  registerPart('keys-case', [0, 0, 0], [0, -0.78, 0], (_g, addMesh) => {
    const baseTray = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.72, 0.09, 1.38)),
      anodizedCaseMat
    );
    baseTray.position.y = -0.05;
    addMesh(baseTray, true);

    // Top raised battery/logic bar along rear edge
    const rearSpine = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.72, 0.18, 0.24)),
      anodizedCaseMat
    );
    rearSpine.position.set(0, 0.02, -0.57);
    addMesh(rearSpine, true);

    // Main control PCB seated inside spine/tray
    const pcb = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.6, 0.025, 0.92)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: pcbTex,
          roughness: 0.42,
          metalness: 0.25,
        })
      )
    );
    pcb.position.set(0, -0.01, -0.02);
    addMesh(pcb, true);
  });

  // 2. Concave Scissor Keycap Set (Full Size with Numpad)
  registerPart('keys-keycaps', [0, 0.14, 0.04], [0, 1.24, 0], (_g, addMesh) => {
    const unitStep = 0.195;
    const keyH = 0.042;
    const keyDepth = 0.165;
    const rows: number[][] = [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.8, 1, 1, 1],
      [1.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.4, 1, 1, 1],
      [1.7, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.1, 1, 1, 1],
      [2.1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.5, 1, 1, 1],
      [1.2, 1.2, 1.2, 5.6, 1.2, 1.2, 1, 1, 1, 1.8, 1],
    ];

    const geoCache = new Map<number, THREE.BoxGeometry>();
    const getKeyGeo = (u: number) => {
      let geo = geoCache.get(u);
      if (!geo) {
        geo = trackGeo(new THREE.BoxGeometry(u * unitStep - 0.024, keyH, keyDepth));
        geoCache.set(u, geo);
      }
      return geo;
    };

    const startZ = -0.44;
    rows.forEach((row, rIdx) => {
      const z = startZ + rIdx * 0.185;
      let curU = 0;
      const totalU = row.reduce((a, b) => a + b, 0);
      const startX = -(totalU * unitStep) / 2;

      row.forEach((u) => {
        const cx = startX + (curU + u / 2) * unitStep;
        curU += u;
        const isMod = u > 1.05;
        const cap = new THREE.Mesh(getKeyGeo(u), isMod ? keycapDarkMat : keycapGraphiteMat);
        cap.position.set(cx, 0, z);
        addMesh(cap);
      });
    });
  });

  // 3. Low-Profile Perfect-Stroke Scissor Switches & Steel Backplate
  registerPart('keys-switches', [0, 0.07, 0.04], [0, 0.72, 0], (_g, addMesh) => {
    const plate = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.48, 0.018, 1.12)),
      switchPlateMat
    );
    addMesh(plate, true);

    const scissorGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.028, 0.11));
    for (let r = 0; r < 6; r++) {
      const z = -0.44 + r * 0.185;
      for (let c = 0; c < 17; c++) {
        if (r === 5 && c >= 4 && c <= 8 && c !== 6) continue;
        const x = -1.56 + c * 0.195;
        const mech = new THREE.Mesh(scissorGeo, scissorPlasticMat);
        mech.position.set(x, 0.022, z);
        addMesh(mech);
      }
    }
  });

  // 4. Smart White Backlighting Layer (Proximity-Activated)
  registerPart('keys-rgb-strip', [0, 0.03, 0.04], [0, 0.36, 0.18], (_g, addMesh) => {
    const diffuserSheet = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.44, 0.015, 1.08)),
      whiteBacklightMat
    );
    addMesh(diffuserSheet, true);
  });

  // 5. Integrated Front Bezel Chin
  registerPart('keys-palm-rest-area', [0, -0.02, 0.66], [0, -0.25, 0.98], (_g, addMesh) => {
    const frontChin = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.72, 0.075, 0.16)),
      anodizedCaseMat
    );
    frontChin.rotation.x = 0.08;
    addMesh(frontChin, true);
  });

  // 6. USB-C Charging Port & Included USB-C Cable
  registerPart('keys-usbc-cable', [-1.25, 0.04, -0.72], [-0.45, 0.28, -1.05], (_g, addMesh) => {
    const portHousing = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.07, 0.16)),
      switchPlateMat
    );
    portHousing.position.z = 0.06;
    addMesh(portHousing, true);

    const plug = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.13, 0.055, 0.2)),
      darkMetalMat
    );
    plug.position.z = -0.14;
    addMesh(plug, true);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, -0.24),
      new THREE.Vector3(0.05, 0, -0.58),
      new THREE.Vector3(0.42, -0.02, -0.82),
    ]);
    const cable = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(curve, 18, 0.024, 10, false)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.72 }))
    );
    addMesh(cable);
  });

  // 7. Rechargeable Li-Po Battery (1500 mAh)
  registerPart('keys-battery', [0, 0.02, -0.56], [0, -0.46, -0.62], (_g, addMesh) => {
    const cell = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.56, 0.09, 0.18)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: batteryTex,
          roughness: 0.42,
          metalness: 0.18,
        })
      )
    );
    addMesh(cell, true);
  });

  // 8. Bluetooth Low Energy + Logi Bolt USB Receiver
  registerPart('keys-bluetooth', [1.22, 0.03, -0.56], [0.85, 0.22, -0.85], (_g, addMesh) => {
    const rfBoard = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.38, 0.03, 0.16)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x0f2738, roughness: 0.4 }))
    );
    addMesh(rfBoard, true);

    const dongle = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.075, 0.22)),
      darkMetalMat
    );
    dongle.position.set(0.38, 0, -0.22);
    addMesh(dongle, true);

    const usbTip = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.14, 0.055, 0.14)),
      switchPlateMat
    );
    usbTip.position.set(0.38, 0, -0.38);
    addMesh(usbTip);
  });

  // 9. Hand-Proximity & Ambient Light Sensor Array
  registerPart('keys-backlight-sensor', [0, 0.06, -0.48], [0, 0.48, -0.52], (_g, addMesh) => {
    const sensorStrip = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.46, 0.035, 0.07)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.2 }))
    );
    addMesh(sensorStrip, true);
  });

  // 10. Rear Power Toggle Switch
  registerPart('keys-power-switch', [1.56, 0.05, -0.71], [1.22, 0.2, -0.92], (_g, addMesh) => {
    const bezel = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.06, 0.06)),
      darkMetalMat
    );
    addMesh(bezel, true);

    const slider = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.07, 0.045, 0.08)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.3 }))
    );
    slider.position.set(0.03, 0, -0.02);
    addMesh(slider, true);
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
