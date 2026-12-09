import * as THREE from 'three';
import { createGenericBoardTexture } from './extraTextures';
import { BuiltDevice, createPartRegistrar } from './laptopBuilder';
import { createAcousticKnitTexture, createSpeakerTouchTopTexture } from './moreTextures';

export function buildProceduralSmartSpeaker(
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

  const knitTex = trackTex(createAcousticKnitTexture(maxAnisotropy));
  const touchTex = trackTex(createSpeakerTouchTopTexture(maxAnisotropy));
  const moboTex = trackTex(
    createGenericBoardTexture(maxAnisotropy, 'ECHO 4TH GEN', 'ZIGBEE · ALEXA · BT/WIFI')
  );

  const { layerList, registerPart } = createPartRegistrar(
    root,
    isSoftwareGl,
    trackGeo,
    trackMat
  );

  const aluminumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x646e7d,
      metalness: 0.88,
      roughness: 0.25,
      anisotropy: 0.55,
    })
  );
  const darkChassisMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x151922,
      roughness: 0.5,
      metalness: 0.35,
    })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc87442,
      metalness: 0.88,
      roughness: 0.25,
    })
  );

  // 1. Spherical Acoustic Fabric Shell (Amazon Echo 4th gen orb)
  registerPart('home-body', [0, 0.04, 0], [0, 0.15, -1.25], (_g, addMesh) => {
    const knitMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: knitTex,
        roughness: 0.84,
        metalness: 0.04,
        side: THREE.DoubleSide,
      })
    );
    // Open spherical acoustic mesh (flattened slightly at top buttons and bottom base)
    const sphereShell = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(1.22, 42, 28, 0, Math.PI * 2, 0.34, Math.PI - 0.72)),
      knitMat
    );
    addMesh(sphereShell, true);
  });

  // 2. Top Physical Control Buttons (+, -, Action, Mic Mute)
  registerPart('home-touch-controls', [0, 1.14, 0], [0, 1.52, 0], (_g, addMesh) => {
    const topDeck = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.42, 0.48, 0.08, 32)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          map: touchTex,
          roughness: 0.28,
          metalness: 0.12,
        })
      )
    );
    addMesh(topDeck, true);

    const buttonOffsets: [number, number, number][] = [
      [-0.22, 0, 0x94a3b8],
      [0.22, 0, 0x94a3b8],
      [0, -0.22, 0x38bdf8],
      [0, 0.22, 0xef4444],
    ];
    buttonOffsets.forEach(([bx, bz, col]) => {
      const cap = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.065, 0.072, 0.04, 18)),
        trackMat(new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 }))
      );
      cap.position.set(bx, 0.05, bz);
      addMesh(cap);
    });
  });

  // 3. Bottom-Perimeter Alexa LED Light Ring
  registerPart('home-led-ring', [0, -0.96, 0], [0, -1.08, 0.45], (_g, addMesh) => {
    const halo = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.76, 0.045, 14, 48)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x0ea5e9,
          emissiveIntensity: 0.95,
          roughness: 0.16,
        })
      )
    );
    halo.rotation.x = Math.PI / 2;
    addMesh(halo, true);
  });

  // 4. Far-Field Microphone Array
  registerPart('home-mic-array', [0, 0.88, 0], [0, 0.92, 0], (_g, addMesh) => {
    const ringPcb = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.56, 0.56, 0.04, 32)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x0f2720, roughness: 0.48, metalness: 0.25 }))
    );
    addMesh(ringPcb, true);

    const goldMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.9, roughness: 0.22 })
    );
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const mic = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.09, 0.045, 0.07)), goldMat);
      mic.position.set(Math.cos(a) * 0.42, 0.03, Math.sin(a) * 0.42);
      mic.rotation.y = -a;
      addMesh(mic);
    }
  });

  // 5. Wi-Fi / Bluetooth / Zigbee Module
  registerPart('home-wifi-bt', [0, 0.52, -0.25], [0.85, 0.52, -0.45], (_g, addMesh) => {
    const shield = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.48, 0.07, 0.42)),
      aluminumMat
    );
    addMesh(shield, true);

    const ant = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.6, 0.02, 0.1)),
      copperMat
    );
    ant.position.set(0, 0.045, 0.12);
    addMesh(ant);
  });

  // 6. Dual 0.8-inch Front-Firing Tweeters
  registerPart('home-tweeter', [0, 0.12, 0.62], [0, 0.22, 1.05], (_g, addMesh) => {
    [-0.36, 0.36].forEach((tx) => {
      const horn = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.24, 0.15, 0.14, 24)),
        darkChassisMat
      );
      horn.rotation.x = Math.PI / 2;
      horn.rotation.z = tx > 0 ? -0.22 : 0.22;
      horn.position.set(tx, 0, 0);
      addMesh(horn, true);

      const dome = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.11, 20, 14)),
        trackMat(
          new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.28, metalness: 0.42 })
        )
      );
      dome.position.set(tx, 0, 0.06);
      addMesh(dome);
    });
  });

  // 7. Main Logic Board (AZ1 Neural Edge + DAC)
  registerPart('home-motherboard', [0, 0.22, -0.15], [-0.88, 0.18, 0.25], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.68, 0.68, 0.05, 32)),
      trackMat(new THREE.MeshStandardMaterial({ map: moboTex, roughness: 0.48, metalness: 0.3 }))
    );
    addMesh(pcb, true);

    const dspDie = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.3, 0.06, 0.3)),
      aluminumMat
    );
    dspDie.position.y = 0.045;
    addMesh(dspDie, true);
  });

  // 8. 3.0-inch Neodymium Woofer
  registerPart('home-woofer', [0, -0.34, 0.28], [0, -0.22, 0.98], (_g, addMesh) => {
    const surround = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.56, 0.07, 14, 36)),
      darkChassisMat
    );
    surround.rotation.x = 0.45;
    surround.position.set(0, 0.1, 0.08);
    addMesh(surround, true);

    const cone = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.56, 0.24, 0.26, 32)),
      aluminumMat
    );
    cone.rotation.x = 0.45;
    addMesh(cone, true);

    const magnet = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 28)),
      copperMat
    );
    magnet.rotation.x = 0.45;
    magnet.position.set(0, -0.18, -0.12);
    addMesh(magnet, true);
  });

  // 9. Base & Internal Mounting Foot
  registerPart('home-base', [0, -1.04, 0], [0, -1.35, 0], (_g, addMesh) => {
    const footDisc = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.74, 0.68, 0.14, 36)),
      darkChassisMat
    );
    addMesh(footDisc, true);

    const siliconePad = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.66, 0.66, 0.04, 32)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x0b0e13, roughness: 0.88 }))
    );
    siliconePad.position.y = -0.07;
    addMesh(siliconePad);
  });

  // 10. Rear DC Power Port & Adapter Cable
  registerPart('home-power-cable', [0, -0.84, -0.78], [0, -0.96, -1.32], (_g, addMesh) => {
    const barrelPort = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.22, 16)),
      aluminumMat
    );
    barrelPort.rotation.x = Math.PI / 2;
    addMesh(barrelPort, true);

    const plug = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.14, 0.26)),
      darkChassisMat
    );
    plug.position.z = -0.18;
    addMesh(plug, true);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, -0.25),
      new THREE.Vector3(0, -0.05, -0.62),
      new THREE.Vector3(0.32, -0.1, -0.98),
      new THREE.Vector3(0.7, -0.12, -1.18),
    ]);
    const cord = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(curve, 24, 0.042, 12, false)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x272d38, roughness: 0.78 }))
    );
    addMesh(cord, true);
  });

  return {
    root,
    layerList,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
