export type AppTab =
  | 'home'
  | 'explorer'
  | 'discover'
  | 'library'
  | 'collection';

export type DeviceId =
  | 'vision-one'
  | 'vision-book-14'
  | 'vision-sound-pro'
  | 'vision-play-one'
  | 'vision-tab-11'
  | 'vision-watch-one'
  | 'vision-view-65'
  | 'vision-cam-one'
  | 'vision-home-one'
  | 'vision-buds-one'
  | 'vision-drone-one'
  | 'vision-air-one'
  | 'vision-keys-one'
  | 'vision-mouse-one'
  | 'vision-display-27'
  | 'vision-power-20k'
  | 'vision-car-one'
  | 'vision-cycle-one'
  | 'vision-lamp-one'
  | 'iphone-17-pro'
  | 'galaxy-z-fold7'
  | 'switch-2'
  | 'quest-3s'
  | 'gopro-hero13'
  | 'dyson-v15'
  | 'ninebot-max-g2'
  | 'kitchenaid-artisan'
  | 'dyson-supersonic'
  | 'instant-pot-duo';

export type ComponentCategory =
  | 'Display'
  | 'Power'
  | 'Camera'
  | 'Board'
  | 'Body'
  | 'Audio'
  | 'Storage'
  | 'Controls';

export type LayerPartId =
  // Samsung Galaxy S25 Ultra (vision-one — 10 clickable 3D parts)
  | 'front-display'
  | 'frame'
  | 'battery'
  | 'logic-board'
  | 'camera-module'
  | 'phone-front-camera'
  | 'speaker'
  | 'charging-port'
  | 'phone-s-pen'
  | 'sim-tray'
  // Apple MacBook Air 13-inch (M4, 2025) (vision-book-14 — 10 clickable 3D parts)
  | 'book-display-panel'
  | 'book-bottom-case'
  | 'book-keyboard'
  | 'book-trackpad'
  | 'book-motherboard'
  | 'book-battery'
  | 'book-ssd'
  | 'book-speakers'
  | 'book-webcam'
  | 'book-magsafe'
  // Sony WH-1000XM5 (vision-sound-pro — 10 clickable 3D parts)
  | 'sound-left-driver'
  | 'sound-right-driver'
  | 'sound-microphone'
  | 'sound-battery'
  | 'sound-headband'
  | 'sound-left-cup'
  | 'sound-right-cup'
  | 'sound-bluetooth'
  | 'sound-usb-controls'
  | 'sound-carrying-case'
  // Sony PlayStation 5 (vision-play-one — 10 clickable 3D parts)
  | 'play-motherboard'
  | 'play-ssd'
  | 'play-psu'
  | 'play-cooling-fan'
  | 'play-disc-drive'
  | 'play-usb-ports'
  | 'play-hdmi-port'
  | 'play-controller-body'
  | 'play-console-body'
  | 'play-heatsink'
  // Apple iPad Air 11-inch (M3, 2025) (vision-tab-11 — 10 clickable 3D parts)
  | 'tab-display-panel'
  | 'tab-frame'
  | 'tab-motherboard'
  | 'tab-battery'
  | 'tab-rear-camera'
  | 'tab-front-camera'
  | 'tab-speakers'
  | 'tab-usbc-port'
  | 'tab-buttons'
  | 'tab-smart-connector'
  // Apple Watch Series 10 (vision-watch-one — 10 clickable 3D parts)
  | 'watch-display'
  | 'watch-case'
  | 'watch-motherboard'
  | 'watch-battery'
  | 'watch-crown'
  | 'watch-side-button'
  | 'watch-hr-sensor'
  | 'watch-speaker-mic'
  | 'watch-strap'
  | 'watch-charging-contacts'
  // LG OLED evo C5 65-inch (2025)
  | 'view-display-panel'
  | 'view-back-cover'
  | 'view-stand-feet'
  | 'view-motherboard'
  | 'view-power-supply'
  | 'view-speakers'
  | 'view-wifi-bt'
  | 'view-hdmi-usb'
  | 'view-remote'
  | 'view-wall-mount'
  // Sony Alpha A7 IV
  | 'cam-sensor'
  | 'cam-lens'
  | 'cam-shutter-button'
  | 'cam-battery'
  | 'cam-viewfinder'
  | 'cam-display-screen'
  | 'cam-processor'
  | 'cam-sd-slot'
  | 'cam-hot-shoe'
  | 'cam-body-grip'
  // Amazon Echo (4th generation)
  | 'home-woofer'
  | 'home-tweeter'
  | 'home-mic-array'
  | 'home-motherboard'
  | 'home-power-cable'
  | 'home-body'
  | 'home-led-ring'
  | 'home-touch-controls'
  | 'home-wifi-bt'
  | 'home-base'
  // Apple AirPods Pro 3
  | 'buds-left-earbud'
  | 'buds-right-earbud'
  | 'buds-h3-board'
  | 'buds-drivers'
  | 'buds-hr-sensor'
  | 'buds-microphones'
  | 'buds-charging-case'
  | 'buds-usbc-port'
  | 'buds-ear-tips'
  | 'buds-case-battery'
  // DJI Mini 4 Pro
  | 'drone-gimbal'
  | 'drone-motor-fl'
  | 'drone-motor-fr'
  | 'drone-motor-rl'
  | 'drone-motor-rr'
  | 'drone-propellers'
  | 'drone-battery'
  | 'drone-body'
  | 'drone-obstacle-sensors'
  | 'drone-remote-controller'
  // TP-Link Archer BE550
  | 'air-antennas'
  | 'air-motherboard'
  | 'air-ethernet-ports'
  | 'air-psu'
  | 'air-wifi-radio'
  | 'air-led-indicators'
  | 'air-body'
  | 'air-cooling-vents'
  | 'air-reset-button'
  | 'air-wall-mount'
  // Logitech MX Keys S
  | 'keys-keycaps'
  | 'keys-switches'
  | 'keys-battery'
  | 'keys-usbc-cable'
  | 'keys-bluetooth'
  | 'keys-rgb-strip'
  | 'keys-case'
  | 'keys-palm-rest-area'
  | 'keys-power-switch'
  | 'keys-backlight-sensor'
  // Logitech G PRO X SUPERLIGHT 2
  | 'mouse-optical-sensor'
  | 'mouse-left-click'
  | 'mouse-right-click'
  | 'mouse-scroll-wheel'
  | 'mouse-battery'
  | 'mouse-dongle'
  | 'mouse-usbc-port'
  | 'mouse-top-shell'
  | 'mouse-ptfe-feet'
  | 'mouse-side-buttons'
  // Dell UltraSharp 27 4K USB-C Hub Monitor U2723QE
  | 'mon-display-panel'
  | 'mon-stand'
  | 'mon-ports'
  | 'mon-displayport'
  | 'mon-hdmi-port'
  | 'mon-psu'
  | 'mon-controls'
  | 'mon-vesa-mount'
  | 'mon-back-cover'
  | 'mon-scaler-board'
  // Anker 737 Power Bank (PowerCore 24K)
  | 'pwr-battery-cells'
  | 'pwr-usbc-port'
  | 'pwr-usbc-port-2'
  | 'pwr-usba-port'
  | 'pwr-led-display'
  | 'pwr-power-button'
  | 'pwr-pcb'
  | 'pwr-outer-case'
  | 'pwr-cable'
  | 'pwr-temp-sensor'
  // Tesla Model 3 Long Range AWD (2024)
  | 'car-battery-pack'
  | 'car-front-motor'
  | 'car-electric-motor'
  | 'car-touchscreen'
  | 'car-front-wheels'
  | 'car-rear-wheels'
  | 'car-charging-port'
  | 'car-steering-wheel'
  | 'car-windshield-glass'
  | 'car-body-chassis'
  // Trek Domane AL 2 (2024)
  | 'cycle-frame'
  | 'cycle-carbon-fork'
  | 'cycle-front-wheel'
  | 'cycle-rear-wheel'
  | 'cycle-handlebars'
  | 'cycle-saddle'
  | 'cycle-drivetrain'
  | 'cycle-brakes'
  | 'cycle-pedals'
  | 'cycle-seat-post'
  // Philips Hue White and Color Ambiance E27 smart bulb
  | 'lamp-led-panel'
  | 'lamp-shade'
  | 'lamp-base'
  | 'lamp-driver-board'
  | 'lamp-color-chip'
  | 'lamp-wireless-module'
  | 'lamp-head'
  | 'lamp-bulb-glass'
  | 'lamp-power-contacts'
  | 'lamp-hue-bridge'
  // Apple iPhone 17 Pro (iphone-17-pro — 10 clickable 3D parts)
  | 'ip17-display'
  | 'ip17-unibody'
  | 'ip17-a19-board'
  | 'ip17-battery'
  | 'ip17-rear-camera'
  | 'ip17-front-camera'
  | 'ip17-speaker'
  | 'ip17-usbc-port'
  | 'ip17-action-button'
  | 'ip17-sim-esim'
  // Samsung Galaxy Z Fold7 (galaxy-z-fold7 — 10 clickable 3D parts)
  | 'fold7-main-display'
  | 'fold7-cover-display'
  | 'fold7-hinge'
  | 'fold7-board'
  | 'fold7-battery'
  | 'fold7-rear-camera'
  | 'fold7-front-camera'
  | 'fold7-speaker'
  | 'fold7-usbc-port'
  | 'fold7-frame'
  // Nintendo Switch 2 (switch-2 — 10 clickable 3D parts)
  | 'sw2-display'
  | 'sw2-joycon-left'
  | 'sw2-joycon-right'
  | 'sw2-main-board'
  | 'sw2-battery'
  | 'sw2-dock'
  | 'sw2-usbc-port'
  | 'sw2-speakers'
  | 'sw2-kickstand'
  | 'sw2-game-card-slot'
  // Meta Quest 3S (quest-3s — 10 clickable 3D parts)
  | 'q3s-left-lens'
  | 'q3s-right-lens'
  | 'q3s-board'
  | 'q3s-battery'
  | 'q3s-controller-left'
  | 'q3s-controller-right'
  | 'q3s-head-strap'
  | 'q3s-tracking-cameras'
  | 'q3s-speaker'
  | 'q3s-usbc-port'
  // GoPro HERO13 Black (gopro-hero13 — 10 clickable 3D parts)
  | 'gp13-sensor'
  | 'gp13-lens'
  | 'gp13-front-display'
  | 'gp13-rear-touchscreen'
  | 'gp13-battery'
  | 'gp13-processor'
  | 'gp13-sd-slot'
  | 'gp13-usbc-port'
  | 'gp13-mounting-fingers'
  | 'gp13-waterproof-seal'
  // Dyson V15 Detect (dyson-v15 — 10 clickable 3D parts)
  | 'v15-motor'
  | 'v15-laser'
  | 'v15-lcd'
  | 'v15-battery'
  | 'v15-bin'
  | 'v15-cleaner-head'
  | 'v15-wand'
  | 'v15-filter'
  | 'v15-trigger'
  | 'v15-charging-dock'
  // Segway Ninebot Max G2 (ninebot-max-g2 — 10 clickable 3D parts)
  | 'nb2-motor'
  | 'nb2-battery'
  | 'nb2-front-wheel'
  | 'nb2-rear-wheel'
  | 'nb2-handlebar-display'
  | 'nb2-brake-lever'
  | 'nb2-folding-mechanism'
  | 'nb2-deck'
  | 'nb2-front-light'
  | 'nb2-rear-light'
  // KitchenAid Artisan Stand Mixer 5KSM125 (kitchenaid-artisan — 10 clickable 3D parts)
  | 'ka-motor-head'
  | 'ka-bowl'
  | 'ka-flat-beater'
  | 'ka-dough-hook'
  | 'ka-wire-whisk'
  | 'ka-speed-lever'
  | 'ka-hub-cover'
  | 'ka-tilt-mechanism'
  | 'ka-power-cord'
  | 'ka-base'
  // Dyson Supersonic hair dryer (dyson-supersonic — 10 clickable 3D parts)
  | 'sup-v9-motor'
  | 'sup-heating-element'
  | 'sup-airflow-fan'
  | 'sup-attachments'
  | 'sup-heat-board'
  | 'sup-power-cord'
  | 'sup-filter'
  | 'sup-temp-controls'
  | 'sup-body'
  | 'sup-cool-shot'
  // Instant Pot Duo 5.7L (instant-pot-duo — 10 clickable 3D parts)
  | 'ipd-inner-pot'
  | 'ipd-lid'
  | 'ipd-steam-valve'
  | 'ipd-heating-element'
  | 'ipd-control-panel'
  | 'ipd-pressure-sensor'
  | 'ipd-sealing-ring'
  | 'ipd-condensation-collector'
  | 'ipd-power-cord'
  | 'ipd-outer-housing';

export type HardwareComponentId = LayerPartId;

export interface ComponentSpec {
  label: string;
  value: string;
}

export interface HardwareComponent {
  id: HardwareComponentId;
  deviceId: DeviceId;
  name: string;
  category: ComponentCategory;
  is3DLayer: boolean;
  layerOrder?: number;
  linked3DPartId: LayerPartId;
  isAccessory?: boolean;
  shortRole: string;
  functionDesc: string;
  specs: ComponentSpec[];
  funFact: string;
  materials: string;
}

export interface PhoneModel {
  id: DeviceId;
  name: string;
  deviceType: string;
  subtitle: string;
  releaseYear: string;
  verified: 'real' | 'concept';
  source: string;
  summary: string;
  highlights: {
    label: string;
    value: string;
  }[];
  fullSpecs: {
    group: string;
    items: { label: string; value: string }[];
  }[];
}

