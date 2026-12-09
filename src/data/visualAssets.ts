import { DeviceId } from './hardwareData';

export interface DeviceStudioVisual {
  url: string;
  alt: string;
  sourceKind: 'nano-banana-render' | 'studio-vector';
  caption: string;
}

export interface ExplodedIllustration {
  url: string;
  title: string;
  alt: string;
  caption: string;
  labels: string[];
}

export const DEVICE_STUDIO_VISUALS: Record<DeviceId, DeviceStudioVisual> = {
  'vision-one': {
    url: '/src/assets/images/nano_vision_one_studio_1796824568006.jpg',
    alt: 'Vision One flagship smartphone dark-studio product visual',
    sourceKind: 'nano-banana-render',
    caption: 'Grade 5 Titanium · 50MP Triple Camera',
  },
  'vision-book-14': {
    url: '/src/assets/images/nano_vision_book_14_studio_1796824579627.jpg',
    alt: 'Vision Book 14 laptop dark-studio product visual',
    sourceKind: 'nano-banana-render',
    caption: '14.2" 3K OLED · CNC Aluminum Unibody',
  },
  'vision-sound-pro': {
    url: '/src/assets/images/nano_vision_sound_pro_studio_1796824567933.jpg',
    alt: 'Vision Sound Pro wireless headphones dark-studio product visual',
    sourceKind: 'nano-banana-render',
    caption: '40mm Planar Drivers · Brushed Steel Yoke',
  },
  'vision-play-one': {
    url: '/src/assets/images/studio/vision-play-one.svg',
    alt: 'Vision Play One console and wireless controller dark-studio product visual',
    sourceKind: 'studio-vector',
    caption: '12-TFLOP Console + Wireless Controller',
  },
  'vision-tab-11': {
    url: '/src/assets/images/studio/vision-tab-11.svg',
    alt: 'Vision Tab 11 pro tablet dark-studio product visual',
    sourceKind: 'studio-vector',
    caption: '11" Pro OLED Slate · Aluminum Chassis',
  },
  'vision-watch-one': {
    url: '/src/assets/images/studio/vision-watch-one.svg',
    alt: 'Vision Watch One smartwatch dark-studio product visual',
    sourceKind: 'studio-vector',
    caption: '45mm Titanium Case · Sapphire Glass',
  },
  'vision-view-65': {
    url: '/src/assets/images/studio/vision-view-65.svg',
    alt: 'Vision View 65 4K QD-OLED smart TV dark-studio product visual',
    sourceKind: 'studio-vector',
    caption: '65" 4K 144Hz QD-OLED · Ultra-Thin Bezel',
  },
  'vision-cam-one': {
    url: '/src/assets/images/studio/vision-cam-one.svg',
    alt: 'Vision Cam One mirrorless camera dark-studio product visual',
    sourceKind: 'studio-vector',
    caption: '45MP Full-Frame · 50mm f/1.4 Prime Lens',
  },
  'vision-home-one': {
    url: '/src/assets/images/studio/vision-home-one.svg',
    alt: 'Vision Home One smart speaker dark-studio product visual',
    sourceKind: 'studio-vector',
    caption: 'Acoustic Knit Cylinder · 360° Waveguide',
  },
  'vision-buds-one': {
    url: '/src/assets/images/studio/vision-buds-one.svg',
    alt: 'Vision Buds One earbuds and charging case dark-studio product visual',
    sourceKind: 'studio-vector',
    caption: 'USB-C Charging Case · 11mm Dynamic Drivers',
  },
  'vision-drone-one': {
    url: '/src/assets/images/studio/vision-drone-one.svg',
    alt: 'Vision Drone One foldable camera drone dark-studio product visual',
    sourceKind: 'studio-vector',
    caption: 'Foldable Carbon Arms · 3-Axis 4K Gimbal',
  },
  'vision-air-one': {
    url: '/src/assets/images/studio/vision-air-one.svg',
    alt: 'Vision Air One Wi-Fi 7 tri-antenna router dark-studio product visual',
    sourceKind: 'studio-vector',
    caption: 'Tri-Band Wi-Fi 7 · High-Gain Beamforming',
  },
  'vision-keys-one': {
    url: '/src/assets/images/studio/vision-keys-one.svg',
    alt: 'Vision Keys One mechanical keyboard dark-studio product visual',
    sourceKind: 'studio-vector',
    caption: '75% Gasket-Mount · Hot-Swap Switches',
  },
  'vision-mouse-one': {
    url: '/src/assets/images/studio/vision-mouse-one.svg',
    alt: 'Vision Mouse One wireless mouse dark-studio product visual',
    sourceKind: 'studio-vector',
    caption: '58g Ultralight · 26,000 DPI Optical Sensor',
  },
  'vision-display-27': {
    url: '/src/assets/images/studio/vision-display-27.svg',
    alt: 'Vision Display 27 5K monitor dark-studio product visual',
    sourceKind: 'studio-vector',
    caption: '27" 5K IPS Black · 96W USB-C Studio Stand',
  },
  'vision-power-20k': {
    url: '/src/assets/images/studio/vision-power-20k.svg',
    alt: 'Vision Power 20K GaN power bank dark-studio product visual',
    sourceKind: 'studio-vector',
    caption: '20,000 mAh · 140W GaN PD 3.1 + OLED',
  },
  'vision-car-one': {
    url: '/src/assets/images/studio/vision-car-one.svg',
    alt: 'Vision Car One electric coupe dark-studio product visual',
    sourceKind: 'studio-vector',
    caption: '82 kWh Skateboard Pack · 320 kW EV Drive',
  },
  'vision-cycle-one': {
    url: '/src/assets/images/studio/vision-cycle-one.svg',
    alt: 'Vision Cycle One road bicycle dark-studio product visual',
    sourceKind: 'studio-vector',
    caption: 'Toray Carbon Frame · Hydraulic Disc Drivetrain',
  },
  'vision-lamp-one': {
    url: '/src/assets/images/studio/vision-lamp-one.svg',
    alt: 'Vision Lamp One precision desk lamp dark-studio product visual',
    sourceKind: 'studio-vector',
    caption: 'CRI 98+ LED Array · CNC Articulated Arm',
  },
};

