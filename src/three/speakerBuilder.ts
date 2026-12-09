import * as THREE from 'three';
import { createConsolePsuTexture, createGenericBoardTexture } from './extraTextures';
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
    createGenericBoardTexture(maxAnisotropy, 'VISION HOME DSP', '6-MIC · CLASS-D AMP')
  );
  const psuTex = trackTex(createConsolePsuTexture(maxAnisotropy));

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

  // 1. Speaker Grille / Body (360° hollow knit sleeve + weighted foot)
  registerPart('home-body', [0, 0, 0], [0, 0, -1.35], (_g, addMesh) => {
    const knitMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: knitTex,
        roughness: 0.82,
        metalness: 0.05,
        side: THREE.DoubleSide,
      })
    );
    const sleeve = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.95, 0.98, 2.08, 40, 1, true)),
      knitMat
    );
    addMesh(sleeve, true);

    const baseFoot = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.98, 0.92, 0.14, 36)),
      darkChassisMat
    );
    baseFoot.position.y = -1.08;
    addMesh(baseFoot, true);
  });

  // 2. Touch Controls (Etched Top Capacitive Glass)
  registerPart('home-touch-controls', [0, 1.12, 0], [0, 1.48, 0], (_g, addMesh) => {
    const capPlate = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.88, 0.9, 0.06, 36)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          map: touchTex,
          roughness: 0.22,
          metalness: 0.1,
          clearcoat: 0.8,
        })
      )
    );
    addMesh(capPlate, true);
  });

  // 3. LED Ring
  registerPart('home-led-ring', [0, 1.04, 0], [0, 1.15, 0], (_g, addMesh) => {
    const halo = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.86, 0.032, 12, 48)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x38bdf8,
          emissiveIntensity: 0.9,
          roughness: 0.18,
        })
      )
    );
    halo.rotation.x = Math.PI / 2;
    addMesh(halo, true);
  });

  // 4. Microphone Array (6 MEMS Beamforming Ring)
  registerPart('home-mic-array', [0, 0.92, 0], [0, 0.78, 0], (_g, addMesh) => {
    const ringPcb = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.8, 0.8, 0.04, 32)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x0f2720, roughness: 0.48, metalness: 0.25 }))
    );
    addMesh(ringPcb, true);

    const goldMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.9, roughness: 0.22 })
    );
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const mic = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.11, 0.05, 0.08)), goldMat);
      mic.position.set(Math.cos(a) * 0.66, 0.035, Math.sin(a) * 0.66);
      mic.rotation.y = -a;
      addMesh(mic);
    }
  });

  // 5. Wi-Fi / Bluetooth Module
  registerPart('home-wifi-bt', [0, 0.68, 0], [0.92, 0.55, 0.45], (_g, addMesh) => {
    const shield = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.54, 0.07, 0.44)),
      aluminumMat
    );
    addMesh(shield, true);

    const ant = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.68, 0.02, 0.12)),
      copperMat
    );
    ant.position.set(0, 0.05, 0.12);
    addMesh(ant);
  });

  // 6. Tweeter (20mm Silk-Dome Waveguide)
  registerPart('home-tweeter', [0, 0.42, 0], [0, 0.35, 0.92], (_g, addMesh) => {
    const horn = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.44, 0.22, 0.22, 32)),
      darkChassisMat
    );
    addMesh(horn, true);

    const silkDome = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.16, 24, 16)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, metalness: 0.4 }))
    );
    silkDome.position.y = 0.06;
    addMesh(silkDome);
  });

  // 7. Motherboard / Chip
  registerPart('home-motherboard', [0, 0.12, 0], [-0.95, 0.12, 0.55], (_g, addMesh) => {
    const pcb = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.76, 0.76, 0.05, 32)),
      trackMat(new THREE.MeshStandardMaterial({ map: moboTex, roughness: 0.48, metalness: 0.3 }))
    );
    addMesh(pcb, true);

    const dspDie = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.32, 0.06, 0.32)),
      aluminumMat
    );
    dspDie.position.y = 0.045;
    addMesh(dspDie, true);
  });

  // 8. Woofer (4.0" Long-Throw Neodymium)
  registerPart('home-woofer', [0, -0.34, 0], [0, -0.25, 0.98], (_g, addMesh) => {
    const surround = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.68, 0.08, 14, 36)),
      darkChassisMat
    );
    surround.rotation.x = Math.PI / 2;
    surround.position.y = 0.14;
    addMesh(surround, true);

    const cone = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.68, 0.28, 0.28, 32)),
      aluminumMat
    );
    addMesh(cone, true);

    const magnet = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.38, 0.38, 0.24, 28)),
      copperMat
    );
    magnet.position.y = -0.24;
    addMesh(magnet, true);
  });

  // 9. Power Supply (65W Switching PSU)
  registerPart('home-psu', [0, -0.82, 0], [0, -0.88, 0.1], (_g, addMesh) => {
    const board = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.72, 0.72, 0.06, 28)),
      trackMat(new THREE.MeshStandardMaterial({ map: psuTex, roughness: 0.48, metalness: 0.25 }))
    );
    addMesh(board, true);

    const coil = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.16, 0.05, 10, 24)),
      copperMat
    );
    coil.rotation.x = Math.PI / 2;
    coil.position.set(0.24, 0.06, 0);
    addMesh(coil);
  });

  // 10. Power Cable
  registerPart('home-power-cable', [0, -0.98, -0.62], [0, -1.08, -1.28], (_g, addMesh) => {
    const plug = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.24, 0.16, 0.34)),
      darkChassisMat
    );
    addMesh(plug, true);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, -0.15),
      new THREE.Vector3(0, -0.02, -0.58),
      new THREE.Vector3(0.35, -0.05, -0.95),
      new THREE.Vector3(0.75, -0.06, -1.15),
    ]);
    const cord = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(curve, 24, 0.05, 12, false)),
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