export const VISION_ONE_PHONE: PhoneModel = {
  id: 'vision-one',
  name: 'Samsung Galaxy S25 Ultra',
  deviceType: 'Smartphone',
  subtitle: 'Flagship Smartphone · S Pen & Titanium Frame',
  releaseYear: '2025',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    '6.9-inch Dynamic AMOLED 2X display, Snapdragon 8 Elite for Galaxy, 12GB RAM, 5000 mAh battery, quad rear camera system (200MP wide), titanium frame with Gorilla Armor 2, IP68, and built-in S Pen.',
  highlights: [
    { label: 'Display', value: '6.9" Dynamic AMOLED 2X · 120Hz' },
    { label: 'Processor', value: 'Snapdragon 8 Elite for Galaxy' },
    { label: 'Memory & Storage', value: '12GB RAM · 256GB / 512GB / 1TB' },
    { label: 'Battery', value: '5000 mAh · 45W Wired / 15W Wireless' },
    { label: 'Rear Cameras', value: '200MP + 50MP + 50MP + 10MP' },
    { label: 'Durability & OS', value: 'Titanium · IP68 · Android 15 (One UI 7)' },
  ],
  fullSpecs: [
    {
      group: 'Display',
      items: [
        { label: 'Screen', value: '6.9-inch Dynamic AMOLED 2X' },
        { label: 'Resolution', value: '3120 × 1440' },
        { label: 'Refresh Rate', value: '120Hz adaptive' },
        { label: 'Peak Brightness', value: '2600 nits peak' },
        { label: 'Cover Glass', value: 'Gorilla Armor 2' },
      ],
    },
    {
      group: 'Performance & Storage',
      items: [
        { label: 'Processor', value: 'Snapdragon 8 Elite for Galaxy' },
        { label: 'Memory', value: '12GB RAM' },
        { label: 'Storage', value: '256GB / 512GB / 1TB' },
        { label: 'Expandable Storage', value: 'No microSD' },
        { label: 'Operating System', value: 'Android 15, One UI 7' },
      ],
    },
    {
      group: 'Cameras',
      items: [
        { label: 'Wide (Main)', value: '200MP f/1.7 OIS' },
        { label: 'Ultrawide', value: '50MP' },
        { label: 'Telephoto 5x', value: '50MP 5x telephoto' },
        { label: 'Telephoto 3x', value: '10MP 3x telephoto' },
        { label: 'Front Camera', value: '12MP' },
      ],
    },
    {
      group: 'Battery, Build & Dimensions',
      items: [
        { label: 'Battery', value: '5000 mAh' },
        { label: 'Charging', value: '45W wired, 15W wireless' },
        { label: 'Frame & Protection', value: 'Titanium frame · IP68 · S Pen included' },
        { label: 'Dimensions & Weight', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const VISION_BOOK_14: PhoneModel = {
  id: 'vision-book-14',
  name: 'Apple MacBook Air 13-inch (M4, 2025)',
  deviceType: 'Laptop',
  subtitle: 'Fanless Laptop · Apple M4 & Liquid Retina',
  releaseYear: '2025',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    '13.6-inch Liquid Retina display, Apple M4 chip (10-core CPU, 10-core GPU, 16-core Neural Engine), 16GB unified memory, 256GB SSD (up to 2TB), 53.8Wh battery, MagSafe 3, 2x Thunderbolt 4 / USB-C ports, and macOS Sequoia.',
  highlights: [
    { label: 'Display', value: '13.6" Liquid Retina · 2560 × 1664' },
    { label: 'Chip', value: 'Apple M4 · 10-Core CPU / 10-Core GPU' },
    { label: 'Memory & Storage', value: '16GB Unified · 256GB SSD (to 2TB)' },
    { label: 'Battery', value: '53.8Wh · Up to 18 hrs Video' },
    { label: 'Ports & Charging', value: 'MagSafe 3 + 2× Thunderbolt 4 / USB-C' },
    { label: 'Body', value: '1.24 kg · 11.3 mm Thick · Fanless' },
  ],
  fullSpecs: [
    {
      group: 'Display & Camera',
      items: [
        { label: 'Display', value: '13.6-inch Liquid Retina (2560 × 1664)' },
        { label: 'Brightness & Color', value: '500 nits · P3 colour' },
        { label: 'Camera', value: '12MP Center Stage camera' },
        { label: 'Audio', value: '4-speaker sound' },
      ],
    },
    {
      group: 'Chip, Memory & Storage',
      items: [
        { label: 'Chip', value: 'Apple M4 (10-core CPU, 10-core GPU, 16-core Neural Engine)' },
        { label: 'Unified Memory', value: '16GB unified memory' },
        { label: 'SSD Storage', value: '256GB SSD (configurable to 2TB)' },
        { label: 'Cooling', value: 'Fanless passive cooling' },
      ],
    },
    {
      group: 'Power, Ports & Chassis',
      items: [
        { label: 'Battery', value: '53.8Wh · Up to 18 hours video playback' },
        { label: 'Charging & Ports', value: 'MagSafe 3 charging · 2× Thunderbolt 4 / USB-C ports' },
        { label: 'Weight & Thickness', value: '1.24 kg · 11.3 mm thick' },
        { label: 'Security & OS', value: 'Touch ID · macOS Sequoia' },
        { label: 'Width & Depth', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const VISION_SOUND_PRO: PhoneModel = {
  id: 'vision-sound-pro',
  name: 'Sony WH-1000XM5',
  deviceType: 'Wireless Headphones',
  subtitle: 'Over-Ear Noise-Cancelling Headphones',
  releaseYear: '2022',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    '30mm specially designed drivers, active noise cancelling with 2 processors and 8 microphones, LDAC high-resolution audio, Bluetooth 5.2 multipoint, up to 30 hours ANC battery life, USB-C charging, touch controls, and 250g weight.',
  highlights: [
    { label: 'Drivers', value: '30mm Specially Designed Drivers' },
    { label: 'Noise Cancelling', value: '2 Processors · 8 Microphones' },
    { label: 'Audio & Wireless', value: 'LDAC Hi-Res · Bluetooth 5.2 Multipoint' },
    { label: 'Battery', value: 'Up to 30 hrs (ANC On)' },
    { label: 'Quick Charge', value: '3-min Charge = 3 hrs Playback' },
    { label: 'Weight & Controls', value: '250g · Touch Controls · USB-C' },
  ],
  fullSpecs: [
    {
      group: 'Audio & Noise Cancelling',
      items: [
        { label: 'Drivers', value: '30mm specially designed drivers' },
        { label: 'Noise Cancelling', value: '2 processors and 8 microphones' },
        { label: 'High-Resolution Codec', value: 'LDAC high-resolution audio' },
        { label: 'Frequency Response', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Battery, Wireless & Build',
      items: [
        { label: 'Wireless', value: 'Bluetooth 5.2 with multipoint' },
        { label: 'Battery Life', value: 'Up to 30 hours with noise cancelling on' },
        { label: 'Charging', value: 'USB-C charging · 3-minute charge gives 3 hours playback' },
        { label: 'Weight & Controls', value: '250g · Touch controls' },
      ],
    },
  ],
};

export const VISION_PLAY_ONE: PhoneModel = {
  id: 'vision-play-one',
  name: 'Sony PlayStation 5',
  deviceType: 'Games Console',
  subtitle: '4K / 120Hz Home Console & DualSense Controller',
  releaseYear: '2020',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'AMD Zen 2 8-core CPU up to 3.5GHz, RDNA 2 GPU at 10.28 TFLOPS, 16GB GDDR6 memory, 1TB SSD storage (825GB original model), 4K output up to 120Hz with ray tracing, and DualSense wireless controller.',
  highlights: [
    { label: 'CPU', value: 'AMD Zen 2 · 8-Core up to 3.5GHz' },
    { label: 'GPU', value: 'RDNA 2 · 10.28 TFLOPS' },
    { label: 'Memory', value: '16GB GDDR6' },
    { label: 'Storage', value: '1TB SSD (825GB Original Model)' },
    { label: 'Video Output', value: '4K up to 120Hz · Ray Tracing' },
    { label: 'Controller', value: 'DualSense Wireless Controller' },
  ],
  fullSpecs: [
    {
      group: 'Processor, Graphics & Memory',
      items: [
        { label: 'CPU', value: 'AMD Zen 2 8-core CPU up to 3.5GHz' },
        { label: 'GPU', value: 'RDNA 2 GPU 10.28 TFLOPS' },
        { label: 'Memory', value: '16GB GDDR6' },
        { label: 'Ray Tracing', value: 'Hardware ray tracing supported' },
      ],
    },
    {
      group: 'Storage, Output & Controller',
      items: [
        { label: 'SSD Storage', value: '1TB SSD storage (825GB in the original model)' },
        { label: 'Video Output', value: '4K output up to 120Hz' },
        { label: 'Controller', value: 'DualSense wireless controller' },
        { label: 'Power Supply & Dimensions', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const VISION_TAB_11: PhoneModel = {
  id: 'vision-tab-11',
  name: 'Apple iPad Air 11-inch (M3, 2025)',
  deviceType: 'Tablet',
  subtitle: '11-inch Liquid Retina Tablet · Apple M3',
  releaseYear: '2025',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    '11-inch Liquid Retina display (2360 × 1640, 500 nits), Apple M3 chip, 8GB unified memory, 128GB base storage, 12MP rear camera, 12MP landscape Center Stage front camera, Touch ID top button, USB-C, Apple Pencil Pro support, and 462g Wi-Fi model.',
  highlights: [
    { label: 'Display', value: '11" Liquid Retina · 2360 × 1640' },
    { label: 'Chip & Memory', value: 'Apple M3 · 8GB Unified Memory' },
    { label: 'Base Storage', value: '128GB Storage' },
    { label: 'Cameras', value: '12MP Rear · 12MP Landscape Front' },
    { label: 'Weight', value: '462g (Wi-Fi model)' },
    { label: 'Support & OS', value: 'Apple Pencil Pro · Touch ID · iPadOS' },
  ],
  fullSpecs: [
    {
      group: 'Display & Cameras',
      items: [
        { label: 'Display', value: '11-inch Liquid Retina (2360 × 1640, 500 nits)' },
        { label: 'Rear Camera', value: '12MP rear camera' },
        { label: 'Front Camera', value: '12MP Center Stage front camera in landscape' },
      ],
    },
    {
      group: 'Chip, Power & Body',
      items: [
        { label: 'Chip & Memory', value: 'Apple M3 chip · 8GB unified memory' },
        { label: 'Storage', value: '128GB base storage' },
        { label: 'Port & Auth', value: 'USB-C · Touch ID in top button' },
        { label: 'Stylus, Weight & OS', value: 'Apple Pencil Pro support · 462g (Wi-Fi model) · iPadOS' },
        { label: 'Battery Wh & Dimensions', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const VISION_WATCH_ONE: PhoneModel = {
  id: 'vision-watch-one',
  name: 'Apple Watch Series 10',
  deviceType: 'Smartwatch',
  subtitle: '42mm & 46mm Smartwatch · S10 SiP',
  releaseYear: '2024',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    '42mm and 46mm case sizes, LTPO3 always-on OLED display up to 2000 nits, S10 SiP chip, 64GB storage, up to 18 hours battery with 80% fast charge in about 30 minutes, ECG, blood-oxygen and sleep tracking, 50m water resistance, and watchOS 11.',
  highlights: [
    { label: 'Case Sizes', value: '42mm and 46mm' },
    { label: 'Display', value: 'LTPO3 Always-On OLED · 2000 Nits' },
    { label: 'Chip & Storage', value: 'S10 SiP Chip · 64GB Storage' },
    { label: 'Battery', value: 'Up to 18 hrs · 80% in ~30 min' },
    { label: 'Health Sensors', value: 'ECG · Blood-Oxygen · Sleep Tracking' },
    { label: 'Durability & OS', value: '50m Water Resistant · watchOS 11' },
  ],
  fullSpecs: [
    {
      group: 'Display, Case & Chip',
      items: [
        { label: 'Case Sizes', value: '42mm and 46mm' },
        { label: 'Display', value: 'LTPO3 always-on OLED display up to 2000 nits' },
        { label: 'Chip & Storage', value: 'S10 SiP chip · 64GB storage' },
        { label: 'Operating System', value: 'watchOS 11' },
      ],
    },
    {
      group: 'Battery, Health & Resistance',
      items: [
        { label: 'Battery & Fast Charge', value: 'Up to 18 hours · fast charge to 80% in ~30 min' },
        { label: 'Health Tracking', value: 'ECG, blood-oxygen and sleep tracking' },
        { label: 'Water Resistance', value: 'Water resistant to 50 metres' },
        { label: 'Dimensions & Case Weight', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const VISION_VIEW_65: PhoneModel = {
  id: 'vision-view-65',
  name: 'LG OLED evo C5 65-inch (2025)',
  deviceType: 'TV',
  subtitle: '65-inch 4K OLED evo · 144Hz · alpha 9 AI Processor Gen8',
  releaseYear: '2025',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'LG OLED evo C5 65-inch (2025) pairs a 65-inch 4K OLED evo panel (144Hz refresh) with the alpha 9 AI Processor Gen8, webOS 25, 4x HDMI 2.1 ports, Dolby Vision & Dolby Atmos, Filmmaker Mode, and 40W 2.2-channel speakers.',
  highlights: [
    { label: 'Panel', value: '65-inch 4K OLED evo · 144Hz refresh' },
    { label: 'Processor', value: 'alpha 9 AI Processor Gen8' },
    { label: 'Platform', value: 'webOS 25 · Filmmaker Mode' },
    { label: 'HDMI', value: '4x HDMI 2.1 ports' },
    { label: 'HDR & Sound', value: 'Dolby Vision & Dolby Atmos · 40W 2.2-ch' },
    { label: 'Dimensions & Weight', value: "Not listed — check the manufacturer's page" },
  ],
  fullSpecs: [
    {
      group: 'Panel & Processing',
      items: [
        { label: 'Display', value: '65-inch 4K OLED evo panel' },
        { label: 'Refresh Rate', value: '144Hz refresh' },
        { label: 'Processor', value: 'alpha 9 AI Processor Gen8' },
        { label: 'Smart OS', value: 'webOS 25' },
      ],
    },
    {
      group: 'Audio, Ports & Extras',
      items: [
        { label: 'Ports', value: '4x HDMI 2.1 ports' },
        { label: 'Picture & Audio', value: 'Dolby Vision & Dolby Atmos · Filmmaker Mode' },
        { label: 'Speakers', value: '40W 2.2-channel speakers' },
        { label: 'Dimensions & Power Draw', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const VISION_CAM_ONE: PhoneModel = {
  id: 'vision-cam-one',
  name: 'Sony Alpha A7 IV',
  deviceType: 'Camera',
  subtitle: '33MP Full-Frame Exmor R CMOS · BIONZ XR',
  releaseYear: '2021',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Sony Alpha A7 IV combines a 33MP full-frame Exmor R CMOS sensor and BIONZ XR processor with 4K 60p video, 759-point phase-detection autofocus, 5-axis in-body stabilisation, 3-inch vari-angle touchscreen, 10 fps shooting, and NP-FZ100 battery.',
  highlights: [
    { label: 'Sensor', value: '33MP full-frame Exmor R CMOS sensor' },
    { label: 'Processor', value: 'BIONZ XR processor' },
    { label: 'Video & Burst', value: '4K 60p video · 10 fps continuous shooting' },
    { label: 'Autofocus & IBIS', value: '759-pt phase-detect AF · 5-axis IBIS' },
    { label: 'Screen & Battery', value: '3-inch vari-angle touchscreen · NP-FZ100' },
    { label: 'Weight & Card Slots', value: "Not listed — check the manufacturer's page" },
  ],
  fullSpecs: [
    {
      group: 'Sensor & Performance',
      items: [
        { label: 'Image Sensor', value: '33MP full-frame Exmor R CMOS sensor' },
        { label: 'Processor', value: 'BIONZ XR processor' },
        { label: 'Autofocus', value: '759-point phase-detection autofocus' },
        { label: 'Stabilisation', value: '5-axis in-body stabilisation' },
      ],
    },
    {
      group: 'Video, Body & Power',
      items: [
        { label: 'Video & Burst', value: '4K 60p video · 10 fps continuous shooting' },
        { label: 'Screen', value: '3-inch vari-angle touchscreen' },
        { label: 'Battery', value: 'NP-FZ100 battery' },
        { label: 'Weight & EVF Resolution', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const VISION_HOME_ONE: PhoneModel = {
  id: 'vision-home-one',
  name: 'Amazon Echo (4th generation)',
  deviceType: 'Smart Speaker',
  subtitle: '3.0-inch Woofer · Dual 0.8-inch Tweeters · Zigbee Hub',
  releaseYear: '2020',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Amazon Echo (4th generation) packs a 3.0-inch woofer and two 0.8-inch tweeters into a 5.7 x 5.7 x 5.2 inch sphere (34.2 oz) with Alexa voice assistant, a built-in Zigbee smart-home hub, Wi-Fi, and Bluetooth.',
  highlights: [
    { label: 'Drivers', value: '3.0-inch woofer + two 0.8-inch tweeters' },
    { label: 'Voice Assistant', value: 'Alexa voice assistant' },
    { label: 'Smart Home', value: 'Built-in Zigbee smart-home hub' },
    { label: 'Dimensions', value: '5.7 x 5.7 x 5.2 inches' },
    { label: 'Weight', value: '34.2 oz' },
    { label: 'Wireless', value: 'Wi-Fi & Bluetooth' },
  ],
  fullSpecs: [
    {
      group: 'Audio & Smart Home',
      items: [
        { label: 'Speakers', value: '3.0-inch woofer + two 0.8-inch tweeters' },
        { label: 'Voice Control', value: 'Alexa voice assistant' },
        { label: 'Hub', value: 'Built-in Zigbee smart-home hub' },
        { label: 'Amplifier Wattage', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Physical & Connectivity',
      items: [
        { label: 'Dimensions', value: '5.7 x 5.7 x 5.2 inches' },
        { label: 'Weight', value: '34.2 oz' },
        { label: 'Connectivity', value: 'Wi-Fi & Bluetooth' },
        { label: 'Power Adapter Rating', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const VISION_BUDS_ONE: PhoneModel = {
  id: 'vision-buds-one',
  name: 'Apple AirPods Pro 3',
  deviceType: 'Earbuds',
  subtitle: 'Apple H3 Chip · Active Noise Cancellation · Heart-Rate Sensing',
  releaseYear: '2025',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Apple AirPods Pro 3 features the Apple H3 chip, Active Noise Cancellation, heart-rate sensing, Live Translation, IP57 dust/sweat/water resistance, a USB-C charging case, up to 8 hours per charge with ANC on, and up to 24 hours total with the case.',
  highlights: [
    { label: 'Chip', value: 'Apple H3 chip' },
    { label: 'Audio & Sensors', value: 'Active Noise Cancellation · Heart-rate sensing' },
    { label: 'Features', value: 'Live Translation' },
    { label: 'Durability', value: 'IP57 dust, sweat, and water resistance' },
    { label: 'Battery (ANC On)', value: 'Up to 8 hours per charge · 24h with case' },
    { label: 'Case Port', value: 'USB-C charging case' },
  ],
  fullSpecs: [
    {
      group: 'Chip, Audio & Sensors',
      items: [
        { label: 'Audio Silicon', value: 'Apple H3 chip' },
        { label: 'Noise Control', value: 'Active Noise Cancellation' },
        { label: 'Health & AI', value: 'Heart-rate sensing · Live Translation' },
        { label: 'Driver Size', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Battery, Case & Protection',
      items: [
        { label: 'Listening Time', value: 'Up to 8 hours per charge with ANC on' },
        { label: 'Total With Case', value: 'Up to 24 hours total with charging case' },
        { label: 'Charging & Ingress', value: 'USB-C charging case · IP57 resistance' },
        { label: 'Weight & mAh Capacity', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const VISION_DRONE_ONE: PhoneModel = {
  id: 'vision-drone-one',
  name: 'DJI Mini 4 Pro',
  deviceType: 'Drone',
  subtitle: 'Under 249g · 48MP 4K/60fps HDR · 34 min Flight',
  releaseYear: '2023',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'DJI Mini 4 Pro stays under 249g and combines a 48MP 1/1.3-inch CMOS camera on a 3-axis gimbal, 4K/60fps HDR video, up to 34 minutes flight time, O4 video transmission up to 20 km, omnidirectional obstacle sensing, and a separate remote controller accessory.',
  highlights: [
    { label: 'Takeoff Weight', value: 'Under 249g' },
    { label: 'Camera', value: '48MP 1/1.3-inch CMOS · 4K/60fps HDR' },
    { label: 'Flight Time', value: 'Up to 34 minutes flight time' },
    { label: 'Transmission', value: 'O4 video transmission up to 20 km' },
    { label: 'Safety', value: 'Omnidirectional obstacle sensing · 3-axis gimbal' },
    { label: 'Battery Capacity', value: "Not listed — check the manufacturer's page" },
  ],
  fullSpecs: [
    {
      group: 'Imaging & Flight',
      items: [
        { label: 'Weight Class', value: 'Under 249g' },
        { label: 'Camera Sensor', value: '48MP 1/1.3-inch CMOS camera · 3-axis gimbal' },
        { label: 'Video Capture', value: '4K/60fps HDR video' },
        { label: 'Flight Time', value: 'Up to 34 minutes flight time' },
      ],
    },
    {
      group: 'Sensing & Link',
      items: [
        { label: 'Transmission', value: 'O4 video transmission up to 20 km' },
        { label: 'Obstacle Sensing', value: 'Omnidirectional obstacle sensing' },
        { label: 'Controller', value: 'Separate Remote Controller accessory' },
        { label: 'Battery Wh / Max Speed', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const VISION_AIR_ONE: PhoneModel = {
  id: 'vision-air-one',
  name: 'TP-Link Archer BE550',
  deviceType: 'Router',
  subtitle: 'Tri-Band Wi-Fi 7 · Up to 9.3 Gbps (BE9300) · 5x 2.5G Ports',
  releaseYear: '2023',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'TP-Link Archer BE550 delivers tri-band Wi-Fi 7 (2.4 GHz / 5 GHz / 6 GHz) with combined speeds up to 9.3 Gbps (BE9300), 5x 2.5G ports, Multi-Link Operation, and TP-Link HomeShield security.',
  highlights: [
    { label: 'Wi-Fi Standard', value: 'Wi-Fi 7 (BE9300)' },
    { label: 'Combined Speed', value: 'Up to 9.3 Gbps' },
    { label: 'Bands', value: '2.4 GHz / 5 GHz / 6 GHz bands' },
    { label: 'Wired Ports', value: '5x 2.5G ports' },
    { label: 'Features', value: 'Multi-Link Operation · TP-Link HomeShield' },
    { label: 'CPU / Dimensions', value: "Not listed — check the manufacturer's page" },
  ],
  fullSpecs: [
    {
      group: 'Wireless & Features',
      items: [
        { label: 'Standard', value: 'Wi-Fi 7 (BE9300)' },
        { label: 'Combined Speed', value: 'Up to 9.3 Gbps' },
        { label: 'Radio Bands', value: '2.4 GHz / 5 GHz / 6 GHz bands' },
        { label: 'Capabilities', value: 'Multi-Link Operation · TP-Link HomeShield' },
      ],
    },
    {
      group: 'Ports & Hardware',
      items: [
        { label: 'Ethernet Ports', value: '5x 2.5G ports' },
        { label: 'Processor & RAM', value: "Not listed — check the manufacturer's page" },
        { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
        { label: 'Power Rating', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const VISION_KEYS_ONE: PhoneModel = {
  id: 'vision-keys-one',
  name: 'Logitech MX Keys S',
  deviceType: 'Keyboard',
  subtitle: 'Low-Profile Keys · Smart Backlighting · Bluetooth & Logi Bolt',
  releaseYear: '2023',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Logitech MX Keys S features low-profile keys with smart backlighting, USB-C charging, Bluetooth & Logi Bolt wireless, multi-device pairing for up to 3 devices, and battery life up to 10 days backlit (or up to 5 months with backlighting off).',
  highlights: [
    { label: 'Keys & Lighting', value: 'Low-profile keys · Smart backlighting' },
    { label: 'Wireless', value: 'Bluetooth & Logi Bolt wireless' },
    { label: 'Multi-Device', value: 'Multi-device pairing up to 3 devices' },
    { label: 'Battery (Lit)', value: 'Up to 10 days with backlight on' },
    { label: 'Battery (Off)', value: 'Up to 5 months with backlight off' },
    { label: 'Charging', value: 'USB-C charging' },
  ],
  fullSpecs: [
    {
      group: 'Typing & Illumination',
      items: [
        { label: 'Key Architecture', value: 'Low-profile keys' },
        { label: 'Backlighting', value: 'Smart backlighting' },
        { label: 'Dimensions & Weight', value: "Not listed — check the manufacturer's page" },
        { label: 'Battery mAh', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Connectivity & Power',
      items: [
        { label: 'Wireless', value: 'Bluetooth & Logi Bolt wireless' },
        { label: 'Host Switching', value: 'Multi-device pairing up to 3 devices' },
        { label: 'Battery Life', value: 'Up to 10 days (backlight on) / up to 5 months (off)' },
        { label: 'Port', value: 'USB-C charging' },
      ],
    },
  ],
};

export const VISION_MOUSE_ONE: PhoneModel = {
  id: 'vision-mouse-one',
  name: 'Logitech G PRO X SUPERLIGHT 2',
  deviceType: 'Mouse',
  subtitle: '60g · HERO 2 Sensor 32,000 DPI · 8K Polling w/ LIGHTSPEED Receiver',
  releaseYear: '2023',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Logitech G PRO X SUPERLIGHT 2 weighs 60g and houses the HERO 2 sensor (up to 32,000 DPI), LIGHTSPEED wireless with 8K polling via the LIGHTSPEED receiver, USB-C charging, and up to 95 hours of battery life.',
  highlights: [
    { label: 'Weight', value: '60g ultra-lightweight shell' },
    { label: 'Sensor', value: 'HERO 2 sensor up to 32,000 DPI' },
    { label: 'Polling Rate', value: '8K polling with LIGHTSPEED receiver' },
    { label: 'Wireless', value: 'LIGHTSPEED wireless' },
    { label: 'Battery Life', value: 'Up to 95 hours battery life' },
    { label: 'Charging', value: 'USB-C charging' },
  ],
  fullSpecs: [
    {
      group: 'Tracking & Weight',
      items: [
        { label: 'Sensor', value: 'HERO 2 sensor up to 32,000 DPI' },
        { label: 'Weight', value: '60g weight' },
        { label: 'Buttons', value: 'Left click, right click, scroll wheel, side buttons' },
        { label: 'Dimensions & mAh', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Wireless & Power',
      items: [
        { label: 'Wireless Link', value: 'LIGHTSPEED wireless' },
        { label: 'High-Speed Polling', value: '8K polling with LIGHTSPEED receiver' },
        { label: 'Battery Endurance', value: 'Up to 95 hours battery life' },
        { label: 'Charging Port', value: 'USB-C charging' },
      ],
    },
  ],
};

export const VISION_DISPLAY_27: PhoneModel = {
  id: 'vision-display-27',
  name: 'Dell UltraSharp 27 4K USB-C Hub Monitor U2723QE',
  deviceType: 'Monitor',
  subtitle: '27-inch 3840x2160 IPS Black · 98% DCI-P3 · 90W USB-C Hub',
  releaseYear: '2022',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Dell UltraSharp 27 4K USB-C Hub Monitor U2723QE features a 27-inch 3840x2160 IPS Black panel covering 98% DCI-P3 colour, an integrated USB-C hub with up to 90W power delivery, DisplayPort & HDMI inputs, and an adjustable height/tilt/swivel stand (no built-in speakers).',
  highlights: [
    { label: 'Panel', value: '27-inch 3840x2160 IPS Black panel' },
    { label: 'Colour', value: '98% DCI-P3 colour' },
    { label: 'USB-C Hub', value: 'USB-C hub with up to 90W power delivery' },
    { label: 'Video Inputs', value: 'DisplayPort & HDMI' },
    { label: 'Stand', value: 'Adjustable height, tilt & swivel stand' },
    { label: 'Audio', value: 'No built-in speakers' },
  ],
  fullSpecs: [
    {
      group: 'Panel & Ergonomics',
      items: [
        { label: 'Display', value: '27-inch 3840x2160 IPS Black panel' },
        { label: 'Colour Coverage', value: '98% DCI-P3 colour' },
        { label: 'Stand', value: 'Adjustable height/tilt/swivel stand' },
        { label: 'Refresh Rate & Nits', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Hub & Connectivity',
      items: [
        { label: 'USB-C Hub', value: 'USB-C hub with up to 90W power delivery' },
        { label: 'Video Inputs', value: 'DisplayPort & HDMI' },
        { label: 'Built-in Speakers', value: 'None (no built-in speakers)' },
        { label: 'Weight & Dimensions', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const VISION_POWER_20K: PhoneModel = {
  id: 'vision-power-20k',
  name: 'Anker 737 Power Bank (PowerCore 24K)',
  deviceType: 'Power Bank',
  subtitle: '24,000 mAh · Up to 140W Total Output · Smart Digital Display',
  releaseYear: '2022',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Anker 737 Power Bank (PowerCore 24K) packs 24,000 mAh capacity with up to 140W total output across 2x USB-C ports and 1x USB-A port, a smart digital display, enough power to charge a 16-inch laptop, and a separate included USB-C cable accessory.',
  highlights: [
    { label: 'Capacity', value: '24,000 mAh capacity' },
    { label: 'Output', value: 'Up to 140W total output' },
    { label: 'Ports', value: '2x USB-C ports and 1x USB-A port' },
    { label: 'Display', value: 'Smart digital display' },
    { label: 'Compatibility', value: 'Charges a 16-inch laptop' },
    { label: 'Accessory', value: 'Included USB-C Cable (separate accessory)' },
  ],
  fullSpecs: [
    {
      group: 'Battery & Output',
      items: [
        { label: 'Capacity', value: '24,000 mAh capacity' },
        { label: 'Max Output', value: 'Up to 140W total output' },
        { label: 'Laptop Support', value: 'Charges a 16-inch laptop' },
        { label: 'Weight & Cell Count', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Ports & Display',
      items: [
        { label: 'Ports', value: '2x USB-C ports and 1x USB-A port' },
        { label: 'Screen', value: 'Smart digital display' },
        { label: 'Accessory', value: 'USB-C Cable (external accessory)' },
        { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const VISION_CAR_ONE: PhoneModel = {
  id: 'vision-car-one',
  name: 'Tesla Model 3 Long Range AWD (2024)',
  deviceType: 'Electric Car',
  subtitle: 'Dual-Motor AWD · 0-60 mph 4.2s · Up to 341 mi EPA Range',
  releaseYear: '2024',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Tesla Model 3 Long Range AWD (2024) pairs dual-motor all-wheel drive (0-60 mph in 4.2 seconds) with up to 341 miles EPA-estimated range, a 15.4-inch centre touchscreen, and Autopilot included.',
  highlights: [
    { label: 'Drivetrain', value: 'Dual-motor all-wheel drive' },
    { label: 'Acceleration', value: '0-60 mph in 4.2 seconds' },
    { label: 'Range', value: 'Up to 341 miles EPA-estimated range' },
    { label: 'Display', value: '15.4-inch touchscreen' },
    { label: 'Driver Assist', value: 'Autopilot included' },
    { label: 'Battery Capacity', value: 'Battery capacity: not published by Tesla' },
  ],
  fullSpecs: [
    {
      group: 'Drivetrain & Range',
      items: [
        { label: 'Drivetrain', value: 'Dual-motor all-wheel drive' },
        { label: '0-60 mph', value: '4.2 seconds' },
        { label: 'EPA Range', value: 'Up to 341 miles EPA-estimated range' },
        { label: 'Battery Capacity', value: 'Battery capacity: not published by Tesla' },
      ],
    },
    {
      group: 'Cabin & Software',
      items: [
        { label: 'Touchscreen', value: '15.4-inch touchscreen' },
        { label: 'Driver Assist', value: 'Autopilot included' },
        { label: 'Motor Wattage', value: "Not listed — check the manufacturer's page" },
        { label: 'Dimensions & Weight', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const VISION_CYCLE_ONE: PhoneModel = {
  id: 'vision-cycle-one',
  name: 'Trek Domane AL 2 (2024)',
  deviceType: 'Bicycle',
  subtitle: 'Aluminium Frame · Carbon Fork · Shimano Claris 2x8',
  releaseYear: '2024',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Trek Domane AL 2 (2024) combines an aluminium frame and carbon fork in endurance road-bike geometry with a Shimano Claris 2x8-speed drivetrain, mechanical disc brakes, and 700x32c tyres.',
  highlights: [
    { label: 'Frame & Fork', value: 'Aluminium frame with carbon fork' },
    { label: 'Drivetrain', value: 'Shimano Claris 2x8-speed drivetrain' },
    { label: 'Brakes', value: 'Mechanical disc brakes' },
    { label: 'Tyres', value: '700x32c tyres' },
    { label: 'Geometry', value: 'Endurance road-bike geometry' },
    { label: 'Weight', value: "Not listed — check the manufacturer's page" },
  ],
  fullSpecs: [
    {
      group: 'Frame & Cockpit',
      items: [
        { label: 'Frame', value: 'Aluminium frame' },
        { label: 'Fork', value: 'Carbon fork' },
        { label: 'Geometry', value: 'Endurance road-bike geometry' },
        { label: 'Frame Weight', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Drivetrain, Brakes & Wheels',
      items: [
        { label: 'Drivetrain', value: 'Shimano Claris 2x8-speed drivetrain' },
        { label: 'Brakes', value: 'Mechanical disc brakes' },
        { label: 'Tyres', value: '700x32c tyres' },
        { label: 'Hub / Cassette Spec', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const VISION_LAMP_ONE: PhoneModel = {
  id: 'vision-lamp-one',
  name: 'Philips Hue White and Color Ambiance E27 smart bulb',
  deviceType: 'Lighting',
  subtitle: '1100 Lumens · 16 Million Colours · Bluetooth & Zigbee',
  releaseYear: '2021',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Philips Hue White and Color Ambiance E27 smart bulb outputs 1100 lumens across 16 million colours and a 2200-6500K white range, connects via Bluetooth and Zigbee with the Hue app for up to 25,000 hours of life, and pairs optionally with the separate Hue Bridge accessory.',
  highlights: [
    { label: 'Brightness', value: '1100 lumens' },
    { label: 'Colours', value: '16 million colours' },
    { label: 'White Range', value: '2200-6500K white range' },
    { label: 'Connectivity', value: 'Bluetooth & Zigbee · Hue app' },
    { label: 'Lifespan', value: 'Up to 25,000 hours life' },
    { label: 'Optional Bridge', value: 'Hue Bridge (optional accessory, not part of bulb)' },
  ],
  fullSpecs: [
    {
      group: 'Light Output & Colour',
      items: [
        { label: 'Luminous Flux', value: '1100 lumens' },
        { label: 'Colour Gamut', value: '16 million colours' },
        { label: 'White Tuning', value: '2200-6500K white range' },
        { label: 'Wattage', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Control, Socket & Lifespan',
      items: [
        { label: 'Wireless', value: 'Bluetooth & Zigbee · works with the Hue app' },
        { label: 'Rated Life', value: 'Up to 25,000 hours life' },
        { label: 'Optional Accessory', value: 'Hue Bridge (not part of the bulb)' },
        { label: 'Dimensions & Weight', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const IPHONE_17_PRO: PhoneModel = {
  id: 'iphone-17-pro',
  name: 'Apple iPhone 17 Pro',
  deviceType: 'Smartphone',
  subtitle: '6.3" LTPO Super Retina XDR · Apple A19 Pro · 48MP Triple',
  releaseYear: '2025',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Apple iPhone 17 Pro features a 6.3-inch LTPO Super Retina XDR ProMotion 120Hz display, the Apple A19 Pro chip with 12GB RAM and 256GB base storage, triple 48MP rear cameras with 4x telephoto, an 18MP Center Stage front camera, titanium unibody, USB-C, and up to 33 hours video playback on iOS 26.',
  highlights: [
    { label: 'Display', value: '6.3-inch LTPO Super Retina XDR, ProMotion 120Hz' },
    { label: 'Chip & Memory', value: 'Apple A19 Pro · 12GB RAM · 256GB base storage' },
    { label: 'Rear Cameras', value: '48MP Fusion main, 48MP ultrawide, 48MP 4x telephoto' },
    { label: 'Front Camera', value: '18MP Center Stage camera' },
    { label: 'Battery Life', value: 'Up to 33 hours video playback' },
    { label: 'Build & OS', value: 'Titanium unibody · USB-C · iOS 26' },
  ],
  fullSpecs: [
    {
      group: 'Display & Design',
      items: [
        { label: 'Display', value: '6.3-inch LTPO Super Retina XDR, ProMotion 120Hz' },
        { label: 'Enclosure', value: 'Titanium unibody' },
        { label: 'Operating System', value: 'iOS 26' },
        { label: 'Dimensions & Weight', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Processor, Cameras & I/O',
      items: [
        { label: 'Chip & Memory', value: 'Apple A19 Pro · 12GB RAM · 256GB base storage' },
        { label: 'Rear Cameras', value: '48MP Fusion main, 48MP ultrawide, 48MP 4x telephoto' },
        { label: 'Front Camera', value: '18MP Center Stage camera' },
        { label: 'Port & SIM', value: 'USB-C · eSIM only in the US, physical SIM tray in some regions' },
      ],
    },
  ],
};

export const GALAXY_Z_FOLD7: PhoneModel = {
  id: 'galaxy-z-fold7',
  name: 'Samsung Galaxy Z Fold7',
  deviceType: 'Foldable Phone',
  subtitle: '8" Main AMOLED 120Hz · Snapdragon 8 Elite · 200MP Main',
  releaseYear: '2025',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Samsung Galaxy Z Fold7 unfolds an 8-inch Dynamic AMOLED 2X 120Hz main display alongside a 6.5-inch cover display, driven by Snapdragon 8 Elite with 12GB RAM, 256GB / 512GB storage, a 200MP triple rear camera system, 4400 mAh battery with 25W wired charging, and IP48 rating at 215g.',
  highlights: [
    { label: 'Main & Cover Screens', value: '8-inch Dynamic AMOLED 2X 120Hz · 6.5-inch cover' },
    { label: 'Chip & Memory', value: 'Snapdragon 8 Elite · 12GB RAM · 256GB / 512GB' },
    { label: 'Rear Cameras', value: '200MP main, 12MP ultrawide, 10MP 3x telephoto' },
    { label: 'Battery & Charging', value: '4400 mAh · 25W wired charging' },
    { label: 'Protection', value: 'IP48' },
    { label: 'Weight', value: '215g' },
  ],
  fullSpecs: [
    {
      group: 'Displays & Chassis',
      items: [
        { label: 'Main Display', value: '8-inch Dynamic AMOLED 2X, 120Hz' },
        { label: 'Cover Display', value: '6.5-inch cover display' },
        { label: 'Weight & Rating', value: '215g · IP48' },
        { label: 'Folded / Open Dimensions', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Performance, Camera & Power',
      items: [
        { label: 'Processor & Storage', value: 'Snapdragon 8 Elite · 12GB RAM · 256GB / 512GB' },
        { label: 'Rear Cameras', value: '200MP main, 12MP ultrawide, 10MP 3x telephoto' },
        { label: 'Front Camera', value: "Not listed — check the manufacturer's page" },
        { label: 'Battery & Charging', value: '4400 mAh · 25W wired charging' },
      ],
    },
  ],
};

export const NINTENDO_SWITCH_2: PhoneModel = {
  id: 'switch-2',
  name: 'Nintendo Switch 2',
  deviceType: 'Games Console',
  subtitle: '7.9" 1080p 120Hz HDR · Custom Nvidia · Magnetic Joy-Con 2',
  releaseYear: '2025',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Nintendo Switch 2 pairs a 7.9-inch 1080p 120Hz HDR LCD display and custom Nvidia processor with 256GB internal storage, a microSD Express slot, magnetic Joy-Con 2 controllers, USB-C, 2 to 6.5 hours of battery life, and 4K output when docked.',
  highlights: [
    { label: 'Display', value: '7.9-inch 1080p LCD, 120Hz with HDR' },
    { label: 'Processor', value: 'Custom Nvidia processor' },
    { label: 'Storage', value: '256GB internal · microSD Express slot' },
    { label: 'TV Output', value: '4K output when docked' },
    { label: 'Controllers', value: 'Magnetic Joy-Con 2 controllers' },
    { label: 'Battery & Port', value: '2 to 6.5 hours battery life · USB-C' },
  ],
  fullSpecs: [
    {
      group: 'Display & Core Hardware',
      items: [
        { label: 'Handheld Screen', value: '7.9-inch 1080p LCD, 120Hz with HDR' },
        { label: 'Processor', value: 'Custom Nvidia processor' },
        { label: 'Storage', value: '256GB internal · microSD Express slot' },
        { label: 'RAM Capacity', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Controllers, Dock & Power',
      items: [
        { label: 'Controllers', value: 'Magnetic Joy-Con 2 controllers' },
        { label: 'Docked Output', value: '4K output when docked' },
        { label: 'Battery Life', value: '2 to 6.5 hours · USB-C' },
        { label: 'Weight & Dimensions', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const META_QUEST_3S: PhoneModel = {
  id: 'quest-3s',
  name: 'Meta Quest 3S',
  deviceType: 'VR Headset',
  subtitle: 'Snapdragon XR2 Gen 2 · 1832×1920 Per Eye · Touch Plus',
  releaseYear: '2024',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Meta Quest 3S is a standalone VR and mixed-reality headset powered by the Snapdragon XR2 Gen 2 chip with 1832x1920 per-eye LCD displays, 128GB or 256GB storage, Touch Plus controllers, and about 2.5 hours of battery life.',
  highlights: [
    { label: 'Chip', value: 'Snapdragon XR2 Gen 2' },
    { label: 'Displays', value: '1832×1920 per eye LCD displays' },
    { label: 'Storage', value: '128GB / 256GB storage' },
    { label: 'Controllers', value: 'Touch Plus controllers' },
    { label: 'Battery Life', value: 'About 2.5 hours battery life' },
    { label: 'RAM & Weight', value: "Not listed — check the manufacturer's page" },
  ],
  fullSpecs: [
    {
      group: 'Optics & Compute',
      items: [
        { label: 'Chipset', value: 'Snapdragon XR2 Gen 2' },
        { label: 'Per-Eye Resolution', value: '1832×1920 per eye LCD displays' },
        { label: 'Storage Options', value: '128GB / 256GB storage' },
        { label: 'Refresh Rate & Lens Spec', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Controls & Battery',
      items: [
        { label: 'Controllers', value: 'Touch Plus controllers' },
        { label: 'Battery Life', value: 'About 2.5 hours' },
        { label: 'Battery Capacity (mAh)', value: "Not listed — check the manufacturer's page" },
        { label: 'Headset Weight', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const GOPRO_HERO13_BLACK: PhoneModel = {
  id: 'gopro-hero13',
  name: 'GoPro HERO13 Black',
  deviceType: 'Action Camera',
  subtitle: '27MP Sensor · 5.3K60 & 4K120 · Waterproof to 10m',
  releaseYear: '2024',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'GoPro HERO13 Black shoots 27MP photos plus 5.3K60 and 4K120 10-bit colour video with HyperSmooth 6.0 stabilisation, HB-series lens mod support, a 1900 mAh Enduro battery, and waterproofing to 10 metres.',
  highlights: [
    { label: 'Sensor', value: '27MP sensor' },
    { label: 'Video & Colour', value: '5.3K60 and 4K120 video · 10-bit colour' },
    { label: 'Stabilisation', value: 'HyperSmooth 6.0 stabilisation' },
    { label: 'Battery', value: '1900 mAh Enduro battery' },
    { label: 'Waterproofing', value: 'Waterproof to 10 metres' },
    { label: 'Lens System', value: 'HB-series lens mods support' },
  ],
  fullSpecs: [
    {
      group: 'Imaging & Stabilisation',
      items: [
        { label: 'Image Sensor', value: '27MP sensor' },
        { label: 'Video Modes', value: '5.3K60 and 4K120 video' },
        { label: 'Colour & Stabilisation', value: '10-bit colour · HyperSmooth 6.0 stabilisation' },
        { label: 'Lens Mods', value: 'HB-series lens mods' },
      ],
    },
    {
      group: 'Power & Body',
      items: [
        { label: 'Battery', value: '1900 mAh Enduro battery' },
        { label: 'Waterproof Depth', value: 'Waterproof to 10 metres' },
        { label: 'Screen Sizes', value: "Not listed — check the manufacturer's page" },
        { label: 'Dimensions & Weight', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const DYSON_V15_DETECT: PhoneModel = {
  id: 'dyson-v15',
  name: 'Dyson V15 Detect',
  deviceType: 'Cordless Vacuum',
  subtitle: '125,000 rpm Hyperdymium · 230 AW · Laser Dust Detection',
  releaseYear: '2021',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Dyson V15 Detect drives a Hyperdymium motor up to 125,000 rpm for up to 230 air watts of suction, pairing laser dust detection on the cleaner head with an LCD screen, a 0.77-litre bin, and up to 60 minutes of run time.',
  highlights: [
    { label: 'Motor', value: 'Hyperdymium motor up to 125,000 rpm' },
    { label: 'Suction Power', value: 'Up to 230 air watts suction' },
    { label: 'Dust Illumination', value: 'Laser dust detection' },
    { label: 'Display', value: 'LCD screen' },
    { label: 'Run Time', value: 'Up to 60 minutes run time' },
    { label: 'Bin Capacity', value: '0.77-litre bin' },
  ],
  fullSpecs: [
    {
      group: 'Motor & Suction',
      items: [
        { label: 'Digital Motor', value: 'Hyperdymium motor up to 125,000 rpm' },
        { label: 'Suction', value: 'Up to 230 air watts suction' },
        { label: 'Bin Volume', value: '0.77-litre bin' },
        { label: 'Filtration Rating', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Detection & Battery',
      items: [
        { label: 'Illumination', value: 'Laser dust detection' },
        { label: 'Status Display', value: 'LCD screen' },
        { label: 'Run Time', value: 'Up to 60 minutes run time' },
        { label: 'Charge Time & Weight', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const NINEBOT_MAX_G2: PhoneModel = {
  id: 'ninebot-max-g2',
  name: 'Segway Ninebot Max G2',
  deviceType: 'Electric Scooter',
  subtitle: '1000W Peak Motor · 551Wh Battery · 10" Self-Healing Tyres',
  releaseYear: '2023',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Segway Ninebot Max G2 combines a 1000W peak-power motor and 551Wh battery for up to 35 km of range at a 25 km/h top speed, rolling on 10-inch self-healing tyres with IPX5 water resistance and Apple Find My support.',
  highlights: [
    { label: 'Motor', value: '1000W motor (peak power)' },
    { label: 'Range & Speed', value: 'Up to 35 km range · 25 km/h top speed' },
    { label: 'Battery', value: '551Wh battery' },
    { label: 'Tyres', value: '10-inch self-healing tyres' },
    { label: 'Water Resistance', value: 'IPX5 water resistance' },
    { label: 'Tracking', value: 'Apple Find My support' },
  ],
  fullSpecs: [
    {
      group: 'Drivetrain & Battery',
      items: [
        { label: 'Motor Power', value: '1000W motor (peak power)' },
        { label: 'Battery Energy', value: '551Wh battery' },
        { label: 'Range & Top Speed', value: 'Up to 35 km range · 25 km/h top speed' },
        { label: 'Charge Time', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Chassis, Tyres & Smart Features',
      items: [
        { label: 'Tyres', value: '10-inch self-healing tyres' },
        { label: 'Water Resistance', value: 'IPX5 water resistance' },
        { label: 'Location Support', value: 'Apple Find My support' },
        { label: 'Scooter Weight & Max Load', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const KITCHENAID_ARTISAN: PhoneModel = {
  id: 'kitchenaid-artisan',
  name: 'KitchenAid Artisan Stand Mixer 5KSM125',
  deviceType: 'Stand Mixer',
  subtitle: '4.8L Stainless Bowl · 300W Motor · 10 Speeds · Tilt-Head',
  releaseYear: '2020',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'KitchenAid Artisan Stand Mixer 5KSM125 uses a 300W motor, 10 speeds, a tilt-head mechanism, and 59-point planetary mixing action with a 4.8-litre stainless-steel bowl plus included flat beater, dough hook, and wire whisk.',
  highlights: [
    { label: 'Bowl Capacity', value: '4.8-litre stainless-steel bowl' },
    { label: 'Motor & Speeds', value: '300W motor · 10 speeds' },
    { label: 'Head Design', value: 'Tilt-head mechanism' },
    { label: 'Mixing Action', value: '59-point planetary mixing action' },
    { label: 'Included Tools', value: 'Flat beater, dough hook, and wire whisk' },
    { label: 'Weight & Dimensions', value: "Not listed — check the manufacturer's page" },
  ],
  fullSpecs: [
    {
      group: 'Motor & Architecture',
      items: [
        { label: 'Motor', value: '300W motor · 10 speeds' },
        { label: 'Head Mechanism', value: 'Tilt-head mechanism' },
        { label: 'Mixing Motion', value: '59-point planetary mixing action' },
        { label: 'Dimensions & Weight', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Bowl & Attachments',
      items: [
        { label: 'Bowl', value: '4.8-litre stainless-steel bowl' },
        { label: 'Standard Attachments', value: 'Flat beater, dough hook and wire whisk' },
        { label: 'Attachment Hub Spec', value: "Not listed — check the manufacturer's page" },
        { label: 'Cord Length', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const DYSON_SUPERSONIC: PhoneModel = {
  id: 'dyson-supersonic',
  name: 'Dyson Supersonic hair dryer',
  deviceType: 'Hair Dryer',
  subtitle: 'V9 Digital Motor 110,000 rpm · 1600W · 5 Magnetic Attachments',
  releaseYear: '2016',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Dyson Supersonic hair dryer houses a V9 digital motor spinning up to 110,000 rpm inside the handle, paired with 1600W heating power, intelligent heat control, and 5 magnetic styling attachments.',
  highlights: [
    { label: 'Digital Motor', value: 'V9 digital motor up to 110,000 rpm' },
    { label: 'Power', value: '1600W' },
    { label: 'Thermal Regulation', value: 'Intelligent heat control' },
    { label: 'Attachments', value: '5 magnetic styling attachments' },
    { label: 'Airflow Volume', value: "Not listed — check the manufacturer's page" },
    { label: 'Weight & Cord', value: "Not listed — check the manufacturer's page" },
  ],
  fullSpecs: [
    {
      group: 'Motor & Heating',
      items: [
        { label: 'Motor', value: 'V9 digital motor up to 110,000 rpm' },
        { label: 'Power Rating', value: '1600W' },
        { label: 'Temperature Sensing', value: 'Intelligent heat control' },
        { label: 'Heat & Speed Steps', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Attachments & Ergonomics',
      items: [
        { label: 'Included Nozzles', value: '5 magnetic styling attachments' },
        { label: 'Dimensions & Weight', value: "Not listed — check the manufacturer's page" },
        { label: 'Cord Length', value: "Not listed — check the manufacturer's page" },
        { label: 'Voltage', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const INSTANT_POT_DUO: PhoneModel = {
  id: 'instant-pot-duo',
  name: 'Instant Pot Duo 5.7L',
  deviceType: 'Multi-Cooker',
  subtitle: '1000W · 7-in-1 Multi-Cooker · 5.7L Stainless Inner Pot',
  releaseYear: '2017',
  verified: 'real',
  source: 'Manufacturer specs',
  summary:
    'Instant Pot Duo 5.7L combines a 1000W heating base and 5.7-litre stainless-steel inner pot for 7-in-1 cooking functions: pressure cooker, slow cooker, rice cooker, steamer, saute, yoghurt maker, and warmer.',
  highlights: [
    { label: 'Power', value: '1000W' },
    { label: 'Capacity', value: '5.7-litre stainless-steel inner pot' },
    { label: 'Functions', value: '7-in-1 multi-cooker' },
    { label: 'Cooking Modes', value: 'Pressure, slow, rice, steamer, saute, yoghurt, warmer' },
    { label: 'Pressure Rating', value: "Not listed — check the manufacturer's page" },
    { label: 'Dimensions & Weight', value: "Not listed — check the manufacturer's page" },
  ],
  fullSpecs: [
    {
      group: 'Cooking & Heating',
      items: [
        { label: 'Heating Power', value: '1000W' },
        { label: 'Inner Pot', value: '5.7-litre stainless-steel inner pot' },
        { label: '7-in-1 Functions', value: 'Pressure cooker, slow cooker, rice cooker, steamer, saute, yoghurt maker and warmer' },
        { label: 'Operating Pressure', value: "Not listed — check the manufacturer's page" },
      ],
    },
    {
      group: 'Safety & Dimensions',
      items: [
        { label: 'Safety Systems', value: "Not listed — check the manufacturer's page" },
        { label: 'Dimensions & Weight', value: "Not listed — check the manufacturer's page" },
        { label: 'Cord Length', value: "Not listed — check the manufacturer's page" },
        { label: 'Voltage', value: "Not listed — check the manufacturer's page" },
      ],
    },
  ],
};

export const ALL_DEVICES: PhoneModel[] = [
  VISION_ONE_PHONE,
  VISION_BOOK_14,
  VISION_SOUND_PRO,
  VISION_PLAY_ONE,
  VISION_TAB_11,
  VISION_WATCH_ONE,
  VISION_VIEW_65,
  VISION_CAM_ONE,
  VISION_HOME_ONE,
  VISION_BUDS_ONE,
  VISION_DRONE_ONE,
  VISION_AIR_ONE,
  VISION_KEYS_ONE,
  VISION_MOUSE_ONE,
  VISION_DISPLAY_27,
  VISION_POWER_20K,
  VISION_CAR_ONE,
  VISION_CYCLE_ONE,
  VISION_LAMP_ONE,
  IPHONE_17_PRO,
  GALAXY_Z_FOLD7,
  NINTENDO_SWITCH_2,
  META_QUEST_3S,
  GOPRO_HERO13_BLACK,
  DYSON_V15_DETECT,
  NINEBOT_MAX_G2,
  KITCHENAID_ARTISAN,
  DYSON_SUPERSONIC,
  INSTANT_POT_DUO,
];

export const HARDWARE_COMPONENTS: HardwareComponent[] = [
  // =========================================================================
  // SAMSUNG GALAXY S25 ULTRA (vision-one — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'front-display',
    deviceId: 'vision-one',
    name: 'Front Display',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'front-display',
    shortRole: '6.9-inch Dynamic AMOLED 2X 120Hz display with Gorilla Armor 2',
    functionDesc:
      'Displays touch-interactive visuals on a 6.9-inch Dynamic AMOLED 2X panel with 3120 × 1440 resolution, 120Hz adaptive refresh rate, up to 2600 nits peak brightness, and Gorilla Armor 2 glass protection.',
    specs: [
      { label: 'Panel', value: '6.9-inch Dynamic AMOLED 2X' },
      { label: 'Resolution', value: '3120 × 1440' },
      { label: 'Refresh Rate', value: '120Hz adaptive' },
      { label: 'Peak Brightness & Glass', value: '2600 nits peak · Gorilla Armor 2' },
    ],
    funFact:
      'Samsung pairs Gorilla Armor 2 front glass with an adaptive 120Hz Dynamic AMOLED 2X panel rated up to 2600 nits peak brightness.',
    materials: "Gorilla Armor 2 · Other layer materials: Not listed — check the manufacturer's page",
  },
  {
    id: 'frame',
    deviceId: 'vision-one',
    name: 'Titanium Frame',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'frame',
    shortRole: 'Titanium exterior frame with IP68 dust and water protection',
    functionDesc:
      'Forms the rigid outer structural housing of the Samsung Galaxy S25 Ultra, uniting the front display and rear shell inside an IP68-rated titanium chassis.',
    specs: [
      { label: 'Frame Material', value: 'Titanium frame' },
      { label: 'Ingress Protection', value: 'IP68' },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The Galaxy S25 Ultra combines a titanium frame with IP68 water and dust resistance.',
    materials: "Titanium frame · Additional chassis materials: Not listed — check the manufacturer's page",
  },
  {
    id: 'battery',
    deviceId: 'vision-one',
    name: 'Battery 5000 mAh',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'battery',
    shortRole: '5000 mAh rechargeable battery with 45W wired and 15W wireless charging',
    functionDesc:
      'Supplies power across the Galaxy S25 Ultra with a 5000 mAh cell supporting 45W wired charging and 15W wireless charging.',
    specs: [
      { label: 'Capacity', value: '5000 mAh' },
      { label: 'Wired Charging', value: '45W wired' },
      { label: 'Wireless Charging', value: '15W wireless' },
      { label: 'Cell Chemistry', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The 5000 mAh battery accepts up to 45W over USB-C and up to 15W via wireless charging.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'logic-board',
    deviceId: 'vision-one',
    name: 'Main Board (Snapdragon 8 Elite)',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'logic-board',
    shortRole: 'Snapdragon 8 Elite for Galaxy processor, 12GB RAM, and 256GB–1TB storage',
    functionDesc:
      'Houses the Snapdragon 8 Elite for Galaxy chipset paired with 12GB RAM and 256GB, 512GB, or 1TB internal storage running Android 15 with One UI 7 (no microSD slot).',
    specs: [
      { label: 'Processor', value: 'Snapdragon 8 Elite for Galaxy' },
      { label: 'Memory', value: '12GB RAM' },
      { label: 'Storage', value: '256GB / 512GB / 1TB (no microSD)' },
      { label: 'Operating System', value: 'Android 15, One UI 7' },
    ],
    funFact:
      'All Galaxy S25 Ultra configurations pair 12GB RAM with the Snapdragon 8 Elite for Galaxy chip.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'camera-module',
    deviceId: 'vision-one',
    name: 'Rear Camera Module',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'camera-module',
    shortRole: 'Quad rear camera array led by a 200MP wide f/1.7 OIS sensor',
    functionDesc:
      'Combines four rear imaging sensors: a 200MP wide camera (f/1.7 with OIS), a 50MP ultrawide camera, a 50MP 5x telephoto camera, and a 10MP 3x telephoto camera.',
    specs: [
      { label: 'Wide Camera', value: '200MP f/1.7 OIS' },
      { label: 'Ultrawide', value: '50MP' },
      { label: 'Telephoto 5x', value: '50MP 5x telephoto' },
      { label: 'Telephoto 3x', value: '10MP 3x telephoto' },
    ],
    funFact:
      'The rear camera module includes two dedicated optical telephoto lenses (3x and 5x) alongside the 200MP main sensor and 50MP ultrawide.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'phone-front-camera',
    deviceId: 'vision-one',
    name: 'Front Camera',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'phone-front-camera',
    shortRole: '12MP front-facing camera',
    functionDesc:
      'Positioned at the top of the front display to capture 12MP selfies and video calls.',
    specs: [
      { label: 'Resolution', value: '12MP' },
      { label: 'Aperture', value: "Not listed — check the manufacturer's page" },
      { label: 'Autofocus', value: "Not listed — check the manufacturer's page" },
      { label: 'Video Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'A compact 12MP camera module sits behind the front display for portraits and video chat.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'speaker',
    deviceId: 'vision-one',
    name: 'Speaker',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'speaker',
    shortRole: 'Internal smartphone speaker assembly',
    functionDesc:
      'Produces audio output for calls, media, and alerts inside the sealed IP68 chassis.',
    specs: [
      { label: 'Driver Size', value: "Not listed — check the manufacturer's page" },
      { label: 'Output Power', value: "Not listed — check the manufacturer's page" },
      { label: 'Frequency Range', value: "Not listed — check the manufacturer's page" },
      { label: 'Water Protection', value: 'IP68 device rating' },
    ],
    funFact:
      'Smartphone speakers fit into sealed acoustic chambers alongside the USB-C port and frame.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'charging-port',
    deviceId: 'vision-one',
    name: 'USB-C Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'charging-port',
    shortRole: 'Bottom USB-C connector supporting up to 45W wired charging',
    functionDesc:
      'Connects external chargers and data cables at the bottom edge of the titanium frame, supporting up to 45W wired charging.',
    specs: [
      { label: 'Connector', value: 'USB-C' },
      { label: 'Wired Charging', value: '45W wired' },
      { label: 'Data Speed', value: "Not listed — check the manufacturer's page" },
      { label: 'Sealing', value: 'IP68 rated device' },
    ],
    funFact:
      'The bottom USB-C port delivers up to 45W wired charging to the 5000 mAh battery.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'phone-s-pen',
    deviceId: 'vision-one',
    name: 'S Pen',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'phone-s-pen',
    shortRole: 'Included stylus stored inside the lower chassis slot',
    functionDesc:
      'Stows cleanly inside a dedicated internal silo in the Galaxy S25 Ultra frame for writing, drawing, and navigation on the 6.9-inch Dynamic AMOLED 2X screen.',
    specs: [
      { label: 'Included', value: 'S Pen included' },
      { label: 'Storage', value: 'Integrated bottom chassis slot' },
      { label: 'Tip Diameter', value: "Not listed — check the manufacturer's page" },
      { label: 'Pressure Levels', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Unlike tablets that attach a stylus externally, the Galaxy S25 Ultra stores its included S Pen directly inside the phone frame.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sim-tray',
    deviceId: 'vision-one',
    name: 'SIM Tray',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'sim-tray',
    shortRole: 'Removable carrier SIM card sled with no microSD expansion',
    functionDesc:
      'Holds carrier SIM card(s) inside the frame edge; Samsung Galaxy S25 Ultra does not include a microSD card slot.',
    specs: [
      { label: 'microSD Expansion', value: 'No microSD' },
      { label: 'SIM Configuration', value: "Not listed — check the manufacturer's page" },
      { label: 'Ingress Seal', value: 'IP68 rated chassis' },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Storage options are fixed at 256GB, 512GB, or 1TB because there is no microSD expansion inside the SIM tray.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // APPLE MACBOOK AIR 13-INCH (M4, 2025) (vision-book-14 — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'book-display-panel',
    deviceId: 'vision-book-14',
    name: 'Display Panel',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'book-display-panel',
    shortRole: '13.6-inch Liquid Retina display (2560 × 1664, 500 nits, P3 colour)',
    functionDesc:
      'Housed inside the hinged aluminium lid, providing a 13.6-inch Liquid Retina display at 2560 × 1664 resolution, 500 nits brightness, and wide P3 colour.',
    specs: [
      { label: 'Display', value: '13.6-inch Liquid Retina' },
      { label: 'Resolution', value: '2560 × 1664' },
      { label: 'Brightness', value: '500 nits' },
      { label: 'Color', value: 'P3 colour' },
    ],
    funFact:
      'The 13.6-inch Liquid Retina panel renders 2560 × 1664 pixels with wide P3 colour support.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'book-bottom-case',
    deviceId: 'vision-book-14',
    name: 'Aluminium Enclosure',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'book-bottom-case',
    shortRole: 'Fanless 11.3 mm thin enclosure bringing total weight to 1.24 kg',
    functionDesc:
      'Forms the sleek 11.3 mm thin laptop body with an integrated display hinge and passive fanless thermal architecture keeping total system weight at 1.24 kg.',
    specs: [
      { label: 'Thickness', value: '11.3 mm thick' },
      { label: 'Total Weight', value: '1.24 kg' },
      { label: 'Thermal Design', value: 'Fanless passive cooling' },
      { label: 'Width & Depth', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Because there are no cooling fans inside, the entire 11.3 mm enclosure operates silently.',
    materials: 'Aluminium enclosure',
  },
  {
    id: 'book-keyboard',
    deviceId: 'vision-book-14',
    name: 'Keyboard',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'book-keyboard',
    shortRole: 'Full keyboard with integrated Touch ID sensor',
    functionDesc:
      'Provides full-size laptop typing keys along with a built-in Touch ID key for authentication and unlocking macOS Sequoia.',
    specs: [
      { label: 'Biometrics', value: 'Touch ID included' },
      { label: 'Operating System', value: 'macOS Sequoia' },
      { label: 'Key Travel', value: "Not listed — check the manufacturer's page" },
      { label: 'Backlight Type', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Touch ID sits directly in the upper-right key of the MacBook Air keyboard.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'book-trackpad',
    deviceId: 'vision-book-14',
    name: 'Trackpad',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'book-trackpad',
    shortRole: 'Multi-touch laptop cursor and gesture surface',
    functionDesc:
      'Provides cursor navigation and multi-touch gesture control in the lower palmrest deck.',
    specs: [
      { label: 'Operating System', value: 'macOS Sequoia' },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Surface Coating', value: "Not listed — check the manufacturer's page" },
      { label: 'Actuator Specs', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Sits centered beneath the keyboard directly above the segmented battery bays.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'book-motherboard',
    deviceId: 'vision-book-14',
    name: 'Logic Board (Apple M4)',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'book-motherboard',
    shortRole: 'Apple M4 chip (10-core CPU, 10-core GPU, 16-core Neural Engine) & 16GB unified memory',
    functionDesc:
      'Compact fanless mainboard integrating the Apple M4 chip with a 10-core CPU, 10-core GPU, 16-core Neural Engine, 16GB unified memory, and 2× Thunderbolt 4 / USB-C ports.',
    specs: [
      { label: 'Chip', value: 'Apple M4 chip' },
      { label: 'Compute Cores', value: '10-core CPU · 10-core GPU · 16-core Neural Engine' },
      { label: 'Unified Memory', value: '16GB unified memory' },
      { label: 'External Ports', value: '2× Thunderbolt 4 / USB-C ports' },
    ],
    funFact:
      'Apple M4 combines CPU, GPU, Neural Engine, and 16GB unified memory inside a single fanless logic board.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'book-battery',
    deviceId: 'vision-book-14',
    name: 'Battery 53.8Wh',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'book-battery',
    shortRole: '53.8Wh internal battery rated for up to 18 hours video playback',
    functionDesc:
      'Fills the lower palmrest interior with a 53.8Wh battery delivering up to 18 hours of video playback.',
    specs: [
      { label: 'Capacity', value: '53.8Wh' },
      { label: 'Video Playback', value: 'Up to 18 hours' },
      { label: 'Cell Chemistry', value: "Not listed — check the manufacturer's page" },
      { label: 'Voltage', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'A 53.8Wh battery paired with the M4 chip powers up to 18 hours of video playback.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'book-ssd',
    deviceId: 'vision-book-14',
    name: 'SSD Storage',
    category: 'Storage',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'book-ssd',
    shortRole: '256GB solid-state storage (configurable up to 2TB)',
    functionDesc:
      'Stores macOS Sequoia, apps, and user data on solid-state flash starting at 256GB (configurable up to 2TB).',
    specs: [
      { label: 'Base Storage', value: '256GB SSD' },
      { label: 'Configurable Up To', value: '2TB SSD' },
      { label: 'Sequential Speed', value: "Not listed — check the manufacturer's page" },
      { label: 'Interface Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Base storage starts at 256GB SSD and is configurable up to 2TB from the factory.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'book-speakers',
    deviceId: 'vision-book-14',
    name: 'Speakers',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'book-speakers',
    shortRole: '4-speaker sound system integrated inside the thin chassis',
    functionDesc:
      'Delivers 4-speaker sound output across the MacBook Air chassis.',
    specs: [
      { label: 'Configuration', value: '4-speaker sound' },
      { label: 'Driver Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Frequency Range', value: "Not listed — check the manufacturer's page" },
      { label: 'Amplifier Wattage', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Four integrated speakers produce audio inside a laptop just 11.3 mm thick.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'book-webcam',
    deviceId: 'vision-book-14',
    name: 'FaceTime Camera',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'book-webcam',
    shortRole: '12MP Center Stage camera mounted in the top display bezel',
    functionDesc:
      'Captures 12MP video with Center Stage framing directly from the top bezel of the 13.6-inch Liquid Retina lid.',
    specs: [
      { label: 'Camera', value: '12MP Center Stage camera' },
      { label: 'Aperture', value: "Not listed — check the manufacturer's page" },
      { label: 'Field of View', value: "Not listed — check the manufacturer's page" },
      { label: 'Mount Location', value: 'Top display bezel' },
    ],
    funFact:
      'Upgraded to a 12MP Center Stage camera to keep speakers centered in frame during video calls.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'book-magsafe',
    deviceId: 'vision-book-14',
    name: 'MagSafe 3 Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'book-magsafe',
    shortRole: 'Magnetic MagSafe 3 power connector on the left chassis side',
    functionDesc:
      'Provides dedicated MagSafe 3 charging alongside the two Thunderbolt 4 / USB-C ports.',
    specs: [
      { label: 'Power Port', value: 'MagSafe 3 charging' },
      { label: 'Other Ports', value: '2× Thunderbolt 4 / USB-C ports' },
      { label: 'Included Adapter Wattage', value: "Not listed — check the manufacturer's page" },
      { label: 'Cable Length', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Having a dedicated MagSafe 3 charging port leaves both Thunderbolt 4 / USB-C ports free while charging.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // SONY WH-1000XM5 (vision-sound-pro — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'sound-left-driver',
    deviceId: 'vision-sound-pro',
    name: 'Left Driver 30mm',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'sound-left-driver',
    shortRole: '30mm specially designed left speaker driver with LDAC support',
    functionDesc:
      'Specially designed 30mm left acoustic transducer delivering audio including LDAC high-resolution wireless playback.',
    specs: [
      { label: 'Driver Size', value: '30mm specially designed driver' },
      { label: 'High-Res Audio', value: 'LDAC high-resolution audio' },
      { label: 'Impedance', value: "Not listed — check the manufacturer's page" },
      { label: 'Frequency Response', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Sony engineered a custom 30mm driver unit specifically for the WH-1000XM5 acoustic design.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sound-right-driver',
    deviceId: 'vision-sound-pro',
    name: 'Right Driver 30mm',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'sound-right-driver',
    shortRole: '30mm specially designed right speaker driver with LDAC support',
    functionDesc:
      'Specially designed 30mm right acoustic transducer matched to the left channel for balanced LDAC high-resolution listening.',
    specs: [
      { label: 'Driver Size', value: '30mm specially designed driver' },
      { label: 'High-Res Audio', value: 'LDAC high-resolution audio' },
      { label: 'Sensitivity', value: "Not listed — check the manufacturer's page" },
      { label: 'Frequency Response', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Matched 30mm left and right drivers deliver stereo separation and LDAC high-resolution audio.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sound-microphone',
    deviceId: 'vision-sound-pro',
    name: 'Noise-Cancelling Microphones',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'sound-microphone',
    shortRole: '8 microphones paired with 2 processors for active noise cancelling',
    functionDesc:
      'Captures ambient sound across 8 microphones fed into 2 dedicated noise-cancelling processors to suppress external noise.',
    specs: [
      { label: 'Microphones', value: '8 microphones' },
      { label: 'Processing', value: '2 noise-cancelling processors' },
      { label: 'Pickup Pattern', value: "Not listed — check the manufacturer's page" },
      { label: 'ANC Attenuation dB', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Eight microphones and two processors work together inside the WH-1000XM5 for active noise cancelling.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sound-battery',
    deviceId: 'vision-sound-pro',
    name: 'Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'sound-battery',
    shortRole: 'Up to 30 hours ANC battery life · 3-minute charge for 3 hours',
    functionDesc:
      'Powers up to 30 hours of wireless playback with noise cancelling enabled, with fast USB-C charging where a 3-minute charge provides 3 hours of playback.',
    specs: [
      { label: 'ANC Battery Life', value: 'Up to 30 hours with noise cancelling on' },
      { label: 'Quick Charge', value: '3-minute charge gives 3 hours playback' },
      { label: 'Capacity (mAh)', value: "Not listed — check the manufacturer's page" },
      { label: 'Full Charge Time', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Just a 3-minute quick charge over USB-C restores up to 3 hours of listening time.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sound-headband',
    deviceId: 'vision-sound-pro',
    name: 'Headband',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'sound-headband',
    shortRole: 'Stepless over-ear arch keeping total headphone weight at 250g',
    functionDesc:
      'Connects left and right earcups across the head while keeping the complete headphones lightweight at 250g.',
    specs: [
      { label: 'Total Headphone Weight', value: '250g' },
      { label: 'Clamping Force', value: "Not listed — check the manufacturer's page" },
      { label: 'Slider Travel', value: "Not listed — check the manufacturer's page" },
      { label: 'Materials', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'At 250g overall weight, the WH-1000XM5 is engineered for extended over-ear wear.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sound-left-cup',
    deviceId: 'vision-sound-pro',
    name: 'Left Earcup Touch Panel',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'sound-left-cup',
    shortRole: 'Left acoustic earcup housing and touch control surface',
    functionDesc:
      'Houses the left 30mm driver, ear cushion seal, and touch control surface.',
    specs: [
      { label: 'Controls', value: 'Touch controls' },
      { label: 'Internal Driver', value: '30mm specially designed driver' },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Materials', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Built-in touch controls allow playback and call gestures directly on the outer earcup.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sound-right-cup',
    deviceId: 'vision-sound-pro',
    name: 'Right Earcup',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'sound-right-cup',
    shortRole: 'Right acoustic earcup housing with touch control surface',
    functionDesc:
      'Encloses the right 30mm driver, memory cushion seal, Bluetooth electronics, USB-C port, and touch controls.',
    specs: [
      { label: 'Controls', value: 'Touch controls' },
      { label: 'Charging Port', value: 'USB-C charging' },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Materials', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Both earcups seal softly around the ears to aid the 8-microphone noise-cancelling system.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sound-bluetooth',
    deviceId: 'vision-sound-pro',
    name: 'Bluetooth Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'sound-bluetooth',
    shortRole: 'Bluetooth 5.2 multipoint radio and dual-processor ANC board',
    functionDesc:
      'Handles Bluetooth 5.2 wireless connections with multipoint pairing, LDAC high-resolution decoding, and the 2 processors driving active noise cancellation.',
    specs: [
      { label: 'Bluetooth', value: 'Bluetooth 5.2 with multipoint' },
      { label: 'ANC Processors', value: '2 processors' },
      { label: 'Codec', value: 'LDAC high-resolution audio' },
      { label: 'Wireless Range', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Multipoint Bluetooth 5.2 lets the WH-1000XM5 stay connected to two devices at once.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sound-usb-controls',
    deviceId: 'vision-sound-pro',
    name: 'USB-C Port',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'sound-usb-controls',
    shortRole: 'USB-C charging connector supporting fast top-ups',
    functionDesc:
      'Recharges the internal headphone battery over USB-C, delivering 3 hours of playback from a 3-minute charge.',
    specs: [
      { label: 'Connector', value: 'USB-C charging' },
      { label: 'Fast Charge', value: '3-minute charge gives 3 hours playback' },
      { label: 'Input Wattage', value: "Not listed — check the manufacturer's page" },
      { label: 'Cable Specs', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'A quick 3-minute USB-C plug-in provides 3 hours of playback when short on time.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sound-carrying-case',
    deviceId: 'vision-sound-pro',
    name: 'Carrying Case (Accessory)',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'sound-carrying-case',
    isAccessory: true,
    shortRole: 'Included protective travel accessory — not an internal hardware part',
    functionDesc:
      'Included accessory (not an internal hardware part of the headphones): protects the Sony WH-1000XM5 during travel and storage.',
    specs: [
      { label: 'Part Type', value: 'Accessory (not an internal hardware part)' },
      { label: 'Case Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Note: The Carrying Case is an external travel accessory included with the headphones rather than an internal electronics component.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // SONY PLAYSTATION 5 (vision-play-one — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'play-motherboard',
    deviceId: 'vision-play-one',
    name: 'Main Board (CPU/GPU)',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'play-motherboard',
    shortRole: 'AMD Zen 2 8-core CPU (up to 3.5GHz), RDNA 2 GPU (10.28 TFLOPS) & 16GB GDDR6',
    functionDesc:
      'Houses the custom APU combining an AMD Zen 2 8-core CPU running up to 3.5GHz and a ray-tracing RDNA 2 GPU delivering 10.28 TFLOPS alongside 16GB GDDR6 unified memory.',
    specs: [
      { label: 'CPU', value: 'AMD Zen 2 8-core up to 3.5GHz' },
      { label: 'GPU', value: 'RDNA 2 10.28 TFLOPS · Ray tracing' },
      { label: 'Memory', value: '16GB GDDR6' },
      { label: 'Video Capability', value: '4K output up to 120Hz' },
    ],
    funFact:
      'The PS5 pairs hardware ray tracing with 4K output up to 120Hz on supported displays.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'play-ssd',
    deviceId: 'vision-play-one',
    name: 'SSD Storage',
    category: 'Storage',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'play-ssd',
    shortRole: '1TB solid-state storage (825GB in original model)',
    functionDesc:
      'Provides high-speed solid-state game and system storage with 1TB capacity (825GB in the original launch model).',
    specs: [
      { label: 'Capacity', value: '1TB SSD storage (825GB in original model)' },
      { label: 'Bandwidth', value: "Not listed — check the manufacturer's page" },
      { label: 'Controller Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Thermal Pad', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Current PS5 models ship with 1TB SSD storage, updated from 825GB in the original release.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'play-psu',
    deviceId: 'vision-play-one',
    name: 'Power Supply',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'play-psu',
    shortRole: 'Internal AC-to-DC power supply unit inside the console base',
    functionDesc:
      'Converts mains wall power into regulated DC power inside the console housing so no external power brick is required.',
    specs: [
      { label: 'Wattage Rating', value: "Not listed — check the manufacturer's page" },
      { label: 'Input Voltage', value: "Not listed — check the manufacturer's page" },
      { label: 'Efficiency Rating', value: "Not listed — check the manufacturer's page" },
      { label: 'Placement', value: 'Internal console power supply' },
    ],
    funFact:
      'Placing the power supply inside the lower console cavity keeps only a simple power cord on the exterior.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'play-cooling-fan',
    deviceId: 'vision-play-one',
    name: 'Cooling Fan',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'play-cooling-fan',
    shortRole: 'Internal cooling fan drawing air across console components',
    functionDesc:
      'Circulates cooling air over the internal heatsink, main board, and power supply during sustained 4K/120Hz gaming.',
    specs: [
      { label: 'Fan Diameter', value: "Not listed — check the manufacturer's page" },
      { label: 'Noise Floor', value: "Not listed — check the manufacturer's page" },
      { label: 'Airflow CFM', value: "Not listed — check the manufacturer's page" },
      { label: 'Role', value: 'Active console cooling fan' },
    ],
    funFact:
      'Dual-sided intake vents feed cool air through the central blower into the heatsink fins.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'play-disc-drive',
    deviceId: 'vision-play-one',
    name: 'Disc Drive',
    category: 'Storage',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'play-disc-drive',
    shortRole: 'Optical disc drive bay for physical game discs and media',
    functionDesc:
      'Reads physical game and movie discs inside the console shell.',
    specs: [
      { label: 'Supported Discs', value: "Not listed — check the manufacturer's page" },
      { label: 'Read Speed', value: "Not listed — check the manufacturer's page" },
      { label: 'Mechanism', value: 'Slot-loading optical drive bay' },
      { label: 'Interface', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Sits isolated along the lower chassis edge beside the main cooling path.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'play-usb-ports',
    deviceId: 'vision-play-one',
    name: 'USB Ports',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'play-usb-ports',
    shortRole: 'USB ports for DualSense charging and external accessories',
    functionDesc:
      'Provides USB connectivity for pairing and charging the DualSense wireless controller as well as connecting storage or accessories.',
    specs: [
      { label: 'USB Standard', value: "Not listed — check the manufacturer's page" },
      { label: 'Data Rate', value: "Not listed — check the manufacturer's page" },
      { label: 'Controller Pairing', value: 'Supports DualSense wireless controller' },
      { label: 'Power Delivery', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Used to pair and recharge the DualSense wireless controller and attach accessories.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'play-hdmi-port',
    deviceId: 'vision-play-one',
    name: 'HDMI Port',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'play-hdmi-port',
    shortRole: 'Rear HDMI video output supporting 4K up to 120Hz',
    functionDesc:
      'Outputs high-bandwidth video and audio from the RDNA 2 GPU to a TV or monitor at up to 4K resolution and 120Hz.',
    specs: [
      { label: 'Video Output', value: '4K output up to 120Hz' },
      { label: 'Graphics Support', value: 'Ray tracing · RDNA 2 GPU' },
      { label: 'HDMI Version', value: "Not listed — check the manufacturer's page" },
      { label: 'Audio Format Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Carries up to 4K 120Hz frames straight from the console motherboard to your display.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'play-controller-body',
    deviceId: 'vision-play-one',
    name: 'DualSense Controller',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'play-controller-body',
    shortRole: 'Included DualSense wireless controller with thumbsticks, D-pad & triggers',
    functionDesc:
      'Wireless PlayStation 5 gamepad featuring twin analog sticks, face buttons, directional pad, shoulder bumpers, triggers, and touchpad.',
    specs: [
      { label: 'Included Controller', value: 'DualSense wireless controller' },
      { label: 'Battery Capacity', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Wireless Protocol', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Every PlayStation 5 pairs with the included DualSense wireless controller out of the box.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'play-console-body',
    deviceId: 'vision-play-one',
    name: 'Outer Shell',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'play-console-body',
    shortRole: 'Sculpted outer PS5 plates enclosing the core hardware',
    functionDesc:
      'Protects internal components and shapes intake and exhaust airflow channels around the cooling fan and heatsink.',
    specs: [
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Finish', value: "Not listed — check the manufacturer's page" },
      { label: 'Design', value: 'Detachable outer shell panels' },
    ],
    funFact:
      'Outer panels channel cooling air cleanly past the internal heatsink and main board.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'play-heatsink',
    deviceId: 'vision-play-one',
    name: 'Internal Heatsink',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'play-heatsink',
    shortRole: 'Finned thermal assembly dissipating heat from CPU and GPU',
    functionDesc:
      'Draws heat away from the AMD Zen 2 8-core CPU and RDNA 2 10.28 TFLOPS GPU into airflow driven by the cooling fan.',
    specs: [
      { label: 'Thermal Load Source', value: 'AMD Zen 2 CPU + 10.28 TFLOPS RDNA 2 GPU' },
      { label: 'Surface Area / Mass', value: "Not listed — check the manufacturer's page" },
      { label: 'Heatpipe Count', value: "Not listed — check the manufacturer's page" },
      { label: 'Materials', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'A dense fin array inside the PS5 spreads heat across a large surface for the cooling fan.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // APPLE IPAD AIR 11-INCH (M3, 2025) (vision-tab-11 — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'tab-display-panel',
    deviceId: 'vision-tab-11',
    name: 'Display',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'tab-display-panel',
    shortRole: '11-inch Liquid Retina display (2360 × 1640, 500 nits) with Apple Pencil Pro support',
    functionDesc:
      'Front glass touchscreen delivering an 11-inch Liquid Retina canvas at 2360 × 1640 resolution and 500 nits brightness with Apple Pencil Pro support.',
    specs: [
      { label: 'Display', value: '11-inch Liquid Retina' },
      { label: 'Resolution', value: '2360 × 1640' },
      { label: 'Brightness', value: '500 nits' },
      { label: 'Stylus Support', value: 'Apple Pencil Pro support' },
    ],
    funFact:
      'The 11-inch Liquid Retina display supports Apple Pencil Pro for sketching and notes on iPadOS.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'tab-frame',
    deviceId: 'vision-tab-11',
    name: 'Aluminium Enclosure',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'tab-frame',
    shortRole: 'Aluminium unibody enclosure weighing 462g (Wi-Fi model)',
    functionDesc:
      'Encases the battery, Apple M3 logic board, speakers, and display inside an aluminium slate weighing 462g on the Wi-Fi model.',
    specs: [
      { label: 'Weight', value: '462g (Wi-Fi model)' },
      { label: 'Operating System', value: 'iPadOS' },
      { label: 'Thickness', value: "Not listed — check the manufacturer's page" },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The Wi-Fi model weighs 462g while housing an 11-inch Liquid Retina display and Apple M3 silicon.',
    materials: 'Aluminium enclosure',
  },
  {
    id: 'tab-motherboard',
    deviceId: 'vision-tab-11',
    name: 'Logic Board (Apple M3)',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'tab-motherboard',
    shortRole: 'Apple M3 chip, 8GB unified memory, and 128GB base storage',
    functionDesc:
      'Powers iPadOS via the Apple M3 chip paired with 8GB unified memory and 128GB base storage.',
    specs: [
      { label: 'Chip', value: 'Apple M3 chip' },
      { label: 'Memory', value: '8GB unified memory' },
      { label: 'Base Storage', value: '128GB base storage' },
      { label: 'Operating System', value: 'iPadOS' },
    ],
    funFact:
      'Apple M3 and 8GB unified memory run desktop-class apps inside a thin, fanless tablet chassis.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'tab-battery',
    deviceId: 'vision-tab-11',
    name: 'Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'tab-battery',
    shortRole: 'Dual-cell internal rechargeable battery powering iPad Air',
    functionDesc:
      'Fills the wide flat chassis interior flanking the central Apple M3 logic board to provide portable power.',
    specs: [
      { label: 'Watt-Hours', value: "Not listed — check the manufacturer's page" },
      { label: 'Charging Port', value: 'USB-C' },
      { label: 'Charge Speed (W)', value: "Not listed — check the manufacturer's page" },
      { label: 'Battery Life Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Flat dual battery pouches take up most of the tablet interior to maximize capacity inside a thin body.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'tab-rear-camera',
    deviceId: 'vision-tab-11',
    name: 'Rear Camera 12MP',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'tab-rear-camera',
    shortRole: '12MP rear camera embedded in the upper enclosure corner',
    functionDesc:
      'Captures photos, document scans, and rear video from the 12MP rear camera module.',
    specs: [
      { label: 'Resolution', value: '12MP rear camera' },
      { label: 'Aperture', value: "Not listed — check the manufacturer's page" },
      { label: 'Stabilization', value: "Not listed — check the manufacturer's page" },
      { label: 'Video Frame Rate', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Paired with a landscape 12MP front camera so both sides of the iPad Air capture 12MP imagery.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'tab-front-camera',
    deviceId: 'vision-tab-11',
    name: 'Front Camera 12MP',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'tab-front-camera',
    shortRole: '12MP Center Stage front camera positioned in landscape orientation',
    functionDesc:
      'Mounted along the long landscape top bezel so the 12MP Center Stage camera faces you naturally during landscape video calls.',
    specs: [
      { label: 'Camera', value: '12MP Center Stage front camera' },
      { label: 'Orientation', value: 'Landscape long bezel' },
      { label: 'Field of View', value: "Not listed — check the manufacturer's page" },
      { label: 'Aperture', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Placing the 12MP Center Stage camera along the landscape edge centers your eye line when using a keyboard stand.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'tab-speakers',
    deviceId: 'vision-tab-11',
    name: 'Speakers',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'tab-speakers',
    shortRole: 'Internal acoustic speaker chambers along the enclosure edges',
    functionDesc:
      'Produces stereo audio output through acoustic openings milled along the sides of the aluminium enclosure.',
    specs: [
      { label: 'Driver Count', value: "Not listed — check the manufacturer's page" },
      { label: 'Output Power', value: "Not listed — check the manufacturer's page" },
      { label: 'Frequency Range', value: "Not listed — check the manufacturer's page" },
      { label: 'Placement', value: 'Side enclosure acoustic chambers' },
    ],
    funFact:
      'Speaker modules sit cleanly at the tablet edges around the dual-cell battery.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'tab-usbc-port',
    deviceId: 'vision-tab-11',
    name: 'USB-C Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'tab-usbc-port',
    shortRole: 'Side USB-C port for charging, storage, and accessories',
    functionDesc:
      'Connects power adapters, external displays, and USB-C accessories along the edge of the aluminium enclosure.',
    specs: [
      { label: 'Connector', value: 'USB-C' },
      { label: 'Bandwidth Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Charging Wattage', value: "Not listed — check the manufacturer's page" },
      { label: 'Form', value: 'Side-edge USB-C receptacle' },
    ],
    funFact:
      'Uses a standard USB-C port for universal charging and accessory connectivity.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'tab-buttons',
    deviceId: 'vision-tab-11',
    name: 'Touch ID Button',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'tab-buttons',
    shortRole: 'Touch ID biometric sensor built into the top button',
    functionDesc:
      'Combines power/wake control with a Touch ID fingerprint sensor directly in the top button for fast sign-in and purchases.',
    specs: [
      { label: 'Biometrics', value: 'Touch ID in top button' },
      { label: 'Operating System', value: 'iPadOS' },
      { label: 'Sensor Resolution', value: "Not listed — check the manufacturer's page" },
      { label: 'Surface Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Touch ID sits right in the top hardware button rather than taking up screen space.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'tab-smart-connector',
    deviceId: 'vision-tab-11',
    name: 'Smart Connector',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'tab-smart-connector',
    shortRole: 'Three-contact magnetic rear accessory connector',
    functionDesc:
      'Provides a flush three-pin contact interface on the rear aluminium enclosure for compatible magnetic keyboard accessories.',
    specs: [
      { label: 'Interface', value: '3-contact rear Smart Connector' },
      { label: 'Power Output', value: "Not listed — check the manufacturer's page" },
      { label: 'Pin Pitch', value: "Not listed — check the manufacturer's page" },
      { label: 'Stylus Compatibility', value: 'Apple Pencil Pro support' },
    ],
    funFact:
      'Three tiny flush contacts on the back pass power and data instantly without Bluetooth pairing.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // APPLE WATCH SERIES 10 (vision-watch-one — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'watch-display',
    deviceId: 'vision-watch-one',
    name: 'Display',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'watch-display',
    shortRole: 'LTPO3 always-on OLED display up to 2000 nits',
    functionDesc:
      'Front touchscreen face built with an LTPO3 always-on OLED panel reaching up to 2000 nits brightness for glanceable watchOS 11 dials and notifications.',
    specs: [
      { label: 'Panel', value: 'LTPO3 always-on OLED display' },
      { label: 'Brightness', value: 'Up to 2000 nits' },
      { label: 'Resolution', value: "Not listed — check the manufacturer's page" },
      { label: 'Crystal Glass', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'LTPO3 always-on OLED lets watchOS 11 show information continuously at up to 2000 nits.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'watch-case',
    deviceId: 'vision-watch-one',
    name: 'Aluminium/Titanium Case',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'watch-case',
    shortRole: '42mm and 46mm case housing rated water resistant to 50 metres',
    functionDesc:
      'Forms the outer wristwatch enclosure available in 42mm and 46mm case sizes with water resistance rated to 50 metres.',
    specs: [
      { label: 'Case Sizes', value: '42mm and 46mm' },
      { label: 'Water Resistance', value: 'Water resistant to 50 metres' },
      { label: 'Case Depth', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Series 10 comes in 42mm and 46mm sizes and is water resistant down to 50 metres.',
    materials: 'Aluminium or Titanium case',
  },
  {
    id: 'watch-motherboard',
    deviceId: 'vision-watch-one',
    name: 'S10 Chip Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'watch-motherboard',
    shortRole: 'S10 SiP chip and 64GB internal storage running watchOS 11',
    functionDesc:
      'Compact System-in-Package mainboard integrating the S10 SiP processor and 64GB of internal storage powering watchOS 11.',
    specs: [
      { label: 'Chip', value: 'S10 SiP chip' },
      { label: 'Storage', value: '64GB storage' },
      { label: 'Operating System', value: 'watchOS 11' },
      { label: 'Memory / Wireless Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Every Apple Watch Series 10 pairs the S10 SiP chip with 64GB of onboard storage.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'watch-battery',
    deviceId: 'vision-watch-one',
    name: 'Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'watch-battery',
    shortRole: 'Up to 18 hours battery · fast charge to 80% in about 30 minutes',
    functionDesc:
      'Compact internal cell inside the watch case delivering up to 18 hours of battery life and fast charging to 80% in about 30 minutes.',
    specs: [
      { label: 'Battery Life', value: 'Up to 18 hours battery' },
      { label: 'Fast Charge', value: 'Fast charge to 80% in about 30 minutes' },
      { label: 'Capacity (mAh / Wh)', value: "Not listed — check the manufacturer's page" },
      { label: 'Cycle Rating', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Fast charging brings the battery to 80% in roughly 30 minutes for quick top-ups.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'watch-crown',
    deviceId: 'vision-watch-one',
    name: 'Digital Crown',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'watch-crown',
    shortRole: 'Rotary dial for scrolling watchOS 11 and ECG readings',
    functionDesc:
      'Side rotary dial providing precise scrolling, app switching, and ECG finger contact measurements.',
    specs: [
      { label: 'Operating System', value: 'watchOS 11' },
      { label: 'Health Feature', value: 'ECG measurement support' },
      { label: 'Water Rating', value: 'Water resistant to 50 metres' },
      { label: 'Encoder Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Resting a finger on the Digital Crown completes the electrical circuit needed for ECG tracking.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'watch-side-button',
    deviceId: 'vision-watch-one',
    name: 'Side Button',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'watch-side-button',
    shortRole: 'Flush side hardware key below the Digital Crown',
    functionDesc:
      'Tactile hardware button seated along the side of the 42mm/46mm case for quick access to watchOS 11 controls.',
    specs: [
      { label: 'Operating System', value: 'watchOS 11' },
      { label: 'Water Rating', value: 'Water resistant to 50 metres' },
      { label: 'Actuation Force', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Sealed directly into the watch case to keep water out down to 50 metres.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'watch-hr-sensor',
    deviceId: 'vision-watch-one',
    name: 'Heart Sensor',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'watch-hr-sensor',
    shortRole: 'Wrist-facing biometric sensor supporting ECG, blood-oxygen, and sleep tracking',
    functionDesc:
      'Rests against the back of the wrist inside the rear sensor dome to track heart rate, ECG, blood-oxygen, and sleep patterns.',
    specs: [
      { label: 'Health Capabilities', value: 'ECG, blood-oxygen and sleep tracking' },
      { label: 'Water Rating', value: 'Water resistant to 50 metres' },
      { label: 'LED Wavelengths', value: "Not listed — check the manufacturer's page" },
      { label: 'Crystal Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Continuous wrist sensing powers ECG, blood-oxygen, and sleep tracking inside watchOS 11.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'watch-speaker-mic',
    deviceId: 'vision-watch-one',
    name: 'Speaker',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'watch-speaker-mic',
    shortRole: 'Built-in watch speaker sealed for 50m water resistance',
    functionDesc:
      'Produces audio alerts, calls, and media playback from the left edge of the watch case while remaining water resistant to 50 metres.',
    specs: [
      { label: 'Water Resistance', value: 'Water resistant to 50 metres' },
      { label: 'Driver Size', value: "Not listed — check the manufacturer's page" },
      { label: 'Output Decibels', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Engineered to stay sealed down to 50 metres underwater while projecting clear audio on the wrist.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'watch-strap',
    deviceId: 'vision-watch-one',
    name: 'Strap',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'watch-strap',
    shortRole: 'Interchangeable top and bottom wrist strap sized for 42mm / 46mm cases',
    functionDesc:
      'Slides into the top and bottom case lugs to hold the sensors comfortably against the wrist during workouts and sleep tracking.',
    specs: [
      { label: 'Case Compatibility', value: '42mm and 46mm cases' },
      { label: 'Health Role', value: 'Supports ECG & sleep tracking fit' },
      { label: 'Wrist Sizing Range', value: "Not listed — check the manufacturer's page" },
      { label: 'Band Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Keeping the watch held snugly against the skin improves continuous sleep and blood-oxygen readings.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'watch-charging-contacts',
    deviceId: 'vision-watch-one',
    name: 'Wireless Charging Back',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'watch-charging-contacts',
    shortRole: 'Rear wireless charging interface supporting 80% charge in ~30 min',
    functionDesc:
      'Integrated into the rear caseback around the heart sensor to accept fast wireless charging up to 80% in about 30 minutes.',
    specs: [
      { label: 'Fast Charge', value: 'Fast charge to 80% in about 30 minutes' },
      { label: 'Runtime Target', value: 'Up to 18 hours battery' },
      { label: 'Coil Wattage', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Sealed wireless charging on the caseback avoids open charging pins that could corrode in 50m water.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // LG OLED EVO C5 65-INCH (2025) (vision-view-65 — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'view-display-panel',
    deviceId: 'vision-view-65',
    name: 'OLED Panel',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'view-display-panel',
    shortRole: '65-inch 4K OLED evo panel supporting 144Hz refresh and Dolby Vision',
    functionDesc:
      'Self-emissive 65-inch 4K OLED evo display panel supporting up to 144Hz refresh rate, Dolby Vision HDR, and Filmmaker Mode.',
    specs: [
      { label: 'Panel', value: '65-inch 4K OLED evo panel' },
      { label: 'Refresh Rate', value: '144Hz refresh' },
      { label: 'HDR', value: 'Dolby Vision · Filmmaker Mode' },
      { label: 'Peak Brightness', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Self-lit OLED pixels control brightness per pixel rather than shining through a uniform backlight.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'view-motherboard',
    deviceId: 'vision-view-65',
    name: 'alpha 9 Processor Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'view-motherboard',
    shortRole: 'alpha 9 AI Processor Gen8 mainboard powering webOS 25 and 4K 144Hz',
    functionDesc:
      'Main system board powered by the alpha 9 AI Processor Gen8, running webOS 25, Filmmaker Mode image processing, and high-bandwidth HDMI 2.1 switching.',
    specs: [
      { label: 'Processor', value: 'alpha 9 AI Processor Gen8' },
      { label: 'Operating System', value: 'webOS 25' },
      { label: 'Modes', value: 'Filmmaker Mode · Dolby Vision' },
      { label: 'Memory & Storage', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Gen8 of the alpha 9 processor handles both smart OS apps in webOS 25 and real-time picture processing.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'view-speakers',
    deviceId: 'vision-view-65',
    name: 'Speakers',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'view-speakers',
    shortRole: '40W 2.2-channel speaker system with Dolby Atmos',
    functionDesc:
      'Integrated 40W 2.2-channel speaker bar supporting Dolby Atmos playback across left/right drivers and dual low-frequency woofers.',
    specs: [
      { label: 'Total Output', value: '40W 2.2-channel speakers' },
      { label: 'Spatial Audio', value: 'Dolby Atmos' },
      { label: 'Driver Size', value: "Not listed — check the manufacturer's page" },
      { label: 'Frequency Response', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'A 2.2-channel layout pairs two stereo drivers with two dedicated bass woofers inside the lower TV chassis.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'view-stand-feet',
    deviceId: 'vision-view-65',
    name: 'TV Stand',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'view-stand-feet',
    shortRole: 'Support stand elevating the 65-inch OLED evo chassis on flat surfaces',
    functionDesc:
      'Base support stand mounted beneath the lower housing to anchor the 65-inch panel steadily on media furniture.',
    specs: [
      { label: 'Compatibility', value: 'LG OLED evo C5 65-inch (2025)' },
      { label: 'Height & Width', value: "Not listed — check the manufacturer's page" },
      { label: 'Stand Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'A central or wide pedestal stand keeps the tall 65-inch glass pane stable while leaving the bezel clean.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'view-remote',
    deviceId: 'vision-view-65',
    name: 'Magic Remote',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'view-remote',
    shortRole: 'Wireless LG Magic Remote for webOS 25 pointer and menu control',
    functionDesc:
      'Companion handheld Magic Remote for navigating webOS 25, switching HDMI 2.1 inputs, and toggling Filmmaker Mode and audio settings.',
    specs: [
      { label: 'Supported OS', value: 'webOS 25' },
      { label: 'Link Type', value: "Not listed — check the manufacturer's page" },
      { label: 'Battery Type', value: "Not listed — check the manufacturer's page" },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The LG Magic Remote works directly with webOS 25 quick menus so picture modes like Filmmaker Mode stay one click away.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'view-hdmi-usb',
    deviceId: 'vision-view-65',
    name: 'HDMI Ports',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'view-hdmi-usb',
    shortRole: '4x HDMI 2.1 ports for 4K 144Hz consoles, PCs, and audio return',
    functionDesc:
      'Four HDMI 2.1 ports built onto the side I/O block to carry 4K 144Hz video streams and multi-channel Dolby Atmos audio.',
    specs: [
      { label: 'Port Count', value: '4x HDMI 2.1 ports' },
      { label: 'Max Video Rate', value: '4K at 144Hz refresh' },
      { label: 'Bandwidth / USB Count', value: "Not listed — check the manufacturer's page" },
      { label: 'Port Shielding', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Having four full HDMI 2.1 inputs means multiple consoles and streaming boxes can plug in without swapping cables.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'view-power-supply',
    deviceId: 'vision-view-65',
    name: 'Power Supply',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'view-power-supply',
    shortRole: 'Internal AC-to-DC power board feeding panel, processor, and speakers',
    functionDesc:
      'Low-profile internal power supply board tucked behind the rear cover to feed regulated DC rails to the 65-inch OLED panel, alpha 9 board, and 40W speakers.',
    specs: [
      { label: 'Audio Load Supported', value: '40W 2.2-channel speaker stage' },
      { label: 'Rated Wattage', value: "Not listed — check the manufacturer's page" },
      { label: 'Standby Power', value: "Not listed — check the manufacturer's page" },
      { label: 'Input Voltage', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Using flat planar inductors keeps the power board thin enough to tuck inside the lower rear enclosure behind an OLED panel.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'view-wifi-bt',
    deviceId: 'vision-view-65',
    name: 'Wi-Fi / Bluetooth Module',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'view-wifi-bt',
    shortRole: 'Internal wireless radio module for webOS 25 streaming and accessories',
    functionDesc:
      'Wireless transceiver module linking webOS 25 to home Wi-Fi networks and pairing wireless audio accessories and the Magic Remote.',
    specs: [
      { label: 'Smart Platform', value: 'webOS 25' },
      { label: 'Wi-Fi Version', value: "Not listed — check the manufacturer's page" },
      { label: 'Bluetooth Version', value: "Not listed — check the manufacturer's page" },
      { label: 'Antenna Type', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Wireless modules sit along the lower non-metallic edge of large TVs so metallic panel backing layers do not block radio signals.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'view-back-cover',
    deviceId: 'vision-view-65',
    name: 'Rear Cover',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'view-back-cover',
    shortRole: 'Protective rear chassis enclosing the electronics belly and backplate',
    functionDesc:
      'Protective rear housing covering the alpha 9 Processor Board, Power Supply, Wi-Fi / Bluetooth Module, and internal routing channels.',
    specs: [
      { label: 'Role', value: 'Rear enclosure & thermal shroud' },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Thickness', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Separating the upper thin OLED glass from the lower electronics belly keeps the upper half of the TV remarkably slim.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'view-wall-mount',
    deviceId: 'vision-view-65',
    name: 'Wall-Mount Bracket',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'view-wall-mount',
    shortRole: 'Rear mounting interface supporting flush wall installation',
    functionDesc:
      'Rear mounting hardware and threaded boss frame securing the 65-inch OLED chassis to a wall mount.',
    specs: [
      { label: 'Screen Supported', value: '65-inch LG OLED evo C5 (2025)' },
      { label: 'VESA Pattern', value: "Not listed — check the manufacturer's page" },
      { label: 'Max Load Rating', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Wall-mounting brackets anchor straight into internal frame bosses behind the OLED panel rather than the outer plastic cover.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // SONY ALPHA A7 IV (vision-cam-one — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'cam-sensor',
    deviceId: 'vision-cam-one',
    name: 'Image Sensor 33MP',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'cam-sensor',
    shortRole: '33MP full-frame Exmor R CMOS sensor with 5-axis in-body stabilisation',
    functionDesc:
      'Captures 33MP stills and 4K 60p video while floating on a 5-axis in-body stabilisation stage paired with 759-point phase-detection autofocus.',
    specs: [
      { label: 'Sensor', value: '33MP full-frame Exmor R CMOS sensor' },
      { label: 'Autofocus', value: '759-point phase-detection autofocus' },
      { label: 'Stabilisation', value: '5-axis in-body stabilisation' },
      { label: 'Video Capture', value: '4K 60p video' },
    ],
    funFact:
      'Moving the 33MP full-frame sensor across five axes inside the body compensates for handheld camera shake regardless of which E-mount lens is attached.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'cam-lens',
    deviceId: 'vision-cam-one',
    name: 'Lens Mount',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'cam-lens',
    shortRole: 'Precision bayonet lens mount flange and electronic pogo contacts',
    functionDesc:
      'Secures interchangeable lenses accurately over the 33MP full-frame Exmor R CMOS sensor while passing power and 759-point phase-detection autofocus signals.',
    specs: [
      { label: 'Sensor Match', value: 'Full-frame Exmor R CMOS bay' },
      { label: 'AF Interface', value: 'Electronic mount contacts for 759-pt AF' },
      { label: 'Flange Distance', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Golden spring pins along the inside bottom lip of the lens mount exchange focus motor commands hundreds of times per second during 10 fps bursts.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'cam-shutter-button',
    deviceId: 'vision-cam-one',
    name: 'Shutter',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'cam-shutter-button',
    shortRole: 'Shutter release and focal-plane shutter stage supporting 10 fps',
    functionDesc:
      'Combines the angled two-stage top shutter button with the focal-plane shutter curtain directly ahead of the 33MP sensor for up to 10 fps continuous shooting.',
    specs: [
      { label: 'Burst Speed', value: '10 fps continuous shooting' },
      { label: 'AF Trigger', value: '759-point phase-detection autofocus' },
      { label: 'Shutter Speed Range', value: "Not listed — check the manufacturer's page" },
      { label: 'Shutter Life Rating', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The focal-plane shutter sits millimeters in front of the 33MP sensor, sliding thin blades across the full-frame window in milliseconds.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'cam-battery',
    deviceId: 'vision-cam-one',
    name: 'Battery NP-FZ100',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'cam-battery',
    shortRole: 'NP-FZ100 high-capacity rechargeable camera battery in the grip bay',
    functionDesc:
      'Slides into the right-hand grip compartment to power the 33MP sensor, BIONZ XR processor, 5-axis IBIS stage, viewfinder, and touchscreen.',
    specs: [
      { label: 'Battery Model', value: 'NP-FZ100 battery' },
      { label: 'Voltage & mAh', value: "Not listed — check the manufacturer's page" },
      { label: 'CIPA Shot Rating', value: "Not listed — check the manufacturer's page" },
      { label: 'Charge Time', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Stowing the tall NP-FZ100 pack inside the deep right-hand grip places the battery weight directly under the photographer’s palm.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'cam-viewfinder',
    deviceId: 'vision-cam-one',
    name: 'Electronic Viewfinder',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'cam-viewfinder',
    shortRole: 'Eye-level electronic viewfinder integrated into the top prism hump',
    functionDesc:
      'Displays live exposure, focus-peaking, and framing fed from the BIONZ XR processor inside a shaded eyecup for bright outdoor shooting.',
    specs: [
      { label: 'Processor Feed', value: 'BIONZ XR live view pipeline' },
      { label: 'Dot Count', value: "Not listed — check the manufacturer's page" },
      { label: 'Refresh Rate', value: "Not listed — check the manufacturer's page" },
      { label: 'Magnification', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Because mirrorless cameras have no optical reflex mirror, the EVF receives a real-time feed straight off the 33MP Exmor R sensor.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'cam-display-screen',
    deviceId: 'vision-cam-one',
    name: 'LCD Touchscreen',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'cam-display-screen',
    shortRole: '3-inch vari-angle touchscreen hinged to the rear of the body',
    functionDesc:
      'Articulates sideways and rotates to face forward or downward for 4K 60p video monitoring, touch autofocus, and menu navigation.',
    specs: [
      { label: 'Size & Hinge', value: '3-inch vari-angle touchscreen' },
      { label: 'Video Monitoring', value: '4K 60p video framing' },
      { label: 'Dot Resolution', value: "Not listed — check the manufacturer's page" },
      { label: 'Brightness', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Side-hinged vari-angle screens swing clear of top-mounted microphones on the Hot Shoe and flip inward to protect the glass during transport.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'cam-processor',
    deviceId: 'vision-cam-one',
    name: 'BIONZ XR Processor',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'cam-processor',
    shortRole: 'BIONZ XR processor mainboard driving 4K 60p video and 759-pt AF',
    functionDesc:
      'Processes high-throughput readout from the 33MP Exmor R CMOS sensor to drive 759-point phase-detection autofocus, 10 fps bursts, and 4K 60p video encoding.',
    specs: [
      { label: 'Processor', value: 'BIONZ XR processor' },
      { label: 'Video Throughput', value: '4K 60p video' },
      { label: 'AF & Burst', value: '759-point AF · 10 fps continuous' },
      { label: 'Clock Speed / RAM', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The BIONZ XR board sits tightly sandwiched between the rear LCD housing and the sensor’s 5-axis stabilisation assembly to shorten data paths.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'cam-sd-slot',
    deviceId: 'vision-cam-one',
    name: 'Memory Card Slots',
    category: 'Storage',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'cam-sd-slot',
    shortRole: 'Dual side-mounted memory card bay for stills and 4K 60p recording',
    functionDesc:
      'Side-door dual card bay writing continuous 10 fps 33MP stills and 4K 60p video streams from the BIONZ XR processor.',
    specs: [
      { label: 'Workload', value: '33MP 10 fps bursts · 4K 60p video' },
      { label: 'Supported Formats', value: "Not listed — check the manufacturer's page" },
      { label: 'Write Speeds', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Putting two card slots behind a latch on the grip side keeps both hands clear of tripod plates when swapping full cards.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'cam-hot-shoe',
    deviceId: 'vision-cam-one',
    name: 'Hot Shoe',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'cam-hot-shoe',
    shortRole: 'Top accessory mounting shoe with electronic interface pins',
    functionDesc:
      'Top stainless-steel mounting rail positioned above the viewfinder hump for attaching external flashes, wireless triggers, or digital microphones.',
    specs: [
      { label: 'Location', value: 'Top deck accessory rail' },
      { label: 'Pin Count & Rating', value: "Not listed — check the manufacturer's page" },
      { label: 'Flash Sync Speed', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Unlike entry-level cameras with pop-up strobes, full-frame bodies dedicate the entire top deck over the EVF to a rigid Hot Shoe rail.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'cam-body-grip',
    deviceId: 'vision-cam-one',
    name: 'Camera Grip',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'cam-body-grip',
    shortRole: 'Main camera chassis and contoured right-hand grip',
    functionDesc:
      'Contoured camera body and deep right-hand grip housing the NP-FZ100 battery, 33MP Exmor R sensor, BIONZ XR board, and dual memory card slots.',
    specs: [
      { label: 'Design', value: 'Contoured body & deep right grip' },
      { label: 'Chassis Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'A deep grip balances heavier full-frame lenses comfortably without straining the photographer’s wrist over long shoots.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // AMAZON ECHO (4TH GENERATION) (vision-home-one — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'home-woofer',
    deviceId: 'vision-home-one',
    name: 'Woofer 3-inch',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'home-woofer',
    shortRole: '3.0-inch neodymium bass woofer mounted inside the spherical acoustic chamber',
    functionDesc:
      'Generates low-frequency bass inside the spherical 5.7 x 5.7 x 5.2 inch housing alongside two 0.8-inch tweeters.',
    specs: [
      { label: 'Driver Size', value: '3.0-inch woofer' },
      { label: 'Paired With', value: 'Two 0.8-inch tweeters' },
      { label: 'Amplifier Output', value: "Not listed — check the manufacturer's page" },
      { label: 'Frequency Range', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Moving from a tall cylinder to a 5.7-inch sphere gave the 4th-generation Echo deeper bass enclosure volume around its 3.0-inch woofer.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'home-tweeter',
    deviceId: 'vision-home-one',
    name: 'Tweeters',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'home-tweeter',
    shortRole: 'Two 0.8-inch front-angled high-frequency tweeters',
    functionDesc:
      'Dual 0.8-inch tweeters positioned ahead of the 3.0-inch woofer to project crisp speech and upper harmonics cleanly into the room.',
    specs: [
      { label: 'Driver Configuration', value: 'Two 0.8-inch tweeters' },
      { label: 'Crossover / Wattage', value: "Not listed — check the manufacturer's page" },
      { label: 'Cone Material', value: "Not listed — check the manufacturer's page" },
      { label: 'Dispersion', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Pairing two angled 0.8-inch tweeters with one central 3.0-inch woofer lets the spherical speaker maintain stereo separation in treble.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'home-mic-array',
    deviceId: 'vision-home-one',
    name: 'Microphone Array',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'home-mic-array',
    shortRole: 'Far-field voice pickup microphones under the top cap for Alexa',
    functionDesc:
      'Detects wake words and voice requests across the room for the Alexa voice assistant, even while music is playing through the 3.0-inch woofer.',
    specs: [
      { label: 'Voice Service', value: 'Alexa voice assistant' },
      { label: 'Element Count', value: "Not listed — check the manufacturer's page" },
      { label: 'SNR / Type', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Placing the microphones along the upper crown isolates them mechanically from the 3.0-inch woofer’s low-frequency cabinet vibrations.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'home-motherboard',
    deviceId: 'vision-home-one',
    name: 'Alexa Processor Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'home-motherboard',
    shortRole: 'Main compute board running Alexa voice processing and audio amplification',
    functionDesc:
      'Houses the main processor, audio amplifiers for the 3.0-inch woofer and dual 0.8-inch tweeters, and local Alexa voice assistant control logic.',
    specs: [
      { label: 'Assistant', value: 'Alexa voice assistant' },
      { label: 'Drivers Driven', value: '3.0-inch woofer + two 0.8-inch tweeters' },
      { label: 'CPU / RAM', value: "Not listed — check the manufacturer's page" },
      { label: 'Flash Storage', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Local wake-word detection runs continuously on low power before streaming voice commands over Wi-Fi.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'home-power-cable',
    deviceId: 'vision-home-one',
    name: 'Power Adapter Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'home-power-cable',
    shortRole: 'Rear DC power barrel port supplying continuous wall power',
    functionDesc:
      'Recessed DC barrel input socket near the rear base supplying regulated power to the processor, wireless radios, LED light ring, and audio drivers.',
    specs: [
      { label: 'Interface', value: 'Recessed rear power adapter port' },
      { label: 'Adapter Voltage / Watts', value: "Not listed — check the manufacturer's page" },
      { label: 'Standby Draw', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Using an external wall power brick keeps AC transformers outside the 5.7-inch speaker sphere, maximizing acoustic air volume.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'home-body',
    deviceId: 'vision-home-one',
    name: 'Speaker Enclosure',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'home-body',
    shortRole: '5.7 x 5.7 x 5.2 inch fabric-wrapped spherical acoustic enclosure (34.2 oz)',
    functionDesc:
      'Iconic 4th-generation spherical enclosure measuring 5.7 x 5.7 x 5.2 inches and weighing 34.2 oz, enclosing the woofer, tweeters, and electronics behind acoustic knit fabric.',
    specs: [
      { label: 'Dimensions', value: '5.7 x 5.7 x 5.2 inches' },
      { label: 'Total Weight', value: '34.2 oz' },
      { label: 'Shape', value: 'Spherical 4th-gen acoustic shell' },
      { label: 'Fabric Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The rounded 5.7 x 5.7 x 5.2 inch enclosure removes flat parallel internal walls that can cause standing acoustic waves.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'home-led-ring',
    deviceId: 'vision-home-one',
    name: 'LED Light Ring',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'home-led-ring',
    shortRole: 'Signature bottom perimeter LED light ring reflecting off tabletop surfaces',
    functionDesc:
      'Ring of diffused LEDs positioned around the lower base rim so Alexa listening, mute, and notification cues reflect softly onto the table beneath the sphere.',
    specs: [
      { label: 'Placement', value: 'Bottom base perimeter ring' },
      { label: 'States', value: 'Alexa listening, mute & notifications' },
      { label: 'LED Count', value: "Not listed — check the manufacturer's page" },
      { label: 'Power Draw', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'On the 4th-generation Echo, the light ring moved from the top lid down to the bottom edge to glow softly onto desks and nightstands.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'home-touch-controls',
    deviceId: 'vision-home-one',
    name: 'Volume Controls',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'home-touch-controls',
    shortRole: 'Top physical buttons for volume up/down, Alexa action, and mic off',
    functionDesc:
      'Four tactile top-crown controls allowing instant volume adjustments, manual Alexa wake, and physical microphone muting.',
    specs: [
      { label: 'Controls', value: 'Volume +/-, Action & Mic-Off buttons' },
      { label: 'Location', value: 'Top crown cap' },
      { label: 'Actuation Force', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Physical tactile domes let users adjust volume or mute microphones by touch even in a completely dark room.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'home-wifi-bt',
    deviceId: 'vision-home-one',
    name: 'Zigbee Hub Module',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'home-wifi-bt',
    shortRole: 'Built-in Zigbee smart-home hub paired with Wi-Fi and Bluetooth radios',
    functionDesc:
      'Integrates Wi-Fi, Bluetooth, and a built-in Zigbee smart-home hub to link compatible lights, plugs, and sensors directly with Alexa.',
    specs: [
      { label: 'Smart Home', value: 'Built-in Zigbee smart-home hub' },
      { label: 'Wireless', value: 'Wi-Fi & Bluetooth' },
      { label: 'Wi-Fi Bands', value: "Not listed — check the manufacturer's page" },
      { label: 'Antenna Gain', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'A built-in Zigbee hub removes the need for a separate smart-home bridge when pairing compatible bulbs or switches.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'home-base',
    deviceId: 'vision-home-one',
    name: 'Base',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'home-base',
    shortRole: 'Weighted bottom foot housing the LED light ring diffuser and table pad',
    functionDesc:
      'Flat bottom support ring beneath the 34.2 oz sphere that isolates speaker vibration from tabletops and frames the bottom LED Light Ring.',
    specs: [
      { label: 'Supported Weight', value: '34.2 oz total unit' },
      { label: 'Footprint Diameter', value: "Not listed — check the manufacturer's page" },
      { label: 'Pad Material', value: "Not listed — check the manufacturer's page" },
      { label: 'Mount Thread', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The sloped bottom base lifts the LED Light Ring just high enough to cast an even halo onto wood or stone tabletops.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // APPLE AIRPODS PRO 3 (vision-buds-one — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'buds-left-earbud',
    deviceId: 'vision-buds-one',
    name: 'Left Earbud',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'buds-left-earbud',
    shortRole: 'Left IP57 acoustic shell housing driver, mics, H3 chip, and HR sensor',
    functionDesc:
      'Contoured left in-ear enclosure rated IP57 for dust, sweat, and water resistance, delivering up to 8 hours per charge with Active Noise Cancellation on.',
    specs: [
      { label: 'Resistance', value: 'IP57 dust, sweat, and water resistance' },
      { label: 'Battery (ANC On)', value: 'Up to 8 hours listening per charge' },
      { label: 'Features', value: 'Active Noise Cancellation · Live Translation' },
      { label: 'Weight & mAh', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'IP57 protection shields the tightly packed electronics from both fine dust and brief water immersion during workouts or rain.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'buds-right-earbud',
    deviceId: 'vision-buds-one',
    name: 'Right Earbud',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'buds-right-earbud',
    shortRole: 'Right IP57 acoustic shell mirrored for balanced stereo and ANC',
    functionDesc:
      'Matched right in-ear enclosure built to IP57 dust/sweat/water resistance, pairing seamlessly with the left bud for spatial audio, Live Translation, and heart-rate sensing.',
    specs: [
      { label: 'Resistance', value: 'IP57 dust, sweat, and water resistance' },
      { label: 'Battery (ANC On)', value: 'Up to 8 hours listening per charge' },
      { label: 'Silicon', value: 'Apple H3 chip' },
      { label: 'Weight & Dimensions', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Stems along the outside of each earbud keep wireless antennas angled clear of the ear canal while housing stem controls.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'buds-h3-board',
    deviceId: 'vision-buds-one',
    name: 'H3 Chip Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'buds-h3-board',
    shortRole: 'Miniaturized audio logic board powered by the Apple H3 chip',
    functionDesc:
      'Curved ultra-compact internal PCB powered by the Apple H3 chip to run Active Noise Cancellation, Live Translation, heart-rate sensor readout, and wireless audio.',
    specs: [
      { label: 'Silicon', value: 'Apple H3 chip' },
      { label: 'Capabilities', value: 'Active Noise Cancellation · Live Translation' },
      { label: 'Sensor Support', value: 'Heart-rate sensing' },
      { label: 'Clock / RAM', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'High-integration system-in-package boards fold around internal ear contours to leave room for acoustic chambers and batteries.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'buds-drivers',
    deviceId: 'vision-buds-one',
    name: 'Speaker Drivers',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'buds-drivers',
    shortRole: 'Matched left and right acoustic transducers inside the earbud nozzles',
    functionDesc:
      'Miniature dynamic transducers positioned behind the ear-tip nozzles in both earbuds to reproduce music and active anti-noise waveforms.',
    specs: [
      { label: 'Channels', value: 'Matched Left + Right Earbud Drivers' },
      { label: 'Audio Mode', value: 'Active Noise Cancellation tuned' },
      { label: 'Driver Diameter', value: "Not listed — check the manufacturer's page" },
      { label: 'Impedance', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Active Noise Cancellation relies on these miniature drivers playing phase-inverted sound waves synchronized to external mic readings.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'buds-hr-sensor',
    deviceId: 'vision-buds-one',
    name: 'Heart-Rate Sensor',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'buds-hr-sensor',
    shortRole: 'In-ear optical sensor assembly enabling heart-rate sensing',
    functionDesc:
      'Skin-facing biometric sensor module seated against the inner ear contour to provide real-time heart-rate sensing without a separate chest strap or watch.',
    specs: [
      { label: 'Biometric Feature', value: 'Heart-rate sensing' },
      { label: 'Processing', value: 'Apple H3 chip integration' },
      { label: 'LED Wavelength', value: "Not listed — check the manufacturer's page" },
      { label: 'Sampling Rate', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Blood vessels close to the inner ear cartilage give optical sensors a stable, low-motion site to measure heart rate during workouts.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'buds-microphones',
    deviceId: 'vision-buds-one',
    name: 'Microphones',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'buds-microphones',
    shortRole: 'Outward and inward microphones driving ANC, calls, and Live Translation',
    functionDesc:
      'Precision acoustic vents and microphones capturing ambient noise for Active Noise Cancellation alongside speech for voice calls and Live Translation.',
    specs: [
      { label: 'Functions', value: 'Active Noise Cancellation · Live Translation' },
      { label: 'Protection', value: 'IP57 dust, sweat, and water resistance' },
      { label: 'Mic Count / SNR', value: "Not listed — check the manufacturer's page" },
      { label: 'Mesh Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Acoustic mesh grilles shield sensitive microphone diaphragms from wind gusts and sweat while remaining transparent to sound.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'buds-charging-case',
    deviceId: 'vision-buds-one',
    name: 'Charging Case',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'buds-charging-case',
    shortRole: 'Pocket USB-C charging case extending total listening up to 24 hours',
    functionDesc:
      'Hinged pocket charging dock protecting both earbuds and recharging them on the go for up to 24 hours of total listening time with ANC on.',
    specs: [
      { label: 'Total Endurance', value: 'Up to 24 hours total with charging case' },
      { label: 'Charging Port', value: 'USB-C charging case' },
      { label: 'Ingress Rating', value: "Not listed — check the manufacturer's page" },
      { label: 'Dimensions & Weight', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Small magnets pull each earbud straight onto its gold charging contacts inside the pocket cradle the moment you drop it in.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'buds-usbc-port',
    deviceId: 'vision-buds-one',
    name: 'USB-C Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'buds-usbc-port',
    shortRole: 'Bottom USB-C charging port replenishing the case battery',
    functionDesc:
      'Reversible bottom-edge USB-C port charging the Case Battery and earbuds using standard USB-C cables.',
    specs: [
      { label: 'Connector', value: 'USB-C charging case' },
      { label: 'Input Wattage', value: "Not listed — check the manufacturer's page" },
      { label: 'Charge Time', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Standardizing the pocket case on USB-C allows the exact same charging cable as laptops and phones to top up your earbuds.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'buds-ear-tips',
    deviceId: 'vision-buds-one',
    name: 'Ear Tips',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'buds-ear-tips',
    shortRole: 'Conforming acoustic seal tips isolating outside noise for ANC',
    functionDesc:
      'Removable soft ear tips sealing the ear canal passively so the Speaker Drivers and Active Noise Cancellation deliver clean isolation.',
    specs: [
      { label: 'Set', value: 'Left + Right Acoustic Ear Tips' },
      { label: 'Purpose', value: 'Passive seal supporting Active Noise Cancellation' },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
      { label: 'Sizes Included', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'A proper passive ear-tip seal blocks high-frequency chatter naturally, allowing Active Noise Cancellation to focus on low rumble.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'buds-case-battery',
    deviceId: 'vision-buds-one',
    name: 'Case Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'buds-case-battery',
    shortRole: 'Internal case battery powering up to 24 hours total listening',
    functionDesc:
      'Internal rechargeable cell nestled inside the lower USB-C charging case to top up both earbuds multiple times up to 24 hours total runtime.',
    specs: [
      { label: 'Combined Runtime', value: 'Up to 24 hours total with charging case' },
      { label: 'Per-Charge Buds', value: 'Up to 8 hours per charge with ANC on' },
      { label: 'Capacity (mAh / Wh)', value: "Not listed — check the manufacturer's page" },
      { label: 'Chemistry', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Even a tiny lithium cell tucked between the two earbud docks holds multiple full earbud charges because earbuds sip tiny currents.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // DJI MINI 4 PRO (vision-drone-one — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'drone-gimbal',
    deviceId: 'vision-drone-one',
    name: 'Camera and Gimbal',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'drone-gimbal',
    shortRole: '48MP 1/1.3-inch CMOS camera on a 3-axis stabilised gimbal',
    functionDesc:
      'Captures 48MP photos and 4K/60fps HDR video stabilised smoothly in flight by a three-axis mechanical gimbal.',
    specs: [
      { label: 'Camera Sensor', value: '48MP 1/1.3-inch CMOS camera' },
      { label: 'Video', value: '4K/60fps HDR video' },
      { label: 'Gimbal', value: '3-axis gimbal' },
      { label: 'Aperture & Bitrate', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Three tiny brushless motors counteract pitch, roll, and yaw thousands of times a second to keep horizon lines steady in wind.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'drone-motor-fl',
    deviceId: 'vision-drone-one',
    name: 'Front Left Motor',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'drone-motor-fl',
    shortRole: 'Front-left brushless motor driving the front-left rotor',
    functionDesc:
      'Spins the front-left propeller under flight-controller speed commands to generate vertical lift and directional thrust while keeping total weight under 249g.',
    specs: [
      { label: 'Position', value: 'Front-left folding arm tip' },
      { label: 'Flight Endurance', value: 'Up to 34 minutes flight time' },
      { label: 'KV Rating', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Compact outrunner bells rotate the outer rotor shell directly with high torque and minimal extra gear weight.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'drone-motor-fr',
    deviceId: 'vision-drone-one',
    name: 'Front Right Motor',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'drone-motor-fr',
    shortRole: 'Front-right brushless motor balancing front-left torque',
    functionDesc:
      'Counter-rotates against the front-left drive unit so the under-249g quadcopter hovers cleanly without spinning in circles.',
    specs: [
      { label: 'Position', value: 'Front-right folding arm tip' },
      { label: 'Takeoff Weight Class', value: 'Under 249g aircraft' },
      { label: 'KV Rating', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Varying speed between left and right motors by tiny fractions tilts the entire aircraft immediately without moving control flaps.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'drone-motor-rl',
    deviceId: 'vision-drone-one',
    name: 'Rear Left Motor',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'drone-motor-rl',
    shortRole: 'Rear-left brushless motor providing aft lift and pitch thrust',
    functionDesc:
      'Pushes rear-left lift slightly lower along the aft folding arm and adjusts speed rapidly for forward flight and braking.',
    specs: [
      { label: 'Position', value: 'Rear-left folding arm tip' },
      { label: 'Flight Endurance', value: 'Up to 34 minutes flight time' },
      { label: 'KV Rating', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Stepping the rear arms slightly lower helps keep undisturbed air flowing cleanly to the rear blades during forward flight.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'drone-motor-rr',
    deviceId: 'vision-drone-one',
    name: 'Rear Right Motor',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'drone-motor-rr',
    shortRole: 'Rear-right brushless motor completing four-corner quad thrust',
    functionDesc:
      'Works diagonally with the front-left motor to control yaw turns and keep the sub-249g airframe stable during 4K/60fps HDR shoots.',
    specs: [
      { label: 'Position', value: 'Rear-right folding arm tip' },
      { label: 'Takeoff Weight Class', value: 'Under 249g aircraft' },
      { label: 'KV Rating', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Diagonal motor pairs spin in the same direction, allowing clean yaw turns simply by speeding one pair up and slowing the other.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'drone-propellers',
    deviceId: 'vision-drone-one',
    name: 'Propellers',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'drone-propellers',
    shortRole: 'Four lightweight folding rotor blades lifting the under-249g frame',
    functionDesc:
      'Four paired clockwise and counter-clockwise rotor blades converting brushless motor rotation into lift for up to 34 minutes of flight time.',
    specs: [
      { label: 'Set', value: '4× Folding Quadcopter Propellers' },
      { label: 'Takeoff Weight Class', value: 'Under 249g' },
      { label: 'Diameter & Pitch', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Folding propellers tuck neatly alongside the drone body when packed, letting a 4K/60fps camera drone fit in a jacket pocket.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'drone-battery',
    deviceId: 'vision-drone-one',
    name: 'Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'drone-battery',
    shortRole: 'Rear slide-in flight battery supporting up to 34 minutes flight time',
    functionDesc:
      'Powers all four motors, the 3-axis gimbal, omnidirectional obstacle sensors, and O4 video transmission for up to 34 minutes per flight.',
    specs: [
      { label: 'Flight Time', value: 'Up to 34 minutes flight time' },
      { label: 'Aircraft Weight', value: 'Under 249g with standard battery' },
      { label: 'Capacity (mAh / Wh)', value: "Not listed — check the manufacturer's page" },
      { label: 'Chemistry', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Every extra gram inside the battery costs lift efficiency, so sub-249g drones tune cell weight tightly against flight time.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'drone-body',
    deviceId: 'vision-drone-one',
    name: 'Drone Arms',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'drone-body',
    shortRole: 'Ultra-light folding central airframe and four motor arms under 249g',
    functionDesc:
      'Links the central avionics fuselage, rear battery bay, and four folding motor arms into an ultra-light under-249g structure with O4 video transmission up to 20 km.',
    specs: [
      { label: 'Weight Class', value: 'Under 249g' },
      { label: 'Video Link', value: 'O4 video transmission up to 20 km' },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Shell Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Staying under 249 grams keeps the aircraft below strict registration weight thresholds in many regions around the world.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'drone-obstacle-sensors',
    deviceId: 'vision-drone-one',
    name: 'Obstacle Sensors',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'drone-obstacle-sensors',
    shortRole: 'Omnidirectional vision sensors scanning all directions around the drone',
    functionDesc:
      'Provides omnidirectional obstacle sensing using wide-angle angled vision pods across the nose and rear fuselage so the drone avoids branches and walls.',
    specs: [
      { label: 'Coverage', value: 'Omnidirectional obstacle sensing' },
      { label: 'Detection Range', value: "Not listed — check the manufacturer's page" },
      { label: 'Sensor Count', value: "Not listed — check the manufacturer's page" },
      { label: 'Optics', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Angling wide-angle lenses diagonally on the top corners lets fewer optical sensors cover up, down, forward, back, and sideways at once.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'drone-remote-controller',
    deviceId: 'vision-drone-one',
    name: 'Remote Controller',
    category: 'Controls',
    is3DLayer: true,
    isAccessory: true,
    layerOrder: 9,
    linked3DPartId: 'drone-remote-controller',
    shortRole: 'Accessory: handheld O4 flight controller (separate from the aircraft)',
    functionDesc:
      'External handheld accessory included alongside the drone to pilot the aircraft and receive O4 video transmission up to 20 km. Separate accessory — not part of the aircraft body.',
    specs: [
      { label: 'Type', value: 'Separate Handheld Accessory' },
      { label: 'Transmission Link', value: 'O4 video transmission up to 20 km' },
      { label: 'Screen & Battery', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Dual antennas built into the controller keep the 20 km O4 video feed locked while dual spring-centered sticks steer roll, pitch, yaw, and throttle.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // TP-LINK ARCHER BE550 (vision-air-one — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'air-antennas',
    deviceId: 'vision-air-one',
    name: 'Antennas',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'air-antennas',
    shortRole: 'Internal tri-band Wi-Fi 7 antenna array covering 2.4, 5, and 6 GHz',
    functionDesc:
      'Internal high-gain antenna blades housed inside the upright enclosure to beam simultaneous 2.4 GHz, 5 GHz, and 6 GHz Wi-Fi 7 signals across the home.',
    specs: [
      { label: 'Wireless Bands', value: '2.4 GHz / 5 GHz / 6 GHz bands' },
      { label: 'Combined Speed', value: 'Up to 9.3 Gbps (BE9300)' },
      { label: 'Antenna Count & Gain', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Hiding all antennas upright inside the sculpted chassis eliminates clumsy external plastic paddles while maintaining multi-band coverage.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'air-motherboard',
    deviceId: 'vision-air-one',
    name: 'Main Processor Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'air-motherboard',
    shortRole: 'System board coordinating BE9300 traffic, Multi-Link Operation, and HomeShield',
    functionDesc:
      'Handles packet routing across all five 2.5G ports, Wi-Fi 7 Multi-Link Operation across bands, and TP-Link HomeShield network protection.',
    specs: [
      { label: 'Features', value: 'Multi-Link Operation · TP-Link HomeShield' },
      { label: 'Throughput Class', value: 'Up to 9.3 Gbps (BE9300)' },
      { label: 'CPU / RAM', value: "Not listed — check the manufacturer's page" },
      { label: 'Board Layers', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Multi-Link Operation lets Wi-Fi 7 devices combine multiple bands at the same time to reduce lag and sustain multi-gigabit speeds.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'air-ethernet-ports',
    deviceId: 'vision-air-one',
    name: '2.5G Ethernet Ports',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'air-ethernet-ports',
    shortRole: 'Rear bank of 5x 2.5G ports for multi-gigabit WAN and LAN connections',
    functionDesc:
      'Five 2.5G multi-gigabit ports along the back panel supporting fast fibre internet modems alongside wired desktops, NAS drives, and gaming consoles.',
    specs: [
      { label: 'Port Count & Speed', value: '5x 2.5G ports' },
      { label: 'USB Port Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Shielding', value: "Not listed — check the manufacturer's page" },
      { label: 'Link Rate Max', value: '2.5 Gbps per RJ45 port' },
    ],
    funFact:
      'Giving every single WAN and LAN jack 2.5G bandwidth stops fast multi-gig internet plans from bottlenecking at an old 1G port.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'air-psu',
    deviceId: 'vision-air-one',
    name: 'Power Adapter Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'air-psu',
    shortRole: 'Rear DC power input socket and voltage regulation stage',
    functionDesc:
      'Accepts DC power at the lower rear panel and supplies clean regulated voltage to the Main Processor Board and Wi-Fi 7 radio modules.',
    specs: [
      { label: 'Location', value: 'Lower rear input panel' },
      { label: 'Adapter Voltage / Amps', value: "Not listed — check the manufacturer's page" },
      { label: 'Power Draw', value: "Not listed — check the manufacturer's page" },
      { label: 'Protection', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Low-noise power regulation keeps high-frequency 6 GHz radio signals crisp without electrical interference.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'air-wifi-radio',
    deviceId: 'vision-air-one',
    name: 'Wi-Fi Radio Modules',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'air-wifi-radio',
    shortRole: 'Tri-band Wi-Fi 7 RF stages for 2.4 GHz, 5 GHz, and 6 GHz',
    functionDesc:
      'Shielded RF transceivers generating simultaneous 2.4 GHz, 5 GHz, and 6 GHz Wi-Fi 7 channels up to 9.3 Gbps combined throughput.',
    specs: [
      { label: 'Standard', value: 'Wi-Fi 7' },
      { label: 'Bands', value: '2.4 GHz / 5 GHz / 6 GHz bands' },
      { label: 'Combined Speed', value: 'Up to 9.3 Gbps (BE9300)' },
      { label: 'Features', value: 'Multi-Link Operation' },
    ],
    funFact:
      'Adding the clean 6 GHz spectrum opens wide wireless highways free from legacy Wi-Fi 4 and Wi-Fi 5 congestion.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'air-led-indicators',
    deviceId: 'vision-air-one',
    name: 'LED Indicators',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'air-led-indicators',
    shortRole: 'Front panel status lights showing power and connection health',
    functionDesc:
      'Diffused front-edge indicators displaying system power, internet link, and Wi-Fi band status at a glance.',
    specs: [
      { label: 'Placement', value: 'Front vertical light strip' },
      { label: 'Supported Features', value: 'TP-Link HomeShield · Wi-Fi 7 status' },
      { label: 'Brightness Control', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Routing LED light through frosted optical bars spreads harsh pinpoint glare into a calm status glow.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'air-body',
    deviceId: 'vision-air-one',
    name: 'Router Enclosure',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'air-body',
    shortRole: 'Sculpted upright vertical shell housing the internal Wi-Fi 7 hardware',
    functionDesc:
      'Slim vertical wedge housing protecting the Main Processor Board, internal antenna blades, and Wi-Fi 7 radios with minimal desk footprint.',
    specs: [
      { label: 'Form Factor', value: 'Upright vertical router chassis' },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Standing the circuit board vertically instead of flat lets natural warm air rise cleanly upward out of the casing.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'air-cooling-vents',
    deviceId: 'vision-air-one',
    name: 'Cooling Vents',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'air-cooling-vents',
    shortRole: 'Slotted top and rear airflow grilles venting warm internal air',
    functionDesc:
      'Channel warm air out of the upper and rear enclosure seams to keep BE9300 Wi-Fi 7 electronics cool during continuous operation.',
    specs: [
      { label: 'Placement', value: 'Upper exhaust & rear airflow slots' },
      { label: 'Cooling Type', value: "Not listed — check the manufacturer's page" },
      { label: 'Airflow Rate', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Routers run 24/7 all year round, so clever vent placement prevents thermal throttling without noisy fans.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'air-reset-button',
    deviceId: 'vision-air-one',
    name: 'Reset Button',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'air-reset-button',
    shortRole: 'Rear hardware reset pinhole and setup control keys',
    functionDesc:
      'Recessed rear reset switch alongside physical WPS/Wi-Fi controls for pairing devices or restoring factory settings.',
    specs: [
      { label: 'Placement', value: 'Rear I/O bay' },
      { label: 'Security', value: 'TP-Link HomeShield supported' },
      { label: 'Hold Duration', value: "Not listed — check the manufacturer's page" },
      { label: 'Switch Type', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Recessing the factory reset button inside a pinhole protects saved Wi-Fi passwords from accidental finger presses.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'air-wall-mount',
    deviceId: 'vision-air-one',
    name: 'Wall-Mount Slots',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'air-wall-mount',
    shortRole: 'Rear mounting keyhole slots for elevating the router on a wall',
    functionDesc:
      'Molded keyhole mounting recesses on the rear panel letting you hang the router higher on a wall for cleaner cable routing and fewer furniture obstructions.',
    specs: [
      { label: 'Placement', value: 'Rear backplate mounting slots' },
      { label: 'Mount Spacing', value: "Not listed — check the manufacturer's page" },
      { label: 'Screw Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight Rating', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Mounting a Wi-Fi 7 router higher on a wall clears sofas and monitors that absorb 6 GHz signals at desk height.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // LOGITECH MX KEYS S (vision-keys-one — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'keys-keycaps',
    deviceId: 'vision-keys-one',
    name: 'Keycaps',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'keys-keycaps',
    shortRole: 'Low-profile spherically dished keycaps with Easy-Switch pairing keys',
    functionDesc:
      'Low-profile keycaps sculpted for fingertip comfort across the full layout, including dedicated multi-device Easy-Switch keys for pairing up to 3 devices.',
    specs: [
      { label: 'Key Profile', value: 'Low-profile keys' },
      { label: 'Multi-Device Keys', value: 'Multi-device pairing up to 3 devices' },
      { label: 'Layout Count', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Translucent laser-etched legends let the smart backlighting shine softly through every character in dim rooms.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'keys-switches',
    deviceId: 'vision-keys-one',
    name: 'Low-Profile Keys / Switches',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'keys-switches',
    shortRole: 'Low-profile scissor key mechanisms for quiet, stable key travel',
    functionDesc:
      'Low-profile key switch assemblies under each cap delivering crisp, quiet typing feel and uniform actuation across the deck.',
    specs: [
      { label: 'Design', value: 'Low-profile keys' },
      { label: 'Actuation Force', value: "Not listed — check the manufacturer's page" },
      { label: 'Key Travel', value: "Not listed — check the manufacturer's page" },
      { label: 'Rated Lifespan', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Interlocking scissor linkages keep wide keys from wobbling even if your finger strikes near the edge of the cap.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'keys-battery',
    deviceId: 'vision-keys-one',
    name: 'Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'keys-battery',
    shortRole: 'Rechargeable internal battery lasting up to 10 days lit or 5 months off',
    functionDesc:
      'Internal rechargeable cell delivering up to 10 days with smart backlighting on, or stretching up to 5 months with backlighting switched off.',
    specs: [
      { label: 'Runtime (Backlit)', value: 'Up to 10 days with backlight on' },
      { label: 'Runtime (Off)', value: 'Up to 5 months with backlight off' },
      { label: 'Capacity (mAh)', value: "Not listed — check the manufacturer's page" },
      { label: 'Charging Port', value: 'USB-C charging' },
    ],
    funFact:
      'Turning off keyboard backlighting stretches runtime by roughly fifteen times because LEDs use far more power than key scanning.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'keys-usbc-cable',
    deviceId: 'vision-keys-one',
    name: 'USB-C Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'keys-usbc-cable',
    shortRole: 'Top-edge USB-C charging port for topping up the battery',
    functionDesc:
      'Rear USB Type-C port along the raised top spine allowing clean charging without interrupting wireless Bluetooth or Logi Bolt typing.',
    specs: [
      { label: 'Connector', value: 'USB-C charging' },
      { label: 'Battery Runtime', value: 'Up to 10 days (lit) / 5 months (off)' },
      { label: 'Charge Time', value: "Not listed — check the manufacturer's page" },
      { label: 'Included Cable Length', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Using standard USB-C lets the exact same charger on your desk top up your laptop, phone, and keyboard.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'keys-bluetooth',
    deviceId: 'vision-keys-one',
    name: 'Bluetooth / Logi Bolt Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'keys-bluetooth',
    shortRole: 'Main PCB running Bluetooth & Logi Bolt wireless for up to 3 hosts',
    functionDesc:
      'Coordinates key scanning, smart backlighting, and dual Bluetooth & Logi Bolt wireless links with multi-device pairing across up to 3 devices.',
    specs: [
      { label: 'Wireless', value: 'Bluetooth & Logi Bolt wireless' },
      { label: 'Multi-Device', value: 'Multi-device pairing up to 3 devices' },
      { label: 'Range & Polling', value: "Not listed — check the manufacturer's page" },
      { label: 'Board Specs', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Pairing up to three computers via Bluetooth or Logi Bolt lets one tap hop instantly between a laptop, desktop, and tablet.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'keys-rgb-strip',
    deviceId: 'vision-keys-one',
    name: 'Backlight LEDs',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'keys-rgb-strip',
    shortRole: 'Smart white backlighting sheet illuminating keys when hands approach',
    functionDesc:
      'Diffuses clean white smart backlighting beneath the low-profile key deck and dims automatically according to room brightness and hand proximity.',
    specs: [
      { label: 'Illumination', value: 'Smart backlighting' },
      { label: 'Power Impact', value: 'Up to 10 days with backlight on' },
      { label: 'LED Count', value: "Not listed — check the manufacturer's page" },
      { label: 'Colour Temp', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Fading keys out smoothly a few seconds after your hands lift off saves battery all day without you noticing.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'keys-case',
    deviceId: 'vision-keys-one',
    name: 'Keyboard Frame',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'keys-case',
    shortRole: 'Slim low-profile chassis keeping the entire keyboard rigid on the desk',
    functionDesc:
      'Rigid top plate and sloped rear electronics bar housing the internal battery, USB-C port, and Bluetooth / Logi Bolt board in a slim low-profile silhouette.',
    specs: [
      { label: 'Profile', value: 'Slim low-profile chassis' },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Tucking the battery and wireless board inside the thin raised rear bar gives the typing deck its natural comfortable incline.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'keys-palm-rest-area',
    deviceId: 'vision-keys-one',
    name: 'Palm Rest Area',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'keys-palm-rest-area',
    shortRole: 'Low front typing bevel supporting neutral wrist posture',
    functionDesc:
      'Ultra-thin front deck lip engineered alongside the low-profile keys so wrists rest comfortably near desk level during long typing sessions.',
    specs: [
      { label: 'Design', value: 'Integrated low-profile front bevel' },
      { label: 'Front Height', value: "Not listed — check the manufacturer's page" },
      { label: 'Tilt Angle', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Because the front edge sits just millimetres above the desk, most typists can rest their hands flat without an external pad.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'keys-power-switch',
    deviceId: 'vision-keys-one',
    name: 'Power Switch',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'keys-power-switch',
    shortRole: 'Physical top-edge power slider next to the USB-C charging port',
    functionDesc:
      'Hardware power slider along the rear edge allowing complete shutdown when tossing the keyboard in a travel bag.',
    specs: [
      { label: 'Placement', value: 'Top rear bar beside USB-C port' },
      { label: 'Battery Savings', value: 'Preserves up to 5-month standby' },
      { label: 'Switch Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Indicator', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'A mechanical power switch ensures stray key presses inside a backpack never wake Bluetooth or drain the battery.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'keys-backlight-sensor',
    deviceId: 'vision-keys-one',
    name: 'Smart Backlight Sensor',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'keys-backlight-sensor',
    shortRole: 'Hand-proximity & ambient light sensor driving smart backlighting',
    functionDesc:
      'Detects approaching hands and surrounding room light levels so the smart backlighting wakes right as fingers reach the keys and adapts brightness automatically.',
    specs: [
      { label: 'Function', value: 'Smart backlighting control' },
      { label: 'Runtime Savings', value: 'Supports up to 10 days backlit runtime' },
      { label: 'Sensing Distance', value: "Not listed — check the manufacturer's page" },
      { label: 'Sensor Type', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Capacitive hand-proximity sensing wakes the keyboard LEDs right before your fingertips even touch the keycaps.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // LOGITECH G PRO X SUPERLIGHT 2 (vision-mouse-one — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'mouse-optical-sensor',
    deviceId: 'vision-mouse-one',
    name: 'HERO 2 Sensor',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'mouse-optical-sensor',
    shortRole: 'HERO 2 optical sensor tracking up to 32,000 DPI',
    functionDesc:
      'Captures high-speed surface motion underneath the mouse at up to 32,000 DPI, feeding position updates to the LIGHTSPEED radio for up to 8K polling with the LIGHTSPEED receiver.',
    specs: [
      { label: 'Sensor', value: 'HERO 2 sensor up to 32,000 DPI' },
      { label: 'Wireless Link', value: 'LIGHTSPEED wireless (8K polling w/ receiver)' },
      { label: 'IPS / Acceleration', value: "Not listed — check the manufacturer's page" },
      { label: 'Lift-Off Range', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'At its core, the HERO 2 sensor acts like a tiny ultra-fast camera reading microscopic texture changes across your mouse pad.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mouse-left-click',
    deviceId: 'vision-mouse-one',
    name: 'Left Click Button',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'mouse-left-click',
    shortRole: 'Primary independent left trigger button on the 60g shell',
    functionDesc:
      'Separated front-left trigger paddle actuating the primary left switch with consistent crisp feedback while keeping overall mouse weight at 60g.',
    specs: [
      { label: 'Role', value: 'Primary left click trigger' },
      { label: 'Mouse Weight', value: '60g complete mouse' },
      { label: 'Switch Type & Rating', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Separating the left paddle from the rear palm shell ensures click tension stays uniform no matter how far back or forward your finger rests.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mouse-right-click',
    deviceId: 'vision-mouse-one',
    name: 'Right Click Button',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'mouse-right-click',
    shortRole: 'Matched independent right trigger paddle',
    functionDesc:
      'Front-right trigger paddle calibrated to match the left button response for rapid secondary clicks and smooth mouse movement at 60g.',
    specs: [
      { label: 'Role', value: 'Secondary right click trigger' },
      { label: 'Polling Support', value: '8K polling with LIGHTSPEED receiver' },
      { label: 'Switch Actuation', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Matching click force between left and right paddles helps keep your aim steady when firing rapid bursts or holding right-click.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mouse-scroll-wheel',
    deviceId: 'vision-mouse-one',
    name: 'Scroll Wheel',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'mouse-scroll-wheel',
    shortRole: 'Lightweight notched scroll wheel with middle-click switch',
    functionDesc:
      'Hollowed lightweight wheel positioned between the primary paddles for notched scrolling and middle-button input.',
    specs: [
      { label: 'Design', value: 'Lightweight notched scroll wheel' },
      { label: 'Total Mouse Weight', value: '60g' },
      { label: 'Notch Count & Encoder', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Trimming extra weight out of the wheel core shaves crucial grams off the front of the mouse.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mouse-battery',
    deviceId: 'vision-mouse-one',
    name: 'Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'mouse-battery',
    shortRole: 'Centered internal battery providing up to 95 hours battery life',
    functionDesc:
      'Lightweight internal rechargeable battery recharged over USB-C and delivering up to 95 hours of wireless use.',
    specs: [
      { label: 'Battery Life', value: 'Up to 95 hours battery life' },
      { label: 'Charging', value: 'USB-C charging' },
      { label: 'Capacity (mAh)', value: "Not listed — check the manufacturer's page" },
      { label: 'Battery Weight', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Mounting the lightweight battery near the middle of the chassis balances the 60g mouse so the rear does not feel heavy when lifted.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mouse-dongle',
    deviceId: 'vision-mouse-one',
    name: 'LIGHTSPEED Receiver',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'mouse-dongle',
    shortRole: 'LIGHTSPEED wireless receiver enabling 8K polling',
    functionDesc:
      'Dedicated LIGHTSPEED wireless USB receiver pairing with the mouse to deliver low-latency wireless tracking and 8K polling with the LIGHTSPEED receiver.',
    specs: [
      { label: 'Wireless Link', value: 'LIGHTSPEED wireless' },
      { label: 'Polling Rate', value: '8K polling with LIGHTSPEED receiver' },
      { label: 'Range', value: "Not listed — check the manufacturer's page" },
      { label: 'Chipset', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Reaching 8K wireless polling requires the dedicated LIGHTSPEED receiver rather than standard Bluetooth.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mouse-usbc-port',
    deviceId: 'vision-mouse-one',
    name: 'USB-C Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'mouse-usbc-port',
    shortRole: 'Front USB-C charging and wired data port',
    functionDesc:
      'Front-facing USB-C port for USB-C charging of the internal 95-hour battery and optional wired desktop connection.',
    specs: [
      { label: 'Port Type', value: 'USB-C charging' },
      { label: 'Battery Endurance', value: 'Up to 95 hours battery life' },
      { label: 'Charge Speed', value: "Not listed — check the manufacturer's page" },
      { label: 'Cable Length', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Placing the USB-C socket slightly recessed in the nose keeps the front edge tidy and supports wired play while recharging.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mouse-top-shell',
    deviceId: 'vision-mouse-one',
    name: 'Mouse Shell',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'mouse-top-shell',
    shortRole: 'Symmetrical ultra-light 60g sculpted mouse enclosure',
    functionDesc:
      'Thin-wall sculpted top shell and lower chassis achieving a 60g total weight without exterior honeycomb holes while enclosing the HERO 2 sensor and battery.',
    specs: [
      { label: 'Total Weight', value: '60g weight' },
      { label: 'Wireless Tech', value: 'LIGHTSPEED wireless' },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Shell Thickness', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Careful internal structural moulding keeps the mouse at just 60g without cutting open holes across your palm grip.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mouse-ptfe-feet',
    deviceId: 'vision-mouse-one',
    name: 'PTFE Feet',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'mouse-ptfe-feet',
    shortRole: 'Low-friction underside glide skates around the HERO 2 sensor',
    functionDesc:
      'Broad smooth underside skates supporting effortless sweeping movements across cloth or hard mouse pads without catching edges.',
    specs: [
      { label: 'Placement', value: 'Underside front, sensor ring & rear puck' },
      { label: 'Mouse Weight', value: '60g glide mass' },
      { label: 'PTFE Grade & Thickness', value: "Not listed — check the manufacturer's page" },
      { label: 'Replacement Included', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Rounding the outer edges of each PTFE skate prevents soft cloth mouse pads from dragging during fast flicks.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mouse-side-buttons',
    deviceId: 'vision-mouse-one',
    name: 'Side Buttons',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'mouse-side-buttons',
    shortRole: 'Two thumb-side programmable navigation buttons',
    functionDesc:
      'Twin tactile buttons along the left thumb ridge for forward/back browser shortcuts or quick in-game actions.',
    specs: [
      { label: 'Placement', value: 'Left thumb side ridge' },
      { label: 'Configuration', value: 'Dual thumb paddles' },
      { label: 'Switch Model', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Positioning the side paddles high on the thumb contour prevents accidental presses while picking up the 60g shell.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // DELL ULTRASHARP 27 4K USB-C HUB MONITOR U2723QE (vision-display-27 — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'mon-display-panel',
    deviceId: 'vision-display-27',
    name: 'IPS Black Panel',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'mon-display-panel',
    shortRole: '27-inch 3840x2160 IPS Black panel with 98% DCI-P3 colour',
    functionDesc:
      'Sharp 4K UHD (3840x2160) IPS Black LCD panel delivering deep dark tones alongside wide 98% DCI-P3 colour coverage across the 27-inch canvas.',
    specs: [
      { label: 'Panel & Resolution', value: '27-inch 3840x2160 IPS Black panel' },
      { label: 'Colour Gamut', value: '98% DCI-P3 colour' },
      { label: 'Audio', value: 'No built-in speakers' },
      { label: 'Refresh Rate & Brightness', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'IPS Black aligns liquid crystals more tightly than standard IPS panels to cut dark-scene glow while preserving wide viewing angles and 98% DCI-P3 colour.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mon-stand',
    deviceId: 'vision-display-27',
    name: 'Monitor Stand',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'mon-stand',
    shortRole: 'Adjustable height, tilt, and swivel stand with flat silver base',
    functionDesc:
      'Ergonomic vertical column and compact silver desk foot offering adjustable height, tilt, and swivel plus integrated rear cable slot.',
    specs: [
      { label: 'Adjustments', value: 'Adjustable height/tilt/swivel stand' },
      { label: 'Dimensions & Ranges', value: "Not listed — check the manufacturer's page" },
      { label: 'Total Stand Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Combining height lift, tilt, and swivel inside one compact column lets you tune eye level cleanly without monitor risers.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mon-ports',
    deviceId: 'vision-display-27',
    name: 'USB-C Hub Ports',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'mon-ports',
    shortRole: 'USB-C hub providing display signal, data, and up to 90W power delivery',
    functionDesc:
      'Integrated USB-C hub along the rear and lower I/O bay supporting single-cable laptop video, downstream USB peripherals, and up to 90W USB-C power delivery.',
    specs: [
      { label: 'Power Delivery', value: 'USB-C hub with up to 90W power delivery' },
      { label: 'Built-in Speakers', value: 'None (no built-in speakers)' },
      { label: 'Downstream Port Speed', value: "Not listed — check the manufacturer's page" },
      { label: 'Total USB Port Count', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Up to 90W power delivery lets one USB-C cable drive the 4K display, wake desk USB accessories, and charge a laptop simultaneously.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mon-displayport',
    deviceId: 'vision-display-27',
    name: 'DisplayPort',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'mon-displayport',
    shortRole: 'Dedicated DisplayPort connector for 3840x2160 desktop video',
    functionDesc:
      'Rear DisplayPort interface accepting uncompressed 3840x2160 4K desktop signals from workstations, docks, or graphics cards.',
    specs: [
      { label: 'Interface', value: 'DisplayPort' },
      { label: 'Target Panel', value: '3840x2160 4K IPS Black' },
      { label: 'DisplayPort Version', value: "Not listed — check the manufacturer's page" },
      { label: 'Daisy-Chain Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'DisplayPort latches firmly in place and remains a workstation staple for crisp full-resolution 3840x2160 desktop workflows.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mon-hdmi-port',
    deviceId: 'vision-display-27',
    name: 'HDMI Port',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'mon-hdmi-port',
    shortRole: 'Dedicated HDMI input port alongside DisplayPort and USB-C',
    functionDesc:
      'Standard HDMI receptacle on the downward rear I/O ledge for connecting laptops, desktops, media players, or secondary hosts.',
    specs: [
      { label: 'Interface', value: 'HDMI' },
      { label: 'Audio Note', value: 'Monitor has no built-in speakers' },
      { label: 'HDMI Version', value: "Not listed — check the manufacturer's page" },
      { label: 'Supported Refresh', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Because this monitor focuses on colour-accurate visual work and has no built-in speakers, desk audio connects via your computer or external output.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mon-psu',
    deviceId: 'vision-display-27',
    name: 'Power Supply',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'mon-psu',
    shortRole: 'Internal AC-to-DC supply powering the 27-inch panel and 90W USB-C PD',
    functionDesc:
      'Built-in power board inside the monitor housing driving the 27-inch IPS Black panel, USB Hub Board, and up to 90W laptop power delivery without a floor power brick.',
    specs: [
      { label: 'Supports', value: '27-inch panel + up to 90W power delivery' },
      { label: 'Location', value: 'Internal monitor chassis board' },
      { label: 'Input Voltage / Peak Watts', value: "Not listed — check the manufacturer's page" },
      { label: 'Standby Draw', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Integrating the power supply inside the monitor means a single thin power cord runs to the wall with no bulky brick dangling behind your desk.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mon-controls',
    deviceId: 'vision-display-27',
    name: 'On-Screen Display Buttons',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'mon-controls',
    shortRole: 'Rear lower-right joystick and power key for menu and input switching',
    functionDesc:
      'Rear thumb joystick and tactile power control navigating input selection (DisplayPort, HDMI, USB-C) and colour presets without cluttering the front bezel.',
    specs: [
      { label: 'Role', value: 'On-Screen Display navigation & power' },
      { label: 'Placement', value: 'Rear lower-right edge' },
      { label: 'Switch Specs', value: "Not listed — check the manufacturer's page" },
      { label: 'Menu Shortcuts', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Hiding the joystick behind the bottom-right corner keeps all four sides of the monitor bezel clean and minimal.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mon-vesa-mount',
    deviceId: 'vision-display-27',
    name: 'VESA Mount',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'mon-vesa-mount',
    shortRole: 'Rear mounting plate supporting the stand or third-party monitor arms',
    functionDesc:
      'Central reinforced rear mounting recess connecting the adjustable stand via quick-release latch or standard multi-monitor desk arms.',
    specs: [
      { label: 'Function', value: 'Stand latch & external arm mount' },
      { label: 'Built-in Audio', value: 'No built-in speakers' },
      { label: 'Mount Pattern', value: "Not listed — check the manufacturer's page" },
      { label: 'Load Rating', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Dual-arm desk setups rely on the standardized rear mount plate so both 27-inch monitors align side by side at identical heights.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mon-back-cover',
    deviceId: 'vision-display-27',
    name: 'Monitor Bezel',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'mon-back-cover',
    shortRole: 'Slim surrounding bezel and textured silver rear housing',
    functionDesc:
      'Protective slim bezel and contoured rear enclosure framing the 27-inch IPS Black panel and shielding the internal USB Hub Board and power supply (no built-in speakers).',
    specs: [
      { label: 'Design', value: 'Slim bezel & silver rear cover' },
      { label: 'Speakers Inside', value: 'No built-in speakers' },
      { label: 'Dimensions & Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Keeping bezels razor-thin around all four sides makes side-by-side multi-monitor spreadsheets and timelines feel almost seamless.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'mon-scaler-board',
    deviceId: 'vision-display-27',
    name: 'USB Hub Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'mon-scaler-board',
    shortRole: 'Display controller and USB-C hub board (no built-in speaker amplifier)',
    functionDesc:
      'Processes 3840x2160 video from DisplayPort, HDMI, and USB-C while managing the built-in USB-C hub with up to 90W power delivery. Contains no speaker hardware — this monitor has no built-in speakers.',
    specs: [
      { label: 'Video Resolution', value: '3840x2160 4K · 98% DCI-P3 calibrated' },
      { label: 'Hub Integration', value: 'USB-C hub with up to 90W power delivery' },
      { label: 'Audio Hardware', value: 'None (no built-in speakers)' },
      { label: 'Controller Chip', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'A single internal hub board turns the monitor into a complete desk dock so mice, keyboards, and drives stay plugged into the screen instead of your laptop.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // ANKER 737 POWER BANK (POWERCORE 24K) (vision-power-20k — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'pwr-battery-cells',
    deviceId: 'vision-power-20k',
    name: 'Battery Cells 24,000 mAh',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'pwr-battery-cells',
    shortRole: '24,000 mAh rechargeable battery cell array powering up to 140W output',
    functionDesc:
      'High-capacity 24,000 mAh cell pack storing enough energy to recharge phones multiple times or charge a 16-inch laptop on the move.',
    specs: [
      { label: 'Capacity', value: '24,000 mAh capacity' },
      { label: 'Output Support', value: 'Up to 140W total output · charges a 16-inch laptop' },
      { label: 'Cell Chemistry', value: "Not listed — check the manufacturer's page" },
      { label: 'Cell Count', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Combining high-capacity cylindrical cells into a balanced multi-cell series lets the bank deliver sustained 140W laptop power safely.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'pwr-usbc-port',
    deviceId: 'vision-power-20k',
    name: 'USB-C Port 1',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'pwr-usbc-port',
    shortRole: 'Primary bidirectional USB-C port supporting up to 140W output',
    functionDesc:
      'First of 2x USB-C ports on the top end cap, capable of delivering high-wattage power to charge a 16-inch laptop up to 140W total output or recharging the power bank.',
    specs: [
      { label: 'Configuration', value: '1 of 2x USB-C ports' },
      { label: 'System Max Output', value: 'Up to 140W total output' },
      { label: 'Laptop Support', value: 'Charges a 16-inch laptop' },
      { label: 'Pin Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Bidirectional USB-C electronics let this exact same socket both fast-charge a workstation laptop and rapidly refill the power bank itself.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'pwr-usbc-port-2',
    deviceId: 'vision-power-20k',
    name: 'USB-C Port 2',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'pwr-usbc-port-2',
    shortRole: 'Second USB-C port enabling simultaneous multi-device charging',
    functionDesc:
      'Second of 2x USB-C ports on the top bezel, sharing up to 140W total output alongside USB-C Port 1 and the USB-A port to power phones, tablets, or a laptop.',
    specs: [
      { label: 'Configuration', value: '2nd of 2x USB-C ports' },
      { label: 'Total Bank Output', value: 'Up to 140W total output' },
      { label: 'Single-Port Limit', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Having two USB-C ports eliminates choosing between charging your phone or your tablet while working away from a wall socket.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'pwr-usba-port',
    deviceId: 'vision-power-20k',
    name: 'USB-A Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'pwr-usba-port',
    shortRole: '1x USB-A output port for legacy cables and accessories',
    functionDesc:
      'Single USB-A socket beside the 2x USB-C ports for headphones, cameras, smartwatches, and older USB-A cables.',
    specs: [
      { label: 'Configuration', value: '1x USB-A port (alongside 2x USB-C ports)' },
      { label: 'System Total Output', value: 'Up to 140W total output' },
      { label: 'Per-Port Wattage', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Keeping one classic USB-A port alongside twin USB-C receptacles makes shared travel bags work with almost any cable.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'pwr-led-display',
    deviceId: 'vision-power-20k',
    name: 'Digital Display',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'pwr-led-display',
    shortRole: 'Smart digital display showing live battery and charging status',
    functionDesc:
      'Front smart digital display recessed behind a glossy window to show remaining 24,000 mAh charge level and live charging power readout.',
    specs: [
      { label: 'Screen', value: 'Smart digital display' },
      { label: 'Pack Capacity', value: '24,000 mAh' },
      { label: 'Screen Size & Resolution', value: "Not listed — check the manufacturer's page" },
      { label: 'Glass Type', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Replacing four vague blinking dots with a smart digital display shows instantly whether a laptop is drawing full speed or nearing 100%.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'pwr-power-button',
    deviceId: 'vision-power-20k',
    name: 'Power Button',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'pwr-power-button',
    shortRole: 'Side wake button activating the smart digital display and output',
    functionDesc:
      'Flush side tactile button used to wake the smart digital display, check remaining capacity, and cycle display views.',
    specs: [
      { label: 'Action', value: 'Wakes smart digital display' },
      { label: 'Placement', value: 'Side housing edge' },
      { label: 'Switch Rating', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Placing the wake button right beside the smart digital display turns checking charge into a quick one-thumb glance.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'pwr-pcb',
    deviceId: 'vision-power-20k',
    name: 'Charging Circuit Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'pwr-pcb',
    shortRole: 'Power conversion PCB regulating up to 140W total output safely',
    functionDesc:
      'Distributes up to 140W total output across 2x USB-C ports and 1x USB-A port while communicating charging voltages required for phones or a 16-inch laptop.',
    specs: [
      { label: 'Max Output', value: 'Up to 140W total output' },
      { label: 'Supported Devices', value: 'Charges a 16-inch laptop + phones' },
      { label: 'Controller IC & Efficiency', value: "Not listed — check the manufacturer's page" },
      { label: 'Board Specs', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Power conversion stages automatically split available wattage across all active sockets whenever multiple cables are plugged in.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'pwr-outer-case',
    deviceId: 'vision-power-20k',
    name: 'Power Bank Enclosure',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'pwr-outer-case',
    shortRole: 'Vertical bar housing protecting the 24,000 mAh cells and circuit board',
    functionDesc:
      'Ridged vertical chassis framing the smart digital display, 24,000 mAh battery array, and top 2x USB-C / 1x USB-A port plate.',
    specs: [
      { label: 'Capacity Housed', value: '24,000 mAh capacity' },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Shaping a 24,000 mAh power bank into a compact tall bar rather than a flat slab helps it stand neatly upright beside a laptop.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'pwr-cable',
    deviceId: 'vision-power-20k',
    name: 'USB-C Cable',
    category: 'Power',
    is3DLayer: true,
    isAccessory: true,
    layerOrder: 8,
    linked3DPartId: 'pwr-cable',
    shortRole: 'Accessory: separate USB-C cable included alongside the power bank',
    functionDesc:
      'External USB-C to USB-C charging cord placed alongside the Anker 737 Power Bank to link USB-C Port 1 or 2 to a 16-inch laptop or wall charger. Separate accessory — not part of the power bank body.',
    specs: [
      { label: 'Type', value: 'Separate Included Accessory' },
      { label: 'Pairs With', value: '2x USB-C ports · charges a 16-inch laptop' },
      { label: 'Length & Rating', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'High-wattage USB-C cables carry built-in electronic chips so the power bank confirms high-power compatibility before delivering full laptop charging speed.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'pwr-temp-sensor',
    deviceId: 'vision-power-20k',
    name: 'Temperature Sensor',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'pwr-temp-sensor',
    shortRole: 'Thermal thermistor probe monitoring cell heat during 140W charging',
    functionDesc:
      'Monitors battery cell temperatures continuously during sustained high-wattage discharge (up to 140W total output) so charging stays within safe thermal limits.',
    specs: [
      { label: 'Role', value: 'Continuous cell thermal monitoring' },
      { label: 'Peak Load Guarded', value: 'Up to 140W total output' },
      { label: 'Sample Rate & Threshold', value: "Not listed — check the manufacturer's page" },
      { label: 'Sensor Type', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Direct-contact thermistor probes sit right against the cylindrical cells so temperature spikes are caught long before warmth reaches the outer shell.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // TESLA MODEL 3 LONG RANGE AWD (2024) (vision-car-one — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'car-battery-pack',
    deviceId: 'vision-car-one',
    name: 'Battery Pack',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'car-battery-pack',
    shortRole: 'Structural underfloor traction battery supporting up to 341 miles EPA range',
    functionDesc:
      'Mounted low beneath the flat cabin floor between both axles to feed the dual-motor all-wheel drive system for up to 341 miles EPA-estimated range.',
    specs: [
      { label: 'Battery Capacity', value: 'Battery capacity: not published by Tesla' },
      { label: 'EPA Range', value: 'Up to 341 miles EPA-estimated range' },
      { label: 'Drivetrain', value: 'Dual-motor all-wheel drive' },
      { label: 'Chemistry & Weight', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Placing the traction pack low along the floor pan between the axles keeps the centre of gravity low for flat, stable cornering.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'car-front-motor',
    deviceId: 'vision-car-one',
    name: 'Front Motor',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'car-front-motor',
    shortRole: 'Front axle drive unit forming part of the dual-motor all-wheel drive',
    functionDesc:
      'Powers the front wheels on demand alongside the rear motor to deliver dual-motor all-wheel drive traction and 0-60 mph in 4.2 seconds.',
    specs: [
      { label: 'System', value: 'Dual-motor all-wheel drive' },
      { label: '0-60 mph', value: '4.2 seconds (combined AWD)' },
      { label: 'Motor Output', value: "Not listed — check the manufacturer's page" },
      { label: 'Architecture', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'With an electric motor on each axle, torque splits electronically between front and rear tyres in milliseconds without mechanical centre driveshafts.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'car-electric-motor',
    deviceId: 'vision-car-one',
    name: 'Rear Motor',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'car-electric-motor',
    shortRole: 'Rear axle drive motor pairing with the Front Motor for AWD propulsion',
    functionDesc:
      'Drives the rear wheels as the primary traction half of the dual-motor all-wheel drive powertrain supporting 0-60 mph in 4.2 seconds.',
    specs: [
      { label: 'System', value: 'Dual-motor all-wheel drive' },
      { label: 'Acceleration', value: '0-60 mph in 4.2 seconds (combined)' },
      { label: 'Motor Output', value: "Not listed — check the manufacturer's page" },
      { label: 'Range Support', value: 'Up to 341 miles EPA-estimated range' },
    ],
    funFact:
      'During deceleration, the drive motors run in reverse as generators to capture rolling kinetic energy back into the Battery Pack.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'car-touchscreen',
    deviceId: 'vision-car-one',
    name: 'Touchscreen 15.4-inch',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'car-touchscreen',
    shortRole: 'Central 15.4-inch touchscreen displaying navigation, controls, and Autopilot',
    functionDesc:
      'Mounted in the centre of the minimalist dashboard to handle media, climate, drive mode selection, navigation, and Autopilot status across a single 15.4-inch screen.',
    specs: [
      { label: 'Screen Size', value: '15.4-inch touchscreen' },
      { label: 'Driver Assistance', value: 'Autopilot included' },
      { label: 'Resolution & Panel', value: "Not listed — check the manufacturer's page" },
      { label: 'Infotainment CPU', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Consolidating instrument gauges, gear selection, and climate controls into one 15.4-inch display leaves the dashboard clean and open.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'car-front-wheels',
    deviceId: 'vision-car-one',
    name: 'Front Wheels',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'car-front-wheels',
    shortRole: 'Steerable front aero wheels driven by the Front Motor',
    functionDesc:
      'Aero-sculpted front wheel and brake assemblies receiving steering input and front all-wheel drive torque from the dual-motor layout.',
    specs: [
      { label: 'Drive', value: 'Driven by dual-motor all-wheel drive' },
      { label: 'Wheel & Tyre Size', value: "Not listed — check the manufacturer's page" },
      { label: 'Brake Rotor Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Flush aerodynamic wheel covers smooth swirling air across the outer rims to cut highway drag and preserve EPA range.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'car-rear-wheels',
    deviceId: 'vision-car-one',
    name: 'Rear Wheels',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'car-rear-wheels',
    shortRole: 'Rear aero drive wheels transferring Rear Motor torque to the road',
    functionDesc:
      'Rear wheel assemblies transmitting primary acceleration torque and regenerative braking energy cleanly onto the road.',
    specs: [
      { label: 'Drive', value: 'Driven by dual-motor all-wheel drive' },
      { label: 'Acceleration Aid', value: '0-60 mph in 4.2 seconds (AWD)' },
      { label: 'Wheel & Tyre Size', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Even weight balance across the front and rear axles helps all four tyres grip cleanly under brisk 4.2-second acceleration.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'car-charging-port',
    deviceId: 'vision-car-one',
    name: 'Charging Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'car-charging-port',
    shortRole: 'Rear-quarter charging inlet feeding the underfloor Battery Pack',
    functionDesc:
      'Tucked neatly beside the left taillight housing to connect home AC chargers and DC fast-charging stalls to the underfloor Battery Pack.',
    specs: [
      { label: 'Placement', value: 'Left rear quarter panel inlet' },
      { label: 'Battery Capacity', value: 'Battery capacity: not published by Tesla' },
      { label: 'Peak Charge kW', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Integrating the charge door seamlessly into the rear taillight contour keeps the body flanks completely smooth when unplugged.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'car-steering-wheel',
    deviceId: 'vision-car-one',
    name: 'Steering Wheel',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'car-steering-wheel',
    shortRole: 'Driver steering wheel with thumb controls and Autopilot engagement',
    functionDesc:
      'Directs the front wheels and places haptic thumb scrollers, indicators, and Autopilot controls directly under the driver’s thumbs.',
    specs: [
      { label: 'Driver Assist', value: 'Autopilot included' },
      { label: 'Cockpit Pairing', value: '15.4-inch touchscreen' },
      { label: 'Diameter & Heating', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Minimalist cockpit layout shifts turn signals and cruise controls directly onto thumb buttons for a stalk-free steering column.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'car-windshield-glass',
    deviceId: 'vision-car-one',
    name: 'Glass Roof',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'car-windshield-glass',
    shortRole: 'Expansive panoramic glass roof and swept acoustic glazing',
    functionDesc:
      'Sweeps continuously over the passenger cabin with UV-tinted panoramic glass roof panels to keep the cabin bright, quiet, and spacious.',
    specs: [
      { label: 'Construction', value: 'Panoramic tinted glass roof & windshield' },
      { label: 'UV / Thickness Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Acoustics', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Using structural laminated glass overhead adds generous headroom for rear passengers without steel roof crossbeams directly above their heads.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'car-body-chassis',
    deviceId: 'vision-car-one',
    name: 'Frunk and Trunk',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'car-body-chassis',
    shortRole: 'Aerodynamic body shell with front trunk (frunk) and rear cargo trunk',
    functionDesc:
      'Sleek exterior body structure housing both a deep rear luggage trunk and a sealed front trunk ("frunk") where a combustion engine would traditionally sit.',
    specs: [
      { label: 'Layout', value: 'Front trunk (frunk) + rear trunk' },
      { label: 'EPA Range Support', value: 'Up to 341 miles EPA-estimated range' },
      { label: 'Cargo Volume (L)', value: "Not listed — check the manufacturer's page" },
      { label: 'Body Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Because the Front Motor sits compactly low between the front suspension towers, electric sedans gain a bonus waterproof front luggage bay.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // TREK DOMANE AL 2 (2024) (vision-cycle-one — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'cycle-frame',
    deviceId: 'vision-cycle-one',
    name: 'Aluminium Frame',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'cycle-frame',
    shortRole: 'Aluminium frame built around endurance road-bike geometry',
    functionDesc:
      'Main welded aluminium diamond frame featuring relaxed endurance road-bike geometry for confident stability and all-day riding posture.',
    specs: [
      { label: 'Material', value: 'Aluminium frame' },
      { label: 'Geometry', value: 'Endurance road-bike geometry' },
      { label: 'Frame Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Bottom Bracket Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Endurance road-bike geometry raises the head tube slightly compared to racing frames to ease neck and lower-back strain on long rides.',
    materials: 'Aluminium frame',
  },
  {
    id: 'cycle-carbon-fork',
    deviceId: 'vision-cycle-one',
    name: 'Carbon Fork',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'cycle-carbon-fork',
    shortRole: 'Bladed carbon fork paired with the aluminium frame to soften buzz',
    functionDesc:
      'Carbon-fibre front fork blades holding the front wheel axle and mechanical disc caliper while damping coarse pavement chatter before it reaches the handlebars.',
    specs: [
      { label: 'Construction', value: 'Carbon fork' },
      { label: 'Steerer Pairing', value: 'Paired with Aluminium frame' },
      { label: 'Fork Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Rake / Offset', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Pairing an aluminium main triangle with a carbon fork is a proven road-bike recipe for crisp steering and smoother hand comfort.',
    materials: 'Carbon fork',
  },
  {
    id: 'cycle-front-wheel',
    deviceId: 'vision-cycle-one',
    name: 'Front Wheel',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'cycle-front-wheel',
    shortRole: 'Front road wheel wrapped in 700x32c tyres for comfort and grip',
    functionDesc:
      'Steers and cushions road imperfections on wide 700x32c tyres mounted to the Carbon Fork and front disc rotor.',
    specs: [
      { label: 'Tyres', value: '700x32c tyres' },
      { label: 'Geometry Fit', value: 'Endurance road-bike geometry' },
      { label: 'Rim Depth & Width', value: "Not listed — check the manufacturer's page" },
      { label: 'Spoke Count', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Stepping up to 700x32c tyres increases air volume over classic skinny racing tyres, smoothing rough tarmac and light gravel effortlessly.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'cycle-rear-wheel',
    deviceId: 'vision-cycle-one',
    name: 'Rear Wheel',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'cycle-rear-wheel',
    shortRole: 'Driven rear wheel on 700x32c tyres carrying the 8-speed cassette',
    functionDesc:
      'Converts pedaling force from the Shimano Claris 2x8-speed drivetrain into forward motion on reliable 700x32c tyres.',
    specs: [
      { label: 'Tyres', value: '700x32c tyres' },
      { label: 'Cassette Pairing', value: 'Shimano Claris 2x8-speed drivetrain' },
      { label: 'Freehub Engagement', value: "Not listed — check the manufacturer's page" },
      { label: 'Wheel Weight', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Wide 700x32c rubber lets riders run slightly lower tyre pressure for better wet-road traction without sacrificing rolling speed.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'cycle-handlebars',
    deviceId: 'vision-cycle-one',
    name: 'Handlebars',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'cycle-handlebars',
    shortRole: 'Drop road handlebars with integrated Claris 2x8 brake/shift levers',
    functionDesc:
      'Curved road drop bars offering multiple hand positions (tops, hoods, and drops) fitted with Shimano Claris shift/brake control hoods.',
    specs: [
      { label: 'Shifting Control', value: 'Shimano Claris 2x8-speed levers' },
      { label: 'Braking Control', value: 'Mechanical disc brake levers' },
      { label: 'Bar Width & Drop', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Resting hands on the upper hoods keeps posture relaxed in city traffic, while moving down into the drops tucks out of headwinds.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'cycle-saddle',
    deviceId: 'vision-cycle-one',
    name: 'Saddle',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'cycle-saddle',
    shortRole: 'Endurance road saddle mounted atop the adjustable Seat Post',
    functionDesc:
      'Supportive endurance road saddle shaping a comfortable contact point across upright and long-distance rides.',
    specs: [
      { label: 'Fit Category', value: 'Endurance road-bike geometry' },
      { label: 'Width & Length', value: "Not listed — check the manufacturer's page" },
      { label: 'Rail Material', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Firmer contoured padding supports your sit bones without bottoming out during multi-hour endurance rides.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'cycle-drivetrain',
    deviceId: 'vision-cycle-one',
    name: 'Chain and Drivetrain',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'cycle-drivetrain',
    shortRole: 'Shimano Claris 2x8-speed drivetrain with front/rear derailleurs',
    functionDesc:
      'Complete Shimano Claris 2x8-speed drivetrain combining twin front chainrings, 8-speed rear cassette, roller chain, and precision derailleurs for 16 gear combinations.',
    specs: [
      { label: 'Groupset', value: 'Shimano Claris 2x8-speed drivetrain' },
      { label: 'Total Speeds', value: '16 gears (2× front, 8× rear)' },
      { label: 'Tooth Counts', value: "Not listed — check the manufacturer's page" },
      { label: 'Crank Length', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Eight-speed chains use wider outer side plates than 11- or 12-speed chains, giving long service life in everyday all-weather riding.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'cycle-brakes',
    deviceId: 'vision-cycle-one',
    name: 'Disc Brakes',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'cycle-brakes',
    shortRole: 'Cable-actuated mechanical disc brakes at both wheels',
    functionDesc:
      'Front and rear mechanical disc brake calipers clamping steel hub rotors for predictable all-weather stopping power without wearing wheel rims.',
    specs: [
      { label: 'Brake Type', value: 'Mechanical disc brakes' },
      { label: 'Rotor Diameter', value: "Not listed — check the manufacturer's page" },
      { label: 'Pad Compound', value: "Not listed — check the manufacturer's page" },
      { label: 'Actuation', value: 'Cable-actuated mechanical caliper' },
    ],
    funFact:
      'Mechanical disc brakes run off simple braided steel cables, making trailside tension tweaks or pad swaps quick with basic hex keys.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'cycle-pedals',
    deviceId: 'vision-cycle-one',
    name: 'Pedals',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'cycle-pedals',
    shortRole: 'Crank-mounted foot pedals driving the 2x8-speed drivetrain',
    functionDesc:
      'Left and right pedals spinning on crankarm spindles to turn rider leg force smoothly into drivetrain torque.',
    specs: [
      { label: 'Role', value: 'Rider foot-to-crank drive interface' },
      { label: 'Paired System', value: 'Shimano Claris 2x8-speed drivetrain' },
      { label: 'Thread & Bearing Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Included Type', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Left pedals always use reverse left-hand threads so forward pedaling keeps both spindles naturally tightened into the crank arms.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'cycle-seat-post',
    deviceId: 'vision-cycle-one',
    name: 'Seat Post',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'cycle-seat-post',
    shortRole: 'Height-adjustable cylindrical tube linking Saddle to the Aluminium Frame',
    functionDesc:
      'Slides into the frame seat tube with an external collar clamp and micro-tilt saddle head so riders dial in optimal leg extension and saddle level.',
    specs: [
      { label: 'Function', value: 'Supports Saddle & sets rider height' },
      { label: 'Diameter & Offset', value: "Not listed — check the manufacturer's page" },
      { label: 'Length', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Setting seat post height within just 3 millimetres of your ideal leg extension can noticeably boost knee comfort and pedaling power.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // PHILIPS HUE WHITE AND COLOR AMBIANCE E27 SMART BULB (vision-lamp-one — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'lamp-led-panel',
    deviceId: 'vision-lamp-one',
    name: 'LED Light Source',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'lamp-led-panel',
    shortRole: '1100-lumen RGBWW LED array spanning 16M colours & 2200-6500K whites',
    functionDesc:
      'Multi-channel LED emitter ring producing up to 1100 lumens across 16 million colours and a 2200-6500K warm-to-cool white range for up to 25,000 hours of life.',
    specs: [
      { label: 'Brightness', value: '1100 lumens' },
      { label: 'Colour Range', value: '16 million colours' },
      { label: 'White Range', value: '2200-6500K white range' },
      { label: 'Rated Life', value: 'Up to 25,000 hours life' },
    ],
    funFact:
      'Blending dedicated warm-white, cool-white, and RGB LEDs lets smart bulbs produce crisp natural reading whites alongside rich saturated colours.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'lamp-shade',
    deviceId: 'vision-lamp-one',
    name: 'Diffuser Dome',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'lamp-shade',
    shortRole: 'Frosted inner optical dome blending LED diodes into even glow',
    functionDesc:
      'Translucent frosted dome positioned over the LED Light Source to blend red, green, blue, and white emitters uniformly without harsh point glare.',
    specs: [
      { label: 'Optics', value: 'Even 1100-lumen light diffusion' },
      { label: 'Colour Blending', value: 'Smooths 16 million colours' },
      { label: 'Beam Angle', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Tiny light-scattering particles inside a frosted diffuser mix red, green, and blue emitters so the whole bulb surface glows in one uniform hue.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'lamp-base',
    deviceId: 'vision-lamp-one',
    name: 'E27 Screw Base',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'lamp-base',
    shortRole: 'Standard threaded E27 Edison screw base fitting household sockets',
    functionDesc:
      '27 mm Edison screw threads gripping standard ceiling pendants, table lamps, and floor fixtures while forming the outer neutral mains shell.',
    specs: [
      { label: 'Fitting Type', value: 'E27 Edison screw base' },
      { label: 'Voltage & Frequency', value: "Not listed — check the manufacturer's page" },
      { label: 'Thread Diameter', value: '27 mm E27 standard' },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The E27 screw thread carries over a century of standardization—allowing smart wireless LEDs and chips to drop straight into existing home light fittings.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'lamp-driver-board',
    deviceId: 'vision-lamp-one',
    name: 'Driver Board',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'lamp-driver-board',
    shortRole: 'Internal AC-to-DC constant-current LED driver circuitry',
    functionDesc:
      'Converts incoming wall mains power from the E27 Screw Base into steady low-voltage DC current powering the LED Light Source, Colour Control Chip, and wireless radios.',
    specs: [
      { label: 'Rated Bulb Life', value: 'Up to 25,000 hours life' },
      { label: 'Output Light Supported', value: '1100 lumens' },
      { label: 'Wattage & Power Factor', value: "Not listed — check the manufacturer's page" },
      { label: 'Standby Power', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Because a smart bulb radio stays listening even when the light is turned off in the Hue app, the driver board keeps a tiny always-on low-voltage rail running.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'lamp-color-chip',
    deviceId: 'vision-lamp-one',
    name: 'Colour Control Chip',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'lamp-color-chip',
    shortRole: 'Microcontroller blending 16 million colours & 2200-6500K whites',
    functionDesc:
      'Translates commands from the Hue app into balanced multi-channel dimming across 16 million colours and the 2200-6500K white range.',
    specs: [
      { label: 'Colour Output', value: '16 million colours' },
      { label: 'White Tuning', value: '2200-6500K white range' },
      { label: 'App Integration', value: 'Works with the Hue app' },
      { label: 'Dimming Depth', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Each colour chip calculates custom channel mixes so warm 2200K candlelight and crisp 6500K daylight match smooth curves without colour shifts.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'lamp-wireless-module',
    deviceId: 'vision-lamp-one',
    name: 'Bluetooth / Zigbee Module',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'lamp-wireless-module',
    shortRole: 'Dual Bluetooth and Zigbee wireless transceiver inside the bulb',
    functionDesc:
      'Dual-protocol radio listening directly over Bluetooth from a nearby phone running the Hue app or forming a long-range Zigbee mesh with a Hue Bridge.',
    specs: [
      { label: 'Protocols', value: 'Bluetooth & Zigbee' },
      { label: 'Control Software', value: 'Works with the Hue app' },
      { label: 'Range & Frequency', value: "Not listed — check the manufacturer's page" },
      { label: 'Max Devices Per Bridge', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Zigbee bulbs relay wireless commands to neighboring bulbs in a mesh network, extending smart-home reach down hallways where Wi-Fi routers struggle.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'lamp-head',
    deviceId: 'vision-lamp-one',
    name: 'Heat Sink',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'lamp-head',
    shortRole: 'Thermally conductive collar dissipating heat from the LED board',
    functionDesc:
      'Draws waste heat away from the 1100-lumen LED Light Source and Driver Board into surrounding room air to help sustain up to 25,000 hours of operating life.',
    specs: [
      { label: 'Thermal Purpose', value: 'Sustains up to 25,000 hours life' },
      { label: 'Light Thermal Load', value: '1100-lumen LED array' },
      { label: 'Max Operating Temp', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Unlike old hot-filament bulbs, LED emitters must stay cool inside the base collar or electronics age early—making the lower heat sink essential.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'lamp-bulb-glass',
    deviceId: 'vision-lamp-one',
    name: 'Bulb Glass',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'lamp-bulb-glass',
    shortRole: 'Outer A60 bulb envelope shielding the optics and electronics',
    functionDesc:
      'Protective classic A-shape outer bulb shell encasing the Diffuser Dome and 1100-lumen LED array against dust and accidental bumps.',
    specs: [
      { label: 'Shape', value: 'Standard E27 smart bulb envelope' },
      { label: 'Transmission', value: 'Supports 1100 lumens output' },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Classic pear-shaped silhouettes allow smart bulbs to drop naturally into open chandeliers and lampshades designed a century ago.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'lamp-power-contacts',
    deviceId: 'vision-lamp-one',
    name: 'Power Contacts',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'lamp-power-contacts',
    shortRole: 'Insulated bottom live contact tip and neutral shell return path',
    functionDesc:
      'Bottom brass contact button and ceramic/polymer insulator ring completing the AC power circuit inside the E27 socket into the Driver Board.',
    specs: [
      { label: 'Socket Standard', value: 'E27 live center tip + side shell' },
      { label: 'Voltage Rating', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
      { label: 'Insulation Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The dark ceramic or polymer ring at the tip of every Edison bulb separates the bottom live contact safely from the outer threaded shell.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'lamp-hue-bridge',
    deviceId: 'vision-lamp-one',
    name: 'Hue Bridge',
    category: 'Board',
    is3DLayer: true,
    isAccessory: true,
    layerOrder: 9,
    linked3DPartId: 'lamp-hue-bridge',
    shortRole: 'Optional accessory (not part of the bulb): Ethernet Zigbee hub',
    functionDesc:
      'Optional accessory (not part of the bulb) that plugs into a home router to connect Zigbee smart lights and extend controls in the Hue app. Separate hub — the E27 bulb itself also works directly over Bluetooth without a Bridge.',
    specs: [
      { label: 'Status', value: 'Optional accessory (not part of the bulb)' },
      { label: 'Protocols', value: 'Zigbee bridge · works with the Hue app' },
      { label: 'Dimensions & Ports', value: "Not listed — check the manufacturer's page" },
      { label: 'Power Supply', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Adding the optional Hue Bridge offloads schedules and automations onto a plugged-in hub so lights keep running even when your phone leaves the house.',
    materials: "Not listed — check the manufacturer's page",
  },
  // =========================================================================
  // APPLE IPHONE 17 PRO (iphone-17-pro — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'ip17-display',
    deviceId: 'iphone-17-pro',
    name: 'Display',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'ip17-display',
    shortRole: '6.3-inch LTPO Super Retina XDR display with ProMotion 120Hz',
    functionDesc:
      'Delivers touch input and iOS 26 visuals on a 6.3-inch LTPO Super Retina XDR display supporting ProMotion 120Hz adaptive refresh.',
    specs: [
      { label: 'Panel', value: '6.3-inch LTPO Super Retina XDR display' },
      { label: 'Refresh Rate', value: 'ProMotion 120Hz' },
      { label: 'Resolution & Brightness', value: "Not listed — check the manufacturer's page" },
      { label: 'Cover Glass', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Apple iPhone 17 Pro pairs a 6.3-inch LTPO Super Retina XDR screen with ProMotion 120Hz.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ip17-unibody',
    deviceId: 'iphone-17-pro',
    name: 'Titanium Unibody',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'ip17-unibody',
    shortRole: 'Titanium unibody structural enclosure',
    functionDesc:
      'Forms the outer chassis of the Apple iPhone 17 Pro, housing internal compute, battery, camera, and port modules.',
    specs: [
      { label: 'Chassis', value: 'Titanium unibody' },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Ingress Rating', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The structural outer shell of the Apple iPhone 17 Pro is built as a titanium unibody.',
    materials: "Titanium unibody · Additional coatings: Not listed — check the manufacturer's page",
  },
  {
    id: 'ip17-a19-board',
    deviceId: 'iphone-17-pro',
    name: 'A19 Pro Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'ip17-a19-board',
    shortRole: 'Apple A19 Pro chip with 12GB RAM and 256GB base storage',
    functionDesc:
      'Houses the Apple A19 Pro processor, 12GB of unified RAM, and 256GB base storage running iOS 26.',
    specs: [
      { label: 'Chip', value: 'Apple A19 Pro' },
      { label: 'RAM', value: '12GB RAM' },
      { label: 'Base Storage', value: '256GB base storage' },
      { label: 'Operating System', value: 'iOS 26' },
    ],
    funFact:
      'Apple iPhone 17 Pro pairs the A19 Pro chip with 12GB RAM and 256GB base storage.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ip17-battery',
    deviceId: 'iphone-17-pro',
    name: 'Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'ip17-battery',
    shortRole: 'Internal battery rated for up to 33 hours video playback',
    functionDesc:
      'Supplies power across the Apple A19 Pro logic board, 120Hz LTPO display, and camera systems for up to 33 hours of video playback.',
    specs: [
      { label: 'Video Playback', value: 'Up to 33 hours video playback' },
      { label: 'Capacity (mAh / Wh)', value: "Not listed — check the manufacturer's page" },
      { label: 'Wired Charging Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Wireless Charging Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Apple rates the iPhone 17 Pro battery for up to 33 hours of video playback.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ip17-rear-camera',
    deviceId: 'iphone-17-pro',
    name: 'Rear Camera Module',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'ip17-rear-camera',
    shortRole: '48MP Fusion main, 48MP ultrawide, and 48MP 4x telephoto',
    functionDesc:
      'Triple 48MP rear camera array combining a 48MP Fusion main sensor, 48MP ultrawide, and 48MP 4x telephoto lens.',
    specs: [
      { label: 'Main Camera', value: '48MP Fusion main' },
      { label: 'Ultrawide Camera', value: '48MP ultrawide' },
      { label: 'Telephoto Camera', value: '48MP 4x telephoto' },
      { label: 'Aperture / Video Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'All three rear lenses on the iPhone 17 Pro use 48MP sensors, including a 48MP 4x telephoto.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ip17-front-camera',
    deviceId: 'iphone-17-pro',
    name: 'Front Camera',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'ip17-front-camera',
    shortRole: '18MP Center Stage front camera',
    functionDesc:
      'Captures selfies and video calls through an 18MP Center Stage camera mounted along the top edge of the display assembly.',
    specs: [
      { label: 'Front Camera', value: '18MP Center Stage camera' },
      { label: 'Aperture', value: "Not listed — check the manufacturer's page" },
      { label: 'Video Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Sensor Size', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The front camera on iPhone 17 Pro upgrades to an 18MP Center Stage sensor.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ip17-speaker',
    deviceId: 'iphone-17-pro',
    name: 'Speaker',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'ip17-speaker',
    shortRole: 'Internal speaker acoustic assembly',
    functionDesc:
      'Projects audio playback and call sound through openings in the titanium unibody enclosure.',
    specs: [
      { label: 'Acoustic System', value: 'Internal speaker assembly' },
      { label: 'Output Power', value: "Not listed — check the manufacturer's page" },
      { label: 'Audio Formats', value: "Not listed — check the manufacturer's page" },
      { label: 'Impedance', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Compact acoustic chambers inside the titanium unibody vent out beside the bottom USB-C port.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ip17-usbc-port',
    deviceId: 'iphone-17-pro',
    name: 'USB-C Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'ip17-usbc-port',
    shortRole: 'Bottom USB-C charging and data connector',
    functionDesc:
      'Handles wired charging and data transfers over a standard USB-C port at the base of the titanium unibody.',
    specs: [
      { label: 'Connector', value: 'USB-C' },
      { label: 'Transfer Speed', value: "Not listed — check the manufacturer's page" },
      { label: 'Max Charging Wattage', value: "Not listed — check the manufacturer's page" },
      { label: 'Video Output', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'iPhone 17 Pro uses USB-C at the bottom edge of the titanium unibody for power and data.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ip17-action-button',
    deviceId: 'iphone-17-pro',
    name: 'Action Button',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'ip17-action-button',
    shortRole: 'Side tactile Action Button control',
    functionDesc:
      'Side hardware control switch on the titanium unibody linking directly to iOS 26 system shortcuts.',
    specs: [
      { label: 'Control Type', value: 'Side hardware Action Button' },
      { label: 'Software Support', value: 'iOS 26' },
      { label: 'Actuation Force', value: "Not listed — check the manufacturer's page" },
      { label: 'Finish', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Mounted along the side rail of the titanium unibody, the Action Button maps to iOS 26 actions.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ip17-sim-esim',
    deviceId: 'iphone-17-pro',
    name: 'SIM Tray / eSIM',
    category: 'Storage',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'ip17-sim-esim',
    shortRole: 'eSIM only in the US, physical SIM tray in some regions',
    functionDesc:
      'Cellular subscriber hardware varies by market: eSIM only in the US, and a physical SIM tray in some regions.',
    specs: [
      { label: 'US Model', value: 'eSIM only in the US' },
      { label: 'Other Regions', value: 'Physical SIM tray in some regions' },
      { label: 'SIM Form Factor', value: "Not listed — check the manufacturer's page" },
      { label: 'Dual SIM Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Depending on market, iPhone 17 Pro ships eSIM only in the US or with a physical SIM tray in some regions.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // SAMSUNG GALAXY Z FOLD7 (galaxy-z-fold7 — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'fold7-main-display',
    deviceId: 'galaxy-z-fold7',
    name: 'Main Folding Display',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'fold7-main-display',
    shortRole: '8-inch main Dynamic AMOLED 2X display at 120Hz',
    functionDesc:
      'Unfolds to form an 8-inch Dynamic AMOLED 2X 120Hz tablet-scale canvas inside the Galaxy Z Fold7 chassis.',
    specs: [
      { label: 'Main Display', value: '8-inch Dynamic AMOLED 2X' },
      { label: 'Refresh Rate', value: '120Hz' },
      { label: 'Resolution', value: "Not listed — check the manufacturer's page" },
      { label: 'Brightness', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Unfolded, the Galaxy Z Fold7 opens onto an 8-inch Dynamic AMOLED 2X 120Hz main display.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'fold7-cover-display',
    deviceId: 'galaxy-z-fold7',
    name: 'Cover Display',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'fold7-cover-display',
    shortRole: '6.5-inch exterior cover display',
    functionDesc:
      'Provides one-handed smartphone usability on the outer face via a 6.5-inch cover display.',
    specs: [
      { label: 'Cover Display', value: '6.5-inch cover display' },
      { label: 'Panel Type', value: "Not listed — check the manufacturer's page" },
      { label: 'Resolution', value: "Not listed — check the manufacturer's page" },
      { label: 'Cover Glass', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'When closed, users interact with the 6.5-inch exterior cover display on the Galaxy Z Fold7.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'fold7-hinge',
    deviceId: 'galaxy-z-fold7',
    name: 'Hinge',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'fold7-hinge',
    shortRole: 'Precision folding spine uniting both halves under IP48 protection',
    functionDesc:
      'Articulates the left and right halves of the 215g IP48 foldable enclosure while routing internal flex ribbons across the fold.',
    specs: [
      { label: 'Device Weight', value: '215g (total phone)' },
      { label: 'Ingress Rating', value: 'IP48' },
      { label: 'Hinge Material', value: "Not listed — check the manufacturer's page" },
      { label: 'Fold Cycle Rating', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Even with its full folding hinge and 8-inch display, the Galaxy Z Fold7 weighs 215g and carries an IP48 rating.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'fold7-board',
    deviceId: 'galaxy-z-fold7',
    name: 'Snapdragon 8 Elite Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'fold7-board',
    shortRole: 'Snapdragon 8 Elite processor with 12GB RAM and 256GB / 512GB storage',
    functionDesc:
      'Houses the Snapdragon 8 Elite SoC, 12GB RAM, and 256GB / 512GB storage driving dual-display multitasking.',
    specs: [
      { label: 'Processor', value: 'Snapdragon 8 Elite' },
      { label: 'RAM', value: '12GB RAM' },
      { label: 'Storage', value: '256GB / 512GB' },
      { label: 'Modem & Wi-Fi Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Galaxy Z Fold7 pairs Snapdragon 8 Elite with 12GB RAM and 256GB or 512GB storage options.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'fold7-battery',
    deviceId: 'galaxy-z-fold7',
    name: 'Battery 4400 mAh',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'fold7-battery',
    shortRole: '4400 mAh battery with 25W wired charging',
    functionDesc:
      'Split dual-cell internal power pack rated at 4400 mAh supporting 25W wired charging.',
    specs: [
      { label: 'Capacity', value: '4400 mAh' },
      { label: 'Wired Charging', value: '25W wired charging' },
      { label: 'Wireless Charging', value: "Not listed — check the manufacturer's page" },
      { label: 'Energy (Wh)', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Samsung equips the 215g Galaxy Z Fold7 with a 4400 mAh battery and 25W wired charging.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'fold7-rear-camera',
    deviceId: 'galaxy-z-fold7',
    name: 'Rear Camera Module',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'fold7-rear-camera',
    shortRole: '200MP main, 12MP ultrawide, and 10MP 3x telephoto array',
    functionDesc:
      'Vertical triple-camera island featuring a 200MP main camera, 12MP ultrawide lens, and 10MP 3x telephoto lens.',
    specs: [
      { label: 'Main Camera', value: '200MP main' },
      { label: 'Ultrawide', value: '12MP ultrawide' },
      { label: 'Telephoto', value: '10MP 3x telephoto' },
      { label: 'Video & OIS Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The Galaxy Z Fold7 integrates a 200MP main camera alongside 12MP ultrawide and 10MP 3x telephoto sensors.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'fold7-front-camera',
    deviceId: 'galaxy-z-fold7',
    name: 'Front Camera',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'fold7-front-camera',
    shortRole: 'Front-facing selfie camera module',
    functionDesc:
      'Handles video calls and selfies on the foldable display layout.',
    specs: [
      { label: 'Resolution', value: "Not listed — check the manufacturer's page" },
      { label: 'Aperture', value: "Not listed — check the manufacturer's page" },
      { label: 'Video Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Placement', value: 'Display-integrated front module' },
    ],
    funFact:
      'Users can frame selfies with the front camera or unfold and use the 200MP rear module with the cover display.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'fold7-speaker',
    deviceId: 'galaxy-z-fold7',
    name: 'Speaker',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'fold7-speaker',
    shortRole: 'Stereo speaker assembly integrated in the foldable halves',
    functionDesc:
      'Delivers audio output along the outer frame rails when folded or open.',
    specs: [
      { label: 'Speaker Output', value: "Not listed — check the manufacturer's page" },
      { label: 'Placement', value: 'Frame acoustic grilles' },
      { label: 'Codec Support', value: "Not listed — check the manufacturer's page" },
      { label: 'Impedance', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Speaker cavities sit along opposing edges so audio stays clear across tablet and folded orientations.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'fold7-usbc-port',
    deviceId: 'galaxy-z-fold7',
    name: 'USB-C Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'fold7-usbc-port',
    shortRole: 'USB-C port supporting 25W wired charging and data',
    functionDesc:
      'Connects external power up to 25W wired charging and wired accessories to the bottom edge of the frame.',
    specs: [
      { label: 'Charging Rate', value: '25W wired charging' },
      { label: 'USB Version', value: "Not listed — check the manufacturer's page" },
      { label: 'Ingress Rating', value: 'IP48 sealed chassis' },
      { label: 'Video Output', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Wired 25W charging enters through the bottom-edge USB-C connector.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'fold7-frame',
    deviceId: 'galaxy-z-fold7',
    name: 'Frame',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'fold7-frame',
    shortRole: 'IP48-rated structural frame contributing to 215g total weight',
    functionDesc:
      'Supports both display halves, the 200MP camera housing, and the 4400 mAh battery inside an IP48-rated 215g chassis.',
    specs: [
      { label: 'Weight', value: '215g' },
      { label: 'Water & Dust Protection', value: 'IP48' },
      { label: 'Frame Material', value: "Not listed — check the manufacturer's page" },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The Samsung Galaxy Z Fold7 achieves a 215g total weight alongside IP48 dust and water resistance.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // NINTENDO SWITCH 2 (switch-2 — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'sw2-display',
    deviceId: 'switch-2',
    name: 'Display',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'sw2-display',
    shortRole: '7.9-inch 1080p LCD display at 120Hz with HDR',
    functionDesc:
      'Renders handheld gameplay on a 7.9-inch 1080p LCD screen supporting 120Hz refresh rates and HDR.',
    specs: [
      { label: 'Panel', value: '7.9-inch 1080p LCD' },
      { label: 'Refresh Rate & HDR', value: '120Hz with HDR' },
      { label: 'Brightness', value: "Not listed — check the manufacturer's page" },
      { label: 'Cover Glass', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Nintendo Switch 2 steps up handheld play to a 7.9-inch 1080p LCD screen with 120Hz and HDR.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sw2-joycon-left',
    deviceId: 'switch-2',
    name: 'Joy-Con 2 Left',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'sw2-joycon-left',
    shortRole: 'Magnetic left Joy-Con 2 controller',
    functionDesc:
      'Snaps magnetically onto the left edge of the Nintendo Switch 2 tablet or operates wirelessly for detached play.',
    specs: [
      { label: 'Attachment', value: 'Magnetic Joy-Con 2 connector' },
      { label: 'Controller Battery', value: "Not listed — check the manufacturer's page" },
      { label: 'Wireless Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Joy-Con 2 controllers attach magnetically to the sides of the Nintendo Switch 2.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sw2-joycon-right',
    deviceId: 'switch-2',
    name: 'Joy-Con 2 Right',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'sw2-joycon-right',
    shortRole: 'Magnetic right Joy-Con 2 controller',
    functionDesc:
      'Snaps magnetically onto the right side of the console with thumbstick, face buttons, and trigger inputs.',
    specs: [
      { label: 'Attachment', value: 'Magnetic Joy-Con 2 connector' },
      { label: 'Controller Battery', value: "Not listed — check the manufacturer's page" },
      { label: 'Sensors', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Like the left unit, the right Joy-Con 2 latches magnetically onto the Switch 2 rail.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sw2-main-board',
    deviceId: 'switch-2',
    name: 'Main Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'sw2-main-board',
    shortRole: 'Custom Nvidia processor with 256GB internal storage',
    functionDesc:
      'Main system PCB pairing a custom Nvidia processor with 256GB of internal storage to power 120Hz handheld and 4K docked gaming.',
    specs: [
      { label: 'Processor', value: 'Custom Nvidia processor' },
      { label: 'Internal Storage', value: '256GB internal storage' },
      { label: 'RAM Capacity', value: "Not listed — check the manufacturer's page" },
      { label: 'Wi-Fi / Bluetooth', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Nintendo Switch 2 runs on a custom Nvidia processor paired with 256GB of internal storage.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sw2-battery',
    deviceId: 'switch-2',
    name: 'Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'sw2-battery',
    shortRole: 'Internal battery delivering 2 to 6.5 hours of battery life',
    functionDesc:
      'Powers untethered handheld sessions for 2 to 6.5 hours depending on game load before recharging over USB-C.',
    specs: [
      { label: 'Battery Life', value: '2 to 6.5 hours' },
      { label: 'Capacity (mAh)', value: "Not listed — check the manufacturer's page" },
      { label: 'Charge Time', value: "Not listed — check the manufacturer's page" },
      { label: 'Voltage', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Handheld playtime on Nintendo Switch 2 is rated between 2 and 6.5 hours per charge.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sw2-dock',
    deviceId: 'switch-2',
    name: 'Dock',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 5,
    isAccessory: true,
    linked3DPartId: 'sw2-dock',
    shortRole: 'Included dock enabling 4K output to a TV or monitor',
    functionDesc:
      'Holds the Nintendo Switch 2 upright while routing video for 4K output when docked.',
    specs: [
      { label: 'TV Output', value: '4K output when docked' },
      { label: 'Status', value: 'Console dock' },
      { label: 'Ports & Cooling', value: "Not listed — check the manufacturer's page" },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Dropping the Nintendo Switch 2 into its dock unlocks 4K output on supported televisions.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sw2-usbc-port',
    deviceId: 'switch-2',
    name: 'USB-C Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'sw2-usbc-port',
    shortRole: 'USB-C charging, dock, and accessory port',
    functionDesc:
      'Handles charging power, dock video routing for 4K TV output, and USB-C accessories.',
    specs: [
      { label: 'Connector', value: 'USB-C' },
      { label: 'Docked Video', value: 'Supports 4K output when docked' },
      { label: 'Charging Wattage', value: "Not listed — check the manufacturer's page" },
      { label: 'USB Data Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'USB-C handles power delivery and docked 4K display connections on the Nintendo Switch 2.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sw2-speakers',
    deviceId: 'switch-2',
    name: 'Speakers',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'sw2-speakers',
    shortRole: 'Built-in stereo handheld speaker pair',
    functionDesc:
      'Outputs game sound and voice cues directly from the lower front channels during handheld play.',
    specs: [
      { label: 'Configuration', value: 'Built-in stereo handheld speakers' },
      { label: 'Output Power', value: "Not listed — check the manufacturer's page" },
      { label: 'Audio Technologies', value: "Not listed — check the manufacturer's page" },
      { label: 'Impedance', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Left and right speaker chambers flank the bottom bezel below the 7.9-inch screen.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sw2-kickstand',
    deviceId: 'switch-2',
    name: 'Kickstand',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'sw2-kickstand',
    shortRole: 'Rear folding kickstand for tabletop play',
    functionDesc:
      'Folds out from the back housing to prop up the 7.9-inch 1080p display with the Joy-Con 2 controllers detached.',
    specs: [
      { label: 'Position', value: 'Rear housing' },
      { label: 'Use Case', value: 'Tabletop viewing angle support' },
      { label: 'Angle Range', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Detaching both magnetic Joy-Con 2 controllers turns the rear kickstand into a tabletop monitor stand.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sw2-game-card-slot',
    deviceId: 'switch-2',
    name: 'Game Card Slot',
    category: 'Storage',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'sw2-game-card-slot',
    shortRole: 'Game card reader paired with microSD Express expansion slot',
    functionDesc:
      'Reads physical game cards alongside a microSD Express slot that expands upon the 256GB internal storage.',
    specs: [
      { label: 'Card Expansion', value: 'microSD Express slot' },
      { label: 'Internal Storage', value: '256GB internal storage' },
      { label: 'Game Media', value: 'Physical game card slot' },
      { label: 'Max Card Size', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Storage on Nintendo Switch 2 expands beyond 256GB internal memory via a microSD Express slot.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // META QUEST 3S (quest-3s — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'q3s-left-lens',
    deviceId: 'quest-3s',
    name: 'Left Display Lens',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'q3s-left-lens',
    shortRole: 'Left optical lens over a 1832×1920 LCD display',
    functionDesc:
      'Focuses the left-eye 1832x1920 LCD display cleanly for stereoscopic virtual and mixed reality viewing.',
    specs: [
      { label: 'Per-Eye Display', value: '1832×1920 per eye LCD display' },
      { label: 'Lens Type', value: "Not listed — check the manufacturer's page" },
      { label: 'Refresh Rate', value: "Not listed — check the manufacturer's page" },
      { label: 'Field of View', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Each eye behind the Meta Quest 3S optics views an 1832x1920 LCD display.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'q3s-right-lens',
    deviceId: 'quest-3s',
    name: 'Right Display Lens',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'q3s-right-lens',
    shortRole: 'Right optical lens over a 1832×1920 LCD display',
    functionDesc:
      'Focuses the right-eye 1832x1920 LCD display to align stereoscopic depth with the left optical assembly.',
    specs: [
      { label: 'Per-Eye Display', value: '1832×1920 per eye LCD display' },
      { label: 'Lens Type', value: "Not listed — check the manufacturer's page" },
      { label: 'IPD Range', value: "Not listed — check the manufacturer's page" },
      { label: 'Field of View', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Together the two LCD assemblies render 1832x1920 pixels per eye inside Meta Quest 3S.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'q3s-board',
    deviceId: 'quest-3s',
    name: 'Snapdragon XR2 Gen 2 Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'q3s-board',
    shortRole: 'Snapdragon XR2 Gen 2 processor with 128GB / 256GB storage',
    functionDesc:
      'Standalone compute board running VR applications, controller tracking, and passthrough processing on Snapdragon XR2 Gen 2.',
    specs: [
      { label: 'Chip', value: 'Snapdragon XR2 Gen 2' },
      { label: 'Storage Options', value: '128GB / 256GB' },
      { label: 'RAM Capacity', value: "Not listed — check the manufacturer's page" },
      { label: 'Wireless Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Meta Quest 3S runs standalone VR apps on the Snapdragon XR2 Gen 2 chip with 128GB or 256GB storage.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'q3s-battery',
    deviceId: 'quest-3s',
    name: 'Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'q3s-battery',
    shortRole: 'Internal headset battery rated for about 2.5 hours',
    functionDesc:
      'Powers the Snapdragon XR2 Gen 2 board, dual LCD displays, and tracking cameras for about 2.5 hours untethered.',
    specs: [
      { label: 'Battery Life', value: 'About 2.5 hours' },
      { label: 'Capacity (mAh / Wh)', value: "Not listed — check the manufacturer's page" },
      { label: 'Charge Time', value: "Not listed — check the manufacturer's page" },
      { label: 'Chemistry', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Meta rates the Quest 3S headset battery at about 2.5 hours of standalone use per charge.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'q3s-controller-left',
    deviceId: 'quest-3s',
    name: 'Touch Plus Left Controller',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 4,
    isAccessory: true,
    linked3DPartId: 'q3s-controller-left',
    shortRole: 'Left Touch Plus hand controller',
    functionDesc:
      'Tracks left-hand movement in 3D space with thumbstick, face buttons, and grip trigger inputs.',
    specs: [
      { label: 'Controller Model', value: 'Touch Plus controller' },
      { label: 'Power Source', value: "Not listed — check the manufacturer's page" },
      { label: 'Haptics Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Meta Quest 3S ships with ring-free Touch Plus controllers for left and right hands.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'q3s-controller-right',
    deviceId: 'quest-3s',
    name: 'Touch Plus Right Controller',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 5,
    isAccessory: true,
    linked3DPartId: 'q3s-controller-right',
    shortRole: 'Right Touch Plus hand controller',
    functionDesc:
      'Tracks right-hand orientation and actions for spatial navigation and interactive VR gameplay.',
    specs: [
      { label: 'Controller Model', value: 'Touch Plus controller' },
      { label: 'Power Source', value: "Not listed — check the manufacturer's page" },
      { label: 'Haptics Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Touch Plus controllers track hand orientation directly via the headset sensors.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'q3s-head-strap',
    deviceId: 'quest-3s',
    name: 'Head Strap',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'q3s-head-strap',
    shortRole: 'Adjustable wrap-around headset strap and front visor housing',
    functionDesc:
      'Secures the Meta Quest 3S visor comfortably over the eyes and distributes weight around the head.',
    specs: [
      { label: 'Fit System', value: 'Adjustable head strap' },
      { label: 'Total Headset Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Strap Material', value: "Not listed — check the manufacturer's page" },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The soft wrap-around strap balances the standalone optics and battery visor during active play.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'q3s-tracking-cameras',
    deviceId: 'quest-3s',
    name: 'Front Tracking Cameras',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'q3s-tracking-cameras',
    shortRole: 'Front sensor clusters for inside-out tracking and passthrough',
    functionDesc:
      'Dual triangular front sensor arrays map room boundaries, hand positions, and external environment views.',
    specs: [
      { label: 'Sensor Layout', value: 'Front tracking camera clusters' },
      { label: 'Resolution', value: "Not listed — check the manufacturer's page" },
      { label: 'Frame Rate', value: "Not listed — check the manufacturer's page" },
      { label: 'Depth Sensor Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Two triangular sensor pods on the front face track your headset and Touch Plus controllers without external base stations.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'q3s-speaker',
    deviceId: 'quest-3s',
    name: 'Speaker',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'q3s-speaker',
    shortRole: 'Integrated spatial audio side speakers in strap arms',
    functionDesc:
      'Projects spatial game sound toward the ears directly from the rigid side strap arms without blocking room awareness.',
    specs: [
      { label: 'Audio Output', value: 'Integrated strap-arm speakers' },
      { label: 'Driver Size', value: "Not listed — check the manufacturer's page" },
      { label: 'Frequency Response', value: "Not listed — check the manufacturer's page" },
      { label: 'Headphone Jack', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Open-ear drivers in the strap arms deliver spatial audio without sealing your ears in bulky headphones.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'q3s-usbc-port',
    deviceId: 'quest-3s',
    name: 'USB-C Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'q3s-usbc-port',
    shortRole: 'Side USB-C charging and wired data port',
    functionDesc:
      'Recharges the internal 2.5-hour headset battery and supports wired computer connections via USB-C.',
    specs: [
      { label: 'Connector', value: 'USB-C port' },
      { label: 'Charging Wattage', value: "Not listed — check the manufacturer's page" },
      { label: 'USB Data Rate', value: "Not listed — check the manufacturer's page" },
      { label: 'Audio Over USB-C', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'A single side-mounted USB-C port handles both battery recharging and wired PC VR data links.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // GOPRO HERO13 BLACK (gopro-hero13 — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'gp13-sensor',
    deviceId: 'gopro-hero13',
    name: 'Image Sensor 27MP',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'gp13-sensor',
    shortRole: '27MP sensor capturing 5.3K60 and 4K120 10-bit video',
    functionDesc:
      'Records 27MP stills plus 5.3K60 and 4K120 video in 10-bit colour with HyperSmooth 6.0 stabilisation.',
    specs: [
      { label: 'Sensor', value: '27MP sensor' },
      { label: 'Video Modes', value: '5.3K60 and 4K120 video' },
      { label: 'Colour & Stabilisation', value: '10-bit colour · HyperSmooth 6.0 stabilisation' },
      { label: 'Physical Sensor Size', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The 27MP sensor inside GoPro HERO13 Black captures 5.3K60 and 4K120 video in 10-bit colour.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'gp13-lens',
    deviceId: 'gopro-hero13',
    name: 'Lens',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'gp13-lens',
    shortRole: 'Removable lens assembly supporting HB-series lens mods',
    functionDesc:
      'Protects the optical path inside a rugged square bezel compatible with interchangeable HB-series lens mods.',
    specs: [
      { label: 'Lens Compatibility', value: 'HB-series lens mods' },
      { label: 'Aperture', value: "Not listed — check the manufacturer's page" },
      { label: 'Focal Length', value: "Not listed — check the manufacturer's page" },
      { label: 'Coating', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'GoPro HERO13 Black accepts snap-on HB-series lens mods over its front lens mount.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'gp13-front-display',
    deviceId: 'gopro-hero13',
    name: 'Front Display',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'gp13-front-display',
    shortRole: 'Compact front status and framing display next to the lens',
    functionDesc:
      'Shows live framing preview and recording status indicators while facing the camera subject.',
    specs: [
      { label: 'Location', value: 'Front face beside lens' },
      { label: 'Diagonal Size', value: "Not listed — check the manufacturer's page" },
      { label: 'Resolution', value: "Not listed — check the manufacturer's page" },
      { label: 'Panel Type', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Mounted beside the main lens, the front screen lets vloggers and action riders check framing on the move.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'gp13-rear-touchscreen',
    deviceId: 'gopro-hero13',
    name: 'Rear Touchscreen',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'gp13-rear-touchscreen',
    shortRole: 'Rear touchscreen for framing 5.3K60 / 4K120 shots and menus',
    functionDesc:
      'Full-rear touch monitor used to switch 5.3K60, 4K120, 10-bit colour, and HyperSmooth 6.0 settings and review clips.',
    specs: [
      { label: 'Controls', value: 'Touch interface for video modes and playback' },
      { label: 'Diagonal Size', value: "Not listed — check the manufacturer's page" },
      { label: 'Resolution', value: "Not listed — check the manufacturer's page" },
      { label: 'Brightness', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The rear touchscreen provides quick taps to toggle 10-bit colour and HyperSmooth 6.0 stabilisation.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'gp13-battery',
    deviceId: 'gopro-hero13',
    name: 'Enduro Battery 1900 mAh',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'gp13-battery',
    shortRole: 'Removable 1900 mAh Enduro battery pack',
    functionDesc:
      'Supplies power from a removable 1900 mAh Enduro battery pack slotted into the sealed camera compartment.',
    specs: [
      { label: 'Battery Capacity', value: '1900 mAh Enduro battery' },
      { label: 'Voltage', value: "Not listed — check the manufacturer's page" },
      { label: 'Run Time', value: "Not listed — check the manufacturer's page" },
      { label: 'Charge Time', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'HERO13 Black uses a 1900 mAh Enduro battery tucked behind its side battery door.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'gp13-processor',
    deviceId: 'gopro-hero13',
    name: 'Processor Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'gp13-processor',
    shortRole: 'Main image-processing PCB running HyperSmooth 6.0 and 10-bit encoding',
    functionDesc:
      'Processes 27MP sensor output, 5.3K60 and 4K120 video encoding, 10-bit colour pipelines, and HyperSmooth 6.0 stabilisation.',
    specs: [
      { label: 'Video Encoding', value: '5.3K60 and 4K120 in 10-bit colour' },
      { label: 'Stabilisation Engine', value: 'HyperSmooth 6.0 stabilisation' },
      { label: 'SoC Name', value: "Not listed — check the manufacturer's page" },
      { label: 'Wi-Fi / Bluetooth', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Every frame of 5.3K60 10-bit video is stabilised in real time by HyperSmooth 6.0 on this board.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'gp13-sd-slot',
    deviceId: 'gopro-hero13',
    name: 'Memory Card Slot',
    category: 'Storage',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'gp13-sd-slot',
    shortRole: 'Internal removable storage card slot inside battery bay',
    functionDesc:
      'Stores captured 27MP stills and high-bitrate 5.3K60 / 4K120 video files inside the waterproof bay.',
    specs: [
      { label: 'Location', value: 'Sealed inside battery compartment' },
      { label: 'Supported Card Types', value: "Not listed — check the manufacturer's page" },
      { label: 'Max Capacity', value: "Not listed — check the manufacturer's page" },
      { label: 'Internal Built-in Storage', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Sitting alongside the 1900 mAh Enduro battery, the memory card stays protected behind the 10-metre waterproof door.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'gp13-usbc-port',
    deviceId: 'gopro-hero13',
    name: 'USB-C Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'gp13-usbc-port',
    shortRole: 'USB-C port behind waterproof side door',
    functionDesc:
      'Charges the 1900 mAh Enduro battery and offloads 5.3K60 / 4K120 footage over USB-C.',
    specs: [
      { label: 'Connector', value: 'USB-C port' },
      { label: 'Data Transfer Speed', value: "Not listed — check the manufacturer's page" },
      { label: 'Charging Input', value: "Not listed — check the manufacturer's page" },
      { label: 'Door Sealing', value: 'Waterproof to 10 metres when closed' },
    ],
    funFact:
      'The side USB-C connector sits right beside the Enduro battery inside the gasketed door.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'gp13-mounting-fingers',
    deviceId: 'gopro-hero13',
    name: 'Mounting Fingers',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'gp13-mounting-fingers',
    shortRole: 'Built-in folding mounting fingers at the bottom base',
    functionDesc:
      'Fold flush into the camera base or flip down to attach helmets, handlebars, and grips without an outer cage.',
    specs: [
      { label: 'Mount Style', value: 'Integrated folding base fingers' },
      { label: 'Alloy Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Torque Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Magnetic Accessory Support', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Flip-out bottom mounting fingers lock the camera onto action mounts while folding flat when not needed.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'gp13-waterproof-seal',
    deviceId: 'gopro-hero13',
    name: 'Waterproof Housing Seal',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'gp13-waterproof-seal',
    shortRole: 'Rugged chassis rated waterproof to 10 metres without a case',
    functionDesc:
      'Encapsulates the processor, lens mount, and 1900 mAh battery door with perimeter gaskets waterproof down to 10 metres.',
    specs: [
      { label: 'Waterproofing', value: 'Waterproof to 10 metres' },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Body Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'GoPro HERO13 Black is built waterproof to 10 metres straight out of the box.',
    materials: "Not listed — check the manufacturer's page",
  },
  // =========================================================================
  // DYSON V15 DETECT (dyson-v15 — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'v15-motor',
    deviceId: 'dyson-v15',
    name: 'Hyperdymium Motor',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'v15-motor',
    shortRole: 'Hyperdymium digital motor spinning up to 125,000 rpm for 230 AW suction',
    functionDesc:
      'Drives cyclonic vacuum airflow inside the Dyson V15 Detect at up to 125,000 rpm, generating up to 230 air watts of suction.',
    specs: [
      { label: 'Motor Speed', value: 'Hyperdymium motor up to 125,000 rpm' },
      { label: 'Suction Power', value: 'Up to 230 air watts suction' },
      { label: 'Run Time', value: 'Up to 60 minutes run time' },
      { label: 'Weight & Dimensions', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Dyson V15 Detect spins its Hyperdymium motor up to 125,000 rpm to deliver up to 230 air watts of suction.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'v15-laser',
    deviceId: 'dyson-v15',
    name: 'Laser Dust Detection',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'v15-laser',
    shortRole: 'Floor-level laser illumination system highlighting hidden dust',
    functionDesc:
      'Projects laser light from the cleaner head side module across hard floors so fine dust particles stand out cleanly.',
    specs: [
      { label: 'Feature', value: 'Laser dust detection' },
      { label: 'Wavelength & Class', value: "Not listed — check the manufacturer's page" },
      { label: 'Mount Position', value: 'Cleaner head optical housing' },
      { label: 'Lens Coating', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Laser dust detection mounted right inside the cleaner head reveals microscopic floor dust.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'v15-lcd',
    deviceId: 'dyson-v15',
    name: 'LCD Screen',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'v15-lcd',
    shortRole: 'Rear LCD screen showing power mode and remaining run time',
    functionDesc:
      'Integrated rear circular LCD screen displaying live run-time countdown and performance status.',
    specs: [
      { label: 'Display Type', value: 'LCD screen' },
      { label: 'Max Run Time Readout', value: 'Up to 60 minutes run time' },
      { label: 'Resolution', value: "Not listed — check the manufacturer's page" },
      { label: 'Screen Size', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The rear-facing LCD screen sits directly behind the cyclone assembly for instant power and runtime feedback.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'v15-battery',
    deviceId: 'dyson-v15',
    name: 'Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'v15-battery',
    shortRole: 'Click-in rechargeable battery offering up to 60 minutes run time',
    functionDesc:
      'Supplies cordless power at the base of the pistol grip for up to 60 minutes of cleaning run time.',
    specs: [
      { label: 'Run Time', value: 'Up to 60 minutes run time' },
      { label: 'Capacity (mAh / Wh)', value: "Not listed — check the manufacturer's page" },
      { label: 'Charge Time', value: "Not listed — check the manufacturer's page" },
      { label: 'Voltage', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'A full charge powers the Dyson V15 Detect for up to 60 minutes of cordless cleaning.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'v15-bin',
    deviceId: 'dyson-v15',
    name: 'Dust Bin 0.77L',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'v15-bin',
    shortRole: 'Clear 0.77-litre collection bin with cyclonic separation housing',
    functionDesc:
      'Collects separated dirt and debris inside a 0.77-litre transparent canister positioned directly ahead of the handle.',
    specs: [
      { label: 'Bin Volume', value: '0.77-litre bin' },
      { label: 'Separation System', value: 'Multi-cyclone canister assembly' },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Emptying Mechanism Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The transparent Dyson V15 Detect bin holds up to 0.77 litres of dust and debris.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'v15-cleaner-head',
    deviceId: 'dyson-v15',
    name: 'Cleaner Head',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'v15-cleaner-head',
    shortRole: 'Motorised floor cleaner head housing the laser dust detector',
    functionDesc:
      'Sweeps floor surfaces and funnels debris up through the wand while housing the integrated laser dust detection optics.',
    specs: [
      { label: 'Integrated Feature', value: 'Laser dust detection' },
      { label: 'Suction Input', value: 'Up to 230 air watts suction' },
      { label: 'Width', value: "Not listed — check the manufacturer's page" },
      { label: 'Brush Bar Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Mounted at the base of the wand, the cleaner head couples floor agitation directly with laser dust detection.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'v15-wand',
    deviceId: 'dyson-v15',
    name: 'Wand',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'v15-wand',
    shortRole: 'Quick-release extension tube linking cleaner head to dust bin',
    functionDesc:
      'Routes suction airflow up to 230 air watts and low-voltage power from the handle down to the cleaner head.',
    specs: [
      { label: 'Airflow Capacity', value: 'Up to 230 air watts suction path' },
      { label: 'Length', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Quick-release latches allow the wand to detach cleanly for handheld vacuuming or docking.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'v15-filter',
    deviceId: 'dyson-v15',
    name: 'Filter',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'v15-filter',
    shortRole: 'Rear washable exhaust filter unit wrapping the Hyperdymium motor',
    functionDesc:
      'Captures fine particles from exhaust air exiting the rear of the 125,000 rpm Hyperdymium motor chamber.',
    specs: [
      { label: 'Position', value: 'Rear motor exhaust housing' },
      { label: 'Filtration Percentage', value: "Not listed — check the manufacturer's page" },
      { label: 'Minimum Particle Size', value: "Not listed — check the manufacturer's page" },
      { label: 'Replacement Interval', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Twisting off the rear filter sleeve exposes the outer exhaust path around the LCD screen.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'v15-trigger',
    deviceId: 'dyson-v15',
    name: 'Trigger',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'v15-trigger',
    shortRole: 'Grip-mounted power trigger engaging suction on demand',
    functionDesc:
      'Fires the Hyperdymium motor when squeezed on the handle so battery energy is conserved between passes for up to 60 minutes run time.',
    specs: [
      { label: 'Control Action', value: 'On-demand pistol-grip power trigger' },
      { label: 'Battery Conservation', value: 'Supports up to 60 minutes run time' },
      { label: 'Switch Type', value: "Not listed — check the manufacturer's page" },
      { label: 'Actuation Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Releasing the red grip trigger cuts motor draw immediately to help reach up to 60 minutes run time.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'v15-charging-dock',
    deviceId: 'dyson-v15',
    name: 'Charging Dock',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 9,
    isAccessory: true,
    linked3DPartId: 'v15-charging-dock',
    shortRole: 'Wall-style storage and battery charging dock accessory',
    functionDesc:
      'Holds the Dyson V15 Detect upright between cleaning sessions while replenishing the removable battery pack.',
    specs: [
      { label: 'Role', value: 'Storage and battery charging dock' },
      { label: 'Charge Time', value: "Not listed — check the manufacturer's page" },
      { label: 'Input Voltage', value: "Not listed — check the manufacturer's page" },
      { label: 'Cord Length', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Sliding the vacuum handle into its dock automatically mates the power contacts for the next clean.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // SEGWAY NINEBOT MAX G2 (ninebot-max-g2 — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'nb2-motor',
    deviceId: 'ninebot-max-g2',
    name: 'Motor',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'nb2-motor',
    shortRole: 'Rear hub motor rated at 1000W peak power for 25 km/h top speed',
    functionDesc:
      'Direct-drive electric hub motor delivering 1000W peak power to propel the scooter up to a 25 km/h top speed.',
    specs: [
      { label: 'Peak Power', value: '1000W motor (peak power)' },
      { label: 'Top Speed', value: '25 km/h' },
      { label: 'Continuous Wattage', value: "Not listed — check the manufacturer's page" },
      { label: 'Torque', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Segway Ninebot Max G2 packs a 1000W peak-power electric motor inside its rear wheel hub.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'nb2-battery',
    deviceId: 'ninebot-max-g2',
    name: 'Battery 551Wh',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'nb2-battery',
    shortRole: '551Wh under-deck battery providing up to 35 km range',
    functionDesc:
      'High-capacity 551Wh battery module mounted inside the sealed lower deck for up to 35 km riding range.',
    specs: [
      { label: 'Capacity', value: '551Wh battery' },
      { label: 'Maximum Range', value: 'Up to 35 km range' },
      { label: 'Water Protection', value: 'IPX5 water resistance chassis' },
      { label: 'Charge Time', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The 551Wh battery pack under the Ninebot Max G2 deck supports up to 35 km of range per charge.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'nb2-front-wheel',
    deviceId: 'ninebot-max-g2',
    name: 'Front Wheel',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'nb2-front-wheel',
    shortRole: '10-inch self-healing front tyre and steering fork wheel',
    functionDesc:
      'Carries steering loads on a 10-inch self-healing tyre built to resist urban punctures.',
    specs: [
      { label: 'Tyre Type', value: '10-inch self-healing tyre' },
      { label: 'Wheel Size', value: '10 inches' },
      { label: 'Tyre Pressure', value: "Not listed — check the manufacturer's page" },
      { label: 'Rim Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Ninebot Max G2 rolls on 10-inch self-healing tyres designed to help seal small punctures on the road.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'nb2-rear-wheel',
    deviceId: 'ninebot-max-g2',
    name: 'Rear Wheel',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'nb2-rear-wheel',
    shortRole: '10-inch self-healing rear drive tyre housing the hub motor',
    functionDesc:
      'Transfers 1000W peak motor torque to the pavement through a 10-inch self-healing tyre.',
    specs: [
      { label: 'Tyre Type', value: '10-inch self-healing tyre' },
      { label: 'Drive', value: '1000W motor (peak power) rear hub' },
      { label: 'Max Top Speed', value: '25 km/h' },
      { label: 'Suspension Travel', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Wrapping the rear drive hub in a 10-inch self-healing tyre keeps traction steady up to 25 km/h.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'nb2-handlebar-display',
    deviceId: 'ninebot-max-g2',
    name: 'Handlebar and Display',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'nb2-handlebar-display',
    shortRole: 'Cockpit bar with digital speed readout and Apple Find My support',
    functionDesc:
      'Integrates steering grips, throttle control, speed display, and Apple Find My tracking hardware.',
    specs: [
      { label: 'Tracking Support', value: 'Apple Find My support' },
      { label: 'Top Speed Displayed', value: 'Up to 25 km/h' },
      { label: 'Handlebar Width', value: "Not listed — check the manufacturer's page" },
      { label: 'Wireless Chip Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Segway Ninebot Max G2 includes Apple Find My support directly in its cockpit electronics.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'nb2-brake-lever',
    deviceId: 'ninebot-max-g2',
    name: 'Brake Lever',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'nb2-brake-lever',
    shortRole: 'Left handlebar brake lever for controlled deceleration',
    functionDesc:
      'Actuates braking deceleration when riding up to 25 km/h.',
    specs: [
      { label: 'Position', value: 'Handlebar grip mount' },
      { label: 'Brake Architecture', value: "Not listed — check the manufacturer's page" },
      { label: 'Stopping Distance', value: "Not listed — check the manufacturer's page" },
      { label: 'Regenerative Setting', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Ergonomic lever placement puts braking within easy finger reach while steering the tall stem.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'nb2-folding-mechanism',
    deviceId: 'ninebot-max-g2',
    name: 'Folding Mechanism',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'nb2-folding-mechanism',
    shortRole: 'Stem hinge latch allowing the steering column to fold onto the deck',
    functionDesc:
      'Locks the tall steering stem upright while riding and unlatches to fold the scooter flat for storage or transit.',
    specs: [
      { label: 'Mechanism', value: 'Quick-latch stem hinge' },
      { label: 'Folded Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Latch Material', value: "Not listed — check the manufacturer's page" },
      { label: 'Max Rider Weight', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Unlocking the lower stem collar lets the entire handlebar assembly fold cleanly parallel to the deck.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'nb2-deck',
    deviceId: 'ninebot-max-g2',
    name: 'Deck',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'nb2-deck',
    shortRole: 'IPX5 water-resistant chassis deck protecting the 551Wh battery',
    functionDesc:
      'Supports the rider stance while shielding the internal 551Wh battery under an IPX5 water resistance rating.',
    specs: [
      { label: 'Water Resistance', value: 'IPX5 water resistance' },
      { label: 'Battery Compartment', value: 'Houses 551Wh battery' },
      { label: 'Scooter Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Deck Length & Width', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The structural deck keeps the 551Wh battery sealed with IPX5 water resistance against wet roads.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'nb2-front-light',
    deviceId: 'ninebot-max-g2',
    name: 'Front Light',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'nb2-front-light',
    shortRole: 'Stem-mounted front LED headlight for night visibility',
    functionDesc:
      'Illuminates the path ahead at low-light speeds up to 25 km/h.',
    specs: [
      { label: 'Mount Position', value: 'Upper front stem bezel' },
      { label: 'Lumen / Watt Rating', value: "Not listed — check the manufacturer's page" },
      { label: 'Beam Distance', value: "Not listed — check the manufacturer's page" },
      { label: 'Water Rating', value: 'IPX5 sealed scooter body' },
    ],
    funFact:
      'Integrated high on the steering stem, the front headlight projects cleanly above the 10-inch wheel.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'nb2-rear-light',
    deviceId: 'ninebot-max-g2',
    name: 'Rear Light',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'nb2-rear-light',
    shortRole: 'Rear fender taillight signalling position and braking',
    functionDesc:
      'Provides rear visibility over the rear fender during rides and slows.',
    specs: [
      { label: 'Mount Position', value: 'Rear fender tail' },
      { label: 'LED Output', value: "Not listed — check the manufacturer's page" },
      { label: 'Brake Flash Mode', value: "Not listed — check the manufacturer's page" },
      { label: 'Water Rating', value: 'IPX5 sealed scooter body' },
    ],
    funFact:
      'Sits tucked into the rear fender directly above the 1000W peak hub motor wheel.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // KITCHENAID ARTISAN STAND MIXER 5KSM125 (kitchenaid-artisan — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'ka-motor-head',
    deviceId: 'kitchenaid-artisan',
    name: 'Motor Head',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'ka-motor-head',
    shortRole: '300W motor housing driving 59-point planetary mixing action',
    functionDesc:
      'Houses the 300W motor and planetary transmission providing 10 speeds and 59-point planetary mixing action.',
    specs: [
      { label: 'Motor Power', value: '300W motor' },
      { label: 'Speeds', value: '10 speeds' },
      { label: 'Mixing Motion', value: '59-point planetary mixing action' },
      { label: 'Housing Weight', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The 300W motor head drives 59-point planetary mixing action across 10 selectable speeds.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ka-bowl',
    deviceId: 'kitchenaid-artisan',
    name: 'Stainless Bowl 4.8L',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'ka-bowl',
    shortRole: '4.8-litre stainless-steel mixing bowl locking onto the base',
    functionDesc:
      'Holds up to 4.8 litres of dough, batter, or whipped cream directly beneath the planetary beater shaft.',
    specs: [
      { label: 'Capacity', value: '4.8-litre stainless-steel bowl' },
      { label: 'Material', value: 'Stainless steel' },
      { label: 'Dishwasher Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Flour / Dough Capacity', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'KitchenAid Artisan 5KSM125 includes a 4.8-litre stainless-steel bowl with an ergonomic handle.',
    materials: 'Stainless steel',
  },
  {
    id: 'ka-flat-beater',
    deviceId: 'kitchenaid-artisan',
    name: 'Flat Beater',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'ka-flat-beater',
    shortRole: 'Included flat beater attachment for cakes, frostings, and batters',
    functionDesc:
      'Locks onto the planetary shaft inside the 4.8-litre bowl for thorough creaming and batter mixing across 59 touchpoints.',
    specs: [
      { label: 'Status', value: 'Included standard accessory' },
      { label: 'Action', value: '59-point planetary mixing action' },
      { label: 'Coating / Finish', value: "Not listed — check the manufacturer's page" },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The included flat beater sweeps 59 points around the 4.8-litre bowl per cycle.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ka-dough-hook',
    deviceId: 'kitchenaid-artisan',
    name: 'Dough Hook',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 3,
    isAccessory: true,
    linked3DPartId: 'ka-dough-hook',
    shortRole: 'Included spiral/C-style dough hook for kneading yeast doughs',
    functionDesc:
      'Included attachment designed to knead bread and pizza dough inside the 4.8-litre stainless-steel bowl.',
    specs: [
      { label: 'Status', value: 'Included standard accessory' },
      { label: 'Drive', value: '300W motor · 10 speeds' },
      { label: 'Material / Coating', value: "Not listed — check the manufacturer's page" },
      { label: 'Max Dough Mass', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Included alongside the beater and whisk, the dough hook hooks directly onto the bayonet shaft.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ka-wire-whisk',
    deviceId: 'kitchenaid-artisan',
    name: 'Wire Whisk',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 4,
    isAccessory: true,
    linked3DPartId: 'ka-wire-whisk',
    shortRole: 'Included multi-wire whisk for whipping cream and egg whites',
    functionDesc:
      'Multi-tine wire whisk included with the 5KSM125 to whip air rapidly at higher speeds up to level 10.',
    specs: [
      { label: 'Status', value: 'Included standard accessory' },
      { label: 'Compatible Speeds', value: '10-speed drive range' },
      { label: 'Wire Material', value: "Not listed — check the manufacturer's page" },
      { label: 'Hub Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Spun through the 59-point planetary orbit at high speed, the wire whisk rapidly incorporates air.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ka-speed-lever',
    deviceId: 'kitchenaid-artisan',
    name: 'Speed Lever',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'ka-speed-lever',
    shortRole: 'Side speed control lever offering 10 mechanical speeds',
    functionDesc:
      'Slides cleanly along the left side of the motor head to select any of 10 speeds for folding, mixing, kneading, or whipping.',
    specs: [
      { label: 'Speed Range', value: '10 speeds' },
      { label: 'Mount Side', value: 'Side of Motor Head' },
      { label: 'RPM Min / Max', value: "Not listed — check the manufacturer's page" },
      { label: 'Lever Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'A single tactile lever selects from 10 calibrated speeds on the 300W Artisan motor.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ka-hub-cover',
    deviceId: 'kitchenaid-artisan',
    name: 'Hub Cover',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'ka-hub-cover',
    shortRole: 'Front power hub cap covering the accessory drive port',
    functionDesc:
      'Seals the front nose drive hub when unattached and flips/removes to drive optional KitchenAid hub attachments.',
    specs: [
      { label: 'Location', value: 'Front nose of Motor Head' },
      { label: 'Motor Drive', value: '300W motor' },
      { label: 'Mounting Type', value: "Not listed — check the manufacturer's page" },
      { label: 'Included Hub Attachments', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Behind the front hub cover sits a geared socket driven directly by the 300W internal motor.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ka-tilt-mechanism',
    deviceId: 'kitchenaid-artisan',
    name: 'Tilt-Head Mechanism',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'ka-tilt-mechanism',
    shortRole: 'Tilt-head hinge and lock lever on the 5KSM125 neck',
    functionDesc:
      'Unlocks and tilts the entire 300W motor head backward to clear the 4.8-litre bowl for tool swaps and scraping.',
    specs: [
      { label: 'Design', value: 'Tilt-head mechanism (5KSM125)' },
      { label: 'Lock Control', value: 'Neck tilt lock lever' },
      { label: 'Tilt Angle', value: "Not listed — check the manufacturer's page" },
      { label: 'Hinge Pin Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Model 5KSM125 is a tilt-head stand mixer, letting the upper motor head swing cleanly out of the bowl.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ka-power-cord',
    deviceId: 'kitchenaid-artisan',
    name: 'Power Cord',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'ka-power-cord',
    shortRole: 'Rear AC mains power cord feeding the 300W motor',
    functionDesc:
      'Delivers mains power through the rear base collar to run the 300W drive motor.',
    specs: [
      { label: 'Motor Load', value: '300W motor' },
      { label: 'Cord Length', value: "Not listed — check the manufacturer's page" },
      { label: 'Voltage / Frequency', value: "Not listed — check the manufacturer's page" },
      { label: 'Plug Type', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'A reinforced rear strain relief feeds mains power up through the pedestal to the 10-speed motor head.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ka-base',
    deviceId: 'kitchenaid-artisan',
    name: 'Base',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'ka-base',
    shortRole: 'Weighted pedestal base anchoring the 4.8-litre bowl',
    functionDesc:
      'Anchors the tilt-head neck and twists to lock the 4.8-litre stainless-steel bowl securely beneath the beater.',
    specs: [
      { label: 'Bowl Mount', value: 'Twist-lock plate for 4.8L stainless-steel bowl' },
      { label: 'Total Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Total Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Foot Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The heavy contoured base keeps the 300W mixer steady even when kneading dense bread dough.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // DYSON SUPERSONIC HAIR DRYER (dyson-supersonic — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'sup-v9-motor',
    deviceId: 'dyson-supersonic',
    name: 'V9 Digital Motor',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'sup-v9-motor',
    shortRole: 'Dyson V9 digital motor spinning up to 110,000 rpm inside the handle',
    functionDesc:
      'Compact high-speed V9 digital motor placed inside the handle rather than the head to balance ergonomics.',
    specs: [
      { label: 'Motor', value: 'V9 digital motor up to 110,000 rpm' },
      { label: 'Rated Power', value: '1600W total dryer rating' },
      { label: 'Impeller Blade Count', value: "Not listed — check the manufacturer's page" },
      { label: 'Motor Diameter', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Mounting the V9 digital motor (up to 110,000 rpm) in the handle balances the weight right in your grip.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sup-heating-element',
    deviceId: 'dyson-supersonic',
    name: 'Heating Element',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'sup-heating-element',
    shortRole: '1600W annular heating coil wrapping the hollow barrel path',
    functionDesc:
      'Heats high-velocity airflow up to 1600W while regulated continuously by intelligent heat control.',
    specs: [
      { label: 'Power Rating', value: '1600W' },
      { label: 'Thermal Regulation', value: 'Intelligent heat control' },
      { label: 'Max Temperature', value: "Not listed — check the manufacturer's page" },
      { label: 'Wire Alloy', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Rated at 1600W, the ring-shaped heating element sits inside the barrel nozzle ring under intelligent heat control.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sup-airflow-fan',
    deviceId: 'dyson-supersonic',
    name: 'Airflow Fan',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'sup-airflow-fan',
    shortRole: 'High-speed impeller accelerating air up the handle channel',
    functionDesc:
      'Spun directly by the 110,000 rpm V9 digital motor to push pressurised air upward into the hollow ring head.',
    specs: [
      { label: 'Driven By', value: 'V9 digital motor up to 110,000 rpm' },
      { label: 'Airflow Volume (l/s)', value: "Not listed — check the manufacturer's page" },
      { label: 'Sound Pressure (dBA)', value: "Not listed — check the manufacturer's page" },
      { label: 'Impeller Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Air enters through the handle base and accelerates upward past the 110,000 rpm V9 impeller toward the nozzle.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sup-attachments',
    deviceId: 'dyson-supersonic',
    name: 'Magnetic Attachments',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 3,
    isAccessory: true,
    linked3DPartId: 'sup-attachments',
    shortRole: '5 magnetic styling attachments snapping onto the front nozzle',
    functionDesc:
      'Set of 5 magnetic styling attachments that click directly onto the front magnetic ring for targeted or diffused styling.',
    specs: [
      { label: 'Included Set', value: '5 magnetic styling attachments' },
      { label: 'Mounting Mechanism', value: 'Magnetic front ring interface' },
      { label: 'Individual Nozzle Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Weight', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Five magnetic styling attachments rotate and snap cleanly onto the Supersonic front face.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sup-heat-board',
    deviceId: 'dyson-supersonic',
    name: 'Heat Control Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'sup-heat-board',
    shortRole: 'Control PCB executing intelligent heat control for the 1600W element',
    functionDesc:
      'Reads temperature feedback and adjusts power to the 1600W heater to deliver intelligent heat control.',
    specs: [
      { label: 'Feature', value: 'Intelligent heat control' },
      { label: 'Managed Load', value: '1600W heater + V9 digital motor' },
      { label: 'Sampling Rate', value: "Not listed — check the manufacturer's page" },
      { label: 'MCU Model', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Intelligent heat control regulates air temperature so styling heat stays controlled at 1600W.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sup-power-cord',
    deviceId: 'dyson-supersonic',
    name: 'Power Cord',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'sup-power-cord',
    shortRole: 'Heavy-duty mains power cord feeding 1600W to handle and head',
    functionDesc:
      'Delivers 1600W electrical input through a swivel strain relief at the base of the handle.',
    specs: [
      { label: 'Power Delivery', value: '1600W' },
      { label: 'Cord Length', value: "Not listed — check the manufacturer's page" },
      { label: 'Plug Type', value: "Not listed — check the manufacturer's page" },
      { label: 'Voltage', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The cord exits cleanly through the removable lower filter sleeve at the heel of the handle.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sup-filter',
    deviceId: 'dyson-supersonic',
    name: 'Filter',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'sup-filter',
    shortRole: 'Perforated magnetic intake filter mesh at handle base',
    functionDesc:
      'Screens lint and hair away from the 110,000 rpm V9 digital motor intake and unclips for wiping.',
    specs: [
      { label: 'Location', value: 'Bottom handle air intake' },
      { label: 'Protects', value: 'V9 digital motor (up to 110,000 rpm)' },
      { label: 'Mesh Aperture', value: "Not listed — check the manufacturer's page" },
      { label: 'Cleaning Interval', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Removing the bottom perforated filter sleeve keeps the V9 intake clear of dust and lint.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sup-temp-controls',
    deviceId: 'dyson-supersonic',
    name: 'Temperature Controls',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'sup-temp-controls',
    shortRole: 'Rear circular head buttons for airflow speed and heat settings',
    functionDesc:
      'Recessed circular switches on the rear face of the hollow head adjusting airflow and heat levels.',
    specs: [
      { label: 'Placement', value: 'Rear cap of barrel head' },
      { label: 'Number of Heat / Speed Settings', value: "Not listed — check the manufacturer's page" },
      { label: 'LED Indicators', value: 'Integrated status dots' },
      { label: 'Thermal Control', value: 'Intelligent heat control' },
    ],
    funFact:
      'Airflow speed and heat buttons sit right behind the hollow air ring within thumb reach.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sup-body',
    deviceId: 'dyson-supersonic',
    name: 'Dryer Body',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'sup-body',
    shortRole: 'Signature hollow barrel and cylindrical handle enclosure',
    functionDesc:
      'Houses the handle-mounted V9 digital motor, 1600W heating chamber, and open-center barrel geometry.',
    specs: [
      { label: 'Architecture', value: 'Hollow barrel head + motor-in-handle cylinder' },
      { label: 'Total Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Shell Material', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'The hollow ring-shaped head amplifies high-pressure air pumped up from the V9 motor inside the handle.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'sup-cool-shot',
    deviceId: 'dyson-supersonic',
    name: 'Cool Shot Button',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'sup-cool-shot',
    shortRole: 'Grip-neck button switching heat off instantly to set hair style',
    functionDesc:
      'Drops heater output rapidly while keeping the V9 airflow stream running to lock styles in place.',
    specs: [
      { label: 'Position', value: 'Upper front handle grip' },
      { label: 'Function', value: 'Instant cool airflow switch' },
      { label: 'Temperature Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Switch Type', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Sits directly below the barrel neck right where the index finger naturally rests.',
    materials: "Not listed — check the manufacturer's page",
  },

  // =========================================================================
  // INSTANT POT DUO 5.7L (instant-pot-duo — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'ipd-inner-pot',
    deviceId: 'instant-pot-duo',
    name: 'Stainless Inner Pot 5.7L',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'ipd-inner-pot',
    shortRole: 'Removable 5.7-litre stainless-steel inner cooking pot',
    functionDesc:
      'Conducts heat from the 1000W base element directly into food across all 7-in-1 cooking programs.',
    specs: [
      { label: 'Capacity', value: '5.7-litre stainless-steel inner pot' },
      { label: 'Material', value: 'Stainless steel' },
      { label: 'Wall Thickness / Ply', value: "Not listed — check the manufacturer's page" },
      { label: 'Inner Dimensions', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Instant Pot Duo 5.7L cooks every meal inside a removable 5.7-litre stainless-steel inner pot.',
    materials: 'Stainless steel',
  },
  {
    id: 'ipd-lid',
    deviceId: 'instant-pot-duo',
    name: 'Lid',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'ipd-lid',
    shortRole: 'Twist-lock lid housing steam release valve and sealing ring',
    functionDesc:
      'Locks onto the outer housing rim to contain pressure during pressure-cooker mode and release steam safely afterward.',
    specs: [
      { label: 'Functions', value: 'Seals for pressure cooking, slow cooking & steaming' },
      { label: 'Operating PSI', value: "Not listed — check the manufacturer's page" },
      { label: 'Lid Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Safety Mechanism Count', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Twisting the lid interlocks stainless tabs around the rim before pressure builds inside the 5.7L pot.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ipd-steam-valve',
    deviceId: 'instant-pot-duo',
    name: 'Steam Release Valve',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'ipd-steam-valve',
    shortRole: 'Top lid valve toggling between sealing and steam venting',
    functionDesc:
      'Contains internal steam pressure during pressure cooking and opens to vent steam when cooking finishes.',
    specs: [
      { label: 'Location', value: 'Top of Lid' },
      { label: 'Modes', value: 'Sealing & venting positions' },
      { label: 'Release Rate', value: "Not listed — check the manufacturer's page" },
      { label: 'Valve Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Sitting atop the lid, the steam release valve transitions the pot from pressurised cooking to safe opening.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ipd-heating-element',
    deviceId: 'instant-pot-duo',
    name: 'Heating Element',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'ipd-heating-element',
    shortRole: '1000W circular base heater beneath the 5.7-litre inner pot',
    functionDesc:
      'Generates 1000W thermal output into the bottom plate for pressure cooking, sauteing, rice, steaming, slow cooking, yoghurt, and warming.',
    specs: [
      { label: 'Heating Power', value: '1000W' },
      { label: 'Cooking Modes', value: '7-in-1 functions (pressure, slow, rice, steamer, saute, yoghurt, warmer)' },
      { label: 'Element Material', value: "Not listed — check the manufacturer's page" },
      { label: 'Max Temperature', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'A single 1000W bottom element drives everything from high-heat sauteing to gentle yoghurt incubation.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ipd-control-panel',
    deviceId: 'instant-pot-duo',
    name: 'Control Panel',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'ipd-control-panel',
    shortRole: 'Front digital display and buttons for the 7-in-1 cooking programs',
    functionDesc:
      'Selects across the 7-in-1 functions (pressure cooker, slow cooker, rice cooker, steamer, saute, yoghurt maker, and warmer) with live timer readout.',
    specs: [
      { label: 'Programs', value: '7-in-1 functions' },
      { label: 'Modes', value: 'Pressure, slow, rice, steamer, saute, yoghurt, warmer' },
      { label: 'Display Type', value: 'LED digital timer readout' },
      { label: 'Firmware Version', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'One front control face coordinates all 7 functions of the Instant Pot Duo 5.7L.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ipd-pressure-sensor',
    deviceId: 'instant-pot-duo',
    name: 'Pressure Sensor',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'ipd-pressure-sensor',
    shortRole: 'Under-plate sensor assembly monitoring heat and internal pressure',
    functionDesc:
      'Detects pot base load and pressure buildup to cycle the 1000W heating element safely.',
    specs: [
      { label: 'Position', value: 'Center of 1000W heater plate' },
      { label: 'Target PSI', value: "Not listed — check the manufacturer's page" },
      { label: 'Sensor Type', value: "Not listed — check the manufacturer's page" },
      { label: 'Thermal Cutoff Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Spring-loaded against the underside of the 5.7-litre stainless pot, this sensor keeps pressure and saute temperatures steady.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ipd-sealing-ring',
    deviceId: 'instant-pot-duo',
    name: 'Sealing Ring',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'ipd-sealing-ring',
    shortRole: 'Flexible circular gasket inside the lid forming a pressure-tight seal',
    functionDesc:
      'Presses between the lid channel and 5.7-litre stainless inner pot lip to prevent steam leaks under pressure.',
    specs: [
      { label: 'Position', value: 'Underside channel of Lid' },
      { label: 'Compatibility', value: '5.7-litre pot rim' },
      { label: 'Material Spec', value: "Not listed — check the manufacturer's page" },
      { label: 'Diameter', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'As steam expands inside the 5.7-litre pot, the ring presses snugly against the steel rim to lock in pressure.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ipd-condensation-collector',
    deviceId: 'instant-pot-duo',
    name: 'Condensation Collector',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'ipd-condensation-collector',
    shortRole: 'Rear clip-on reservoir catching condensed rim moisture',
    functionDesc:
      'Collects condensed water draining along the outer lid channel so countertops stay dry.',
    specs: [
      { label: 'Mount Position', value: 'Rear outer rim trough' },
      { label: 'Capacity', value: "Not listed — check the manufacturer's page" },
      { label: 'Material', value: "Not listed — check the manufacturer's page" },
      { label: 'Removal', value: 'Slide-off snap clip' },
    ],
    funFact:
      'Tucked behind the back rim, the small removable cup catches runoff droplets when opening the lid.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ipd-power-cord',
    deviceId: 'instant-pot-duo',
    name: 'Power Cord',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'ipd-power-cord',
    shortRole: 'Rear mains power cable supplying 1000W to the cooker base',
    functionDesc:
      'Supplies AC mains power into the base PCB and 1000W heating element.',
    specs: [
      { label: 'Power Rating', value: '1000W' },
      { label: 'Cord Length', value: "Not listed — check the manufacturer's page" },
      { label: 'Voltage / Frequency', value: "Not listed — check the manufacturer's page" },
      { label: 'Plug Spec', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Plugs into the lower rear socket to supply 1000W to the circular heater beneath the pot.',
    materials: "Not listed — check the manufacturer's page",
  },
  {
    id: 'ipd-outer-housing',
    deviceId: 'instant-pot-duo',
    name: 'Outer Housing',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'ipd-outer-housing',
    shortRole: 'Brushed cylindrical exterior housing shielding the 5.7L cooking well',
    functionDesc:
      'Encloses the 1000W heater, pressure sensor, electronics, and removable 5.7-litre inner pot with side carry handles.',
    specs: [
      { label: 'Pot Supported', value: '5.7-litre stainless-steel inner pot' },
      { label: 'Total Dimensions', value: "Not listed — check the manufacturer's page" },
      { label: 'Total Weight', value: "Not listed — check the manufacturer's page" },
      { label: 'Exterior Finish', value: "Not listed — check the manufacturer's page" },
    ],
    funFact:
      'Dual side handles integrate lid-holder slots while insulating the 1000W cooking chamber inside.',
    materials: "Not listed — check the manufacturer's page",
  },
];

export interface AssistantReply {
  answer: string;
  relatedPartIds: HardwareComponentId[];
}

export function queryHardwareAssistant(query: string): AssistantReply {
  const q = query.toLowerCase().trim();

  // Electric Car / Tesla Model 3 Long Range AWD (2024) queries
  if (
    q.includes('tesla') ||
    q.includes('model 3') ||
    q.includes('electric car') ||
    q.includes('autopilot') ||
    q.includes('frunk') ||
    q.includes('glass roof') ||
    q.includes('front motor') ||
    q.includes('rear motor') ||
    q.includes('steering wheel') ||
    q.includes('battery pack') ||
    (q.includes('car') && !q.includes('card') && !q.includes('carbon'))
  ) {
    if (q.includes('battery') || q.includes('range') || q.includes('motor') || q.includes('charg')) {
      return {
        answer:
          'Tesla Model 3 Long Range AWD (2024) pairs dual-motor all-wheel drive (Front Motor + Rear Motor) for 0-60 mph in 4.2 seconds with up to 341 miles EPA-estimated range. Battery capacity: not published by Tesla.',
        relatedPartIds: ['car-battery-pack', 'car-front-motor', 'car-electric-motor', 'car-charging-port'],
      };
    }
    return {
      answer:
        'Tesla Model 3 Long Range AWD (2024) combines dual-motor all-wheel drive (0-60 mph in 4.2 seconds, up to 341 miles EPA-estimated range), a 15.4-inch touchscreen, Autopilot included, Glass Roof, Steering Wheel, Charging Port, and Frunk and Trunk. Battery capacity: not published by Tesla.',
      relatedPartIds: ['car-battery-pack', 'car-front-motor', 'car-electric-motor', 'car-touchscreen'],
    };
  }

  // Bicycle / Trek Domane AL 2 (2024) queries
  if (
    q.includes('trek') ||
    q.includes('domane') ||
    q.includes('bicycle') ||
    q.includes('bike') ||
    q.includes('claris') ||
    q.includes('handlebar') ||
    q.includes('saddle') ||
    q.includes('seat post') ||
    q.includes('drivetrain') ||
    q.includes('pedal') ||
    q.includes('brake')
  ) {
    if (q.includes('chain') || q.includes('gear') || q.includes('claris') || q.includes('pedal')) {
      return {
        answer:
          'Trek Domane AL 2 (2024) pairs Pedals and a Shimano Claris 2x8-speed Chain and Drivetrain with mechanical Disc Brakes and 700x32c tyres.',
        relatedPartIds: ['cycle-drivetrain', 'cycle-brakes', 'cycle-pedals', 'cycle-rear-wheel'],
      };
    }
    return {
      answer:
        'Trek Domane AL 2 (2024) pairs an Aluminium Frame and Carbon Fork in endurance road-bike geometry with Shimano Claris 2x8-speed drivetrain, mechanical disc brakes, 700x32c Front and Rear Wheels, Handlebars, Saddle, Pedals, and Seat Post.',
      relatedPartIds: ['cycle-frame', 'cycle-carbon-fork', 'cycle-drivetrain', 'cycle-brakes'],
    };
  }

  // Lighting / Philips Hue White and Color Ambiance E27 smart bulb queries
  if (
    q.includes('hue') ||
    q.includes('philips') ||
    q.includes('bulb') ||
    q.includes('e27') ||
    q.includes('lumens') ||
    q.includes('1100') ||
    q.includes('2200-6500k') ||
    q.includes('diffuser')
  ) {
    if (q.includes('bridge') || q.includes('zigbee') || q.includes('bluetooth') || q.includes('app')) {
      return {
        answer:
          'Philips Hue White and Color Ambiance E27 smart bulb supports Bluetooth and Zigbee directly with the Hue app. The Hue Bridge is an optional accessory (not part of the bulb).',
        relatedPartIds: ['lamp-wireless-module', 'lamp-color-chip', 'lamp-hue-bridge', 'lamp-driver-board'],
      };
    }
    return {
      answer:
        'Philips Hue White and Color Ambiance E27 smart bulb outputs 1100 lumens across 16 million colours and a 2200-6500K white range for up to 25,000 hours life, with Bluetooth & Zigbee inside the E27 bulb plus an optional Hue Bridge accessory (not part of the bulb).',
      relatedPartIds: ['lamp-led-panel', 'lamp-shade', 'lamp-base', 'lamp-driver-board'],
    };
  }

  // Keyboard / Logitech MX Keys S queries
  if (
    q.includes('mx keys') ||
    q.includes('logi bolt') ||
    q.includes('keyboard') ||
    q.includes('keycap') ||
    q.includes('backlight') ||
    q.includes('palm rest')
  ) {
    if (q.includes('battery') || q.includes('usb') || q.includes('backlight')) {
      return {
        answer:
          'Logitech MX Keys S features smart backlighting on low-profile keys with USB-C charging and up to 10 days battery life with backlight on, or up to 5 months with backlight off.',
        relatedPartIds: ['keys-battery', 'keys-rgb-strip', 'keys-backlight-sensor', 'keys-usbc-cable'],
      };
    }
    return {
      answer:
        'Logitech MX Keys S combines low-profile keys, smart backlighting, USB-C charging, Bluetooth & Logi Bolt wireless, multi-device pairing up to 3 devices, and up to 10 days battery (lit) / up to 5 months (backlight off).',
      relatedPartIds: ['keys-case', 'keys-keycaps', 'keys-switches', 'keys-bluetooth'],
    };
  }

  // Mouse / Logitech G PRO X SUPERLIGHT 2 queries
  if (
    q.includes('superlight') ||
    q.includes('hero 2') ||
    q.includes('lightspeed') ||
    q.includes('mouse') ||
    q.includes('scroll wheel') ||
    q.includes('ptfe') ||
    q.includes('dpi') ||
    q.includes('32,000')
  ) {
    if (q.includes('sensor') || q.includes('dpi') || q.includes('polling') || q.includes('8k') || q.includes('receiver')) {
      return {
        answer:
          'Logitech G PRO X SUPERLIGHT 2 pairs the HERO 2 sensor (up to 32,000 DPI) with LIGHTSPEED wireless supporting 8K polling with the LIGHTSPEED receiver.',
        relatedPartIds: ['mouse-optical-sensor', 'mouse-dongle', 'mouse-left-click', 'mouse-right-click'],
      };
    }
    return {
      answer:
        'Logitech G PRO X SUPERLIGHT 2 weighs 60g and features the HERO 2 sensor up to 32,000 DPI, up to 95 hours battery life, LIGHTSPEED wireless (8K polling with LIGHTSPEED receiver), USB-C charging, PTFE Feet, Left/Right Click, Scroll Wheel, and Side Buttons.',
      relatedPartIds: ['mouse-top-shell', 'mouse-optical-sensor', 'mouse-dongle', 'mouse-battery'],
    };
  }

  // Monitor / Dell UltraSharp 27 4K USB-C Hub Monitor U2723QE queries
  if (
    q.includes('dell') ||
    q.includes('u2723qe') ||
    q.includes('ultrasharp') ||
    q.includes('monitor') ||
    q.includes('vesa') ||
    q.includes('displayport') ||
    q.includes('ips black') ||
    q.includes('90w')
  ) {
    if (q.includes('speaker') || q.includes('audio')) {
      return {
        answer:
          'Dell UltraSharp 27 4K USB-C Hub Monitor U2723QE has no built-in speakers—it focuses on a 27-inch 3840x2160 IPS Black panel (98% DCI-P3 colour) and a USB-C hub with up to 90W power delivery.',
        relatedPartIds: ['mon-display-panel', 'mon-scaler-board', 'mon-ports'],
      };
    }
    return {
      answer:
        'Dell UltraSharp 27 4K USB-C Hub Monitor U2723QE features a 27-inch 3840x2160 IPS Black panel, 98% DCI-P3 colour, USB-C hub with up to 90W power delivery, DisplayPort & HDMI inputs, and an adjustable height/tilt/swivel stand (no built-in speakers).',
      relatedPartIds: ['mon-display-panel', 'mon-stand', 'mon-ports', 'mon-scaler-board'],
    };
  }

  // Power Bank / Anker 737 Power Bank (PowerCore 24K) queries
  if (
    q.includes('anker') ||
    q.includes('737') ||
    q.includes('powercore') ||
    q.includes('power bank') ||
    q.includes('24,000') ||
    q.includes('24000') ||
    q.includes('140w')
  ) {
    if (q.includes('port') || q.includes('cable') || q.includes('laptop')) {
      return {
        answer:
          'Anker 737 Power Bank (PowerCore 24K) provides 2x USB-C ports and 1x USB-A port delivering up to 140W total output to charge a 16-inch laptop, alongside a separate included USB-C Cable accessory.',
        relatedPartIds: ['pwr-usbc-port', 'pwr-usbc-port-2', 'pwr-usba-port', 'pwr-cable'],
      };
    }
    return {
      answer:
        'Anker 737 Power Bank (PowerCore 24K) offers 24,000 mAh capacity, up to 140W total output, 2x USB-C ports and 1x USB-A port, a smart digital display, charges a 16-inch laptop, and includes a separate USB-C Cable accessory.',
      relatedPartIds: ['pwr-battery-cells', 'pwr-led-display', 'pwr-pcb', 'pwr-usbc-port'],
    };
  }

  // Smart Speaker / Amazon Echo (4th generation) queries
  if (
    q.includes('echo') ||
    q.includes('amazon') ||
    q.includes('alexa') ||
    q.includes('zigbee') ||
    q.includes('smart speaker') ||
    q.includes('woofer') ||
    q.includes('tweeter') ||
    q.includes('led light ring') ||
    q.includes('mic array') ||
    q.includes('microphone array')
  ) {
    if (q.includes('woofer') || q.includes('tweeter') || q.includes('speaker') || q.includes('audio')) {
      return {
        answer:
          'Amazon Echo (4th generation) houses a 3.0-inch woofer and two 0.8-inch tweeters inside its 5.7 x 5.7 x 5.2 inch, 34.2 oz spherical enclosure.',
        relatedPartIds: ['home-woofer', 'home-tweeter', 'home-body'],
      };
    }
    return {
      answer:
        'Amazon Echo (4th generation) pairs a 3.0-inch woofer and two 0.8-inch tweeters with the Alexa voice assistant, a built-in Zigbee smart-home hub, Wi-Fi & Bluetooth in a 5.7 x 5.7 x 5.2 inch (34.2 oz) sphere.',
      relatedPartIds: ['home-woofer', 'home-mic-array', 'home-wifi-bt', 'home-led-ring'],
    };
  }

  // Wireless Earbuds / Apple AirPods Pro 3 queries
  if (
    q.includes('airpods') ||
    q.includes('buds') ||
    q.includes('earbud') ||
    q.includes('ear tip') ||
    q.includes('h3') ||
    q.includes('live translation') ||
    q.includes('ip57')
  ) {
    if (q.includes('case') || q.includes('battery') || q.includes('usb')) {
      return {
        answer:
          'Apple AirPods Pro 3 delivers up to 8 hours listening per charge with ANC on and up to 24 hours total with its USB-C charging case.',
        relatedPartIds: ['buds-charging-case', 'buds-case-battery', 'buds-usbc-port', 'buds-left-earbud'],
      };
    }
    return {
      answer:
        'Apple AirPods Pro 3 runs on the Apple H3 chip with Active Noise Cancellation, heart-rate sensing, Live Translation, IP57 dust/sweat/water resistance, up to 8 hours ANC listening (24 hours with USB-C case), and replaceable Ear Tips.',
      relatedPartIds: ['buds-h3-board', 'buds-hr-sensor', 'buds-drivers', 'buds-charging-case'],
    };
  }

  // Camera Drone / DJI Mini 4 Pro queries
  if (
    q.includes('dji') ||
    q.includes('mini 4') ||
    q.includes('drone') ||
    q.includes('propeller') ||
    q.includes('gimbal') ||
    q.includes('249g') ||
    q.includes('o4') ||
    q.includes('obstacle')
  ) {
    if (q.includes('gimbal') || q.includes('camera') || q.includes('obstacle')) {
      return {
        answer:
          'DJI Mini 4 Pro carries a 48MP 1/1.3-inch CMOS camera on a 3-axis gimbal capturing 4K/60fps HDR video alongside omnidirectional obstacle sensing.',
        relatedPartIds: ['drone-gimbal', 'drone-obstacle-sensors', 'drone-body'],
      };
    }
    return {
      answer:
        'DJI Mini 4 Pro weighs under 249g with a 48MP 1/1.3-inch CMOS 4K/60fps HDR camera on a 3-axis gimbal, up to 34 minutes flight time, O4 video transmission up to 20 km, omnidirectional obstacle sensing, and a separate Remote Controller accessory.',
      relatedPartIds: ['drone-gimbal', 'drone-body', 'drone-battery', 'drone-remote-controller'],
    };
  }

  // Wi-Fi Router / TP-Link Archer BE550 queries
  if (
    q.includes('tp-link') ||
    q.includes('archer') ||
    q.includes('be550') ||
    q.includes('be9300') ||
    q.includes('router') ||
    q.includes('homeshield') ||
    q.includes('ethernet') ||
    q.includes('wi-fi 7') ||
    q.includes('wifi 7') ||
    q.includes('9.3 gbps')
  ) {
    if (q.includes('ethernet') || q.includes('port') || q.includes('2.5g')) {
      return {
        answer:
          'TP-Link Archer BE550 provides 5x 2.5G ports paired with tri-band Wi-Fi 7 (2.4 GHz / 5 GHz / 6 GHz) and Multi-Link Operation up to 9.3 Gbps combined.',
        relatedPartIds: ['air-ethernet-ports', 'air-wifi-radio', 'air-motherboard'],
      };
    }
    return {
      answer:
        'TP-Link Archer BE550 is a Wi-Fi 7 router rated up to 9.3 Gbps (BE9300) across 2.4 GHz, 5 GHz, and 6 GHz bands with 5x 2.5G ports, Multi-Link Operation, and TP-Link HomeShield.',
      relatedPartIds: ['air-antennas', 'air-motherboard', 'air-wifi-radio', 'air-ethernet-ports'],
    };
  }

  // Tablet / Apple iPad Air 11-inch (M3, 2025) queries
  if (
    q.includes('tab') ||
    q.includes('ipad') ||
    q.includes('tablet') ||
    q.includes('m3') ||
    q.includes('pencil pro') ||
    q.includes('smart connector')
  ) {
    if (q.includes('display') || q.includes('screen') || q.includes('camera')) {
      return {
        answer:
          'Apple iPad Air 11-inch (M3, 2025) features an 11-inch Liquid Retina display (2360 × 1640, 500 nits) with Apple Pencil Pro support, a 12MP rear camera, and a 12MP Center Stage front camera in landscape.',
        relatedPartIds: ['tab-display-panel', 'tab-front-camera', 'tab-rear-camera'],
      };
    }
    return {
      answer:
        'Apple iPad Air 11-inch (M3, 2025) combines the Apple M3 chip, 8GB unified memory, 128GB base storage, Touch ID in the top button, USB-C, Smart Connector, 12MP front & rear cameras, and iPadOS at 462g (Wi-Fi model).',
      relatedPartIds: ['tab-display-panel', 'tab-motherboard', 'tab-buttons', 'tab-frame'],
    };
  }

  // Smartwatch / Apple Watch Series 10 queries
  if (
    q.includes('watch') ||
    q.includes('smartwatch') ||
    q.includes('series 10') ||
    q.includes('s10') ||
    q.includes('heart') ||
    q.includes('crown') ||
    q.includes('strap') ||
    q.includes('wrist')
  ) {
    if (q.includes('heart') || q.includes('sensor') || q.includes('ecg') || q.includes('charge')) {
      return {
        answer:
          'Apple Watch Series 10 supports ECG, blood-oxygen and sleep tracking via its wrist-facing Heart Sensor, with a Wireless Charging Back that fast charges to 80% in about 30 minutes.',
        relatedPartIds: ['watch-hr-sensor', 'watch-charging-contacts', 'watch-crown'],
      };
    }
    return {
      answer:
        'Apple Watch Series 10 comes in 42mm and 46mm sizes with an LTPO3 always-on OLED display (up to 2000 nits), S10 SiP chip, 64GB storage, up to 18 hours battery, 50m water resistance, and watchOS 11.',
      relatedPartIds: ['watch-display', 'watch-case', 'watch-motherboard', 'watch-hr-sensor'],
    };
  }

  // 65-inch TV / LG OLED evo C5 65-inch (2025) queries
  if (
    q.includes('lg') ||
    q.includes('oled evo') ||
    q.includes('c5') ||
    q.includes('webos') ||
    q.includes('alpha 9') ||
    q.includes('tv') ||
    q.includes('65') ||
    q.includes('hdmi') ||
    q.includes('remote') ||
    q.includes('wall mount')
  ) {
    if (q.includes('hdmi') || q.includes('port') || q.includes('wifi') || q.includes('remote')) {
      return {
        answer:
          'LG OLED evo C5 65-inch (2025) routes 4x HDMI 2.1 ports into the alpha 9 AI Processor Gen8 board alongside Wi-Fi/Bluetooth and the Magic Remote.',
        relatedPartIds: ['view-hdmi-usb', 'view-motherboard', 'view-remote'],
      };
    }
    return {
      answer:
        'LG OLED evo C5 65-inch (2025) pairs a 65-inch 4K OLED evo panel (144Hz refresh) with the alpha 9 AI Processor Gen8, webOS 25, 4x HDMI 2.1 ports, Dolby Vision & Dolby Atmos, Filmmaker Mode, and 40W 2.2-channel speakers.',
      relatedPartIds: ['view-display-panel', 'view-motherboard', 'view-speakers', 'view-wall-mount'],
    };
  }

  // Camera / Sony Alpha A7 IV queries
  if (
    q.includes('a7 iv') ||
    q.includes('alpha') ||
    q.includes('bionz') ||
    q.includes('exmor') ||
    q.includes('mirrorless') ||
    q.includes('shutter') ||
    q.includes('viewfinder') ||
    q.includes('hot shoe') ||
    q.includes('33mp') ||
    q.includes('np-fz100')
  ) {
    if (q.includes('sensor') || q.includes('lens') || q.includes('processor')) {
      return {
        answer:
          'Sony Alpha A7 IV pairs a 33MP full-frame Exmor R CMOS sensor and BIONZ XR processor with 5-axis in-body stabilisation and 759-point phase-detection autofocus.',
        relatedPartIds: ['cam-sensor', 'cam-processor', 'cam-lens', 'cam-body-grip'],
      };
    }
    return {
      answer:
        'Sony Alpha A7 IV features a 33MP full-frame Exmor R CMOS sensor, BIONZ XR processor, 4K 60p video, 759-point phase-detection autofocus, 5-axis in-body stabilisation, 3-inch vari-angle touchscreen, 10 fps continuous shooting, and NP-FZ100 battery.',
      relatedPartIds: ['cam-sensor', 'cam-processor', 'cam-viewfinder', 'cam-battery'],
    };
  }

  // Laptop / Apple MacBook Air 13-inch (M4, 2025) queries
  if (
    q.includes('macbook') ||
    q.includes('book') ||
    q.includes('laptop') ||
    q.includes('trackpad') ||
    q.includes('magsafe') ||
    q.includes('m4') ||
    q.includes('53.8')
  ) {
    if (q.includes('chip') || q.includes('m4') || q.includes('memory') || q.includes('ssd') || q.includes('fan')) {
      return {
        answer:
          'Apple MacBook Air 13-inch (M4, 2025) is fanless and powered by the Apple M4 chip (10-core CPU, 10-core GPU, 16-core Neural Engine) with 16GB unified memory and a 256GB SSD (configurable to 2TB).',
        relatedPartIds: ['book-motherboard', 'book-ssd', 'book-bottom-case'],
      };
    }
    return {
      answer:
        'Apple MacBook Air 13-inch (M4, 2025) features a 13.6-inch Liquid Retina display (2560 × 1664, 500 nits, P3), 53.8Wh battery (up to 18h video), MagSafe 3, 2× Thunderbolt 4 / USB-C ports, 12MP Center Stage camera, 4-speaker sound, Touch ID, and macOS Sequoia at 1.24 kg and 11.3 mm thin.',
      relatedPartIds: ['book-display-panel', 'book-motherboard', 'book-battery', 'book-magsafe'],
    };
  }

  // Headphones / Sony WH-1000XM5 queries
  if (
    q.includes('sony') ||
    q.includes('wh-1000xm5') ||
    q.includes('xm5') ||
    q.includes('sound') ||
    q.includes('headphone') ||
    q.includes('headband') ||
    q.includes('driver') ||
    q.includes('anc') ||
    q.includes('carrying case')
  ) {
    return {
      answer:
        'Sony WH-1000XM5 (250g) uses 30mm specially designed drivers, 2 processors and 8 noise-cancelling microphones, LDAC high-resolution audio, Bluetooth 5.2 with multipoint, touch controls, USB-C charging, and up to 30h ANC battery (3 min = 3h playback). Includes an external Carrying Case accessory.',
      relatedPartIds: ['sound-left-driver', 'sound-microphone', 'sound-bluetooth', 'sound-battery'],
    };
  }

  // Console / Sony PlayStation 5 queries
  if (
    q.includes('playstation') ||
    q.includes('ps5') ||
    q.includes('play') ||
    q.includes('console') ||
    q.includes('dualsense') ||
    q.includes('controller') ||
    q.includes('disc') ||
    q.includes('gpu') ||
    q.includes('heatsink')
  ) {
    return {
      answer:
        'Sony PlayStation 5 combines an AMD Zen 2 8-core CPU (up to 3.5GHz), RDNA 2 GPU (10.28 TFLOPS), 16GB GDDR6 memory, 1TB SSD storage (825GB original model), 4K output up to 120Hz with ray tracing, internal cooling fan & heatsink, disc drive, HDMI/USB ports, and the DualSense wireless controller.',
      relatedPartIds: ['play-motherboard', 'play-ssd', 'play-controller-body', 'play-heatsink'],
    };
  }

  // Smartphone / Samsung Galaxy S25 Ultra queries
  if (
    q.includes('galaxy') ||
    q.includes('s25') ||
    q.includes('samsung') ||
    q.includes('snapdragon') ||
    q.includes('s pen') ||
    q.includes('200mp') ||
    q.includes('phone') ||
    q.includes('smartphone')
  ) {
    return {
      answer:
        'Samsung Galaxy S25 Ultra pairs a 6.9-inch Dynamic AMOLED 2X display (3120 × 1440, 120Hz, 2600 nits, Gorilla Armor 2) with Snapdragon 8 Elite for Galaxy, 12GB RAM, 256GB/512GB/1TB storage (no microSD), 5000 mAh battery (45W wired / 15W wireless), 200MP+50MP+50MP+10MP rear + 12MP front cameras, titanium frame, IP68, S Pen, and Android 15 (One UI 7).',
      relatedPartIds: ['front-display', 'logic-board', 'camera-module', 'phone-s-pen'],
    };
  }

  // Cross-device battery queries
  if (q.includes('battery') || q.includes('mah') || q.includes('power') || q.includes('life')) {
    return {
      answer:
        'Compare batteries across the real devices: Samsung Galaxy S25 Ultra (5000 mAh), MacBook Air M4 (53.8Wh, up to 18h), Sony WH-1000XM5 (up to 30h ANC), Anker 737 PowerCore 24K (24,000 mAh, up to 140W), Logitech MX Keys S (10 days lit / 5 months off), and Logitech G PRO X SUPERLIGHT 2 (up to 95h).',
      relatedPartIds: ['battery', 'pwr-battery-cells', 'mouse-battery', 'keys-battery'],
    };
  }

  if (q.includes('camera') || q.includes('lens') || q.includes('photo') || q.includes('zoom')) {
    return {
      answer:
        'Explore real camera systems across Sony Alpha A7 IV (33MP full-frame Exmor R CMOS, BIONZ XR, 4K 60p), DJI Mini 4 Pro (48MP 1/1.3-inch CMOS, 3-axis gimbal, 4K/60fps HDR), Samsung Galaxy S25 Ultra (200MP main), and Apple iPad Air M3 / MacBook Air M4.',
      relatedPartIds: ['cam-sensor', 'drone-gimbal', 'camera-module', 'tab-rear-camera'],
    };
  }

  if (q.includes('logic') || q.includes('board') || q.includes('chip') || q.includes('ram') || q.includes('soc') || q.includes('processor')) {
    return {
      answer:
        'Inspect real processor boards including Snapdragon 8 Elite for Galaxy (S25 Ultra), Apple M4 (MacBook Air 13"), Apple M3 (iPad Air 11"), AMD Zen 2 + RDNA 2 (PS5), LG alpha 9 AI Processor Gen8 (C5 OLED), Sony BIONZ XR (A7 IV), and Apple H3 (AirPods Pro 3).',
      relatedPartIds: ['logic-board', 'book-motherboard', 'view-motherboard', 'buds-h3-board'],
    };
  }

  if (q.includes('display') || q.includes('screen') || q.includes('oled') || q.includes('refresh')) {
    return {
      answer:
        'Explore real displays: Samsung Galaxy S25 Ultra (6.9" Dynamic AMOLED 2X, 120Hz), LG OLED evo C5 65" (4K OLED evo, 144Hz), Dell UltraSharp U2723QE (27" 3840x2160 IPS Black, 98% DCI-P3), MacBook Air M4 (13.6"), and Tesla Model 3 (15.4" touchscreen).',
      relatedPartIds: ['front-display', 'view-display-panel', 'mon-display-panel', 'car-touchscreen'],
    };
  }

  if (q.includes('frame') || q.includes('titanium') || q.includes('water') || q.includes('ip68')) {
    return {
      answer:
        'Inspect enclosures and frames across Samsung Galaxy S25 Ultra (Titanium frame, IP68), Apple Watch Series 10 (50m water resistance), Trek Domane AL 2 (Aluminium frame + Carbon fork), and TP-Link Archer BE550 (ventilated upright enclosure).',
      relatedPartIds: ['frame', 'watch-case', 'cycle-frame', 'air-body'],
    };
  }

  if (q.includes('speaker')) {
    return {
      answer:
        'Explore real audio hardware: Amazon Echo 4th gen (3.0" woofer + dual 0.8" tweeters), LG OLED evo C5 65" (40W 2.2-ch), Sony WH-1000XM5 (30mm drivers), Apple AirPods Pro 3 (H3 + ANC), and MacBook Air M4 (4-speaker sound). Note: Dell U2723QE has no built-in speakers.',
      relatedPartIds: ['home-woofer', 'view-speakers', 'sound-left-driver', 'buds-drivers'],
    };
  }

  if (q.includes('charg') || q.includes('usb') || q.includes('port')) {
    return {
      answer:
        'Explore charging and ports across Anker 737 PowerCore 24K (24,000 mAh, 2x USB-C + 1x USB-A, up to 140W), Dell U2723QE (USB-C hub up to 90W PD, DP, HDMI), LG C5 OLED (4x HDMI 2.1), and TP-Link Archer BE550 (5x 2.5G ports).',
      relatedPartIds: ['pwr-usbc-port', 'mon-ports', 'view-hdmi-usb', 'air-ethernet-ports'],
    };
  }

  if (q.includes('explode') || q.includes('order') || q.includes('teardown') || q.includes('layer')) {
    return {
      answer:
        'Every device in Vision explodes smoothly from 0% to 100% along clear axes—separating displays, frames, circuit boards, batteries, motors, and optics into 10 clickable parts per device.',
      relatedPartIds: ['front-display', 'book-motherboard', 'view-motherboard', 'car-battery-pack'],
    };
  }

  // Apple iPhone 17 Pro queries
  if (q.includes('iphone') || q.includes('a19') || q.includes('ios 26') || q.includes('esim') || q.includes('action button')) {
    return {
      answer:
        'Apple iPhone 17 Pro features a 6.3-inch LTPO Super Retina XDR ProMotion 120Hz display, Apple A19 Pro with 12GB RAM and 256GB base storage, triple 48MP rear cameras (Fusion main, ultrawide, 4x telephoto), an 18MP Center Stage front camera, titanium unibody, USB-C, up to 33 hours video playback, and iOS 26 (eSIM only in the US, physical SIM tray in some regions).',
      relatedPartIds: ['ip17-a19-board', 'ip17-rear-camera', 'ip17-display', 'ip17-sim-esim'],
    };
  }

  // Samsung Galaxy Z Fold7 queries
  if (q.includes('fold7') || q.includes('z fold') || q.includes('foldable') || q.includes('hinge') || q.includes('ip48')) {
    return {
      answer:
        'Samsung Galaxy Z Fold7 unfolds an 8-inch Dynamic AMOLED 2X 120Hz main display and 6.5-inch cover display, driven by Snapdragon 8 Elite with 12GB RAM, 256GB / 512GB storage, 200MP main + 12MP ultrawide + 10MP 3x telephoto rear cameras, a 4400 mAh battery with 25W wired charging, IP48 rating, and 215g weight.',
      relatedPartIds: ['fold7-main-display', 'fold7-cover-display', 'fold7-hinge', 'fold7-rear-camera'],
    };
  }

  // Nintendo Switch 2 queries
  if (q.includes('switch') || q.includes('joy-con') || q.includes('joycon') || q.includes('nintendo') || q.includes('microsd express') || q.includes('kickstand')) {
    return {
      answer:
        'Nintendo Switch 2 has a 7.9-inch 1080p 120Hz HDR LCD display, a custom Nvidia processor, 256GB internal storage with a microSD Express slot, magnetic Joy-Con 2 controllers, 2 to 6.5 hours battery life, USB-C, and 4K output when docked.',
      relatedPartIds: ['sw2-display', 'sw2-joycon-left', 'sw2-main-board', 'sw2-dock'],
    };
  }

  // Meta Quest 3S queries
  if (q.includes('quest') || q.includes('meta') || q.includes('vr') || q.includes('xr2') || q.includes('touch plus')) {
    return {
      answer:
        'Meta Quest 3S runs on the Snapdragon XR2 Gen 2 chip with 1832x1920 per eye LCD displays, 128GB / 256GB storage, Touch Plus controllers, and about 2.5 hours battery life.',
      relatedPartIds: ['q3s-board', 'q3s-left-lens', 'q3s-controller-left', 'q3s-tracking-cameras'],
    };
  }

  // GoPro HERO13 Black queries
  if (q.includes('gopro') || q.includes('hero13') || q.includes('hero 13') || q.includes('enduro') || q.includes('hypersmooth') || q.includes('action cam')) {
    return {
      answer:
        'GoPro HERO13 Black uses a 27MP sensor recording 5.3K60 and 4K120 10-bit colour video with HyperSmooth 6.0 stabilisation, a 1900 mAh Enduro battery, HB-series lens mod support, and waterproofing to 10 metres.',
      relatedPartIds: ['gp13-sensor', 'gp13-lens', 'gp13-battery', 'gp13-waterproof-seal'],
    };
  }

  // Dyson V15 Detect queries
  if (q.includes('v15') || q.includes('vacuum') || q.includes('hyperdymium') || q.includes('air watt') || q.includes('dust detection')) {
    return {
      answer:
        'Dyson V15 Detect runs a Hyperdymium motor up to 125,000 rpm for up to 230 air watts of suction, pairing laser dust detection with an LCD screen, a 0.77-litre bin, and up to 60 minutes run time.',
      relatedPartIds: ['v15-motor', 'v15-laser', 'v15-lcd', 'v15-bin'],
    };
  }

  // Segway Ninebot Max G2 queries
  if (q.includes('ninebot') || q.includes('segway') || q.includes('scooter') || q.includes('551wh') || q.includes('self-healing')) {
    return {
      answer:
        'Segway Ninebot Max G2 pairs a 1000W peak-power motor and 551Wh battery for up to 35 km range and a 25 km/h top speed on 10-inch self-healing tyres, with IPX5 water resistance and Apple Find My support.',
      relatedPartIds: ['nb2-motor', 'nb2-battery', 'nb2-front-wheel', 'nb2-handlebar-display'],
    };
  }

  // KitchenAid Artisan Stand Mixer 5KSM125 queries
  if (q.includes('kitchenaid') || q.includes('5ksm125') || q.includes('mixer') || q.includes('planetary') || q.includes('dough hook') || q.includes('whisk') || q.includes('tilt-head')) {
    return {
      answer:
        'KitchenAid Artisan Stand Mixer 5KSM125 is a tilt-head mixer with a 300W motor, 10 speeds, 59-point planetary mixing action, a 4.8-litre stainless-steel bowl, and included flat beater, dough hook, and wire whisk.',
      relatedPartIds: ['ka-motor-head', 'ka-bowl', 'ka-tilt-mechanism', 'ka-flat-beater'],
    };
  }

  // Dyson Supersonic hair dryer queries
  if (q.includes('supersonic') || q.includes('hair dryer') || q.includes('v9') || q.includes('1600w') || q.includes('cool shot')) {
    return {
      answer:
        'Dyson Supersonic hair dryer pairs a V9 digital motor spinning up to 110,000 rpm with 1600W heating power, intelligent heat control, and 5 magnetic styling attachments.',
      relatedPartIds: ['sup-v9-motor', 'sup-heating-element', 'sup-attachments', 'sup-heat-board'],
    };
  }

  // Instant Pot Duo 5.7L queries
  if (q.includes('instant pot') || q.includes('multi-cooker') || q.includes('pressure cook') || q.includes('5.7l') || q.includes('sealing ring') || q.includes('steam valve')) {
    return {
      answer:
        'Instant Pot Duo 5.7L combines a 1000W heater and a 5.7-litre stainless-steel inner pot for 7-in-1 cooking: pressure cooker, slow cooker, rice cooker, steamer, saute, yoghurt maker, and warmer.',
      relatedPartIds: ['ipd-inner-pot', 'ipd-heating-element', 'ipd-lid', 'ipd-control-panel'],
    };
  }

  return {
    answer:
      'Vision lets you explore inside 29 real manufacturer-spec devices—including iPhone 17 Pro, Galaxy Z Fold7, Nintendo Switch 2, Meta Quest 3S, GoPro HERO13 Black, Dyson V15 Detect, Ninebot Max G2, KitchenAid 5KSM125, Dyson Supersonic, Instant Pot Duo 5.7L, and 19 more. Tap any 3D part or ask a question!',
    relatedPartIds: ['ip17-a19-board', 'fold7-hinge', 'sw2-display', 'v15-motor'],
  };
}
