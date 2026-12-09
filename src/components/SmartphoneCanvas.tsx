import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { DeviceId, LayerPartId } from '../data/hardwareData';
import {
  buildProceduralDysonSupersonic,
  buildProceduralDysonV15,
  buildProceduralInstantPotDuo,
  buildProceduralKitchenAid,
  buildProceduralNinebotMaxG2,
} from '../three/batch3AppliancesBuilder';
import {
  buildProceduralGalaxyZFold7,
  buildProceduralGoProHero13,
  buildProceduralIPhone17Pro,
  buildProceduralQuest3S,
  buildProceduralSwitch2,
} from '../three/batch3ElectronicsBuilder';
import { buildProceduralBuds } from '../three/budsBuilder';
import { buildProceduralCamera } from '../three/cameraBuilder';
import { buildProceduralCar } from '../three/carBuilder';
import { buildProceduralConsole } from '../three/consoleBuilder';
import { buildProceduralCycle } from '../three/cycleBuilder';
import { buildProceduralDrone } from '../three/droneBuilder';
import { buildProceduralHeadphones } from '../three/headphonesBuilder';
import { buildProceduralKeyboard } from '../three/keyboardBuilder';
import { buildProceduralLamp } from '../three/lampBuilder';
import { buildProceduralLaptop, BuiltDevice } from '../three/laptopBuilder';
import { buildProceduralMonitor } from '../three/monitorBuilder';
import { buildProceduralMouse } from '../three/mouseBuilder';
import { buildProceduralSmartphone } from '../three/phoneBuilder';
import { buildProceduralPowerBank } from '../three/powerBankBuilder';
import { buildProceduralRouter } from '../three/routerBuilder';
import { buildProceduralSmartSpeaker } from '../three/speakerBuilder';
import { buildProceduralTablet } from '../three/tabletBuilder';
import { createContactShadowTexture } from '../three/textures';
import { buildProceduralTv } from '../three/tvBuilder';
import { buildProceduralWatch } from '../three/watchBuilder';

interface SmartphoneCanvasProps {
  deviceId: DeviceId;
  explodePercent: number;
  selectedPartId: LayerPartId | null;
  autoRotate: boolean;
  xrayMode: boolean;
  arMode?: boolean;
  cameraResetTrigger: number;
  focusPartTrigger: { partId: LayerPartId; seq: number } | null;
  onSelectPart: (partId: LayerPartId | null) => void;
}