export const EXPLODED_ILLUSTRATIONS: Partial<Record<DeviceId, ExplodedIllustration>> = {
  'vision-one': {
    url: '/src/assets/images/nano_vision_one_exploded_1796824568829.jpg',
    title: 'Vision One Exploded Assembly Diagram',
    alt: 'Exploded technical illustration of Vision One smartphone showing separated internal layers',
    caption:
      'AI-generated technical illustration showing the 7-layer back-to-front smartphone stack.',
    labels: [
      'Back Glass & Qi Coil',
      'Titanium Mid-Frame',
      '5000 mAh Battery',
      '12-Layer Logic Board',
      '50MP Triple Camera',
      'Stereo Speaker',
      '6.7" LTPO OLED',
    ],
  },
  'vision-drone-one': {
    url: '/src/assets/images/nano_vision_drone_one_exploded_1796824580524.jpg',
    title: 'Vision Drone One Exploded Assembly Diagram',
    alt: 'Exploded technical illustration of Vision Drone One showing propellers, gimbal, flight controller, and battery',
    caption:
      'AI-generated technical illustration separating the propulsion, flight controller, gimbal, and power stack.',
    labels: [
      '4× Folding Propellers',
      'Carbon Fuselage Shell',
      'Flight Controller PCB',
      '3-Axis 4K Gimbal',
      'LiPo Flight Battery',
      'Landing Legs',
    ],
  },
  'vision-tab-11': {
    url: '/src/assets/images/nano_vision_tab_11_exploded_1796824572248.jpg',
    title: 'Vision Tab 11 Exploded Assembly Diagram',
    alt: 'Exploded technical illustration of Vision Tab 11 tablet showing display, unibody, battery, speakers, and board',
    caption:
      'AI-generated technical illustration isolating the OLED glass, unibody frame, quad speakers, and logic board.',
    labels: [
      '11" Pro OLED Display',
      'Aluminum Unibody Frame',
      'Dual-Cell Battery',
      'Vision M-Series Board',
      'Quad Stereo Speakers',
      'Rear Camera & Cover',
    ],
  },
};
