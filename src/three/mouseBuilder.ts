import * as THREE from 'three';
import { createGenericBoardTexture, createLaptopBatteryTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';

export function buildProceduralMouse(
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
    createGenericBoardTexture(maxAnisotropy, 'VISION MOUSE 4K PCB', 'PAW3395 · OPTICAL · 58G')
  );
  const batteryTex = trackTex(createLaptopBatteryTexture(maxAnisotropy));

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const shellMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x1e2430,
      roughness: 0.44,
      metalness: 0.16,
      clearcoat: 0.25,
      clearcoatRoughness: 0.35,
    })
  );
  const paddleMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x252d3c,
      roughness: 0.38,
      metalness: 0.18,
      clearcoat: 0.32,
      clearcoatRoughness: 0.3,
    })
  );
  const aluminumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x7c8799,
      metalness: 0.9,
      roughness: 0.24,
      anisotropy: 0.55,
    })
  );
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x10141c,
      roughness: 0.36,
      metalness: 0.6,
    })
  );
  const accentCyanMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.75,
      roughness: 0.25,
    })
  );
  const ptfeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.2,
      metalness: 0.05,
    })
  );

  // Mouse oriented with front nose toward -Z, palm hump toward +Z, thumb side at -X

  // 1. Sculpted Ultralight Palm Top Shell
  registerPart('mouse-top-shell', [0, 0.22, 0.32], [0, 1.15, 0.32], (_g, addMesh) => {
    const humpGeo = trackGeo(new THREE.SphereGeometry(0.84, 32, 22, 0, Math.PI * 2, 0, Math.PI * 0.52));
    humpGeo.scale(0.92, 0.54, 1.24);
    const hump = new THREE.Mesh(humpGeo, shellMat);
    addMesh(hump, true);

    const rearSkirt = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.76, 0.8, 0.14, 32)),
      shellMat
    );
    rearSkirt.scale.set(0.96, 1, 1.2);
    rearSkirt.position.set(0, -0.06, 0.04);
    addMesh(rearSkirt);
  });

  // 2. Left Click Paddle & Optical Micro-Switch (-X front)
  registerPart('mouse-left-click', [-0.38, 0.2, -0.78], [-0.36, 0.96, -0.58], (_g, addMesh) => {
    const paddle = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.56, 0.075, 0.92)),
      paddleMat
    );
    paddle.rotation.x = 0.22;
    paddle.rotation.z = 0.08;
    addMesh(paddle, true);

    const switchBlock = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.14, 0.09, 0.22)),
      darkMetalMat
    );
    switchBlock.position.set(0.02, -0.11, -0.05);
    addMesh(switchBlock);
  });

  // 3. Right Click Paddle & Optical Micro-Switch (+X front)
  registerPart('mouse-right-click', [0.38, 0.2, -0.78], [0.36, 0.96, -0.58], (_g, addMesh) => {
    const paddle = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.56, 0.075, 0.92)),
      paddleMat
    );
    paddle.rotation.x = 0.22;
    paddle.rotation.z = -0.08;
    addMesh(paddle, true);

    const switchBlock = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.14, 0.09, 0.22)),
      darkMetalMat
    );
    switchBlock.position.set(-0.02, -0.11, -0.05);
    addMesh(switchBlock);
  });

  // 4. Skeletonized Scroll Wheel & Optical Encoder
  registerPart('mouse-scroll-wheel', [0, 0.24, -0.76], [0, 1.3, -0.42], (_g, addMesh) => {
    const wheelCore = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.16, 0.16, 0.11, 24)),
      aluminumMat
    );
    wheelCore.rotation.z = Math.PI / 2;
    addMesh(wheelCore, true);

    const tread = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.155, 0.026, 12, 24)),
      darkMetalMat
    );
    tread.rotation.y = Math.PI / 2;
    addMesh(tread);

    const encoder = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.08, 0.13, 0.13)),
      aluminumMat
    );
    encoder.position.set(-0.14, -0.04, 0);
    addMesh(encoder);
  });

  // 5. Dual Thumb Side Buttons (-X flank)
  registerPart('mouse-side-buttons', [-0.74, 0.08, -0.14], [-0.95, 0.22, -0.05], (_g, addMesh) => {
    [-0.22, 0.22].forEach((zOff) => {
      const btn = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.08, 0.12, 0.34)),
        aluminumMat
      );
      btn.position.set(0, 0, zOff);
      addMesh(btn, true);
    });
  });

  // 6. Lightweight 500mAh Li-Po Battery
  registerPart('mouse-battery', [0, 0.12, 0.24], [0, 0.54, 0.18], (_g, addMesh) => {
    const cell = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.56, 0.11, 0.72)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: batteryTex,
          roughness: 0.42,
          metalness: 0.15,
        })
      )
    );
    addMesh(cell, true);
  });

  // 7. Weight-Relieved PCB & Base Skates
  registerPart('mouse-pcb', [0, -0.06, -0.04], [0, -0.26, 0], (_g, addMesh) => {
    const baseChassis = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.73, 0.76, 0.055, 28)),
      darkMetalMat
    );
    baseChassis.scale.set(0.95, 1, 1.66);
    baseChassis.position.y = -0.05;
    addMesh(baseChassis, true);

    const pcb = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.92, 0.03, 1.56)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: pcbTex,
          roughness: 0.38,
          metalness: 0.25,
        })
      )
    );
    pcb.position.y = 0.01;
    addMesh(pcb, true);

    // Virgin-grade PTFE glides on underside
    [-0.9, 0.9].forEach((z) => {
      const skate = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.82, 0.016, 0.24)),
        ptfeMat
      );
      skate.position.set(0, -0.085, z);
      addMesh(skate);
    });
  });

  // 8. 26,000 DPI PAW3395 Optical Sensor
  registerPart('mouse-optical-sensor', [0, -0.15, -0.06], [0, -0.92, 0], (_g, addMesh) => {
    const sensorIc = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.24, 0.045, 0.24)),
      darkMetalMat
    );
    sensorIc.position.y = 0.04;
    addMesh(sensorIc, true);

    const irPrism = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.14, 0.1, 0.07, 20)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x38bdf8,
          roughness: 0.1,
          transmission: 0.55,
          transparent: true,
          opacity: 0.85,
        })
      )
    );
    irPrism.position.y = -0.015;
    addMesh(irPrism);

    const glideRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.18, 0.018, 10, 24)),
      ptfeMat
    );
    glideRing.rotation.x = Math.PI / 2;
    glideRing.position.y = -0.04;
    addMesh(glideRing);
  });

  // 9. Angled Front USB-C Charging Port
  registerPart('mouse-usbc-port', [0, -0.04, -1.24], [0, 0.04, -0.92], (_g, addMesh) => {
    const portSleeve = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.24, 0.095, 0.22)),
      aluminumMat
    );
    portSleeve.rotation.x = -0.16;
    addMesh(portSleeve, true);

    const cavity = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.16, 0.045, 0.05)),
      darkMetalMat
    );
    cavity.position.set(0, 0.01, -0.1);
    addMesh(cavity);
  });

  // 10. 4KHz Low-Latency Wireless Receiver Dongle
  registerPart('mouse-dongle', [0, -0.07, 1.56], [0.45, -0.14, 0.95], (_g, addMesh) => {
    const body = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.36, 0.14, 0.44)),
      shellMat
    );
    addMesh(body, true);

    const usbPlug = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.2, 0.075, 0.18)),
      aluminumMat
    );
    usbPlug.position.set(0, 0, -0.28);
    addMesh(usbPlug, true);

    const statusLed = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.16, 0.02, 0.04)),
      accentCyanMat
    );
    statusLed.position.set(0, 0.075, 0.06);
    addMesh(statusLed);
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