function getDeviceCameraSetup(deviceId: DeviceId): {
  pos: THREE.Vector3;
  target: THREE.Vector3;
  floorY: number;
  maxDist: number;
} {
  switch (deviceId) {
    case 'vision-book-14':
      return {
        pos: new THREE.Vector3(3.35, 2.05, 4.55),
        target: new THREE.Vector3(0, -0.05, -0.2),
        floorY: -1.75,
        maxDist: 12.5,
      };
    case 'vision-sound-pro':
      return {
        pos: new THREE.Vector3(2.45, 0.9, 4.35),
        target: new THREE.Vector3(0, -0.1, 0),
        floorY: -1.85,
        maxDist: 11.5,
      };
    case 'vision-play-one':
      return {
        pos: new THREE.Vector3(2.65, 2.25, 5.25),
        target: new THREE.Vector3(0.25, -0.05, 0.15),
        floorY: -1.55,
        maxDist: 13.0,
      };
    case 'vision-tab-11':
      return {
        pos: new THREE.Vector3(2.85, 1.05, 4.75),
        target: new THREE.Vector3(0, 0, 0),
        floorY: -1.65,
        maxDist: 12.0,
      };
    case 'vision-watch-one':
      return {
        pos: new THREE.Vector3(2.35, 0.85, 4.05),
        target: new THREE.Vector3(0, 0, 0),
        floorY: -2.4,
        maxDist: 10.5,
      };
    case 'vision-view-65':
      return {
        pos: new THREE.Vector3(3.35, 1.15, 6.4),
        target: new THREE.Vector3(0.2, 0.05, 0),
        floorY: -1.45,
        maxDist: 16.0,
      };
    case 'vision-cam-one':
      return {
        pos: new THREE.Vector3(2.75, 1.05, 4.35),
        target: new THREE.Vector3(0, 0.05, 0.1),
        floorY: -1.45,
        maxDist: 11.5,
      };
    case 'vision-home-one':
      return {
        pos: new THREE.Vector3(2.55, 1.05, 4.15),
        target: new THREE.Vector3(0, 0.05, 0),
        floorY: -1.65,
        maxDist: 11.0,
      };
    case 'vision-buds-one':
      return {
        pos: new THREE.Vector3(2.25, 1.15, 3.85),
        target: new THREE.Vector3(0, 0.05, 0),
        floorY: -1.55,
        maxDist: 10.5,
      };
    case 'vision-drone-one':
      return {
        pos: new THREE.Vector3(2.95, 1.65, 4.65),
        target: new THREE.Vector3(0, 0.05, 0),
        floorY: -1.45,
        maxDist: 12.5,
      };
    case 'vision-air-one':
      return {
        pos: new THREE.Vector3(2.85, 1.5, 4.45),
        target: new THREE.Vector3(0, 0.15, -0.05),
        floorY: -1.35,
        maxDist: 12.0,
      };
    case 'vision-keys-one':
      return {
        pos: new THREE.Vector3(2.75, 2.25, 3.85),
        target: new THREE.Vector3(0, 0.05, 0.1),
        floorY: -1.35,
        maxDist: 12.0,
      };
    case 'vision-mouse-one':
      return {
        pos: new THREE.Vector3(-2.25, 1.45, -3.15),
        target: new THREE.Vector3(0, 0.05, 0.05),
        floorY: -1.35,
        maxDist: 10.5,
      };
    case 'vision-display-27':
      return {
        pos: new THREE.Vector3(3.2, 1.15, 5.9),
        target: new THREE.Vector3(0, 0.15, 0),
        floorY: -1.65,
        maxDist: 15.0,
      };
    case 'vision-power-20k':
      return {
        pos: new THREE.Vector3(2.65, 1.35, 3.95),
        target: new THREE.Vector3(0, 0.08, 0),
        floorY: -1.45,
        maxDist: 11.0,
      };
    case 'vision-car-one':
      return {
        pos: new THREE.Vector3(3.6, 1.55, 4.65),
        target: new THREE.Vector3(0, 0.05, 0),
        floorY: -1.15,
        maxDist: 14.5,
      };
    case 'vision-cycle-one':
      return {
        pos: new THREE.Vector3(2.15, 0.85, 3.85),
        target: new THREE.Vector3(0, 0.1, 0),
        floorY: -1.15,
        maxDist: 12.0,
      };
    case 'vision-lamp-one':
      return {
        pos: new THREE.Vector3(2.35, 0.95, 3.65),
        target: new THREE.Vector3(0.22, -0.05, 0),
        floorY: -1.25,
        maxDist: 11.0,
      };
    case 'iphone-17-pro':
      return {
        pos: new THREE.Vector3(2.95, 0.75, 4.35),
        target: new THREE.Vector3(0, 0, 0),
        floorY: -2.25,
        maxDist: 10.5,
      };
    case 'galaxy-z-fold7':
      return {
        pos: new THREE.Vector3(2.65, 0.9, 4.65),
        target: new THREE.Vector3(0, 0, 0),
        floorY: -2.05,
        maxDist: 11.5,
      };
    case 'switch-2':
      return {
        pos: new THREE.Vector3(2.85, 1.05, 5.2),
        target: new THREE.Vector3(0.25, -0.05, -0.15),
        floorY: -1.55,
        maxDist: 13.5,
      };
    case 'quest-3s':
      return {
        pos: new THREE.Vector3(2.75, 1.1, 4.55),
        target: new THREE.Vector3(0, -0.1, 0),
        floorY: -1.55,
        maxDist: 12.0,
      };
    case 'gopro-hero13':
      return {
        pos: new THREE.Vector3(2.25, 0.85, 3.75),
        target: new THREE.Vector3(0, 0, 0),
        floorY: -1.45,
        maxDist: 10.5,
      };
    case 'dyson-v15':
      return {
        pos: new THREE.Vector3(2.85, 0.95, 4.65),
        target: new THREE.Vector3(0.05, 0, 0),
        floorY: -1.45,
        maxDist: 12.5,
      };
    case 'ninebot-max-g2':
      return {
        pos: new THREE.Vector3(2.95, 1.05, 4.85),
        target: new THREE.Vector3(0, 0.05, 0),
        floorY: -1.35,
        maxDist: 13.0,
      };
    case 'kitchenaid-artisan':
      return {
        pos: new THREE.Vector3(2.75, 1.05, 4.35),
        target: new THREE.Vector3(-0.15, 0.05, 0),
        floorY: -1.35,
        maxDist: 12.0,
      };
    case 'dyson-supersonic':
      return {
        pos: new THREE.Vector3(2.55, 0.9, 4.05),
        target: new THREE.Vector3(0.2, 0.05, 0),
        floorY: -1.65,
        maxDist: 11.5,
      };
    case 'instant-pot-duo':
      return {
        pos: new THREE.Vector3(2.75, 1.05, 4.25),
        target: new THREE.Vector3(0, 0.1, 0),
        floorY: -1.35,
        maxDist: 11.5,
      };
    case 'vision-one':
    default:
      return {
        pos: new THREE.Vector3(3.15, 0.85, 4.45),
        target: new THREE.Vector3(0, 0, 0),
        floorY: -2.35,
        maxDist: 10.5,
      };
  }
}

