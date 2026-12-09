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
    alt: 'Samsung Galaxy S25 Ultra studio product visual',
    sourceKind: 'nano-banana-render',
    caption: '6.9" Dynamic AMOLED 2X · Snapdragon 8 Elite',
  },
  'vision-book-14': {
    url: '/src/assets/images/nano_vision_book_14_studio_1796824579627.jpg',
    alt: 'Apple MacBook Air 13-inch (M4, 2025) studio product visual',
    sourceKind: 'nano-banana-render',
    caption: '13.6" Liquid Retina · Apple M4 · Fanless',
  },
  'vision-sound-pro': {
    url: '/src/assets/images/nano_vision_sound_pro_studio_1796824567933.jpg',
    alt: 'Sony WH-1000XM5 wireless headphones studio product visual',
    sourceKind: 'nano-banana-render',
    caption: '30mm Drivers · 8 Microphones · 30h ANC',
  },
  'vision-play-one': {
    url: '/src/assets/images/studio/vision-play-one.svg',
    alt: 'Sony PlayStation 5 console and DualSense controller studio visual',
    sourceKind: 'studio-vector',
    caption: '825GB Custom SSD · 4K 120Hz · DualSense',
  },
  'vision-tab-11': {
    url: '/src/assets/images/studio/vision-tab-11.svg',
    alt: 'Apple iPad Air 11-inch (M3, 2025) studio product visual',
    sourceKind: 'studio-vector',
    caption: '11" Liquid Retina · Apple M3 Chip',
  },
  'vision-watch-one': {
    url: '/src/assets/images/studio/vision-watch-one.svg',
    alt: 'Apple Watch Series 10 studio product visual',
    sourceKind: 'studio-vector',
    caption: 'Wide-Angle OLED · S10 SiP · 50m Water Resistance',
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
    title: 'Samsung Galaxy S25 Ultra Exploded Assembly',
    alt: 'Exploded diagram of Samsung Galaxy S25 Ultra smartphone showing separated layers',
    caption:
      'Exploded view separating the display, quad rear cameras, Snapdragon 8 Elite board, 5000 mAh battery, S Pen, and titanium frame.',
    labels: [
      'Titanium Frame',
      'SIM Tray & USB-C',
      '5000 mAh Battery',
      'Built-in S Pen',
      'Snapdragon 8 Elite Board',
      '200MP Quad Camera',
      '6.9" Dynamic AMOLED 2X',
    ],
  },
  'vision-drone-one': {
    url: '/src/assets/images/nano_vision_drone_one_exploded_1796824580524.jpg',
    title: 'Vision Drone One Exploded Assembly Diagram',
    alt: 'Exploded technical illustration of Vision Drone One showing propellers, gimbal, flight controller, and battery',
    caption:
      'Concept exploded illustration separating propulsion, flight controller, gimbal, and power stack.',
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
    title: 'Apple iPad Air 11-inch (M3, 2025) Exploded Assembly',
    alt: 'Exploded diagram of Apple iPad Air 11-inch (M3, 2025) showing display, aluminium enclosure, battery, speakers, and M3 board',
    caption:
      'Exploded view isolating the Liquid Retina display, aluminium enclosure, landscape stereo speakers, Smart Connector, and Apple M3 board.',
    labels: [
      '11" Liquid Retina Display',
      'Aluminium Enclosure',
      '28.93 Wh Battery',
      'Apple M3 Logic Board',
      'Landscape Stereo Speakers',
      'Smart Connector & Cameras',
    ],
  },
};
