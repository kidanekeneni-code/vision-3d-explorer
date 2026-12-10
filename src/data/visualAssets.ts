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
    url: '/src/assets/images/galaxy_s25_ultra_studio_1796890493600.jpg',
    alt: 'Samsung Galaxy S25 Ultra studio product visual',
    sourceKind: 'nano-banana-render',
    caption: '6.9" Dynamic AMOLED 2X · Snapdragon 8 Elite',
  },
  'vision-book-14': {
    url: '/src/assets/images/macbook_air_m4_studio_1796837975057.jpg',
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
    caption: '1TB / 825GB SSD · 4K 120Hz · DualSense',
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
    caption: 'LTPO3 Always-On OLED · S10 SiP · 50m',
  },
  'vision-view-65': {
    url: '/src/assets/images/studio/vision-view-65.svg',
    alt: 'LG OLED evo C5 65-inch (2025) TV studio product visual',
    sourceKind: 'studio-vector',
    caption: '65" 4K OLED evo · 144Hz · α9 AI Gen8',
  },
  'vision-cam-one': {
    url: '/src/assets/images/studio/vision-cam-one.svg',
    alt: 'Sony Alpha A7 IV camera studio product visual',
    sourceKind: 'studio-vector',
    caption: '33MP Full-Frame Exmor R · BIONZ XR · 4K 60p',
  },
  'vision-home-one': {
    url: '/src/assets/images/studio/vision-home-one.svg',
    alt: 'Amazon Echo (4th generation) smart speaker studio product visual',
    sourceKind: 'studio-vector',
    caption: '3.0" Woofer · Two 0.8" Tweeters · Zigbee Hub',
  },
  'vision-buds-one': {
    url: '/src/assets/images/studio/vision-buds-one.svg',
    alt: 'Apple AirPods Pro 3 earbuds and charging case studio product visual',
    sourceKind: 'studio-vector',
    caption: 'Apple H3 · ANC · Heart-Rate Sensing · IP57',
  },
  'vision-drone-one': {
    url: '/src/assets/images/studio/vision-drone-one.svg',
    alt: 'DJI Mini 4 Pro camera drone studio product visual',
    sourceKind: 'studio-vector',
    caption: 'Under 249g · 48MP 4K/60fps HDR · 3-Axis Gimbal',
  },
  'vision-air-one': {
    url: '/src/assets/images/studio/vision-air-one.svg',
    alt: 'TP-Link Archer BE550 Wi-Fi 7 router studio product visual',
    sourceKind: 'studio-vector',
    caption: 'Wi-Fi 7 · Up to 9.3 Gbps · 5× 2.5G Ports',
  },
  'vision-keys-one': {
    url: '/src/assets/images/studio/vision-keys-one.svg',
    alt: 'Logitech MX Keys S low-profile keyboard studio product visual',
    sourceKind: 'studio-vector',
    caption: 'Low-Profile Keys · Smart Backlighting · Logi Bolt',
  },
  'vision-mouse-one': {
    url: '/src/assets/images/studio/vision-mouse-one.svg',
    alt: 'Logitech G PRO X SUPERLIGHT 2 wireless mouse studio product visual',
    sourceKind: 'studio-vector',
    caption: '60g · HERO 2 Sensor (32,000 DPI) · LIGHTSPEED',
  },
  'vision-display-27': {
    url: '/src/assets/images/studio/vision-display-27.svg',
    alt: 'Dell UltraSharp 27 4K USB-C Hub Monitor U2723QE studio product visual',
    sourceKind: 'studio-vector',
    caption: '27" 4K IPS Black · 98% DCI-P3 · 90W USB-C Hub',
  },
  'vision-power-20k': {
    url: '/src/assets/images/studio/vision-power-20k.svg',
    alt: 'Anker 737 Power Bank (PowerCore 24K) studio product visual',
    sourceKind: 'studio-vector',
    caption: '24,000 mAh · Up to 140W Output · Smart Display',
  },
  'vision-car-one': {
    url: '/src/assets/images/studio/vision-car-one.svg',
    alt: 'Tesla Model 3 Long Range AWD (2024) electric car studio product visual',
    sourceKind: 'studio-vector',
    caption: 'Dual-Motor AWD · 341 mi EPA Range · 15.4" Screen',
  },
  'vision-cycle-one': {
    url: '/src/assets/images/studio/vision-cycle-one.svg',
    alt: 'Trek Domane AL 2 (2024) endurance road bicycle studio product visual',
    sourceKind: 'studio-vector',
    caption: 'Aluminium Frame · Carbon Fork · Shimano Claris',
  },
  'vision-lamp-one': {
    url: '/src/assets/images/studio/vision-lamp-one.svg',
    alt: 'Philips Hue White and Color Ambiance E27 smart bulb studio product visual',
    sourceKind: 'studio-vector',
    caption: '1100 Lumens · 16M Colours · Bluetooth & Zigbee',
  },
  'iphone-17-pro': {
    url: '/src/assets/images/studio/iphone-17-pro.svg',
    alt: 'Apple iPhone 17 Pro smartphone studio product visual',
    sourceKind: 'studio-vector',
    caption: '6.3" LTPO Super Retina XDR · Apple A19 Pro · 48MP Triple',
  },
  'galaxy-z-fold7': {
    url: '/src/assets/images/studio/galaxy-z-fold7.svg',
    alt: 'Samsung Galaxy Z Fold7 foldable smartphone studio product visual',
    sourceKind: 'studio-vector',
    caption: '8" Main AMOLED 120Hz · Snapdragon 8 Elite · 200MP Main',
  },
  'switch-2': {
    url: '/src/assets/images/studio/switch-2.svg',
    alt: 'Nintendo Switch 2 games console studio product visual',
    sourceKind: 'studio-vector',
    caption: '7.9" 1080p 120Hz HDR · Custom Nvidia · Magnetic Joy-Con 2',
  },
  'quest-3s': {
    url: '/src/assets/images/studio/quest-3s.svg',
    alt: 'Meta Quest 3S VR headset and Touch Plus controllers studio visual',
    sourceKind: 'studio-vector',
    caption: 'Snapdragon XR2 Gen 2 · 1832×1920 Per Eye · Touch Plus',
  },
  'gopro-hero13': {
    url: '/src/assets/images/studio/gopro-hero13.svg',
    alt: 'GoPro HERO13 Black action camera studio product visual',
    sourceKind: 'studio-vector',
    caption: '27MP · 5.3K60 & 4K120 · Waterproof to 10m',
  },
  'dyson-v15': {
    url: '/src/assets/images/studio/dyson-v15.svg',
    alt: 'Dyson V15 Detect cordless vacuum studio product visual',
    sourceKind: 'studio-vector',
    caption: '125,000 rpm Hyperdymium · 230 AW · Laser Dust Detection',
  },
  'ninebot-max-g2': {
    url: '/src/assets/images/studio/ninebot-max-g2.svg',
    alt: 'Segway Ninebot Max G2 electric scooter studio product visual',
    sourceKind: 'studio-vector',
    caption: '1000W Peak · 551Wh · 10" Self-Healing Tyres',
  },
  'kitchenaid-artisan': {
    url: '/src/assets/images/studio/kitchenaid-artisan.svg',
    alt: 'KitchenAid Artisan Stand Mixer 5KSM125 studio product visual',
    sourceKind: 'studio-vector',
    caption: '4.8L Stainless Bowl · 300W · 10 Speeds · Tilt-Head',
  },
  'dyson-supersonic': {
    url: '/src/assets/images/studio/dyson-supersonic.svg',
    alt: 'Dyson Supersonic hair dryer studio product visual',
    sourceKind: 'studio-vector',
    caption: 'V9 Motor 110,000 rpm · 1600W · 5 Magnetic Attachments',
  },
  'instant-pot-duo': {
    url: '/src/assets/images/studio/instant-pot-duo.svg',
    alt: 'Instant Pot Duo 5.7L multi-cooker studio product visual',
    sourceKind: 'studio-vector',
    caption: '1000W · 7-in-1 Multi-Cooker · 5.7L Stainless Inner Pot',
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
    title: 'DJI Mini 4 Pro Exploded Assembly',
    alt: 'Exploded technical illustration of DJI Mini 4 Pro showing propellers, gimbal, obstacle sensors, and battery',
    caption:
      'Exploded view separating the 3-axis camera and gimbal, folding drone arms, motors, propellers, obstacle sensors, and battery.',
    labels: [
      'Propellers & 4 Motors',
      'Drone Arms & Frame',
      'Omnidirectional Sensors',
      '48MP 3-Axis Gimbal',
      'Flight Battery',
      'Remote Controller (Accessory)',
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
      'Battery',
      'Apple M3 Logic Board',
      'Landscape Stereo Speakers',
      'Smart Connector & Cameras',
    ],
  },
};