function isOuterShellPart(id: LayerPartId): boolean {
  return (
    id === 'frame' ||
    id === 'front-display' ||
    id === 'book-display-panel' ||
    id === 'book-bottom-case' ||
    id === 'book-keyboard' ||
    id === 'sound-headband' ||
    id === 'sound-left-cup' ||
    id === 'sound-right-cup' ||
    id === 'sound-carrying-case' ||
    id === 'play-console-body' ||
    id === 'play-controller-body' ||
    id === 'tab-display-panel' ||
    id === 'tab-frame' ||
    id === 'watch-display' ||
    id === 'watch-case' ||
    id === 'watch-strap' ||
    id === 'view-display-panel' ||
    id === 'view-back-cover' ||
    id === 'cam-body-grip' ||
    id === 'cam-display-screen' ||
    id === 'home-body' ||
    id === 'home-touch-controls' ||
    id === 'buds-left-earbud' ||
    id === 'buds-right-earbud' ||
    id === 'buds-charging-case' ||
    id === 'drone-body' ||
    id === 'air-body' ||
    id === 'keys-case' ||
    id === 'keys-keycaps' ||
    id === 'mouse-top-shell' ||
    id === 'mouse-left-click' ||
    id === 'mouse-right-click' ||
    id === 'mon-display-panel' ||
    id === 'mon-back-cover' ||
    id === 'pwr-outer-case' ||
    id === 'car-body-chassis' ||
    id === 'car-windshield-glass' ||
    id === 'cycle-frame' ||
    id === 'lamp-base' ||
    id === 'lamp-head' ||
    id === 'lamp-bulb-glass' ||
    id === 'lamp-shade' ||
    id === 'ip17-display' ||
    id === 'ip17-unibody' ||
    id === 'fold7-main-display' ||
    id === 'fold7-cover-display' ||
    id === 'fold7-frame' ||
    id === 'sw2-display' ||
    id === 'sw2-kickstand' ||
    id === 'q3s-head-strap' ||
    id === 'gp13-waterproof-seal' ||
    id === 'v15-bin' ||
    id === 'nb2-deck' ||
    id === 'ka-motor-head' ||
    id === 'ka-bowl' ||
    id === 'ka-base' ||
    id === 'sup-body' ||
    id === 'ipd-outer-housing' ||
    id === 'ipd-lid'
  );
}

function buildDeviceAssembly(
  deviceId: DeviceId,
  maxAnisotropy: number,
  isSoftwareGl: boolean
): BuiltDevice {
  if (deviceId === 'vision-book-14') {
    return buildProceduralLaptop(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-sound-pro') {
    return buildProceduralHeadphones(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-play-one') {
    return buildProceduralConsole(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-tab-11') {
    return buildProceduralTablet(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-watch-one') {
    return buildProceduralWatch(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-view-65') {
    return buildProceduralTv(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-cam-one') {
    return buildProceduralCamera(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-home-one') {
    return buildProceduralSmartSpeaker(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-buds-one') {
    return buildProceduralBuds(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-drone-one') {
    return buildProceduralDrone(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-air-one') {
    return buildProceduralRouter(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-keys-one') {
    return buildProceduralKeyboard(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-mouse-one') {
    return buildProceduralMouse(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-display-27') {
    return buildProceduralMonitor(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-power-20k') {
    return buildProceduralPowerBank(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-car-one') {
    return buildProceduralCar(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-cycle-one') {
    return buildProceduralCycle(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'vision-lamp-one') {
    return buildProceduralLamp(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'iphone-17-pro') {
    return buildProceduralIPhone17Pro(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'galaxy-z-fold7') {
    return buildProceduralGalaxyZFold7(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'switch-2') {
    return buildProceduralSwitch2(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'quest-3s') {
    return buildProceduralQuest3S(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'gopro-hero13') {
    return buildProceduralGoProHero13(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'dyson-v15') {
    return buildProceduralDysonV15(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'ninebot-max-g2') {
    return buildProceduralNinebotMaxG2(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'kitchenaid-artisan') {
    return buildProceduralKitchenAid(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'dyson-supersonic') {
    return buildProceduralDysonSupersonic(maxAnisotropy, isSoftwareGl);
  }
  if (deviceId === 'instant-pot-duo') {
    return buildProceduralInstantPotDuo(maxAnisotropy, isSoftwareGl);
  }

  // Samsung Galaxy S25 Ultra smartphone (adapt existing phoneBuilder output without modifying phoneBuilder.ts)
  const phone = buildProceduralSmartphone(maxAnisotropy, isSoftwareGl);
  phone.root.rotation.y = -0.18;
  return {
    root: phone.root,
    layerList: phone.layerList.map((layer) => ({
      id: layer.id,
      group: layer.group,
      basePos: new THREE.Vector3(0, 0, layer.baseZ),
      explodeOffset: new THREE.Vector3(0, 0, layer.explodeZ - layer.baseZ),
      meshes: layer.meshes,
      wireframes: layer.wireframes,
    })),
    dispose: phone.dispose,
  };
}

// Reusable scratch math objects (zero GC in render loop)
const _camGoal = new THREE.Vector3();
const _targetGoal = new THREE.Vector3();
const _pointerNdc = new THREE.Vector2();
const _emissiveHighlight = new THREE.Color(0x6d28d9);

export function SmartphoneCanvas({
  deviceId,
  explodePercent,
  selectedPartId,
  autoRotate,
  xrayMode,
  arMode = false,
  cameraResetTrigger,
  focusPartTrigger,
  onSelectPart,
}: SmartphoneCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  const deviceIdRef = useRef<DeviceId>(deviceId);
  const explodeTargetRef = useRef(explodePercent / 100);
  const selectedPartRef = useRef<LayerPartId | null>(selectedPartId);
  const hoveredPartRef = useRef<LayerPartId | null>(null);
  const autoRotateRef = useRef(autoRotate);
  const xrayRef = useRef(xrayMode);
  const arModeRef = useRef(arMode);
  const onSelectPartRef = useRef(onSelectPart);

  const initialSetup = getDeviceCameraSetup(deviceId);
  const cameraAnimRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: initialSetup.pos.clone(),
    target: initialSetup.target.clone(),
  });

  const requestRenderRef = useRef<(() => void) | null>(null);
  const applyVisualStatesRef = useRef<(() => void) | null>(null);
  const applyArModeRef = useRef<(() => void) | null>(null);
  const swapDeviceRef = useRef<((nextDeviceId: DeviceId) => void) | null>(null);

  useEffect(() => {
    onSelectPartRef.current = onSelectPart;
  }, [onSelectPart]);

  useEffect(() => {
    if (deviceId !== deviceIdRef.current) {
      deviceIdRef.current = deviceId;
      hoveredPartRef.current = null;
      swapDeviceRef.current?.(deviceId);
    }
  }, [deviceId]);

  useEffect(() => {
    explodeTargetRef.current = explodePercent / 100;
    requestRenderRef.current?.();
  }, [explodePercent]);

  useEffect(() => {
    selectedPartRef.current = selectedPartId;
    applyVisualStatesRef.current?.();
    requestRenderRef.current?.();
  }, [selectedPartId]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    requestRenderRef.current?.();
  }, [autoRotate]);

  useEffect(() => {
    xrayRef.current = xrayMode;
    applyVisualStatesRef.current?.();
    requestRenderRef.current?.();
  }, [xrayMode]);

  useEffect(() => {
    arModeRef.current = arMode;
    applyArModeRef.current?.();
    requestRenderRef.current?.();
  }, [arMode]);

  useEffect(() => {
    if (cameraResetTrigger > 0) {
      const setup = getDeviceCameraSetup(deviceIdRef.current);
      cameraAnimRef.current.pos.copy(setup.pos);
      cameraAnimRef.current.target.copy(setup.target);
      cameraAnimRef.current.active = true;
      requestRenderRef.current?.();
    }
  }, [cameraResetTrigger]);

  useEffect(() => {
    if (!focusPartTrigger) return;
    const { partId } = focusPartTrigger;
    const currentDevice = deviceIdRef.current;
    const setup = getDeviceCameraSetup(currentDevice);

    if (currentDevice === 'vision-one') {
      if (partId === 'camera-module') {
        cameraAnimRef.current.pos.set(2.4, 0.9, -4.2);
      } else if (partId === 'frame' || partId === 'sim-tray' || partId === 'phone-s-pen') {
        cameraAnimRef.current.pos.set(-3.6, 0.3, 2.8);
      } else if (partId === 'charging-port') {
        cameraAnimRef.current.pos.set(2.1, -1.5, 3.6);
      } else {
        cameraAnimRef.current.pos.set(2.9, 0.75, 4.1);
      }
      cameraAnimRef.current.target.set(0, 0, 0);
    } else if (currentDevice === 'vision-play-one') {
      if (partId === 'play-controller-body') {
        cameraAnimRef.current.pos.set(3.2, 1.5, 3.6);
        cameraAnimRef.current.target.set(1.5, -0.15, 0.5);
      } else if (partId === 'play-hdmi-port') {
        cameraAnimRef.current.pos.set(-2.5, 1.4, -4.5);
        cameraAnimRef.current.target.copy(setup.target);
      } else {
        cameraAnimRef.current.pos.copy(setup.pos);
        cameraAnimRef.current.target.copy(setup.target);
      }
    } else if (partId === 'book-magsafe') {
      cameraAnimRef.current.pos.set(-3.8, 1.45, 2.9);
      cameraAnimRef.current.target.copy(setup.target);
    } else if (
      partId === 'tab-rear-camera' ||
      partId === 'tab-smart-connector' ||
      partId === 'sound-carrying-case' ||
      partId === 'watch-hr-sensor' ||
      partId === 'watch-charging-contacts' ||
      partId === 'watch-strap' ||
      partId === 'view-back-cover' ||
      partId === 'view-wall-mount' ||
      partId === 'cam-display-screen' ||
      partId === 'cam-viewfinder' ||
      partId === 'home-power-cable' ||
      partId === 'buds-hr-sensor' ||
      partId === 'air-ethernet-ports' ||
      partId === 'air-reset-button' ||
      partId === 'air-wall-mount' ||
      partId === 'air-psu' ||
      partId === 'keys-usbc-cable' ||
      partId === 'keys-bluetooth' ||
      partId === 'keys-power-switch' ||
      partId === 'mon-back-cover' ||
      partId === 'mon-ports' ||
      partId === 'mon-displayport' ||
      partId === 'mon-hdmi-port' ||
      partId === 'mon-controls' ||
      partId === 'mon-vesa-mount' ||
      partId === 'mon-stand' ||
      partId === 'car-charging-port' ||
      partId === 'car-electric-motor' ||
      partId === 'lamp-power-contacts' ||
      partId === 'ip17-rear-camera' ||
      partId === 'ip17-unibody' ||
      partId === 'fold7-cover-display' ||
      partId === 'fold7-rear-camera' ||
      partId === 'sw2-kickstand' ||
      partId === 'q3s-left-lens' ||
      partId === 'q3s-right-lens' ||
      partId === 'gp13-rear-touchscreen' ||
      partId === 'v15-charging-dock' ||
      partId === 'v15-lcd' ||
      partId === 'sup-temp-controls' ||
      partId === 'ipd-condensation-collector' ||
      partId === 'ipd-power-cord' ||
      partId === 'ka-power-cord'
    ) {
      cameraAnimRef.current.pos.set(-setup.pos.x * 0.85, setup.pos.y, -setup.pos.z);
      cameraAnimRef.current.target.copy(setup.target);
    } else if (partId === 'sw2-dock') {
      cameraAnimRef.current.pos.set(3.85, 1.1, 3.6);
      cameraAnimRef.current.target.set(1.3, -0.2, -0.5);
    } else if (partId === 'mouse-dongle') {
      cameraAnimRef.current.pos.set(2.15, 1.35, 3.25);
      cameraAnimRef.current.target.set(0, 0, 0.5);
    } else if (partId === 'mouse-optical-sensor' || partId === 'mouse-ptfe-feet') {
      cameraAnimRef.current.pos.set(-2.2, -1.35, -2.55);
      cameraAnimRef.current.target.set(0, -0.3, 0);
    } else if (partId === 'pwr-cable') {
      cameraAnimRef.current.pos.set(2.85, 0.95, 3.15);
      cameraAnimRef.current.target.set(0.65, -0.45, 0.12);
    } else if (partId === 'drone-remote-controller') {
      cameraAnimRef.current.pos.set(3.45, 1.15, 3.15);
      cameraAnimRef.current.target.set(1.85, -0.25, 0.35);
    } else if (partId === 'lamp-hue-bridge') {
      cameraAnimRef.current.pos.set(2.55, 0.65, 2.25);
      cameraAnimRef.current.target.set(1.18, -0.35, 0);
    } else if (partId === 'view-remote') {
      cameraAnimRef.current.pos.set(4.1, 0.4, 3.1);
      cameraAnimRef.current.target.set(2.55, -0.9, 0.85);
    } else {
      cameraAnimRef.current.pos.copy(setup.pos);
      cameraAnimRef.current.target.copy(setup.target);
    }
    cameraAnimRef.current.active = true;
    requestRenderRef.current?.();
  }, [focusPartTrigger]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(arModeRef.current ? 0x000000 : 0x090b0f, arModeRef.current ? 0 : 1);

    const initW = Math.max(container.clientWidth, 300);
    const initH = Math.max(container.clientHeight, 300);
    renderer.setSize(initW, initH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const bgColor = new THREE.Color(0x090b0f);
    const bgFog = new THREE.FogExp2(0x090b0f, 0.028);
    const scene = new THREE.Scene();
    scene.background = arModeRef.current ? null : bgColor;
    scene.fog = arModeRef.current ? null : bgFog;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const startSetup = getDeviceCameraSetup(deviceIdRef.current);
    const camera = new THREE.PerspectiveCamera(38, initW / initH, 0.1, 65);
    camera.position.copy(startSetup.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 2.2;
    controls.maxDistance = startSetup.maxDist;
    controls.enablePan = false;
    controls.autoRotateSpeed = 1.35;
    controls.target.copy(startSetup.target);

    // 3-Point Studio Lighting Rig + Softboxes
    const hemiLight = new THREE.HemisphereLight(0xddd6fe, 0x10141d, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.2);
    keyLight.position.set(4.8, 6.5, 5.5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -4.2;
      keyLight.shadow.camera.right = 4.2;
      keyLight.shadow.camera.top = 4.2;
      keyLight.shadow.camera.bottom = -4.2;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 18;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa78bfa, 1.35);
    rimLight.position.set(-4.8, 3.2, -5.2);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxLeft = new THREE.RectAreaLight(0xede9fe, 2.2, 4, 6);
      softboxLeft.position.set(-4.2, 1.5, 2.8);
      softboxLeft.lookAt(0, 0, 0);
      scene.add(softboxLeft);
    }

    // Ground Contact Shadow & Studio Ring
    const shadowTex = createContactShadowTexture();
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const shadowPlaneGeo = new THREE.PlaneGeometry(6.4, 6.4);
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = startSetup.floorY;
    scene.add(shadowPlane);

    const ringGeo = new THREE.RingGeometry(2.3, 2.34, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const stageRing = new THREE.Mesh(ringGeo, ringMat);
    stageRing.rotation.x = -Math.PI / 2;
    stageRing.position.y = startSetup.floorY + 0.02;
    scene.add(stageRing);

    const applyArMode = () => {
      const ar = arModeRef.current;
      if (ar) {
        scene.background = null;
        scene.fog = null;
        renderer.setClearColor(0x000000, 0);
        shadowPlane.visible = false;
        stageRing.visible = false;
      } else {
        scene.background = bgColor;
        scene.fog = bgFog;
        renderer.setClearColor(0x090b0f, 1);
        shadowPlane.visible = true;
        stageRing.visible = true;
      }
    };
    applyArModeRef.current = applyArMode;
    applyArMode();

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    let activeDevice: BuiltDevice = buildDeviceAssembly(
      deviceIdRef.current,
      maxAnisotropy,
      isSoftwareGl
    );
    scene.add(activeDevice.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const applyVisualStates = () => {
      const selected = selectedPartRef.current;
      const hovered = hoveredPartRef.current;
      const isXray = xrayRef.current;

      activeDevice.layerList.forEach((layer) => {
        const isSelected = layer.id === selected;
        const isHovered = layer.id === hovered;
        const isOuterShell = isOuterShellPart(layer.id);

        layer.meshes.forEach((mesh) => {
          const mat = mesh.material as THREE.MeshStandardMaterial;
          const origOpacity = mesh.userData.origOpacity as number;
          const origTransparent = mesh.userData.origTransparent as boolean;
          const origDepthWrite = mesh.userData.origDepthWrite as boolean;
          const origEmissive = mesh.userData.origEmissive as number;
          const origEmissiveIntensity = mesh.userData.origEmissiveIntensity as number;

          if (isXray && !isSelected) {
            mat.transparent = true;
            mat.opacity = isOuterShell ? Math.min(origOpacity, 0.2) : Math.min(origOpacity, 0.6);
            mat.depthWrite = false;
          } else {
            mat.transparent = origTransparent;
            mat.opacity = origOpacity;
            mat.depthWrite = origDepthWrite;
          }

          if (mat.emissive) {
            if (isSelected) {
              mat.emissive.copy(_emissiveHighlight);
              mat.emissiveIntensity = 0.45;
            } else if (isHovered) {
              mat.emissive.copy(_emissiveHighlight);
              mat.emissiveIntensity = 0.2;
            } else {
              mat.emissive.setHex(origEmissive);
              mat.emissiveIntensity = origEmissiveIntensity;
            }
          }
          mat.needsUpdate = true;
        });

        layer.wireframes.forEach((wf) => {
          const lineMat = wf.material as THREE.LineBasicMaterial;
          if (isSelected) {
            wf.visible = true;
            lineMat.color.setHex(0x8b5cf6);
            lineMat.opacity = 0.88;
          } else if (isXray) {
            wf.visible = true;
            lineMat.color.setHex(0xa78bfa);
            lineMat.opacity = 0.34;
          } else if (isHovered) {
            wf.visible = true;
            lineMat.color.setHex(0xc4b5fd);
            lineMat.opacity = 0.42;
          } else {
            wf.visible = false;
            lineMat.opacity = 0;
          }
        });
      });
    };

    applyVisualStatesRef.current = applyVisualStates;
    applyVisualStates();

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let currentExplode = explodeTargetRef.current;
    let lastTime = performance.now();
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;

      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        renderDirty = false;

        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        const targetExplode = explodeTargetRef.current;
        const explodeDelta = Math.abs(targetExplode - currentExplode);
        if (explodeDelta > 0.0008) {
          currentExplode = isSoftwareGl
            ? targetExplode
            : THREE.MathUtils.damp(currentExplode, targetExplode, 7.5, dt);
          if (Math.abs(targetExplode - currentExplode) <= 0.0008) {
            currentExplode = targetExplode;
          }
        } else {
          currentExplode = targetExplode;
        }

        activeDevice.layerList.forEach((layer) => {
          layer.group.position.set(
            layer.basePos.x + layer.explodeOffset.x * currentExplode,
            layer.basePos.y + layer.explodeOffset.y * currentExplode,
            layer.basePos.z + layer.explodeOffset.z * currentExplode
          );
        });

        let camMoving = false;
        if (cameraAnimRef.current.active) {
          _camGoal.copy(cameraAnimRef.current.pos);
          _targetGoal.copy(cameraAnimRef.current.target);
          if (isSoftwareGl) {
            camera.position.copy(_camGoal);
            controls.target.copy(_targetGoal);
            cameraAnimRef.current.active = false;
          } else {
            const k = 1 - Math.exp(-6.5 * dt);
            camera.position.lerp(_camGoal, k);
            controls.target.lerp(_targetGoal, k);
            if (
              camera.position.distanceTo(_camGoal) < 0.02 &&
              controls.target.distanceTo(_targetGoal) < 0.02
            ) {
              camera.position.copy(_camGoal);
              controls.target.copy(_targetGoal);
              cameraAnimRef.current.active = false;
            } else {
              camMoving = true;
            }
          }
        }

        controls.autoRotate = !isSoftwareGl && autoRotateRef.current;
        const controlsMoved = controls.update();

        renderer.render(scene, camera);

        const finishFrame = () => {
          renderBusy = false;
          const needsMore =
            renderDirty ||
            camMoving ||
            Math.abs(explodeTargetRef.current - currentExplode) > 0.0008 ||
            (!isSoftwareGl && autoRotateRef.current) ||
            (!isSoftwareGl && controlsMoved);
          if (needsMore && !disposed) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(finishFrame);
        } else {
          finishFrame();
        }
      });
    };

    requestRenderRef.current = requestRender;

    // Device switcher handler (keeps renderer & RoomEnvironment intact)
    swapDeviceRef.current = (nextId: DeviceId) => {
      scene.remove(activeDevice.root);
      activeDevice.dispose();

      activeDevice = buildDeviceAssembly(nextId, maxAnisotropy, isSoftwareGl);
      scene.add(activeDevice.root);

      const nextSetup = getDeviceCameraSetup(nextId);
      shadowPlane.position.y = nextSetup.floorY;
      stageRing.position.y = nextSetup.floorY + 0.02;
      controls.maxDistance = nextSetup.maxDist;

      camera.position.copy(nextSetup.pos);
      controls.target.copy(nextSetup.target);
      cameraAnimRef.current.active = false;

      currentExplode = explodeTargetRef.current;
      activeDevice.layerList.forEach((layer) => {
        layer.group.position.set(
          layer.basePos.x + layer.explodeOffset.x * currentExplode,
          layer.basePos.y + layer.explodeOffset.y * currentExplode,
          layer.basePos.z + layer.explodeOffset.z * currentExplode
        );
      });

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }
      applyVisualStates();
      requestRender();
    };

    requestRender();

    const onControlStart = () => {
      cameraAnimRef.current.active = false;
    };
    const onControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let downX = 0;
    let downY = 0;
    let lastHoverTime = 0;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const pickPart = (clientX: number, clientY: number): LayerPartId | null => {
      updatePointer(clientX, clientY);
      raycaster.setFromCamera(_pointerNdc, camera);
      const hits = raycaster.intersectObjects(activeDevice.root.children, true);
      for (const hit of hits) {
        const partId = hit.object.userData?.partId as LayerPartId | undefined;
        if (partId) return partId;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 6) return;
      const hitPart = pickPart(e.clientX, e.clientY);
      onSelectPartRef.current(hitPart);
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverTime < 60) return;
      lastHoverTime = now;

      const hitPart = pickPart(e.clientX, e.clientY);
      if (hitPart !== hoveredPartRef.current) {
        hoveredPartRef.current = hitPart;
        renderer.domElement.style.cursor = hitPart ? 'pointer' : 'grab';
        applyVisualStates();
        requestRender();
      }
    };

    const onPointerLeave = () => {
      if (hoveredPartRef.current !== null) {
        hoveredPartRef.current = null;
        renderer.domElement.style.cursor = 'grab';
        applyVisualStates();
        requestRender();
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 280);
        const h = Math.max(entry.contentRect.height, 280);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        requestRender();
      }
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      activeDevice.dispose();
      shadowTex.dispose();
      shadowPlaneGeo.dispose();
      shadowPlaneMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none ${
        arMode ? 'bg-transparent' : 'bg-[#090B0F]'
      }`}
    >
      <div ref={containerRef} className="w-full h-full" />
      {contextLost && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#090B0F] p-6 text-center">
          <p className="text-base font-medium text-slate-200">
            3D Viewport paused due to graphics context reset
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Refresh the page or select a part below to continue inspecting device specs.
          </p>
        </div>
      )}
    </div>
  );
}
