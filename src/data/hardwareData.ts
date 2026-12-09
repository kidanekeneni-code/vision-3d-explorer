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
  | 'vision-lamp-one';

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
  // Vision View 65 (new)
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
  // Vision Cam One (unchanged)
  | 'cam-lens'
  | 'cam-sensor'
  | 'cam-shutter-button'
  | 'cam-display-screen'
  | 'cam-battery'
  | 'cam-sd-slot'
  | 'cam-flash'
  | 'cam-viewfinder'
  | 'cam-body-grip'
  | 'cam-mode-dial'
  // Vision Home One (new)
  | 'home-body'
  | 'home-woofer'
  | 'home-tweeter'
  | 'home-mic-array'
  | 'home-motherboard'
  | 'home-wifi-bt'
  | 'home-psu'
  | 'home-touch-controls'
  | 'home-led-ring'
  | 'home-power-cable'
  // Vision Buds One (new)
  | 'buds-left-earbud'
  | 'buds-right-earbud'
  | 'buds-left-tip'
  | 'buds-right-tip'
  | 'buds-left-driver'
  | 'buds-right-driver'
  | 'buds-battery'
  | 'buds-charging-case'
  | 'buds-case-battery'
  | 'buds-usbc-port'
  // Vision Drone One (new)
  | 'drone-body'
  | 'drone-prop-fl'
  | 'drone-prop-fr'
  | 'drone-prop-rl'
  | 'drone-prop-rr'
  | 'drone-gimbal'
  | 'drone-battery'
  | 'drone-flight-controller'
  | 'drone-landing-legs'
  | 'drone-obstacle-sensors'
  // Vision Air One (unchanged)
  | 'air-body'
  | 'air-antenna-1'
  | 'air-antenna-2'
  | 'air-antenna-3'
  | 'air-motherboard'
  | 'air-wifi-radio'
  | 'air-ethernet-ports'
  | 'air-psu'
  | 'air-led-indicators'
  | 'air-power-button'
  // Vision Keys One (new)
  | 'keys-case'
  | 'keys-keycaps'
  | 'keys-switches'
  | 'keys-pcb'
  | 'keys-stabilisers'
  | 'keys-usbc-cable'
  | 'keys-rgb-strip'
  | 'keys-wrist-rest'
  | 'keys-battery'
  | 'keys-bluetooth'
  // Vision Mouse One (new)
  | 'mouse-top-shell'
  | 'mouse-left-click'
  | 'mouse-right-click'
  | 'mouse-scroll-wheel'
  | 'mouse-optical-sensor'
  | 'mouse-battery'
  | 'mouse-pcb'
  | 'mouse-side-buttons'
  | 'mouse-usbc-port'
  | 'mouse-dongle'
  // Vision Display 27 (new)
  | 'mon-display-panel'
  | 'mon-stand'
  | 'mon-base'
  | 'mon-back-cover'
  | 'mon-scaler-board'
  | 'mon-psu'
  | 'mon-speakers'
  | 'mon-ports'
  | 'mon-controls'
  | 'mon-vesa-mount'
  // Vision Power 20K (new)
  | 'pwr-outer-case'
  | 'pwr-battery-cells'
  | 'pwr-pcb'
  | 'pwr-usbc-port'
  | 'pwr-usba-port'
  | 'pwr-led-display'
  | 'pwr-power-button'
  | 'pwr-wireless-coil'
  | 'pwr-cable'
  | 'pwr-heat-shield'
  // Vision Car One (Phase 6)
  | 'car-body-chassis'
  | 'car-front-wheels'
  | 'car-rear-wheels'
  | 'car-battery-pack'
  | 'car-electric-motor'
  | 'car-windshield-glass'
  | 'car-headlights'
  | 'car-interior-seats'
  | 'car-steering-wheel'
  | 'car-charging-port'
  // Vision Cycle One (Phase 6)
  | 'cycle-frame'
  | 'cycle-front-wheel'
  | 'cycle-rear-wheel'
  | 'cycle-handlebars'
  | 'cycle-saddle'
  | 'cycle-drivetrain'
  | 'cycle-pedals'
  | 'cycle-brakes'
  | 'cycle-derailleur'
  | 'cycle-lights'
  // Vision Lamp One (Phase 6)
  | 'lamp-base'
  | 'lamp-arm'
  | 'lamp-head'
  | 'lamp-led-panel'
  | 'lamp-power-switch'
  | 'lamp-power-cable'
  | 'lamp-shade'
  | 'lamp-hinge'
  | 'lamp-usb-port'
  | 'lamp-dimmer';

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
  name: 'Vision View 65',
  deviceType: '65-inch Smart TV',
  subtitle: '4K 144Hz QD-OLED Cinema Display',
  releaseYear: '2026',
  verified: 'concept',
  source: 'Illustrative concept',
  summary:
    'A razor-thin 65-inch Quantum-Dot OLED panel featuring a Vision PQ1 AI image processor, 280W switching PSU, 60W 2.2-channel speaker bar, 4× HDMI 2.1 ports, VESA wall mount, and solar remote.',
  highlights: [
    { label: 'Panel', value: '65-inch 4K QD-OLED · 144Hz' },
    { label: 'Processor', value: 'Vision PQ1 Neural 4K Upscaler' },
    { label: 'Audio', value: '60W 2.2-Channel Integrated Bar' },
    { label: 'Ports', value: '4× HDMI 2.1 (48 Gbps) + 3× USB' },
    { label: 'Wireless', value: 'Wi-Fi 7 + Bluetooth 5.3' },
    { label: 'Mount & Remote', value: 'VESA 300×300 + Solar Remote' },
  ],
  fullSpecs: [
    {
      group: 'Panel & Image Processing',
      items: [
        { label: 'Display', value: '65-inch 3840 × 2160 QD-OLED (1,500 nits)' },
        { label: 'Refresh Rate', value: '144Hz VRR · 0.1 ms Response' },
        { label: 'Processor', value: 'Vision PQ1 Quad-Core AI Image Engine' },
        { label: 'Power Supply', value: '280W High-Efficiency Internal PSU' },
      ],
    },
    {
      group: 'Connectivity, Sound & Mounting',
      items: [
        { label: 'I/O Block', value: '4× HDMI 2.1 (eARC) · 3× USB · Optical' },
        { label: 'Wireless', value: 'Dual-Band Wi-Fi 7 + BT 5.3 Module' },
        { label: 'Speakers', value: '60W 2.2-Channel Dual-Woofer Array' },
        { label: 'Support', value: 'Brushed Pedestal Feet + VESA Wall Mount' },
        { label: 'Remote', value: 'Anodized Aluminum Solar-Cell Remote' },
      ],
    },
  ],
};

export const VISION_CAM_ONE: PhoneModel = {
  id: 'vision-cam-one',
  name: 'Vision Cam One',
  deviceType: 'Mirrorless Camera',
  subtitle: '45MP Full-Frame Stacked CMOS System',
  releaseYear: '2026',
  verified: 'concept',
  source: 'Illustrative concept',
  summary:
    'Built around a weather-sealed magnesium-alloy body, 45MP stabilized full-frame CMOS sensor, 50mm f/1.4 prime optics, 5.76M-dot OLED EVF, vari-angle LCD, and dual memory card slots.',
  highlights: [
    { label: 'Sensor', value: '45MP Full-Frame Stacked CMOS' },
    { label: 'Optics', value: '50mm f/1.4 Multi-Coated Prime' },
    { label: 'Stabilization', value: '5-Axis 8-Stop In-Body IBIS' },
    { label: 'Viewfinder', value: '5.76M-Dot 120Hz OLED EVF' },
    { label: 'Video & Burst', value: '8K 30p RAW · 30 fps Electronic' },
    { label: 'Storage & Power', value: 'Dual CFexpress/SD · 2,280 mAh' },
  ],
  fullSpecs: [
    {
      group: 'Imaging & Optics',
      items: [
        { label: 'Image Sensor', value: '45MP Full-Frame BSI Stacked CMOS' },
        { label: 'Prime Lens', value: '50mm f/1.4 · 14 Elements / 11 Groups' },
        { label: 'Shutter', value: 'Two-Stage Mechanical + 1/32,000s Electronic' },
        { label: 'Flash', value: 'Integrated Guide-12 Sync + Hot Shoe' },
      ],
    },
    {
      group: 'Body, Viewing & Media',
      items: [
        { label: 'Chassis', value: 'Magnesium Alloy Frame + Textured Grip' },
        { label: 'EVF & LCD', value: '5.76M EVF + 3.2" Vari-Angle Touchscreen' },
        { label: 'Dials', value: 'Knurled Aluminum P/A/S/M Mode & Command' },
        { label: 'Memory Slots', value: 'Dual CFexpress Type B + UHS-II SD' },
        { label: 'Battery', value: '2,280 mAh Li-Ion (680 Shots CIPA)' },
      ],
    },
  ],
};

export const VISION_HOME_ONE: PhoneModel = {
  id: 'vision-home-one',
  name: 'Vision Home One',
  deviceType: 'Smart Speaker',
  subtitle: '360° Spatial Audio & Neural Voice Hub',
  releaseYear: '2026',
  verified: 'concept',
  source: 'Illustrative concept',
  summary:
    'Wrapped in acoustically transparent knit mesh, Vision Home One pairs a 4-inch high-excursion woofer, dome tweeter, 6-mic far-field array, Wi-Fi 6E / Thread radio, and capacitive LED ring.',
  highlights: [
    { label: 'Woofer', value: '4.0" Long-Throw Neodymium' },
    { label: 'Tweeter', value: '20mm Silk-Dome Waveguide' },
    { label: 'Microphones', value: '6-Mic Far-Field Beamforming' },
    { label: 'Processor', value: 'Quad-Core Acoustic DSP SoC' },
    { label: 'Connectivity', value: 'Wi-Fi 6E · BT 5.3 · Thread' },
    { label: 'Power', value: '65W Internal PSU + Braided Cord' },
  ],
  fullSpecs: [
    {
      group: 'Acoustics & Voice',
      items: [
        { label: 'Low Frequency', value: '4.0-inch Down-Firing Woofer (45Hz)' },
        { label: 'High Frequency', value: '20mm Silk-Dome Horn Tweeter' },
        { label: 'Far-Field Mics', value: '6× MEMS Beamforming Array' },
        { label: 'Top Surface', value: 'Capacitive Touch + RGB LED Halo' },
      ],
    },
    {
      group: 'Electronics & Power',
      items: [
        { label: 'Audio DSP', value: 'Real-Time Room Calibration Engine' },
        { label: 'Wireless', value: 'Tri-Band Wi-Fi 6E · BT 5.3 · Matter' },
        { label: 'Internal PSU', value: '65W High-Efficiency Switching Board' },
        { label: 'Chassis', value: 'Acoustic Fabric + Die-Cast Base' },
      ],
    },
  ],
};

export const VISION_BUDS_ONE: PhoneModel = {
  id: 'vision-buds-one',
  name: 'Vision Buds One',
  deviceType: 'Wireless Earbuds',
  subtitle: 'Active Noise Cancelling TWS & Charging Case',
  releaseYear: '2026',
  verified: 'concept',
  source: 'Illustrative concept',
  summary:
    'True-wireless earbuds featuring custom 11mm dynamic drivers, dual-seal silicone ear tips, -46 dB hybrid ANC, per-earbud coin cells, and a 600 mAh USB-C pocket charging case.',
  highlights: [
    { label: 'Drivers', value: '11mm Titanium-Coated Dynamic' },
    { label: 'Noise Control', value: 'Hybrid -46 dB Adaptive ANC' },
    { label: 'Earbud Cells', value: '55 mAh Per Bud (8h Playback)' },
    { label: 'Case Battery', value: '600 mAh Li-Po (36h Total)' },
    { label: 'Charging Port', value: 'USB-C Fast Charge + Qi Pad' },
    { label: 'Ear Tips', value: 'Acoustic-Seal Medical Silicone' },
  ],
  fullSpecs: [
    {
      group: 'Acoustic Architecture',
      items: [
        { label: 'Transducers', value: '2× 11mm Titanium-Dome Drivers' },
        { label: 'Ear Tips', value: 'Dual-Density Silicone Isolation' },
        { label: 'Audio Codec', value: 'Bluetooth 5.4 · AAC / LC3 Lossless' },
        { label: 'Ingress Rating', value: 'IP54 Sweat & Splash Resistant' },
      ],
    },
    {
      group: 'Power & Charging Case',
      items: [
        { label: 'Bud Batteries', value: '2× 55 mAh High-Rate Coin Cells' },
        { label: 'Case Battery', value: '600 mAh Pouch with Hall Lid Switch' },
        { label: 'USB-C Input', value: '10 min Charge = 3 Hours Playback' },
        { label: 'Contacts', value: 'Gold-Plated Pogo Charging Pins' },
      ],
    },
  ],
};

export const VISION_DRONE_ONE: PhoneModel = {
  id: 'vision-drone-one',
  name: 'Vision Drone One',
  deviceType: 'Camera Drone',
  subtitle: '4K 60fps 3-Axis Gimbal Folding Quadcopter',
  releaseYear: '2026',
  verified: 'concept',
  source: 'Illustrative concept',
  summary:
    'Aerodynamic folding quadcopter combining four low-noise tri-blade rotors, a 3-axis stabilized 4K HDR camera gimbal, omnidirectional obstacle sensors, smart LiPo flight pack, and dual-IMU flight controller.',
  highlights: [
    { label: 'Camera', value: '1/1.3" CMOS · 4K 60fps 3-Axis Gimbal' },
    { label: 'Flight Time', value: '38 Minutes (3,850 mAh LiPo)' },
    { label: 'Propulsion', value: '4× Brushless Quiet Tri-Blade Motors' },
    { label: 'Sensing', value: 'Binocular Front/Down Obstacle Avoidance' },
    { label: 'Flight Brain', value: 'Dual-IMU GPS Flight Controller' },
    { label: 'Frame', value: 'Carbon-Reinforced Composite Body' },
  ],
  fullSpecs: [
    {
      group: 'Flight & Avionics',
      items: [
        { label: 'Airframe', value: 'Carbon-Composite Folding Chassis' },
        { label: 'Flight Controller', value: 'Dual-IMU + Barometer + GNSS' },
        { label: 'Rotors', value: '4× Quick-Release Aerodynamic Props' },
        { label: 'Landing Gear', value: 'Shock-Damped Carbon Skid Legs' },
      ],
    },
    {
      group: 'Imaging, Sensing & Power',
      items: [
        { label: 'Gimbal Camera', value: '3-Axis Brushless 48MP / 4K HDR' },
        { label: 'Obstacle Array', value: 'Dual Stereo Vision + ToF Sensors' },
        { label: 'Battery Pack', value: '3,850 mAh 4S Smart LiPo Module' },
        { label: 'Transmission', value: '15 km Low-Latency Dual-Band Link' },
      ],
    },
  ],
};

export const VISION_AIR_ONE: PhoneModel = {
  id: 'vision-air-one',
  name: 'Vision Air One',
  deviceType: 'Wi-Fi 7 Router',
  subtitle: 'Tri-Band 12 Gbps Multi-Gigabit Wireless Router',
  releaseYear: '2026',
  verified: 'concept',
  source: 'Illustrative concept',
  summary:
    'Engineered with three high-gain external dipole antennas, a quad-core 2.2 GHz network processor, tri-band Wi-Fi 7 RF front-end, 10GbE + 4× 2.5GbE LAN ports, and passive anodized heatsink spine.',
  highlights: [
    { label: 'Wireless', value: 'Tri-Band Wi-Fi 7 (BE12000)' },
    { label: 'Antennas', value: '3× High-Gain Articulated Dipoles' },
    { label: 'Processor', value: 'Quad-Core 2.2 GHz Network SoC' },
    { label: 'Wired Ports', value: '1× 10GbE WAN + 4× 2.5GbE LAN' },
    { label: 'RF Front-End', value: '6 GHz 320 MHz FEM Radio Board' },
    { label: 'Power & UI', value: '48W Regulated PSU + Status LEDs' },
  ],
  fullSpecs: [
    {
      group: 'Routing & Wireless RF',
      items: [
        { label: 'Main Processor', value: 'Quad-Core 2.2 GHz + Hardware NAT' },
        { label: 'Wi-Fi Radio', value: '2.4 / 5 / 6 GHz 320 MHz Wi-Fi 7' },
        { label: 'Antennas', value: '3× Dual-Polarized Swivel Blades' },
        { label: 'Memory', value: '1GB DDR4 Packet Buffer + 256MB Flash' },
      ],
    },
    {
      group: 'Networking, Power & Enclosure',
      items: [
        { label: 'Ethernet', value: '10G WAN + 4× 2.5G Shielded RJ45' },
        { label: 'Power Supply', value: '48W Low-Ripple Internal Power Stage' },
        { label: 'Front Panel', value: 'WAN / Wi-Fi / Link Status LED Bar' },
        { label: 'Controls', value: 'Tactile Rear Power & WPS Switch' },
      ],
    },
  ],
};

export const VISION_KEYS_ONE: PhoneModel = {
  id: 'vision-keys-one',
  name: 'Vision Keys One',
  deviceType: 'Mechanical Keyboard',
  subtitle: '75% Gasket-Mount Wireless Tri-Mode Aluminum Deck',
  releaseYear: '2026',
  verified: 'concept',
  source: 'Illustrative concept',
  summary:
    'CNC-milled 6063 aluminum keyboard built with hot-swappable tactile switches, double-shot PBT keycaps, screw-in stabilisers, per-key RGB lightbar, magnetic wrist rest, and a 4,000 mAh wireless battery.',
  highlights: [
    { label: 'Layout', value: '75% Compact (84 Hot-Swap Keys)' },
    { label: 'Chassis', value: 'CNC 6063 Anodized Aluminum' },
    { label: 'Switches', value: 'Pre-Lubed Tactile Linear 45g' },
    { label: 'Keycaps', value: 'Double-Shot Matte PBT Set' },
    { label: 'Wireless', value: 'Bluetooth 5.3 + 1000Hz USB-C' },
    { label: 'Battery & Rest', value: '4,000 mAh + Magnetic Wrist Rest' },
  ],
  fullSpecs: [
    {
      group: 'Typing Mechanics',
      items: [
        { label: 'Mount', value: 'Silicone Gasket-Isolated Plate' },
        { label: 'Switches', value: '5-Pin Hot-Swap POM Stem (50M)' },
        { label: 'Stabilisers', value: 'Screw-In PCB Gold-Plated Wire' },
        { label: 'Wrist Rest', value: 'Magnetic Alcantara / Memory Foam' },
      ],
    },
    {
      group: 'Electronics & Connectivity',
      items: [
        { label: 'Main PCB', value: '1.6 mm South-Facing QMK/VIA' },
        { label: 'Lighting', value: 'Per-Key & Perimeter RGB LED Strip' },
        { label: 'Battery', value: '4,000 mAh Dual Flat Pouch' },
        { label: 'Connectivity', value: 'Bluetooth 5.3 · Braided USB-C' },
      ],
    },
  ],
};

export const VISION_MOUSE_ONE: PhoneModel = {
  id: 'vision-mouse-one',
  name: 'Vision Mouse One',
  deviceType: 'Wireless Mouse',
  subtitle: '56g Ergonomic 26,000 DPI Low-Latency Wireless',
  releaseYear: '2026',
  verified: 'concept',
  source: 'Illustrative concept',
  summary:
    'Featherweight 56-gram magnesium-skeleton mouse housing optical left/right micro-switches, notched aluminum scroll wheel, 26,000 DPI tracking sensor, thumb side buttons, and a stowable 4KHz dongle.',
  highlights: [
    { label: 'Sensor', value: '26,000 DPI 650 IPS Optical' },
    { label: 'Weight', value: '56 g Lightweight Exoskeleton' },
    { label: 'Clicks', value: '90M Optical Micro-Switches' },
    { label: 'Scroll Wheel', value: 'CNC Aluminum + Dual-Mode Encoder' },
    { label: 'Battery', value: '500 mAh Li-Po (95h Wireless)' },
    { label: 'Connectivity', value: '4,000Hz Dongle + USB-C Fast' },
  ],
  fullSpecs: [
    {
      group: 'Tracking & Switches',
      items: [
        { label: 'Optical Sensor', value: '26,000 DPI / 50G Acceleration' },
        { label: 'L/R Buttons', value: 'Zero-Debounce Optical Switches' },
        { label: 'Side Buttons', value: 'Dual Tactile Thumb Forward/Back' },
        { label: 'Scroll Encoder', value: '24-Step Optical Wheel + Middle Click' },
      ],
    },
    {
      group: 'Power, Shell & Radio',
      items: [
        { label: 'Top Shell', value: 'Matte Grip-Coated 0.8 mm Polymer' },
        { label: 'Battery', value: '500 mAh (1 min Charge = 3h Use)' },
        { label: 'USB-C Port', value: 'Front Paracord Drag-Free Charge' },
        { label: 'Receiver', value: '2.4 GHz 4KHz USB-A Nano Dongle' },
      ],
    },
  ],
};

export const VISION_DISPLAY_27: PhoneModel = {
  id: 'vision-display-27',
  name: 'Vision Display 27',
  deviceType: '27-inch Monitor',
  subtitle: '5K Retina IPS Black 120Hz Studio Monitor',
  releaseYear: '2026',
  verified: 'concept',
  source: 'Illustrative concept',
  summary:
    'Reference-grade 27-inch 5K display combining an anti-reflective IPS Black panel, height-adjustable aluminum stand and base, scalar timing board, 180W PSU, stereo speakers, dual HDMI/DP inputs, and VESA 100×100 mount.',
  highlights: [
    { label: 'Panel', value: '27" 5K (5120×2880) 120Hz IPS Black' },
    { label: 'Color', value: '99.8% DCI-P3 · ΔE < 1 Factory Cal' },
    { label: 'Ergonomics', value: 'Height / Pivot / Tilt Stand & Base' },
    { label: 'Inputs', value: '2× HDMI 2.1 · DisplayPort 2.1 · USB-C' },
    { label: 'Audio', value: 'Dual 10W Force-Canceling Speakers' },
    { label: 'Mount & Power', value: 'VESA 100×100 + 180W Internal PSU' },
  ],
  fullSpecs: [
    {
      group: 'Panel & Image Scaler',
      items: [
        { label: 'Resolution', value: '5120 × 2880 (218 PPI) 600 Nits' },
        { label: 'Scaler Board', value: '10-Bit 120Hz T-Con & MST Hub' },
        { label: 'Power Supply', value: '180W Internal High-Efficiency PSU' },
        { label: 'OSD Controls', value: '5-Way Rear Tactile Joystick' },
      ],
    },
    {
      group: 'Stand, Audio & I/O',
      items: [
        { label: 'Stand & Base', value: 'Bead-Blasted Aluminum Counterbalance' },
        { label: 'Ports', value: 'HDMI 2.1 · DP 2.1 · 96W USB-C PD' },
        { label: 'Speakers', value: '2× 10W Down-Firing Stereo Chambers' },
        { label: 'Mounting', value: 'Quick-Release VESA 100 × 100 mm' },
      ],
    },
  ],
};

export const VISION_POWER_20K: PhoneModel = {
  id: 'vision-power-20k',
  name: 'Vision Power 20K',
  deviceType: 'Power Bank',
  subtitle: '20,000 mAh 140W GaN Fast-Charge & Qi2 Pack',
  releaseYear: '2026',
  verified: 'concept',
  source: 'Illustrative concept',
  summary:
    'Airline-approved 20,000 mAh high-discharge power bank featuring four 21700 lithium cells, bidirectional 140W USB-C + USB-A ports, smart OLED wattage readout, 15W Qi2 coil, braided strap cable, and graphene heat shielding.',
  highlights: [
    { label: 'Capacity', value: '20,000 mAh / 74 Wh (4× 21700)' },
    { label: 'USB-C PD 3.1', value: '140W Bidirectional In / Out' },
    { label: 'USB-A Port', value: '22.5W Quick-Charge Output' },
    { label: 'Wireless Coil', value: '15W Magnetic Qi2 Top Pad' },
    { label: 'Telemetry Screen', value: 'Live Voltage / Wattage LED Display' },
    { label: 'Thermal Design', value: 'Graphene & Mica Heat Shielding' },
  ],
  fullSpecs: [
    {
      group: 'Cells & Thermal Safety',
      items: [
        { label: 'Battery Array', value: '4× 5,000 mAh Automotive 21700' },
        { label: 'Heat Shield', value: 'Aluminum Foil + Graphene Sheet' },
        { label: 'Shell', value: 'Flame-Retardant Matte Unibody' },
        { label: 'Built-In Cable', value: 'Detachable 140W Braided Lanyard' },
      ],
    },
    {
      group: 'Power Electronics & UI',
      items: [
        { label: 'Buck-Boost PCB', value: 'GaN Bidirectional 140W Controller' },
        { label: 'USB-C & USB-A', value: '2× USB-C (140W) + 1× USB-A (22.5W)' },
        { label: 'Qi2 Pad', value: '15W Copper Litz Induction Coil' },
        { label: 'Display & Key', value: 'Percentage/Wattage LED + Side Wake' },
      ],
    },
  ],
};

export const VISION_CAR_ONE: PhoneModel = {
  id: 'vision-car-one',
  name: 'Vision Car One',
  deviceType: 'Electric Car',
  subtitle: '800V Dual-Motor Performance EV Architecture',
  releaseYear: '2026',
  verified: 'concept',
  source: 'Illustrative concept',
  summary:
    'Sleek fastback electric coupe built around a structural 92 kWh LFP skateboard battery pack, rear permanent-magnet drive motor, panoramic acoustic glass cabin, adaptive matrix LED headlights, and 350 kW CCS2/NACS fast charging.',
  highlights: [
    { label: 'Battery Pack', value: '92 kWh Structural 800V Skateboard' },
    { label: 'Drivetrain', value: '320 kW Permanent-Magnet Rear Motor' },
    { label: 'Range (WLTP)', value: '610 km · 0.21 Cd Aero Fastback' },
    { label: 'DC Fast Charge', value: '350 kW (10–80% in 18 mins)' },
    { label: 'Chassis', value: 'Mega-Cast Aluminum Front & Rear' },
    { label: 'Cabin & Controls', value: 'Panoramic Glass + Haptic Yoke Wheel' },
  ],
  fullSpecs: [
    {
      group: 'Powertrain & Energy',
      items: [
        { label: 'Battery Architecture', value: '92 kWh Cell-to-Chassis 800V Pack' },
        { label: 'Drive Unit', value: '320 kW Hairpin PMSM + SiC Inverter' },
        { label: 'Charging Port', value: '350 kW DC / 22 kW AC Motorized Flap' },
        { label: 'Wheels & Tires', value: '20" Forged Aero Alloys · Low-Roll EV' },
      ],
    },
    {
      group: 'Body & Cabin',
      items: [
        { label: 'Body / Chassis', value: '6000-Series Aluminum & Boron Steel' },
        { label: 'Windshield / Glass', value: 'IR-Coated Laminated Acoustic Canopy' },
        { label: 'Headlights', value: 'Matrix Pixel LED + DRL Lightbar' },
        { label: 'Interior & Wheel', value: '4-Seat Lounge + Capacitive Steering' },
      ],
    },
  ],
};

export const VISION_CYCLE_ONE: PhoneModel = {
  id: 'vision-cycle-one',
  name: 'Vision Cycle One',
  deviceType: 'Bicycle',
  subtitle: 'Monocoque Carbon Endurance Road & Gravel Bike',
  releaseYear: '2026',
  verified: 'concept',
  source: 'Illustrative concept',
  summary:
    'Lightweight 7.8 kg carbon-frame endurance bicycle equipped with 45mm deep-section wheels, integrated drop handlebars, 12-speed drivetrain and rear derailleur, hydraulic disc brakes, ergonomic saddle, and USB-C integrated safety lights.',
  highlights: [
    { label: 'Frame Geometry', value: '7.8 kg Toray T800 Carbon Diamond' },
    { label: 'Wheelset', value: '700c × 32mm · 45mm Carbon Rim' },
    { label: 'Drivetrain', value: '50/34T Hollow Crank + 12-Speed Chain' },
    { label: 'Shifting', value: 'Electronic Clutch Rear Derailleur' },
    { label: 'Braking', value: '160mm Hydraulic Disc Rotors' },
    { label: 'Lighting', value: '600-Lumen Front + Brake-Sense Rear LED' },
  ],
  fullSpecs: [
    {
      group: 'Frame & Rolling Stock',
      items: [
        { label: 'Frame & Fork', value: 'Monocoque Carbon + Thru-Axle Carbon Fork' },
        { label: 'Front / Rear Wheels', value: '24-Spoke Sealed-Bearing Carbon Aero' },
        { label: 'Handlebars', value: 'Internal-Routed Flared Carbon Drops' },
        { label: 'Saddle', value: 'Pressure-Relief 3D-Printed Carbon Rail' },
      ],
    },
    {
      group: 'Drivetrain & Braking',
      items: [
        { label: 'Chain / Drivetrain', value: 'Hollowtech Crankset + 12s X-Bridge Chain' },
        { label: 'Gears / Derailleur', value: '10–36T Cassette + Carbon Cage Mech' },
        { label: 'Pedals', value: 'CNC Alloy Clipless Platform Dual-Bearing' },
        { label: 'Brakes & Lights', value: 'Flat-Mount Calipers + 600 lm LED Pair' },
      ],
    },
  ],
};

export const VISION_LAMP_ONE: PhoneModel = {
  id: 'vision-lamp-one',
  name: 'Vision Lamp One',
  deviceType: 'Desk Lamp',
  subtitle: 'CNC Articulated CRI 98 Task Lamp + USB-C Hub',
  releaseYear: '2026',
  verified: 'concept',
  source: 'Illustrative concept',
  summary:
    'Precision-balanced desktop task lamp pairing a weighted cast-iron base, dual-axis aluminum arm, friction hinge joint, glare-free anodized shade, CRI 98 tunable LED panel, stepless rotary dimmer, tactile switch, braided cord, and 20W USB-C charging port.',
  highlights: [
    { label: 'LED Panel', value: '14W CRI 98+ Full-Spectrum Array' },
    { label: 'Color Tuning', value: '2700K Warm to 6500K Daylight' },
    { label: 'Dimmer Control', value: 'CNC Knurled Rotary 1–100% Dial' },
    { label: 'Articulation', value: 'Dual-Axis Machined Friction Hinges' },
    { label: 'Desk Charging', value: '20W USB-C PD Built Into Base' },
    { label: 'Base & Arm', value: '1.8 kg Weighted Base + Anodized Tube' },
  ],
  fullSpecs: [
    {
      group: 'Optics & Illumination',
      items: [
        { label: 'LED Bulb / Panel', value: '48 Dual-Tone Flicker-Free SMD LEDs' },
        { label: 'Lamp Shade', value: 'Micro-Prismatic Diffuser + Baffle Hood' },
        { label: 'Lamp Head', value: 'Finned Cast-Aluminum Passive Heatsink' },
        { label: 'Output', value: '950 Lumens · >1,400 Lux at 40 cm' },
      ],
    },
    {
      group: 'Mechanics & Power',
      items: [
        { label: 'Base & Arm', value: 'Weighted Zinc-Iron Base + Twin-Strut Arm' },
        { label: 'Hinge / Joint', value: 'Stainless Torsion Clutch (20,000 Cycles)' },
        { label: 'Controls', value: 'Rotary Brass Dimmer + Rocker Switch' },
        { label: 'Power & USB', value: '24V Braided Cord + 20W USB-C Output' },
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
  // VISION VIEW 65 (65-inch Smart TV — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'view-display-panel',
    deviceId: 'vision-view-65',
    name: 'Display Panel',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'view-display-panel',
    shortRole: '65-inch 4K 144Hz Quantum-Dot OLED cinema glass plane',
    functionDesc:
      'Combines self-emissive blue OLED light sources with printed red and green Quantum-Dot color converters inside a razor-thin 4.5 mm aluminum-rimmed glass chassis for pure blacks and wide color.',
    specs: [
      { label: 'Diagonal Size', value: '65 Inches (1,442 × 826 mm)' },
      { label: 'Resolution', value: '3840 × 2160 4K UHD @ 144Hz' },
      { label: 'Peak Brightness', value: '1,500 nits HDR10+ / Dolby Vision' },
      { label: 'Color Volume', value: '99% BT.2020 / 100% DCI-P3' },
    ],
    funFact:
      'Quantum-Dot OLED emits light evenly at wide angles without traditional color filters, preserving saturated colors even from extreme side seats on a living room sofa.',
    materials: 'QD-OLED glass substrate, anti-reflective polarizer, anodized bezel',
  },
  {
    id: 'view-back-cover',
    deviceId: 'vision-view-65',
    name: 'Back Cover',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'view-back-cover',
    shortRole: 'Molded acoustic-vented rear electronics housing',
    functionDesc:
      'Encloses the power supply, PQ1 processor board, and internal wiring cleanly behind the lower panel belly while routing hidden cable channels down toward the pedestal stand.',
    specs: [
      { label: 'Material', value: 'Flame-Retardant Textured Polycarbonate' },
      { label: 'Thermal Vents', value: 'Passive Convection Louver Slots' },
      { label: 'Cable Management', value: 'Snap-On Rear Routing Channels' },
      { label: 'Thickness', value: '2.2 mm Ribbed Molded Shell' },
    ],
    funFact:
      'A sheet of stamped aluminum bonded to the back of the upper glass panel dissipates display heat silently so the slim top half of the TV stays under 6 mm thick.',
    materials: 'Recycled PC/ABS rear cover, aluminum panel backplate, snap clips',
  },
  {
    id: 'view-stand-feet',
    deviceId: 'vision-view-65',
    name: 'Stand / Feet',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'view-stand-feet',
    shortRole: 'Twin cast-aluminum pedestal blades with cable channels',
    functionDesc:
      'Supports the 21 kg 65-inch chassis cleanly on media consoles with two low-profile brushed aluminum feet offering two height positions to clear a soundbar underneath.',
    specs: [
      { label: 'Construction', value: 'Die-Cast Brushed Aluminum' },
      { label: 'Height Modes', value: 'Standard (32 mm) / Soundbar (75 mm)' },
      { label: 'Load Rating', value: 'Up to 35 kg Static Support' },
      { label: 'Pads', value: 'High-Friction Silicone Desk Feet' },
    ],
    funFact:
      'Hollow channels cast right inside the rear of each aluminum foot hide power and HDMI cables out of sight from the front.',
    materials: 'Die-cast aluminum, brushed anodized coat, steel mounting bolts',
  },
  {
    id: 'view-motherboard',
    deviceId: 'vision-view-65',
    name: 'Motherboard / Processor',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'view-motherboard',
    shortRole: 'Vision PQ1 4K AI upscaling SoC and T-Con timing board',
    functionDesc:
      'Processes incoming 4K/144Hz video streams in real time, running neural sharpening, motion interpolation, local pixel wear-leveling, and smart TV OS apps from a single heatsinked mainboard.',
    specs: [
      { label: 'Image SoC', value: 'Vision PQ1 Quad-Core + NPU' },
      { label: 'Memory / OS', value: '4GB DDR4 · 32GB eMMC Flash' },
      { label: 'Tone Mapping', value: '12-Bit Dynamic Frame-by-Frame' },
      { label: 'Thermal', value: 'Extruded Finned Aluminum Sink' },
    ],
    funFact:
      'Inside the PQ1 chip, a dedicated OLED pixel-tracking memory map monitors cumulative brightness on all 8.3 million pixels to prevent static-logo burn-in.',
    materials: '6-layer FR-4 PCB, extruded aluminum heatsink, copper T-Con ribbons',
  },
  {
    id: 'view-power-supply',
    deviceId: 'vision-view-65',
    name: 'Power Supply',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'view-power-supply',
    shortRole: '280W low-profile internal AC/DC switching power board',
    functionDesc:
      'Steps down 100–240V wall power into high-current 24V rails for the OLED panel and speaker amplifiers alongside an ultra-low 0.4W standby rail for instant remote wake.',
    specs: [
      { label: 'Peak Output', value: '280W Continuous Regulated' },
      { label: 'Standby Draw', value: '< 0.4 W Eco Standby' },
      { label: 'Protection', value: 'Surge, Over-Volt & Thermal Cutoff' },
      { label: 'Profile', value: '16 mm Flat Planar Transformers' },
    ],
    funFact:
      'Flat planar transformers wound directly into circuit layers replace tall boxy copper coils so the power supply fits inside an ultra-slim wall-hugging TV.',
    materials: 'High-voltage yellow PCB, planar ferrite cores, solid electrolytic caps',
  },
  {
    id: 'view-speakers',
    deviceId: 'vision-view-65',
    name: 'Speakers',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'view-speakers',
    shortRole: '60W 2.2-channel integrated woofer and tweeter bar',
    functionDesc:
      'Pairs two racetrack stereo drivers along the lower bezel with dual rear-mounted long-throw woofers to deliver crisp dialogue and deep room-filling bass without an external box.',
    specs: [
      { label: 'Total Power', value: '60W RMS (2× 15W + 2× 15W Woofer)' },
      { label: 'Channels', value: '2.2-Channel Spatial Virtualizer' },
      { label: 'Frequency', value: '55 Hz – 20 kHz' },
      { label: 'Mounting', value: 'Rubber-Damped Isolation Frame' },
    ],
    funFact:
      'Opposing dual woofers mounted back-to-back cancel mechanical cabinet vibration so loud explosions never blur the razor-thin OLED glass.',
    materials: 'Damped ABS acoustic chambers, neodymium drivers, silicone bushings',
  },
  {
    id: 'view-wifi-bt',
    deviceId: 'vision-view-65',
    name: 'Wi-Fi / Bluetooth Module',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'view-wifi-bt',
    shortRole: 'Dual-band Wi-Fi 7 and Bluetooth 5.3 streaming card',
    functionDesc:
      'Positioned near the bottom non-metallic bezel edge for unobstructed signal reception, streaming high-bitrate 4K HDR video and linking wireless headphones or gamepads via Bluetooth 5.3.',
    specs: [
      { label: 'Wi-Fi Standard', value: 'Wi-Fi 7 (802.11be) 2×2 MIMO' },
      { label: 'Bluetooth', value: 'BT 5.3 Dual-Audio Headphone Link' },
      { label: 'Antennas', value: 'Printed Planar Copper Dipoles' },
      { label: 'Wake Support', value: 'Wake-on-LAN & Cast Ready' },
    ],
    funFact:
      'Placing the wireless card behind the plastic lower chin rather than behind the metal panel shield boosts 5 GHz and 6 GHz throughput by more than 4×.',
    materials: 'RF PCB module, stamped nickel shield, coaxial micro-cables',
  },
  {
    id: 'view-hdmi-usb',
    deviceId: 'vision-view-65',
    name: 'HDMI / USB Ports',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'view-hdmi-usb',
    shortRole: 'Side-facing 4× HDMI 2.1 (48 Gbps) and 3× USB I/O hub',
    functionDesc:
      'Angles high-speed HDMI 2.1 sockets, eARC audio return, USB 3.0 media ports, Gigabit Ethernet, and optical TOSLINK sideways so cables plug in cleanly even when flush wall-mounted.',
    specs: [
      { label: 'HDMI', value: '4× HDMI 2.1 (48 Gbps · 4K 144Hz · VRR)' },
      { label: 'Audio Return', value: 'HDMI eARC (Lossless Atmos / DTS:X)' },
      { label: 'USB & LAN', value: '3× USB-A + Gigabit RJ45 + Optical' },
      { label: 'Orientation', value: '90° Flush Wall-Mount Side Panel' },
    ],
    funFact:
      'Supporting full 48 Gbps HDMI 2.1 bandwidth requires gold-plated differential traces tuned to matching millimeter lengths on the motherboard.',
    materials: 'Shielded stainless port cages, gold contacts, ESD protection arrays',
  },
  {
    id: 'view-remote',
    deviceId: 'vision-view-65',
    name: 'Remote Control',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'view-remote',
    shortRole: 'Machined aluminum Bluetooth remote with solar rear strip',
    functionDesc:
      'Connects over low-energy Bluetooth and IR with a tactile anodized directional ring, voice search microphone, and an indoor photovoltaic solar strip on the back eliminating disposable batteries.',
    specs: [
      { label: 'Connectivity', value: 'Bluetooth LE + Wide-Angle IR' },
      { label: 'Power', value: 'Indoor Solar Cell + USB-C Backup' },
      { label: 'Voice Input', value: 'Push-to-Talk Near-Field Mic' },
      { label: 'Chassis', value: 'Bead-Blasted Anodized Aluminum' },
    ],
    funFact:
      'An amorphous silicon solar panel on the rear face harvests energy even from dim indoor living room lamps—keeping the internal supercapacitor topped up indefinitely.',
    materials: 'Anodized aluminum shell, tactile dome switches, solar PV strip',
  },
  {
    id: 'view-wall-mount',
    deviceId: 'vision-view-65',
    name: 'Wall Mount',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'view-wall-mount',
    shortRole: 'Zero-gap VESA 300×300 steel bracket and locking rails',
    functionDesc:
      'Bolts directly into reinforced threaded steel bosses anchored to the TV’s internal structural frame, holding the 65-inch panel within 15 mm of a living room wall.',
    specs: [
      { label: 'Pattern', value: 'VESA 300 × 300 mm M6 Threaded' },
      { label: 'Wall Gap', value: '15 mm Slim-Flush Clearance' },
      { label: 'Material', value: '2.5 mm Powder-Coated Cold-Rolled Steel' },
      { label: 'Safety Factor', value: '4× Load Tested (85 kg Rating)' },
    ],
    funFact:
      'Built-in magnetic kickstand tabs on the lower mount arms tilt the TV 10° outward temporarily so you can plug in HDMI cables without taking the screen off the wall.',
    materials: 'Cold-rolled steel rails, M6 stainless machine bolts, magnetic catch',
  },

  // =========================================================================
  // VISION CAM ONE (Mirrorless Camera — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'cam-lens',
    deviceId: 'vision-cam-one',
    name: 'Lens',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'cam-lens',
    shortRole: '50mm f/1.4 multi-coated prime optical barrel',
    functionDesc:
      'Focuses crisp, low-distortion light onto the full-frame sensor via 14 glass elements (including 3 aspherical and 2 ED elements), driven silently by dual linear focus motors and a manual knurled ring.',
    specs: [
      { label: 'Focal & Aperture', value: '50 mm · f/1.4 – f/16 (11-Blade)' },
      { label: 'Optical Design', value: '14 Elements in 11 Groups' },
      { label: 'Autofocus', value: 'Dual Linear Silent Stepping Motors' },
      { label: 'Filter Thread', value: '67 mm Anodized Front Ring' },
    ],
    funFact:
      'Nano-crystal anti-reflective coatings inside the lens have refractive indices tuned at the nanometer scale to kill ghosting and flare when shooting directly into sunsets.',
    materials: 'Low-dispersion optical glass, anodized aluminum barrel, brass bayonet',
  },
  {
    id: 'cam-sensor',
    deviceId: 'vision-cam-one',
    name: 'Image Sensor',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'cam-sensor',
    shortRole: '45MP full-frame stacked CMOS sensor with 5-axis IBIS',
    functionDesc:
      'Captures 36 × 24 mm full-frame 14-bit RAW frames at up to 30 fps while floating on a magnetic 5-axis voice-coil suspension that counteracts pitch, yaw, roll, X, and Y handshake.',
    specs: [
      { label: 'Resolution', value: '45.7 MP (8256 × 5504 px)' },
      { label: 'Sensor Format', value: '36 × 24 mm BSI Stacked CMOS' },
      { label: 'Dynamic Range', value: '14.8 Stops · Dual Native ISO' },
      { label: 'Stabilization', value: '5-Axis 8.0-Stop Magnetic IBIS' },
    ],
    funFact:
      'The sensor also vibrates ultrasonically at 30,000 Hz on every power-off to shake microscopic dust specks off the low-pass filter glass.',
    materials: 'Monocrystalline stacked CMOS wafer, ceramic carrier, copper IBIS coils',
  },
  {
    id: 'cam-shutter-button',
    deviceId: 'vision-cam-one',
    name: 'Shutter Button',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'cam-shutter-button',
    shortRole: 'Two-stage half-press autofocus and release switch',
    functionDesc:
      'Positioned ergonomically atop the right-hand grip angled toward the index finger: a feather-light half-press locks continuous eye autofocus and exposure, while full travel fires the shutter.',
    specs: [
      { label: 'Stages', value: 'Two-Stage Gold Leaf Contact Switch' },
      { label: 'Half-Press Force', value: '95 gf Smooth Tactile Detent' },
      { label: 'Full-Press Force', value: '210 gf Low-Shock Release' },
      { label: 'Surrounding', value: 'Integrated On/Off Lever + Front Dial' },
    ],
    funFact:
      'High-end shutter buttons use dual curved gold-plated leaf springs rather than cheap snap domes so half-pressing feels silky smooth without disturbing sharp handheld exposures.',
    materials: 'CNC anodized aluminum cap, gold leaf contacts, rubber weather boot',
  },
  {
    id: 'cam-display-screen',
    deviceId: 'vision-cam-one',
    name: 'Display Screen',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'cam-display-screen',
    shortRole: '3.2-inch 2.1M-dot vari-angle capacitive rear LCD',
    functionDesc:
      'Displays live exposure histograms, focus peaking, zebras, and touch-to-track AF targets on a rugged hinge that flips outward 180° for low-angle or overhead framing.',
    specs: [
      { label: 'Panel', value: '3.2-inch 2.1M-Dot Wide-Gamut LCD' },
      { label: 'Articulation', value: '3-Axis Flip-Out Vari-Angle Hinge' },
      { label: 'Touch', value: 'Capacitive Touch-AF & Menu Control' },
      { label: 'Luminance', value: '1,100 nits Sunny-Day Mode' },
    ],
    funFact:
      'Closing the screen inward with the glass facing the camera body shields the LCD from backpack scratches while hiking.',
    materials: 'Tempered glass, magnesium rear frame, hollow multi-axis ribbon hinge',
  },
  {
    id: 'cam-battery',
    deviceId: 'vision-cam-one',
    name: 'Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'cam-battery',
    shortRole: '2,280 mAh high-discharge smart Li-Ion camera pack',
    functionDesc:
      'Slides into the insulated grip chamber to power burst shooting, 8K video encoding, and IBIS coils, reporting exact remaining shot percentage and cell age to the camera processor.',
    specs: [
      { label: 'Capacity', value: '2,280 mAh / 16.4 Wh @ 7.2 V' },
      { label: 'CIPA Rating', value: '680 Shots · 140 min 4K Video' },
      { label: 'In-Body Charge', value: 'USB-C PD Continuous Power' },
      { label: 'Telemetry', value: 'Chip-Tracked Remaining % & Cycles' },
    ],
    funFact:
      'Using a dual-cell 7.2V pack instead of a single 3.7V cell doubles voltage efficiency for the heavy lens focusing motors and mechanical shutter solenoids.',
    materials: 'Flame-retardant ABS shell, dual Li-Ion cells, 5-pin gold contact block',
  },
  {
    id: 'cam-sd-slot',
    deviceId: 'vision-cam-one',
    name: 'Memory Card Slot',
    category: 'Storage',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'cam-sd-slot',
    shortRole: 'Weather-sealed dual CFexpress Type B & UHS-II SD bay',
    functionDesc:
      'Writes massive 45MP RAW bursts and 8K video streams simultaneously across redundant dual card slots behind a gasketed spring-latch side door.',
    specs: [
      { label: 'Slot A', value: 'CFexpress Type B (1,700 MB/s Write)' },
      { label: 'Slot B', value: 'SDXC UHS-II (300 MB/s)' },
      { label: 'Modes', value: 'Simultaneous Backup / Overflow / RAW+JPEG' },
      { label: 'Seal', value: 'EPDM Foam Perimeter Gasket' },
    ],
    funFact:
      'CFexpress Type B cards are actually tiny ruggedized PCIe NVMe SSDs inside a thumb-sized shell—delivering 5× the write speed of standard SD cards.',
    materials: 'Stainless steel card cages, gold spring pins, weather-sealed door',
  },
  {
    id: 'cam-flash',
    deviceId: 'vision-cam-one',
    name: 'Flash',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'cam-flash',
    shortRole: 'Integrated pop-up strobe and multi-interface hot shoe',
    functionDesc:
      'Provides balanced daylight-calibrated fill flash from a compact high-voltage capacitor Xenon tube, alongside a standard locking metal hot shoe for studio radio triggers.',
    specs: [
      { label: 'Guide Number', value: 'GN 12 (ISO 100 · Meters)' },
      { label: 'Color Temp', value: '5,500 K Daylight Balanced' },
      { label: 'Sync Speed', value: '1/250 s Mechanical · HSS Ready' },
      { label: 'Hot Shoe', value: 'Stainless Multi-Contact Rail' },
    ],
    funFact:
      'Inside the flash module, a step-up circuit charges a capacitor to over 300 volts in two seconds so the Xenon tube can fire an intense microsecond burst of light.',
    materials: 'Xenon flash tube, Fresnel polycarbonate diffuser, stainless hot shoe',
  },
  {
    id: 'cam-viewfinder',
    deviceId: 'vision-cam-one',
    name: 'Viewfinder',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'cam-viewfinder',
    shortRole: '5.76M-dot 120Hz OLED electronic viewfinder and eyecup',
    functionDesc:
      'Projects a real-time exposure preview through a 4-element glass diopter optic inside a shaded rubber eyecup, letting photographers see exact depth of field and color in harsh daylight.',
    specs: [
      { label: 'Micro-OLED', value: '5.76 Million Dots · 120Hz' },
      { label: 'Magnification', value: '0.80× Full-Frame Equivalent' },
      { label: 'Diopter', value: '-4.0 to +2.0 m⁻¹ Adjustment' },
      { label: 'Eye Sensor', value: 'IR Auto-Switch EVF / Rear LCD' },
    ],
    funFact:
      'An infrared proximity sensor right below the viewfinder glass instantly switches off the rear screen and wakes the EVF the moment you lift the camera to your eye.',
    materials: '0.5" Silicon Micro-OLED, 4-element glass loupe, soft silicone eyecup',
  },
  {
    id: 'cam-body-grip',
    deviceId: 'vision-cam-one',
    name: 'Grip / Body',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'cam-body-grip',
    shortRole: 'Thixomolded magnesium-alloy chassis and textured handgrip',
    functionDesc:
      'Forms a rigid, lightweight skeleton anchoring the stainless lens mount, IBIS sensor assembly, and tripod socket while wrapping the deep right-hand grip in high-traction elastomer.',
    specs: [
      { label: 'Chassis', value: 'AZ91D Magnesium Alloy Monocoque' },
      { label: 'Weather Seal', value: 'Dust & Moisture Sealed Seams' },
      { label: 'Grip Wrap', value: 'Micro-Pebbled Elastomer Skin' },
      { label: 'Mount', value: 'Stainless 4-Screw Bayonet Flange' },
    ],
    funFact:
      'Magnesium alloy is 33% lighter than aluminum yet absorbs high-frequency mechanical shutter vibrations naturally for sharper slow-shutter frames.',
    materials: 'Thixomolded magnesium alloy, vulcanized grip rubber, stainless mount',
  },
  {
    id: 'cam-mode-dial',
    deviceId: 'vision-cam-one',
    name: 'Mode Dial',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'cam-mode-dial',
    shortRole: 'Locking machined aluminum exposure mode and custom dial',
    functionDesc:
      'Lets photographers switch instantly by feel between Manual, Aperture Priority, Shutter Priority, Program, Video, and 3 Custom User presets via crisp mechanical ball-detent clicks.',
    specs: [
      { label: 'Modes', value: 'P / A / S / M / Video / C1–C3' },
      { label: 'Detents', value: 'Spring-Loaded Steel Ball Bearings' },
      { label: 'Safety Lock', value: 'Center Push-Release Pin' },
      { label: 'Material', value: 'Diamond-Knurled Anodized Aluminum' },
    ],
    funFact:
      'Spring-loaded steel ball bearings click into tiny machined V-grooves beneath the dial, giving tactile precision even when wearing thick winter gloves.',
    materials: 'CNC anodized aluminum, laser-engraved legends, stainless ball detents',
  },

  // =========================================================================
  // VISION HOME ONE (Smart Speaker — 10 Selectable 3D Parts)
  // =========================================================================
  {
    id: 'home-body',
    deviceId: 'vision-home-one',
    name: 'Speaker Grille / Body',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'home-body',
    shortRole: '360° acoustically transparent mesh cylinder and damped base',
    functionDesc:
      'Surrounds the internal woofer and electronics in an acoustically zero-loss 3D knit fabric sleeve stretched over an injection-molded skeleton and weighted silicone vibration-isolation foot.',
    specs: [
      { label: 'Weave', value: '3D Acoustic Seamless Knit' },
      { label: 'Transparency', value: '99.2% Acoustic Pass-Through' },
      { label: 'Base Pad', value: 'Weighted Sorbothane Foot Ring' },
      { label: 'Dimensions', value: '142 × 168 mm Cylinder' },
    ],
    funFact:
      'Ordinary speaker cloth muffles high frequencies above 10 kHz; 3D spacer knit creates microscopic honeycomb pores that let sound waves pass almost untouched while hiding hardware.',
    materials: 'Recycled acoustic polyester yarn, ABS inner cage, weighted silicone base',
  },
  {
    id: 'home-woofer',
    deviceId: 'vision-home-one',
    name: 'Woofer',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'home-woofer',
    shortRole: '4.0-inch long-throw neodymium bass driver',
    functionDesc:
      'Drives deep room-filling bass down to 45 Hz using a stiff aluminum-cone diaphragm, high-excursion rubber surround, and massive neodymium magnet slug cooled by aluminum pole vents.',
    specs: [
      { label: 'Cone Size', value: '4.0 inches (102 mm)' },
      { label: 'Excursion', value: '±10 mm Peak-to-Peak Travel' },
      { label: 'Magnet', value: 'N52 High-Flux Neodymium' },
      { label: 'Amplification', value: '45W Class-D Dedicated Channel' },
    ],
    funFact:
      'Real-time current sensing on the woofer voice coil lets the DSP predict cone excursion 5 milliseconds ahead, pushing bass deep without ever bottoming out.',
    materials: 'Anodized aluminum cone, nitrile rubber surround, N52 magnet, copper voice coil',
  },
  {
    id: 'home-tweeter',
    deviceId: 'vision-home-one',
    name: 'Tweeter',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'home-tweeter',
    shortRole: '20mm silk-dome omnidirectional high-frequency transducer',
    functionDesc:
      'Radiates crisp vocals and cymbals evenly 360 degrees into a precision-molded acoustic phase-plug diffuser cone mounted directly above the woofer chamber.',
    specs: [
      { label: 'Dome Diameter', value: '20 mm Treated Silk' },
      { label: 'Frequency Band', value: '2.2 kHz – 24 kHz' },
      { label: 'Dispersion', value: '360° Conical Waveguide' },
      { label: 'Amplification', value: '20W Ultra-Low-THD Class-D' },
    ],
    funFact:
      'Aiming the tweeter straight upward into a mathematically curved parabolic diffuser creates uniform sound clarity anywhere in the room without sweet-spot seating.',
    materials: 'Damped silk dome, ferrofluid gap cooling, polycarbonate waveguide horn',
  },
  {
    id: 'home-mic-array',
    deviceId: 'vision-home-one',
    name: 'Microphone Array',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'home-mic-array',
    shortRole: '6-element radial MEMS far-field voice pickup ring',
    functionDesc:
      'Captures voice commands across noisy rooms using six phase-matched MEMS microphones arranged in a perimeter circle for acoustic beamforming and echo cancellation.',
    specs: [
      { label: 'Elements', value: '6× Digital PDM MEMS Mics' },
      { label: 'SNR', value: '69 dB High-Sensitivity Pickup' },
      { label: 'Beamforming', value: '360° Directional Null Steering' },
      { label: 'Mute Switch', value: 'Hardware Power Cut Circuit' },
    ],
    funFact:
      'By subtracting the exact audio waveform being sent to the woofer in real time, the mic ring hears quiet whispers even when music is playing at full volume.',
    materials: 'Circular flex PCB, acoustic elastomer gaskets, stainless mesh ports',
  },
  {
    id: 'home-motherboard',
    deviceId: 'vision-home-one',
    name: 'Motherboard / Chip',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'home-motherboard',
    shortRole: 'Quad-core DSP audio processor and amplifier mainboard',
    functionDesc:
      'Runs neural wake-word detection, spatial room tuning, and dual Class-D amplification stages on a dense 8-layer circular logic board mounted horizontally inside the chassis.',
    specs: [
      { label: 'SoC', value: 'Quad-Core ARM + Neural DSP' },
      { label: 'Memory', value: '2GB LPDDR4 + 8GB eMMC' },
      { label: 'DAC', value: '32-Bit / 192 kHz Low-Jitter' },
      { label: 'Amplifiers', value: 'Dual Monolithic Class-D ICs' },
    ],
    funFact:
      'Circular PCBs waste slightly more panel stock than rectangles, yet fitting the exact cylinder cross-section keeps internal speaker air volume maximized for deeper bass.',
    materials: '8-layer circular FR-4 PCB, aluminum EMI cans, high-conductivity thermal pads',
  },
  {
    id: 'home-wifi-bt',
    deviceId: 'vision-home-one',
    name: 'Wi-Fi / Bluetooth Module',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'home-wifi-bt',
    shortRole: 'Tri-band Wi-Fi 6E, Bluetooth 5.3, and Thread smart-home radio',
    functionDesc:
      'Streams lossless multi-room audio over Wi-Fi 6E while doubling as a Matter-over-Thread border router to bridge smart bulbs, locks, and thermostats across the home.',
    specs: [
      { label: 'Wi-Fi', value: 'Tri-Band 2×2 Wi-Fi 6E' },
      { label: 'Bluetooth', value: '5.3 Dual-Stream Audio' },
      { label: 'Smart Home', value: 'Thread 1.3 + Matter Controller' },
      { label: 'Antennas', value: 'Twin Stamped LDS Mezzanine' },
    ],
    funFact:
      'Positioning the wireless antennas near the top dome keeps signals clear of the heavy iron woofer magnet below.',
    materials: 'RF shield housing, ceramic diplexer, stamped copper LDS antennas',
  },
  {
    id: 'home-psu',
    deviceId: 'vision-home-one',
    name: 'Power Supply',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'home-psu',
    shortRole: '65W internal AC-to-DC low-noise switching supply',
    functionDesc:
      'Converts household AC wall voltage cleanly into ripple-free 24V amplifier rails and 5V logic power inside an isolated lower base bay without an external brick.',
    specs: [
      { label: 'Output', value: '65W Peak (24V / 5V Dual Rail)' },
      { label: 'Input', value: '100–240V Universal AC' },
      { label: 'Efficiency', value: '91% Active-Clamp Flyback' },
      { label: 'Isolation', value: '4 kV Reinforced Barrier' },
    ],
    funFact:
      'High-frequency switching above 130 kHz keeps switching noise completely outside the audible spectrum so the tweeter never emits faint hiss.',
    materials: 'Potted high-voltage PCB, polypropylene safety caps, ferrite transformer',
  },
  {
    id: 'home-touch-controls',
    deviceId: 'vision-home-one',
    name: 'Touch Controls',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'home-touch-controls',
    shortRole: 'Top glass capacitive volume, play/pause, and mic-mute plate',
    functionDesc:
      'Senses finger taps and circular volume gestures through etched satin top glass using etched copper capacitive electrodes coupled directly to the upper control board.',
    specs: [
      { label: 'Surface', value: 'Etched Anti-Fingerprint Glass' },
      { label: 'Sensing', value: '12-Zone Mutual Capacitance' },
      { label: 'Gestures', value: 'Tap, Hold, Circular Volume' },
      { label: 'Privacy', value: 'Dedicated Mic Mute Indicator' },
    ],
    funFact:
      'Mutual-capacitance sensing measures electric field distortion between adjacent electrodes, letting touch pads ignore humid kitchen steam while staying crisp to a light tap.',
    materials: 'Tempered etched glass, ITO capacitive electrode film, silicone bezel ring',
  },
  {
    id: 'home-led-ring',
    deviceId: 'vision-home-one',
    name: 'LED Ring',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'home-led-ring',
    shortRole: '24-LED addressable RGB perimeter halo lightguide',
    functionDesc:
      'Displays soft directional voice wake animations, volume arcs, and mute feedback around the top crown using 24 individually diffused RGB diodes inside an acrylic lightpipe.',
    specs: [
      { label: 'Diodes', value: '24× Addressable RGB SMD LEDs' },
      { label: 'Refresh', value: '120 Hz Smooth PWM Dimming' },
      { label: 'Diffuser', value: 'Opal Frosted Polycarbonate Ring' },
      { label: 'Ambient Dim', value: 'Automatic Light-Sensor Scaling' },
    ],
    funFact:
      'An integrated ambient light sensor automatically dims the LED halo at night so the speaker blends unobtrusively into a dark bedroom.',
    materials: 'Optical acrylic diffuser ring, white reflective solder-mask PCB, RGB LEDs',
  },
  {
    id: 'home-power-cable',
    deviceId: 'vision-home-one',
    name: 'Power Cable',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'home-power-cable',
    shortRole: 'Detachable braided figure-8 AC cord with flush base plug',
    functionDesc:
      'Routes household AC power cleanly through an angled recessed channel under the speaker base so the cylinder sits completely flat on tables or shelves.',
    specs: [
      { label: 'Connector', value: 'Recessed IEC C7 Locking Plug' },
      { label: 'Jacket', value: 'Color-Matched Nylon Braided' },
      { label: 'Length', value: '2.0 Meters (18 AWG Copper)' },
      { label: 'Exit Path', value: '90° Low-Profile Base Channel' },
    ],
    funFact:
      'Recessing the figure-8 socket 25 mm upward inside the base cavity creates a clean 90-degree bend without kinking the braided copper conductors.',
    materials: 'Woven nylon sleeve, TPE strain relief, 18 AWG oxygen-free copper',
  },

  // =========================================================================
  // VISION BUDS ONE (Wireless Earbuds + Case — 10 Selectable 3D Parts)
  // =========================================================================
  {
    id: 'buds-left-earbud',
    deviceId: 'vision-buds-one',
    name: 'Left Earbud',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'buds-left-earbud',
    shortRole: 'Ergonomic left acoustic shell, pinch stem, and ANC mics',
    functionDesc:
      'Houses the left Bluetooth 5.4 receiver, optical in-ear wear sensor, force-touch pinch stem, dual beamforming call microphones, and acoustic chamber tuned for zero ear fatigue.',
    specs: [
      { label: 'Weight', value: '4.8 g Ultra-Light Shell' },
      { label: 'Protection', value: 'IP54 Dust & Sweat Seal' },
      { label: 'Control', value: 'Capacitive Force-Sensing Stem' },
      { label: 'Wear Detect', value: 'Skin-Contact IR Optical Sensor' },
    ],
    funFact:
      'Laser-welding the two polycarbonate halves along an invisible micro-seam seals out sweat while tolerating tiny internal pressure changes when tapped.',
    materials: 'High-gloss acoustic ABS/PC polymer, gold charging contacts, stainless mesh',
  },
  {
    id: 'buds-right-earbud',
    deviceId: 'vision-buds-one',
    name: 'Right Earbud',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'buds-right-earbud',
    shortRole: 'Ergonomic right acoustic shell, stem, and low-latency sync',
    functionDesc:
      'Mirrors the left bud with independent Bluetooth LE dual-channel audio reception, bone-conduction voice accelerometer, and twin external wind-shielded microphones.',
    specs: [
      { label: 'Weight', value: '4.8 g Balanced Fit' },
      { label: 'Radio Sync', value: 'Independent Dual-Channel BT 5.4' },
      { label: 'Voice Sensor', value: 'Jaw-Vibration Accelerometer' },
      { label: 'Charging Pins', value: 'Dual Gold Base Rings' },
    ],
    funFact:
      'A tiny accelerometer detects vibrations conducted through your jawbone during calls so the earbud knows precisely when you are speaking versus background street noise.',
    materials: 'Acoustic-grade polymer shell, titanium mic mesh, gold-plated stem rings',
  },
  {
    id: 'buds-left-tip',
    deviceId: 'vision-buds-one',
    name: 'Left Ear Tip',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'buds-left-tip',
    shortRole: 'Medical-grade silicone passive acoustic seal (Left)',
    functionDesc:
      'Conforms gently to the left ear canal to block high-frequency ambient chatter passively and lock in deep sub-bass pressure without discomfort.',
    specs: [
      { label: 'Material', value: 'Platinum-Cured Liquid Silicone' },
      { label: 'Isolation', value: '-22 dB Passive Attenuation' },
      { label: 'Nozzle Core', value: 'Oval Snap-Lock Retention Ring' },
      { label: 'Wax Guard', value: 'Integrated Micro-Woven Screen' },
    ],
    funFact:
      'Without a tight silicone seal, active noise cancellation loses most of its bass efficiency—the physical ear tip handles everything above 2 kHz automatically.',
    materials: 'Medical-grade liquid silicone rubber, acoustic wax-mesh baffle',
  },
  {
    id: 'buds-right-tip',
    deviceId: 'vision-buds-one',
    name: 'Right Ear Tip',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'buds-right-tip',
    shortRole: 'Medical-grade silicone passive acoustic seal (Right)',
    functionDesc:
      'Seals the right ear canal cleanly with dual-durometer thickness—softer outer skirt for comfort and firmer inner nozzle collar to resist deformation.',
    specs: [
      { label: 'Durometer', value: 'Dual-Shore 30A / 50A Silicone' },
      { label: 'Fit Check', value: 'Internal Feedback Mic Seal Test' },
      { label: 'Mount', value: 'Keyed Oval Acoustic Nozzle' },
      { label: 'Finish', value: 'Hypoallergenic Matte Soft-Touch' },
    ],
    funFact:
      'Using an inward-facing microphone, the earbuds briefly play an ultrasonic chime to measure whether your left or right tip has a perfect acoustic seal.',
    materials: 'Dual-durometer platinum-cured silicone, hydrophobic dust screen',
  },
  {
    id: 'buds-left-driver',
    deviceId: 'vision-buds-one',
    name: 'Left Speaker Driver',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'buds-left-driver',
    shortRole: '11mm titanium-coated dynamic micro-transducer (Left)',
    functionDesc:
      'Converts amplified digital audio into crisp sound inside the left nozzle using an ultra-light titanium-coated dome and high-flux micro-neodymium magnet.',
    specs: [
      { label: 'Diameter', value: '11.0 mm Dynamic Micro-Driver' },
      { label: 'Diaphragm', value: 'Titanium-Plated Polymer Dome' },
      { label: 'Response', value: '18 Hz – 22 kHz' },
      { label: 'Distortion', value: '< 0.15% THD at 1 kHz' },
    ],
    funFact:
      'Microscopic copper-clad aluminum wire thinner than a human hair makes up the voice coil, keeping moving mass light enough for lightning-fast treble transients.',
    materials: 'Titanium-vapor dome, micro-neodymium ring magnet, CCAW voice coil',
  },
  {
    id: 'buds-right-driver',
    deviceId: 'vision-buds-one',
    name: 'Right Speaker Driver',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'buds-right-driver',
    shortRole: '11mm titanium-coated dynamic micro-transducer (Right)',
    functionDesc:
      'Acoustically sensitivity-matched within 0.5 dB to the left transducer so stereo imaging stays dead center across both music and active noise cancellation.',
    specs: [
      { label: 'Diameter', value: '11.0 mm Dynamic Micro-Driver' },
      { label: 'Matching', value: '±0.5 dB Factory Pair Calibration' },
      { label: 'Impedance', value: '16 Ohms Nominal' },
      { label: 'Venting', value: 'Front/Rear Pressure Relief Port' },
    ],
    funFact:
      'Tiny calibrated pressure-relief vents behind the driver prevent that plugged-ear "stethoscope" thud when walking or running.',
    materials: 'Titanium-coated diaphragm, brass pole piece, porous tuning mesh',
  },
  {
    id: 'buds-battery',
    deviceId: 'vision-buds-one',
    name: 'Battery (Per Earbud)',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'buds-battery',
    shortRole: 'Dual 55 mAh laser-welded stainless coin lithium cells',
    functionDesc:
      'Fits compactly inside each earbud body to deliver up to 8 hours of ANC playback per charge while supporting rapid 3C top-ups inside the magnetic pocket case.',
    specs: [
      { label: 'Capacity', value: '55 mAh × 2 (0.21 Wh Each)' },
      { label: 'Form Factor', value: '1254 Cylindrical Coin Cell' },
      { label: 'Fast Charge', value: '10 min Case Dock = 3h Audio' },
      { label: 'Protection', value: 'Onboard NTC Thermal Cutoff' },
    ],
    funFact:
      'Miniaturized steel-can coin cells replaced rigid pouch packs in earbuds because circular cells resist swelling across over 800 fast-charge cycles.',
    materials: 'Laser-welded 316L stainless steel can, high-rate Li-Ion jellyroll',
  },
  {
    id: 'buds-charging-case',
    deviceId: 'vision-buds-one',
    name: 'Charging Case',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'buds-charging-case',
    shortRole: 'Pebble-contoured magnetic dock with stainless snap hinge',
    functionDesc:
      'Protects and aligns both earbuds using polarized N52 magnets, detects open/close states instantaneously via a Hall-effect sensor, and triggers instant device pairing.',
    specs: [
      { label: 'Hinge', value: 'Spring-Loaded Stainless Pivot' },
      { label: 'Retention', value: 'Multi-Pole Neodymium Snap Docks' },
      { label: 'Total Weight', value: '44 g Empty / 53.6 g Loaded' },
      { label: 'Sensor', value: 'Zero-Power Hall Lid Detector' },
    ],
    funFact:
      'When you flip open the lid, a tiny Hall-effect chip senses the moving magnet before the hinge even reaches halfway, waking the earbuds in milliseconds.',
    materials: 'Matte anodized-feel polycarbonate, MIM stainless hinge, neodymium magnets',
  },
  {
    id: 'buds-case-battery',
    deviceId: 'vision-buds-one',
    name: 'Case Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'buds-case-battery',
    shortRole: '600 mAh high-density reserve pouch for 3.5 extra recharges',
    functionDesc:
      'Tucked neatly between the left and right earbud cradles inside the lower case housing, providing 36 total hours of combined listening and powering wireless Qi pads.',
    specs: [
      { label: 'Capacity', value: '600 mAh / 2.28 Wh Li-Po' },
      { label: 'Extra Charges', value: '3.5 Full Earbud Recharges' },
      { label: 'Step-Up', value: '5V Synchronous Boost Converter' },
      { label: 'Wireless RX', value: 'Qi Induction Foil Backing' },
    ],
    funFact:
      'Because the case battery sits at 3.8V while the earbuds expect 5V charging rails, a high-efficiency boost IC inside the case steps voltage up cleanly with minimal heat.',
    materials: 'Laminated Li-Po pouch, nickel-tab flex lead, thermal graphite sheet',
  },
  {
    id: 'buds-usbc-port',
    deviceId: 'vision-buds-one',
    name: 'USB-C Charging Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'buds-usbc-port',
    shortRole: 'Water-resistant bottom USB-C receptacle and power PCB',
    functionDesc:
      'Accepts universal USB-C 5V fast charging and firmware updates through a corrosion-resistant stainless steel tongue bordered by a front battery status LED.',
    specs: [
      { label: 'Standard', value: 'USB Type-C (5V / 1.5A Input)' },
      { label: 'Protection', value: 'Moisture & OVP Surge Guard' },
      { label: 'Indicator', value: 'RGB Case Charge LED Lightpipe' },
      { label: 'Mounting', value: 'Through-Board Reinforced Shield' },
    ],
    funFact:
      'Over-voltage clamping diodes beside the USB-C pins protect the tiny 600 mAh case cell even if plugged into a high-wattage 140W laptop charger.',
    materials: 'Stainless USB-C shell, gold-plated 12-pin tongue, FR-4 charge PCB',
  },

  // =========================================================================
  // VISION DRONE ONE (Camera Drone — 10 Selectable 3D Parts)
  // =========================================================================
  {
    id: 'drone-body',
    deviceId: 'vision-drone-one',
    name: 'Drone Body',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'drone-body',
    shortRole: 'Aerodynamic carbon-composite fuselage and folding motor arms',
    functionDesc:
      'Unites four lightweight hollow motor booms around a vented central airframe that channels prop wash downward over the internal flight electronics for continuous cooling.',
    specs: [
      { label: 'Airframe', value: 'Carbon-Filled Nylon Composite' },
      { label: 'Takeoff Weight', value: '590 g Folding Quadcopter' },
      { label: 'Cooling Ducts', value: 'Ram-Air Belly Intake Channels' },
      { label: 'Motors', value: '4× 2206 Brushless Outrunners' },
    ],
    funFact:
      'Using glass- and carbon-reinforced composite instead of pure aluminum shaves nearly 180 grams off the frame while flexing slightly on hard landings without bending permanently.',
    materials: 'Carbon-fiber composite shell, CNC anodized motor bells, titanium hinge pins',
  },
  {
    id: 'drone-prop-fl',
    deviceId: 'vision-drone-one',
    name: 'Front-Left Propeller',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'drone-prop-fl',
    shortRole: 'Clockwise low-noise swept-tip rotor (Front-Left)',
    functionDesc:
      'Generates forward-left vertical lift using quiet swept wingtips and flexible glass-nylon blades that twist predictably under high RPM for crisp hover stability.',
    specs: [
      { label: 'Rotation', value: 'Clockwise (CW) Locked Hub' },
      { label: 'Diameter', value: '7.5 inches (190 mm)' },
      { label: 'Mount', value: 'Spring Twist-Lock Quick Release' },
      { label: 'Noise Tip', value: 'Swept Low-Vortex Trailing Edge' },
    ],
    funFact:
      'Sawtooth and swept propeller tips break up air turbulence at the blade edge, dropping perceived drone whine by roughly 4 decibels.',
    materials: 'Glass-fiber reinforced polyamide, anodized quick-lock hub',
  },
  {
    id: 'drone-prop-fr',
    deviceId: 'vision-drone-one',
    name: 'Front-Right Propeller',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'drone-prop-fr',
    shortRole: 'Counter-clockwise low-noise swept-tip rotor (Front-Right)',
    functionDesc:
      'Spins opposite the front-left rotor to cancel rotational torque cleanly while providing rapid differential thrust for pitch and roll maneuvers.',
    specs: [
      { label: 'Rotation', value: 'Counter-Clockwise (CCW)' },
      { label: 'Dynamic RPM', value: '3,200 – 14,500 RPM' },
      { label: 'Balance', value: 'Laser-Checked < 0.02 g·mm' },
      { label: 'Safety Key', value: 'Silver Hub Orientation Color' },
    ],
    funFact:
      'Even a tiny 0.1-gram imbalance in a 12,000 RPM drone blade produces jittery "jello" ripples in 4K video—each blade is laser balanced at the factory.',
    materials: 'Glass-reinforced polymer blades, bayonet steel locking pin',
  },
  {
    id: 'drone-prop-rl',
    deviceId: 'vision-drone-one',
    name: 'Rear-Left Propeller',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'drone-prop-rl',
    shortRole: 'Counter-clockwise rear thrust rotor (Rear-Left)',
    functionDesc:
      'Controls rear-left altitude and forward pitch acceleration alongside the rear-right rotor, mounted slightly lower along the aft arms to avoid front-rotor downwash.',
    specs: [
      { label: 'Rotation', value: 'Counter-Clockwise (CCW)' },
      { label: 'Arm Offset', value: 'Stepped Downwash Clearance' },
      { label: 'Pitch', value: '4.2 inch Aerodynamic Twist' },
      { label: 'Top Speed', value: '72 km/h Sport Mode' },
    ],
    funFact:
      'Staggering the rear rotors slightly lower than the front pair keeps clean undisturbed air flowing into all four propellers during steep forward climbs.',
    materials: 'Glass-filled nylon composite, matte safety-stripe tip paint',
  },
  {
    id: 'drone-prop-rr',
    deviceId: 'vision-drone-one',
    name: 'Rear-Right Propeller',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'drone-prop-rr',
    shortRole: 'Clockwise rear thrust rotor (Rear-Right)',
    functionDesc:
      'Completes the cross-coupled CW/CCW X-frame geometry so yaw turns are achieved effortlessly by speeding up one diagonal pair while slowing the other.',
    specs: [
      { label: 'Rotation', value: 'Clockwise (CW) Matched' },
      { label: 'Thrust', value: 'Up to 780 g Peak Lift' },
      { label: 'Max Wind', value: 'Level 6 (45 km/h Gusts)' },
      { label: 'Mount', value: 'Tool-Free Quarter-Turn Lock' },
    ],
    funFact:
      'Color-keyed bayonet pins physically prevent installing a clockwise propeller on a counter-clockwise motor shaft by mistake.',
    materials: 'Fiber-reinforced composite, high-visibility tip stripe',
  },
  {
    id: 'drone-gimbal',
    deviceId: 'vision-drone-one',
    name: 'Camera / Gimbal',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'drone-gimbal',
    shortRole: '4K 60fps 1/1.3-inch HDR camera on 3-axis brushless gimbal',
    functionDesc:
      'Suspends a 48MP 1/1.3-inch CMOS camera on three silent direct-drive brushless motors and silicone vibration dampers so horizon lines stay rock-steady in gusty wind.',
    specs: [
      { label: 'Sensor', value: '1/1.3" 48MP Dual-Native ISO' },
      { label: 'Video', value: '4K 60fps 10-Bit D-Log HDR' },
      { label: 'Stabilization', value: '3-Axis Brushless (±0.005°)' },
      { label: 'Dampers', value: '4× Silicone Suspension Balls' },
    ],
    funFact:
      'Microscopic coaxial ribbon cables thinner than dental floss pass through the hollow gimbal arms, carrying 4K raw video without fighting the delicate motor torque.',
    materials: 'CNC magnesium gimbal yoke, coated f/1.7 lens, brushless micro-motors',
  },
  {
    id: 'drone-battery',
    deviceId: 'vision-drone-one',
    name: 'Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'drone-battery',
    shortRole: '3,850 mAh 4S smart lithium flight pack with LED gauge',
    functionDesc:
      'Slides into the dorsal fuselage spine and locks with dual spring latches, powering all four motors for up to 38 minutes while auto-discharging safely during storage.',
    specs: [
      { label: 'Capacity', value: '3,850 mAh / 59.3 Wh (4S)' },
      { label: 'Flight Time', value: 'Up to 38 Minutes Hover' },
      { label: 'Weight', value: '248 g Slide-Lock Module' },
      { label: 'Safety', value: 'Auto Storage Self-Discharge' },
    ],
    funFact:
      'If left fully charged for more than 5 days, the smart BMS inside the pack gently bleeds energy down to 65% to protect cell longevity.',
    materials: 'High-discharge 4S LiPo cells, flame-retardant ABS cartridge, gold blade terminals',
  },
  {
    id: 'drone-flight-controller',
    deviceId: 'vision-drone-one',
    name: 'Motherboard / Flight Controller',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'drone-flight-controller',
    shortRole: 'Dual-IMU flight avionics, 4-in-1 ESC, and 15 km video link',
    functionDesc:
      'Samples redundant gyroscopes, accelerometers, barometer, and multi-constellation GPS thousands of times per second to command all four brushless speed controllers smoothly.',
    specs: [
      { label: 'Avionics', value: 'Redundant Dual-IMU + Barometer' },
      { label: 'ESC Stage', value: '4× 35A Sine-Wave Field Control' },
      { label: 'Navigation', value: 'GPS + Galileo + BeiDou GNSS' },
      { label: 'Video Link', value: '1080p60 Ocu-Vision 15 km' },
    ],
    funFact:
      'Foam-isolated IMU chips allow the flight controller to distinguish slow drone tilt from high-frequency motor buzz cleanly.',
    materials: 'High-copper 10-layer ESC/FC PCB, aluminum heatsink plate, U.FL RF pigtails',
  },
  {
    id: 'drone-landing-legs',
    deviceId: 'vision-drone-one',
    name: 'Landing Legs',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'drone-landing-legs',
    shortRole: 'Shock-absorbing struts raising gimbal clearance and housing antennas',
    functionDesc:
      'Elevates the delicate camera gimbal safely above grass and gravel during takeoff and touchdown while doubling as vertical dipoles for long-range radio reception.',
    specs: [
      { label: 'Clearance', value: '42 mm Gimbal Ground Buffer' },
      { label: 'Foot Tips', value: 'High-Friction Silicone Bumpers' },
      { label: 'Hidden Role', value: 'Integrated 2.4/5.8 GHz Antennas' },
      { label: 'Mount', value: 'Reinforced Arm Pivot Struts' },
    ],
    funFact:
      'Running the vertical telemetry antennas down inside the front landing legs keeps them as far away as possible from motor magnetic interference.',
    materials: 'Carbon-nylon struts, TPE shock pads, internal copper foil dipoles',
  },
  {
    id: 'drone-obstacle-sensors',
    deviceId: 'vision-drone-one',
    name: 'Obstacle Sensors',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'drone-obstacle-sensors',
    shortRole: 'Binocular stereo vision pods and downward Time-of-Flight array',
    functionDesc:
      'Builds a real-time 3D depth map of branches, walls, and terrain using wide-angle front stereo cameras paired with downward optical-flow and infrared altitude sensors.',
    specs: [
      { label: 'Forward Pod', value: 'Dual Wide-Angle Stereo Vision' },
      { label: 'Range', value: '0.5 m – 32 m Obstacle Detection' },
      { label: 'Belly Array', value: 'Infrared ToF + Optical Flow' },
      { label: 'Response', value: 'APAS Auto-Bypass Pathing' },
    ],
    funFact:
      'Even indoors with zero GPS signal, the downward optical-flow camera locks onto floor carpet patterns like an optical mouse to hold steady position.',
    materials: 'Dual glass fisheye lenses, IR laser diode emitter, magnesium sensor bracket',
  },

  // =========================================================================
  // VISION AIR ONE (Wi-Fi 7 Router — 10 Selectable 3D Parts)
  // =========================================================================
  {
    id: 'air-body',
    deviceId: 'vision-air-one',
    name: 'Router Body',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'air-body',
    shortRole: 'Thermal chimney enclosure with top convection vents',
    functionDesc:
      'Uses natural vertical chimney convection—drawing cool air through lower perimeter slots and exhausting heat cleanly through louvered top vents with zero noisy fans.',
    specs: [
      { label: 'Cooling', value: 'Fanless Chimney Convection' },
      { label: 'Finish', value: 'Matte Graphite Flame-Retardant' },
      { label: 'Vents', value: 'Laser-Slotted Upper Exhaust' },
      { label: 'Footprint', value: '240 × 154 × 54 mm' },
    ],
    funFact:
      'Sculpting a continuous slope inside the upper shell speeds up warm air exhaust by nearly 25%, keeping the Wi-Fi 7 SoC cool silently for years of 24/7 operation.',
    materials: 'Matte polycarbonate/ABS blend, aluminum thermal spine, rubber feet',
  },
  {
    id: 'air-antenna-1',
    deviceId: 'vision-air-one',
    name: 'Antenna 1',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'air-antenna-1',
    shortRole: 'Left high-gain dual-band 2.4 / 5 GHz articulated dipole blade',
    functionDesc:
      'Radiates omnidirectional wireless waves across rooms via a precision-etched copper PCB dipole inside a 90°-articulated blade connected through a shielded coaxial pigtail.',
    specs: [
      { label: 'Gain', value: '5.5 dBi High-Efficiency Blade' },
      { label: 'Bands', value: '2.4 GHz + 5 GHz Simultaneous' },
      { label: 'Articulation', value: '0°–90° Detented Swivel Hinge' },
      { label: 'Feedline', value: 'Low-Loss 50-Ohm Micro-Coax' },
    ],
    funFact:
      'Angling two outer blades outward at 30° helps catch signals from phones held both vertically and horizontally.',
    materials: 'Ultrasonically welded ABS blade, etched FR-4 dipole, gold IPEX connector',
  },
  {
    id: 'air-antenna-2',
    deviceId: 'vision-air-one',
    name: 'Antenna 2',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'air-antenna-2',
    shortRole: 'Center ultra-wide 6 GHz 320 MHz Wi-Fi 7 beamforming array',
    functionDesc:
      'Specializes in ultra-fast 6 GHz channels up to 320 MHz wide, pairing tightly with the outer blades to steer phased beamforming signals straight toward active laptops.',
    specs: [
      { label: 'Specialty', value: '6 GHz Ultra-Wide 320 MHz' },
      { label: 'Gain', value: '6.0 dBi Peak Radiation' },
      { label: 'Beamforming', value: '8-Stream MU-MIMO Phase Lock' },
      { label: 'Shielding', value: 'Choke-Balanced Base Balun' },
    ],
    funFact:
      'Because 6 GHz wavelengths are roughly half the length of 2.4 GHz waves, the internal etched copper antenna elements inside this center blade are compact high-precision meanders.',
    materials: 'Polycarbonate radome blade, Rogers high-frequency PCB element, coax feed',
  },
  {
    id: 'air-antenna-3',
    deviceId: 'vision-air-one',
    name: 'Antenna 3',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'air-antenna-3',
    shortRole: 'Right tri-band diversity dipole and IoT/MLO spatial leg',
    functionDesc:
      'Completes the three-blade spatial diversity array to support Wi-Fi 7 Multi-Link Operation (MLO), letting clients aggregate 5 GHz and 6 GHz streams at once.',
    specs: [
      { label: 'Technology', value: 'Wi-Fi 7 MLO Spatial Diversity' },
      { label: 'Gain', value: '5.5 dBi Balanced Dipole' },
      { label: 'Swivel', value: 'Reinforced Brass Torque Hinge' },
      { label: 'Polarization', value: 'Vertical / Tilted Dual Angle' },
    ],
    funFact:
      'Multi-Link Operation sends packets over two different frequency bands at the exact same moment—if microwave interference hits one band, the packet still arrives instantaneously.',
    materials: 'Matte ABS shroud, precision copper PCB trace, brass swivel barrel',
  },
  {
    id: 'air-motherboard',
    deviceId: 'vision-air-one',
    name: 'Motherboard / Processor',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'air-motherboard',
    shortRole: 'Quad-core 2.2 GHz network SoC and finned aluminum heatsink',
    functionDesc:
      'Routes gigabit packets at line speed using dedicated hardware NAT acceleration, 1GB DDR4 buffer RAM, and an extruded black anodized heatsink spanning almost the entire PCB.',
    specs: [
      { label: 'Network CPU', value: 'Quad-Core 2.2 GHz ARMv8' },
      { label: 'Packet Engine', value: 'Hardware 10Gbps Offload' },
      { label: 'Memory', value: '1GB DDR4 + 256MB SPI NAND' },
      { label: 'Cooling', value: 'Full-Width Extruded Heatsink' },
    ],
    funFact:
      'Without dedicated hardware packet-acceleration silicon, even a fast desktop processor would max out trying to encrypt and route 10 gigabits per second continuously.',
    materials: '8-layer high-Tg PCB, stamped EMI shields, extruded anodized aluminum heatsink',
  },
  {
    id: 'air-wifi-radio',
    deviceId: 'vision-air-one',
    name: 'Wi-Fi Radio Module',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'air-wifi-radio',
    shortRole: 'Shielded tri-band RF transceiver and high-power FEM stage',
    functionDesc:
      'Houses the 2.4 GHz, 5 GHz, and 6 GHz baseband transceivers plus low-noise amplifiers and power-amplifier front-end modules (FEMs) inside precision-soldered metal RF cans.',
    specs: [
      { label: 'Standard', value: 'IEEE 802.11be (Wi-Fi 7)' },
      { label: 'Throughput', value: 'Up to 12 Gbps Aggregate' },
      { label: 'Modulation', value: '4096-QAM Ultra-Dense Symbol' },
      { label: 'Isolation', value: '3× Compartment RF Shields' },
    ],
    funFact:
      '4096-QAM packs 12 bits of data into every single radio symbol—requiring ultra-clean metal shielding cans so internal clock noise never blurs the constellation grid.',
    materials: 'Nickel-silver EMI/RF cages, gallium-nitride FEM ICs, gold U.FL coaxial jacks',
  },
  {
    id: 'air-ethernet-ports',
    deviceId: 'vision-air-one',
    name: 'Ethernet Ports',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'air-ethernet-ports',
    shortRole: '1× 10GbE WAN and 4× 2.5GbE shielded RJ45 jack bank',
    functionDesc:
      'Provides multi-gigabit wired backhaul for fiber modems, NAS servers, and gaming rigs through magnetic isolation-transformer RJ45 receptacles with built-in link LEDs.',
    specs: [
      { label: 'WAN Port', value: '1× 10 Gigabit (Sky Accented)' },
      { label: 'LAN Ports', value: '4× 2.5 Gigabit RJ45' },
      { label: 'Magnetics', value: 'Integrated Isolation Transformers' },
      { label: 'USB Port', value: 'USB 3.2 NAS File Share' },
    ],
    funFact:
      'Inside every Ethernet jack sit tiny wire-wound isolation transformers that protect your computer and router up to 1,500 volts from ground loops across long building cables.',
    materials: 'Shielded stainless steel RJ45 cages, gold spring contacts, internal magnetics',
  },
  {
    id: 'air-psu',
    deviceId: 'vision-air-one',
    name: 'Power Supply',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'air-psu',
    shortRole: '48W ultra-low-ripple DC power conditioning stage',
    functionDesc:
      'Filters incoming 12V/4A DC input through solid polymer capacitors and shielded buck inductors to feed sensitive 6 GHz radio amplifiers with razor-flat voltage.',
    specs: [
      { label: 'Input Rating', value: '12V / 4.0A (48W Peak)' },
      { label: 'Ripple', value: '< 15 mV High-Purity Filtering' },
      { label: 'Inductors', value: 'Molded Shielded Power Chokes' },
      { label: 'Protection', value: 'ESD & Lightning Transient Guard' },
    ],
    funFact:
      'Clean voltage rails directly increase Wi-Fi range—any electrical ripple on power lines creates phase noise that reduces maximum 6 GHz throughput at distance.',
    materials: 'Solid polymer capacitors, ferrite power chokes, barrel jack PCB daughterboard',
  },
  {
    id: 'air-led-indicators',
    deviceId: 'vision-air-one',
    name: 'LED Indicators',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'air-led-indicators',
    shortRole: 'Front-edge optical lightpipes for Power, WAN, Wi-Fi, and Mesh',
    functionDesc:
      'Channels subtle diffused status light from surface-mount LEDs on the mainboard out to the matte front lip so network health is readable at a glance without room glare.',
    specs: [
      { label: 'Indicators', value: 'Power / Internet / 5G / 6G / Mesh' },
      { label: 'Lightguide', value: '5-Channel Frosted Acrylic Bar' },
      { label: 'Night Mode', value: 'Software Dimming / Off Toggle' },
      { label: 'Color Coding', value: 'Sky Blue Ready · Amber Fault' },
    ],
    funFact:
      'Molded optical acrylic lightpipes carry light around 90-degree bends from flat board LEDs straight to the curved front edge while preventing light bleed between adjacent icons.',
    materials: 'Optical polycarbonate lightpipe array, black opaque baffle, SMD LEDs',
  },
  {
    id: 'air-power-button',
    deviceId: 'vision-air-one',
    name: 'Power Button',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'air-power-button',
    shortRole: 'Rear tactile power switch, WPS pairing key, and pinhole reset',
    functionDesc:
      'Combines a crisp latching rear power rocker, instant encrypted WPS push-button pairing key, and recessed factory-reset micro-switch on a durable rear I/O control tab.',
    specs: [
      { label: 'Power Switch', value: 'Rear Tactile Latch / Soft Off' },
      { label: 'WPS Pairing', value: '2-Minute Encrypted Mesh Sync' },
      { label: 'Reset Key', value: 'Recessed 5-Second Tactile Pin' },
      { label: 'Lifespan', value: '50,000+ Actuation Cycles' },
    ],
    funFact:
      'Recessing the factory-reset switch behind a 1.5 mm pinhole keeps accidental bumps from ever wiping your home Wi-Fi name and security password.',
    materials: 'Anodized aluminum button caps, sealed silicone dome switches, rear PCB mount',
  },

  // =========================================================================
  // VISION KEYS ONE (Mechanical Keyboard — 10 Selectable 3D Parts)
  // =========================================================================
  {
    id: 'keys-case',
    deviceId: 'vision-keys-one',
    name: 'Keyboard Case / Frame',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'keys-case',
    shortRole: 'CNC-milled 6063 aluminum top bezel and weighted gasket tray',
    functionDesc:
      'Isolates typing vibrations from desktop surfaces using recessed silicone gasket socks cradling the switch plate inside a rigid 1.4 kg anodized aluminum housing.',
    specs: [
      { label: 'Material', value: 'CNC 6063 Bead-Blasted Aluminum' },
      { label: 'Mount Style', value: 'Poron & Silicone Gasket Isolation' },
      { label: 'Typing Angle', value: '6.5° Ergonomic Wedge' },
      { label: 'Dampening', value: 'Dual Poron Case & Plate Foam' },
    ],
    funFact:
      'Suspending the keyboard internals solely on soft silicone gaskets instead of metal screws eliminates hollow metallic ping and gives every keystroke a cushioned bottom-out.',
    materials: '6063 aluminum alloy, silicone gasket socks, acoustic Poron foam',
  },
  {
    id: 'keys-keycaps',
    deviceId: 'vision-keys-one',
    name: 'Keycap Set',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'keys-keycaps',
    shortRole: '84 double-shot sculpted PBT caps with crisp backlit legends',
    functionDesc:
      'Delivers textured fingertip grip across staggered Cherry-profile key rows using two-layer molded PBT plastic so key legends can never wear off even after decades of coding.',
    specs: [
      { label: 'Material', value: '1.5 mm Double-Shot Matte PBT' },
      { label: 'Profile', value: 'Sculpted Cherry Row Contours' },
      { label: 'Count', value: '84 Keys (75% ANSI Layout)' },
      { label: 'Stem Fit', value: 'Standard MX Cross Mount' },
    ],
    funFact:
      'PBT plastic resists developing shiny finger-oil spots far longer than standard ABS keycaps and creates a deeper, warmer "thock" acoustic pitch.',
    materials: 'Thick double-shot polybutylene terephthalate (PBT), translucent legend core',
  },
  {
    id: 'keys-switches',
    deviceId: 'vision-keys-one',
    name: 'Mechanical Switches',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'keys-switches',
    shortRole: 'Hot-swappable factory-lubed POM-stem mechanical switch bank',
    functionDesc:
      'Registers every key press through gold-alloy crosspoint leaf contacts seated inside self-lubricating POM stems with progressive stainless springs rated for 50 million clicks.',
    specs: [
      { label: 'Actuation', value: '45 gf at 2.0 mm Travel' },
      { label: 'Total Travel', value: '3.8 mm Pre-Lubed Smooth Rail' },
      { label: 'Contacts', value: '18K Gold Crosspoint Leaf' },
      { label: 'Mounting', value: '5-Pin Tool-Free Hot-Swap' },
    ],
    funFact:
      'Adding a tiny chamfered light diffuser lens directly inside each switch housing spreads underside RGB glow evenly onto the keycap legends.',
    materials: 'Polycarbonate top housing, nylon bottom, self-lubricating POM stem, stainless spring',
  },
  {
    id: 'keys-pcb',
    deviceId: 'vision-keys-one',
    name: 'PCB / Motherboard',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'keys-pcb',
    shortRole: '1.6 mm hot-swap QMK/VIA matrix board with ARM MCU',
    functionDesc:
      'Scans all 84 switches at 1,000 Hz zero-ghosting N-key rollover using anti-rebound diodes and Kailh hot-swap sockets mounted on a matte black flex-cut circuit board.',
    specs: [
      { label: 'MCU', value: 'ARM Cortex-M4 (QMK/VIA Open)' },
      { label: 'Polling Rate', value: '1,000 Hz Wired / 2.4GHz' },
      { label: 'Sockets', value: '84× Kailh Gold Hot-Swap Clips' },
      { label: 'LED Layout', value: 'South-Facing SMD Matrix' },
    ],
    funFact:
      'A tiny diode soldered beside every single switch lets you press all 84 keys simultaneously without false "ghost" keystrokes ever appearing.',
    materials: '1.6 mm ENIG matte-black FR-4 PCB, brass switch sockets, STM32 controller',
  },
  {
    id: 'keys-stabilisers',
    deviceId: 'vision-keys-one',
    name: 'Stabilisers',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'keys-stabilisers',
    shortRole: 'Tuned screw-in balance wires for Spacebar, Enter, and Shifts',
    functionDesc:
      'Keeps wide keys completely level no matter where your thumb hits the edge by linking twin slider housings with precision-straightened gold-plated steel torque wires.',
    specs: [
      { label: 'Locations', value: 'Space (6.25u), Enter, Shifts, Backspace' },
      { label: 'Wire Gauge', value: '1.6 mm Gold-Plated Steel' },
      { label: 'Mount', value: 'PCB Screw-In Zero-Rattle' },
      { label: 'Lube', value: 'Krytox Dielectric Dampened' },
    ],
    funFact:
      'Without steel stabiliser wires underneath, pressing the far left edge of a wide Spacebar would tilt it like a seesaw and jam the center switch stem.',
    materials: 'Nylon POM slider housings, straightened steel wire, silicone PCB washers',
  },
  {
    id: 'keys-usbc-cable',
    deviceId: 'vision-keys-one',
    name: 'USB-C Cable / Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'keys-usbc-cable',
    shortRole: 'Unified daughterboard USB-C port and coiled paracord cable',
    functionDesc:
      'Separates the rear USB-C receptacle onto a flexible JST daughterboard so typing flex on the main PCB never stresses the soldered cable connector.',
    specs: [
      { label: 'Interface', value: 'USB Type-C 1000Hz + Fast Charge' },
      { label: 'Daughterboard', value: 'Unified ESD-Protected Flex Hub' },
      { label: 'Cable', value: '1.8 m Double-Sleeved Coiled Paracord' },
      { label: 'Power Draw', value: '5V / 1.0A Peak Backlit Charge' },
    ],
    funFact:
      'Mounting the USB-C port on a separate daughterboard linked by a flexible ribbon is the secret that lets the main keyboard plate bounce freely on its gaskets.',
    materials: 'Anodized USB-C shell, braided nylon paracord jacket, gold-plated pins',
  },
  {
    id: 'keys-rgb-strip',
    deviceId: 'vision-keys-one',
    name: 'RGB LED Strip',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'keys-rgb-strip',
    shortRole: 'Side-diffused addressable RGB lightbar and per-key accent strip',
    functionDesc:
      'Paints subtle frosted desk underglow and layer-state cues using high-frequency flicker-free PWM LEDs tucked behind an opal polycarbonate diffuser bar.',
    specs: [
      { label: 'Zones', value: '18-LED Perimeter Underglow Bar' },
      { label: 'Color Depth', value: '16.8M Full 24-Bit RGB' },
      { label: 'Diffuser', value: 'Milky Opal Acrylic Lightguide' },
      { label: 'Modes', value: 'Reactive, Solid Cyan, Battery Gauge' },
    ],
    funFact:
      'Holding Function + Space briefly turns the perimeter strip into a visual battery meter from 10% to 100% without needing desktop software.',
    materials: 'Addressable WS2812-class SMD LEDs, frosted acrylic diffuser bar',
  },
  {
    id: 'keys-wrist-rest',
    deviceId: 'vision-keys-one',
    name: 'Wrist Rest',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'keys-wrist-rest',
    shortRole: 'Magnetic ergonomic palm support aligning wrist angle',
    functionDesc:
      'Snaps effortlessly against the front aluminum lip via concealed neodymium magnets to keep wrists neutral during marathon typing or gaming sessions.',
    specs: [
      { label: 'Attachment', value: 'Hidden N52 Magnetic Alignment' },
      { label: 'Slope', value: '6.5° Continuous Deck Match' },
      { label: 'Core', value: 'High-Density Viscoelastic Foam' },
      { label: 'Surface', value: 'Breathable Micro-Suede Wrap' },
    ],
    funFact:
      'Because the magnets sit recessed behind silicone bumpers, the wrist rest snaps cleanly into place without ever scratching the anodized aluminum keyboard front.',
    materials: 'Aluminum base tray, high-density memory foam, Alcantara-style fabric',
  },
  {
    id: 'keys-battery',
    deviceId: 'vision-keys-one',
    name: 'Battery (Wireless)',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'keys-battery',
    shortRole: '4,000 mAh dual flat pouch pack for multi-week untethered use',
    functionDesc:
      'Sits inside twin milled recesses in the lower case floor beneath foam dampening to deliver up to 240 hours of typing with RGB off or 48 hours fully lit.',
    specs: [
      { label: 'Capacity', value: '4,000 mAh / 14.8 Wh Dual Pouch' },
      { label: 'Endurance', value: 'Up to 240 Hours (LEDs Off)' },
      { label: 'Sleep Wake', value: '< 1 ms Instant First-Key Wake' },
      { label: 'Protection', value: 'Dual Thermal & Overcharge Guard' },
    ],
    funFact:
      'Placing two slim flat batteries symmetrically inside the bottom case adds clean acoustic mass while keeping the front typing height low.',
    materials: 'Twin laminated Li-Po pouches, JST-PH 3-pin NTC connector, insulating kapton',
  },
  {
    id: 'keys-bluetooth',
    deviceId: 'vision-keys-one',
    name: 'Bluetooth Module',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'keys-bluetooth',
    shortRole: 'Tri-host Bluetooth 5.3 + 2.4GHz wireless transceiver card',
    functionDesc:
      'Pairs simultaneously with three computers or tablets and switches active hosts instantaneously via Fn+1/2/3 while routing RF energy past a rear polycarbonate antenna window.',
    specs: [
      { label: 'Channels', value: '3× Bluetooth 5.3 + 1× 2.4GHz' },
      { label: 'Switch Time', value: '< 150 ms Instant Host Hop' },
      { label: 'Antenna', value: 'Rear Window Ceramic Chip Radiator' },
      { label: 'Encryption', value: '128-Bit AES BLE Link Security' },
    ],
    funFact:
      'Because an all-aluminum box blocks radio waves like a Faraday cage, a small precision-milled plastic RF window sits right behind this module.',
    materials: 'Nordic-class BLE SoC, ceramic chip antenna, stamped nickel RF shield',
  },

  // =========================================================================
  // VISION MOUSE ONE (Wireless Mouse — 10 Selectable 3D Parts)
  // =========================================================================
  {
    id: 'mouse-top-shell',
    deviceId: 'vision-mouse-one',
    name: 'Top Shell',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'mouse-top-shell',
    shortRole: '0.8 mm ultra-thin sculpted palm shell with grip coating',
    functionDesc:
      'Supports palm and claw grips comfortably at just 0.8 mm wall thickness through internal honeycombed structural ribs and an oleophobic matte soft-touch finish.',
    specs: [
      { label: 'Wall Thickness', value: '0.8 mm Thin-Wall Molded ABS' },
      { label: 'Total Weight', value: '56 g Complete Mouse Assembly' },
      { label: 'Grip Finish', value: 'Dry Matte Micro-Textured Coat' },
      { label: 'Frame Fit', value: 'Zero-Flex Snap Clip Architecture' },
    ],
    funFact:
      'Using Finite Element Analysis ribs on the underside achieves solid zero-creak stiffness at half the plastic weight of traditional mice without exterior holes.',
    materials: 'Thin-wall lightweight polycarbonate-ABS, matte UV elastomer coating',
  },
  {
    id: 'mouse-left-click',
    deviceId: 'vision-mouse-one',
    name: 'Left Click Button',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'mouse-left-click',
    shortRole: 'Separated tensioned left trigger paddle & 90M optical switch',
    functionDesc:
      'Detaches cleanly from the rear palm hump with pre-tensioned spring hinges so every click triggers an infrared beam optical switch in 0.2 ms with zero double-clicking.',
    specs: [
      { label: 'Switch Type', value: '90M-Click Infrared Optical' },
      { label: 'Debounce', value: '0.2 ms Zero-Delay Light Gate' },
      { label: 'Force', value: '58 gf Crisp Tactile Snap' },
      { label: 'Plunger', value: 'PTFE Anti-Wear Contact Pad' },
    ],
    funFact:
      'Optical mouse switches break a tiny beam of infrared light instead of slamming copper contacts together—eliminating mechanical bounce delay and wear-induced double clicks forever.',
    materials: 'Glass-filled nylon paddle, optical switch housing, PTFE plunger pad',
  },
  {
    id: 'mouse-right-click',
    deviceId: 'vision-mouse-one',
    name: 'Right Click Button',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'mouse-right-click',
    shortRole: 'Matched tensioned right trigger paddle & 90M optical switch',
    functionDesc:
      'Paired with the left paddle for identical click pitch and rebound tension during rapid aiming, creative CAD orbiting, and productivity shortcuts.',
    specs: [
      { label: 'Switch Type', value: 'Matched 90M Optical Beam' },
      { label: 'Symmetry', value: '±2 gf Factory Click Matching' },
      { label: 'Pre-Travel', value: 'Zero Slack Spring Tensioning' },
      { label: 'Contour', value: 'Subtle Finger-Centering Groove' },
    ],
    funFact:
      'A tiny microscopic strip of PTFE tape placed on the underside plunger eliminates plastic-on-plastic friction over millions of right-clicks.',
    materials: 'Independent nylon trigger paddle, infrared optical micro-switch',
  },
  {
    id: 'mouse-scroll-wheel',
    deviceId: 'vision-mouse-one',
    name: 'Scroll Wheel',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'mouse-scroll-wheel',
    shortRole: 'Skeletonized aluminum wheel with notched rubber grip & middle click',
    functionDesc:
      'Combines a hollow CNC aluminum rim, high-grip ribbed tire, 24-detent rotary encoder, and tactile middle-click micro-switch for crisp weapon swaps and timeline scrubbing.',
    specs: [
      { label: 'Core', value: 'Skeletonized Anodized Aluminum' },
      { label: 'Steps', value: '24 Crisp Tactile Detents / Rev' },
      { label: 'Middle Click', value: 'Dedicated Tactile Micro-Switch' },
      { label: 'Encoder', value: 'Dust-Sealed Optical Rotary Disc' },
    ],
    funFact:
      'Hollowing out the aluminum spokes drops wheel inertia by 40% so fast flick-scrolls stop dead on the exact notched line you want.',
    materials: 'CNC aluminum core, vulcanized tread band, optical encoder axle',
  },
  {
    id: 'mouse-optical-sensor',
    deviceId: 'vision-mouse-one',
    name: 'Optical Sensor',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'mouse-optical-sensor',
    shortRole: '26,000 DPI 650 IPS CMOS surface-tracking camera & prism lens',
    functionDesc:
      'Photographs your mousepad at up to 20,000 tiny high-contrast frames per second using an angled IR LED and precision molded Fresnel prism lens to track pixel-accurate motion.',
    specs: [
      { label: 'Resolution', value: '100 – 26,000 DPI (1:1 Raw)' },
      { label: 'Max Speed', value: '650 IPS · 50G Acceleration' },
      { label: 'Lift-Off', value: '1 mm / 2 mm Adjustable' },
      { label: 'Tracking', value: 'Tracks Even on Polished Glass' },
    ],
    funFact:
      'At its core, a gaming mouse optical sensor is literally a super-high-framerate miniature camera comparing microscopic shadows on your desk thousands of times per second.',
    materials: 'CMOS optical sensor IC, angled 850nm IR LED, precision acrylic prism lens',
  },
  {
    id: 'mouse-battery',
    deviceId: 'vision-mouse-one',
    name: 'Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'mouse-battery',
    shortRole: '500 mAh lightweight centered Li-Po cell (95 hours runtime)',
    functionDesc:
      'Positioned directly over the sensor center of mass so weight distribution feels balanced during rapid lifts while delivering nearly two weeks of daily wireless use.',
    specs: [
      { label: 'Capacity', value: '500 mAh / 1.85 Wh Lightweight' },
      { label: 'Battery Life', value: 'Up to 95 Hours (1000Hz)' },
      { label: 'Weight', value: '9.4 g Slim Pouch' },
      { label: 'Quick Charge', value: '5 min USB-C = 15 Hours' },
    ],
    funFact:
      'Centering a 9-gram battery right above the optical sensor keeps the mouse from feeling tail-heavy when picking it up mid-swipe.',
    materials: 'High-density lithium-polymer pouch, 3-wire JST thermistor cable',
  },
  {
    id: 'mouse-pcb',
    deviceId: 'vision-mouse-one',
    name: 'PCB / Motherboard',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'mouse-pcb',
    shortRole: 'Ultra-thin 0.8 mm skeletonized mainboard and Nordic 4KHz MCU',
    functionDesc:
      'Integrates the 2.4GHz wireless transceiver, optical sensor, click switches, and power charger on a weight-relieved multi-layer board framed by low-friction PTFE base skates.',
    specs: [
      { label: 'Thickness', value: '0.8 mm Weight-Relieved FR-4' },
      { label: 'Wireless SoC', value: 'Nordic 2.4GHz + BLE 5.3' },
      { label: 'Polling', value: 'Up to 4,000 Hz Ultra-Low Latency' },
      { label: 'Memory', value: 'Onboard 5-Profile DPI Flash' },
    ],
    funFact:
      'Cutting unnecessary fiberglass lobes out of the main PCB saves over 4 grams without hurting signal integrity.',
    materials: '0.8 mm ENIG FR-4 PCB, Nordic RF chip, stamped ceramic PCB antenna',
  },
  {
    id: 'mouse-side-buttons',
    deviceId: 'vision-mouse-one',
    name: 'Side Buttons',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'mouse-side-buttons',
    shortRole: 'Twin thumb forward/back tactile paddles on vertical daughterboard',
    functionDesc:
      'Sits high along the left thumb arch so accidental palm pressure never triggers unwanted browser back actions while crisp horizontal tactile switches stay effortless to roll-press.',
    specs: [
      { label: 'Buttons', value: 'Forward + Back Thumb Paddles' },
      { label: 'Switches', value: 'Horizontal Tactile Micro-Dots' },
      { label: 'Placement', value: 'Ergonomic Thumb Ridge Contour' },
      { label: 'Mapping', value: 'Programmable Macros & Media' },
    ],
    funFact:
      'Mounting side switches vertically on a separate mini PCB aligns button click travel straight along your thumb tip.',
    materials: 'Matte ABS thumb paddles, mini daughterboard PCB, silver-dome switches',
  },
  {
    id: 'mouse-usbc-port',
    deviceId: 'vision-mouse-one',
    name: 'USB-C Charging Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'mouse-usbc-port',
    shortRole: 'Angled front USB-C fast-charge and wired paracord jack',
    functionDesc:
      'Angles upward 6 degrees at the front nose so plugging in a lightweight paracord cable lifts the wire cleanly off the mousepad for zero drag while playing and charging.',
    specs: [
      { label: 'Connector', value: 'USB Type-C (Upward 6° Lift)' },
      { label: 'Mode', value: 'Seamless Wired Data + Charge' },
      { label: 'Charge Rate', value: '5V / 1A Fast Top-Up' },
      { label: 'Shielding', value: 'Reinforced Grounding Tabs' },
    ],
    funFact:
      'Tilting the front USB-C socket slightly upward lifts the plugged-in cable off the desk surface like a built-in mouse bungee.',
    materials: 'Stainless steel USB-C cage, gold-plated pins, ESD protection diode',
  },
  {
    id: 'mouse-dongle',
    deviceId: 'vision-mouse-one',
    name: 'Wireless Receiver / Dongle',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'mouse-dongle',
    shortRole: 'Magnetic stowable 2.4 GHz 4,000 Hz low-latency USB-A receiver',
    functionDesc:
      'Stores securely inside a magnetic underside belly garage for travel and plugs into any PC USB port for sub-millisecond 4,000 Hz wireless polling.',
    specs: [
      { label: 'Protocol', value: 'Proprietary 2.4 GHz 4,000 Hz' },
      { label: 'Latency', value: '0.25 ms Polling Interval' },
      { label: 'Range', value: 'Up to 10 Meters Line-of-Sight' },
      { label: 'Storage', value: 'Magnetic Belly Bay Dock' },
    ],
    funFact:
      'High-speed 4,000 Hz polling updates cursor coordinates four times faster than standard 1,000 Hz gaming mice, matching 240Hz–360Hz monitors seamlessly.',
    materials: 'Nickel USB-A connector, compact RF transceiver PCB, matte polymer cap',
  },

  // =========================================================================
  // VISION DISPLAY 27 (27-inch Monitor — 10 Selectable 3D Parts)
  // =========================================================================
  {
    id: 'mon-display-panel',
    deviceId: 'vision-display-27',
    name: 'Display Panel',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'mon-display-panel',
    shortRole: '27-inch 5K (5120×2880) 120Hz Nano-Matte IPS Black LCD stack',
    functionDesc:
      'Pairs a 218 PPI oxide-TFT LCD matrix with dual optical brightness-enhancing films and an etched nano-texture polarizer to banish studio reflections with 2000:1 black contrast.',
    specs: [
      { label: 'Size & Res', value: '27.0" 5K (5120 × 2880 · 218 PPI)' },
      { label: 'Refresh Rate', value: '120 Hz Adaptive Sync' },
      { label: 'Color Gamut', value: '99.8% DCI-P3 · 100% sRGB' },
      { label: 'Contrast', value: '2000:1 IPS Black Oxide-TFT' },
    ],
    funFact:
      'IPS Black panels use modified liquid-crystal alignment layers that cut off-axis light leakage in half compared to standard IPS studio monitors.',
    materials: 'Etched anti-glare glass, oxide-TFT LCD, prism diffuser sheets, anodized bezel',
  },
  {
    id: 'mon-stand',
    deviceId: 'vision-display-27',
    name: 'Monitor Stand',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'mon-stand',
    shortRole: 'Counterbalanced anodized aluminum height, tilt, and pivot arm',
    functionDesc:
      'Balances the 5 kg screen weight on an internal constant-force steel spring coil inside a sleek aluminum column, enabling one-finger height, -5°/+22° tilt, and 90° portrait pivot.',
    specs: [
      { label: 'Height Travel', value: '130 mm Smooth Counterbalance' },
      { label: 'Tilt & Swivel', value: '-5° to +22° Tilt · ±30° Swivel' },
      { label: 'Pivot', value: '90° Clockwise Portrait Mode' },
      { label: 'Cable Slot', value: 'Machined Pass-Through Window' },
    ],
    funFact:
      'A rolled constant-force clock spring inside the vertical column matches the exact downward gravity pull of the panel at every height.',
    materials: 'Extruded bead-blasted 6061 aluminum, internal steel spring, acetal glide rails',
  },
  {
    id: 'mon-base',
    deviceId: 'vision-display-27',
    name: 'Monitor Base',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'mon-base',
    shortRole: 'Solid weighted flat-plate aluminum desk foot with tool-free screw',
    functionDesc:
      'Anchors the entire monitor securely onto shallow desks with a thin 6 mm brushed metal footprint flat enough to rest notebooks, audio interfaces, or pens directly on top.',
    specs: [
      { label: 'Footprint', value: '260 × 210 × 6 mm Flat Profile' },
      { label: 'Attachment', value: 'Captive Tool-Free Thumbscrew' },
      { label: 'Traction', value: '6× High-Grip Silicone Pads' },
      { label: 'Core', value: 'Die-Cast Steel Ballast + Aluminum' },
    ],
    funFact:
      'Making the base plate completely flat rather than arched frees up valuable square inches right beneath your screen for keyboards or sketchpads.',
    materials: 'Anodized aluminum top skin, die-cast steel counterweight, silicone pads',
  },
  {
    id: 'mon-back-cover',
    deviceId: 'vision-display-27',
    name: 'Back Cover',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'mon-back-cover',
    shortRole: 'Bead-blasted aluminum rear unibody enclosure with convective slots',
    functionDesc:
      'Encapsulates the internal scaler board and 180W PSU behind a clean tapered metal housing while venting warm rising air silently out the top perimeter seam.',
    specs: [
      { label: 'Cooling', value: '100% Fanless Convection Exhaust' },
      { label: 'Shell', value: 'Tapered Anodized Aluminum Rear' },
      { label: 'Security', value: 'Reinforced Kensington Lock Slot' },
      { label: 'Seam', value: 'Concealed Perimeter Intake Vent' },
    ],
    funFact:
      'Using the entire aluminum rear shell as a passive heat sink keeps a 600-nit 5K monitor completely silent with zero internal cooling fans.',
    materials: 'Pressed aluminum shell, matte anodized finish, EMI conductive foam gaskets',
  },
  {
    id: 'mon-scaler-board',
    deviceId: 'vision-display-27',
    name: 'Motherboard / Scaler Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'mon-scaler-board',
    shortRole: '5K 120Hz Display Engine, 10-bit LUT, and USB-C hub controller',
    functionDesc:
      'Decodes Display Stream Compression (DSC) video from DisplayPort 2.1, HDMI 2.1, and USB-C at 5120×2880 120Hz while driving factory 3D-LUT color calibration.',
    specs: [
      { label: 'Bandwidth', value: '5K 120Hz 10-Bit DSC 1.2a' },
      { label: 'Calibration', value: 'Hardware 14-Bit 3D LUT Matrix' },
      { label: 'USB Hub', value: 'Integrated 10 Gbps USB-C + 3× USB-A' },
      { label: 'Heatsink', value: 'Extruded Finned Black Spreader' },
    ],
    funFact:
      'A single 5K 120Hz 10-bit uncompressed stream needs over 46 gigabits per second—making lossless Display Stream Compression essential over a single cable.',
    materials: '8-layer FR-4 PCB, anodized aluminum heatsink, high-speed LVDS/eDP ribbons',
  },
  {
    id: 'mon-psu',
    deviceId: 'vision-display-27',
    name: 'Power Supply',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'mon-psu',
    shortRole: '180W internal AC-to-DC supply with 96W laptop power delivery',
    functionDesc:
      'Delivers rock-steady power simultaneously to the high-brightness mini-edge backlight strips and up to 96W of USB-C Power Delivery to charge a connected laptop over one cord.',
    specs: [
      { label: 'Total Output', value: '180W Continuous Active PFC' },
      { label: 'Host Charge', value: '96W USB-C PD 3.0 Rail' },
      { label: 'LED Driver', value: 'High-Frequency Flicker-Free DC' },
      { label: 'Design', value: 'No External Floor Power Brick' },
    ],
    funFact:
      'Building the 180W power supply directly inside the monitor chassis lets you plug a single clean power cord into the wall without hiding a chunky floor brick.',
    materials: 'High-isolation yellow switching transformer, 105°C Japanese caps, copper chokes',
  },
  {
    id: 'mon-speakers',
    deviceId: 'vision-display-27',
    name: 'Speakers',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'mon-speakers',
    shortRole: 'Dual 10W downward-firing tuned acoustic stereo chambers',
    functionDesc:
      'Mounts twin opposing racetrack speaker capsules along the lower chin edge so video calls, alerts, and editing timelines sound crisp without desktop speaker clutter.',
    specs: [
      { label: 'Output', value: '2× 10W Full-Range Stereo' },
      { label: 'Enclosures', value: 'Bass-Ported Acoustic Chambers' },
      { label: 'Isolation', value: 'Silicone Grommets vs Panel Buzz' },
      { label: 'Response', value: '110 Hz – 20 kHz Vocal Tuned' },
    ],
    funFact:
      'Soft silicone mounting grommets decouple the speaker boxes from the LCD frame so heavy bass lines never vibrate the glass.',
    materials: 'Neodymium racetrack drivers, ABS acoustic chambers, rubber isolation mounts',
  },
  {
    id: 'mon-ports',
    deviceId: 'vision-display-27',
    name: 'HDMI / DisplayPort Ports',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'mon-ports',
    shortRole: 'Rear I/O bank: 2× HDMI 2.1, DisplayPort 2.1, and 96W USB-C',
    functionDesc:
      'Aligns gold-plated multi-gigabit video connectors and downstream USB ports cleanly along the lower rear recess for tidy cable management.',
    specs: [
      { label: 'HDMI', value: '2× HDMI 2.1 (48 Gbps FRL)' },
      { label: 'DisplayPort', value: '1× DisplayPort 2.1 (UHBR13.5)' },
      { label: 'USB-C Upstream', value: '5K Video + 96W PD + Data' },
      { label: 'Downstream', value: '3× USB-A 10Gbps + 3.5mm Audio' },
    ],
    funFact:
      'High-speed HDMI 2.1 and DisplayPort 2.1 pins switch signals billions of times per second, requiring thick stainless cages and ground tabs for zero EMI flicker.',
    materials: 'Stainless steel shielded video ports, gold contacts, high-speed retimer ICs',
  },
  {
    id: 'mon-controls',
    deviceId: 'vision-display-27',
    name: 'Control Buttons',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'mon-controls',
    shortRole: '5-way tactile OSD joystick and quick-input power switch',
    functionDesc:
      'Lets you navigate brightness, color presets, PiP split-screen, and video inputs blindly by touch using a single precision 5-way mini-joystick tucked behind the bottom-right corner.',
    specs: [
      { label: 'Control', value: '5-Way Tactile Mini-Joystick' },
      { label: 'Power Key', value: 'Separate Recessed Standby Switch' },
      { label: 'Location', value: 'Lower-Right Rear Thumb Reach' },
      { label: 'Shortcuts', value: 'Direct Input & Brightness Flicks' },
    ],
    funFact:
      'Replacing five confusing unlabeled bezel buttons with one intuitive 5-way joystick cut OSD menu navigation time dramatically.',
    materials: 'Anodized joystick cap, 5-axis ALPS micro-switch, flex ribbon board',
  },
  {
    id: 'mon-vesa-mount',
    deviceId: 'vision-display-27',
    name: 'VESA Mount',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'mon-vesa-mount',
    shortRole: 'Quick-release steel 100×100 mm VESA plate & locking latch',
    functionDesc:
      'Reinforces the center rear spine with heavy-gauge stamped steel so either the included Vision stand or any third-party monitor arm clicks in securely with four M4 threads.',
    specs: [
      { label: 'Pattern', value: 'Standard 100 × 100 mm VESA' },
      { label: 'Latch', value: 'Tool-Free Spring Quick Release' },
      { label: 'Load Rating', value: 'Tested to 25 kg Static Pull' },
      { label: 'Hardware', value: '4× Stainless M4 Threaded Inserts' },
    ],
    funFact:
      'Hidden spring-loaded steel paws engage automatically when sliding the monitor stand into this plate, holding tight with a single audible click.',
    materials: '2.5 mm galvanized cold-rolled steel, spring latch paw, stainless threads',
  },

  // =========================================================================
  // VISION POWER 20K (Power Bank — 10 Selectable 3D Parts)
  // =========================================================================
  {
    id: 'pwr-outer-case',
    deviceId: 'vision-power-20k',
    name: 'Outer Case',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'pwr-outer-case',
    shortRole: 'Crush-resistant UL94-V0 flame-retardant unibody sleeve',
    functionDesc:
      'Protects four high-energy lithium cells inside an anodized-gray polycarbonate/ABS monocoque rated for travel drops, luggage compression, and magnetic Qi2 alignment.',
    specs: [
      { label: 'Shell Rating', value: 'UL94-V0 Flame-Retardant PC/ABS' },
      { label: 'Dimensions', value: '152 × 78 × 26 mm Travel Brick' },
      { label: 'Airline Safe', value: '74 Wh (< 100 Wh FAA Limit)' },
      { label: 'Weight', value: '410 g High-Density Pack' },
    ],
    funFact:
      'We kept the total pack capacity at 74 Watt-hours—just under the 100 Wh aviation limit—so you can carry Vision Power 20K in any carry-on bag worldwide without airline permits.',
    materials: 'UL94-V0 polycarbonate/ABS composite, matte grip finish, silicone skid pad',
  },
  {
    id: 'pwr-battery-cells',
    deviceId: 'vision-power-20k',
    name: 'Battery Cells',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'pwr-battery-cells',
    shortRole: 'Four automotive-grade 21700 5,000 mAh lithium-ion cylinders',
    functionDesc:
      'Wired in a balanced 4-series (14.8V nominal) array using heavy nickel busbars so 140W laptop output flows cleanly at low current without overheating the cells.',
    specs: [
      { label: 'Configuration', value: '4S1P (4× 5,000 mAh 21700 Cells)' },
      { label: 'Total Energy', value: '20,000 mAh · 74.0 Wh Nominal' },
      { label: 'Busbars', value: 'Spot-Welded Pure Nickel Strips' },
      { label: 'Monitoring', value: 'Dual NTC Temperature Probes' },
    ],
    funFact:
      'Cylindrical 21700 steel-can cells—the same format engineered for electric vehicles—handle sustained 140W discharge loads with far less swelling than flat pouches.',
    materials: 'Steel-can 21700 NMC lithium cells, pure nickel spot-weld tabs, fishpaper rings',
  },
  {
    id: 'pwr-pcb',
    deviceId: 'vision-power-20k',
    name: 'PCB / Motherboard',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'pwr-pcb',
    shortRole: '140W bidirectional GaN buck-boost power conversion controller',
    functionDesc:
      'Steps internal 14.8V cell voltage seamlessly up to 28V (5A) or down to 5V/9V using synchronous GaN FETs and shielded power inductors for up to 94% conversion efficiency.',
    specs: [
      { label: 'Protocol', value: 'USB PD 3.1 EPR (28V / 5A 140W)' },
      { label: 'Architecture', value: 'Bidirectional 4-Switch Buck-Boost' },
      { label: 'Efficiency', value: '94% Synchronous GaN Stage' },
      { label: 'Safety', value: 'OVP, OCP, SCP & Cell Balancing' },
    ],
    funFact:
      'Whether you plug in a 5V smartwatch or a 28V workstation laptop, this single bidirectional buck-boost circuit adjusts voltage smoothly in 20 mV programmable PPS steps.',
    materials: '2oz heavy-copper FR-4 PCB, shielded ferrite power inductors, GaN MOSFETs',
  },
  {
    id: 'pwr-usbc-port',
    deviceId: 'vision-power-20k',
    name: 'USB-C Input/Output Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'pwr-usbc-port',
    shortRole: 'Dual 140W bidirectional PD 3.1 USB-C receptacles',
    functionDesc:
      'Accepts up to 140W fast recharge input (0–100% in 42 minutes) or outputs 140W simultaneously across Vision Book 14 and Vision One via high-current reinforced gold pins.',
    specs: [
      { label: 'Ports', value: '2× USB-C (140W PD 3.1 + 65W)' },
      { label: 'Recharge Time', value: '42 Minutes Full 140W Recharge' },
      { label: 'Pin Plating', value: '30µ" Thick Gold Power Pins' },
      { label: 'Detection', value: 'E-Marker 5A Cable Handshake' },
    ],
    funFact:
      'Before sending 140 watts at 28 volts, the port controller reads an electronic E-Marker chip inside your USB-C cable to confirm the wire can handle 5 amps safely.',
    materials: 'Seamless stainless USB-C shell, LCP high-temp insulator, heavy gold pins',
  },
  {
    id: 'pwr-usba-port',
    deviceId: 'vision-power-20k',
    name: 'USB-A Output Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'pwr-usba-port',
    shortRole: '22.5W Quick-Charge legacy USB-A and low-current accessory port',
    functionDesc:
      'Keeps older cables, cameras, and low-draw wearables charged cleanly without auto-shutting off, supporting 5V–12V fast-charge handshakes alongside both USB-C ports.',
    specs: [
      { label: 'Max Output', value: '22.5W QC3.0 / SCP Fast Charge' },
      { label: 'Low-Current Mode', value: 'Continuous 5V for Watches/Buds' },
      { label: 'Contacts', value: 'High-Retention Phosphor Bronze' },
      { label: 'Housing', value: 'Sky-Accented Reinforced Shell' },
    ],
    funFact:
      'Double-pressing the power button locks this port into low-current trickle mode so tiny 50 mA devices like earbuds never trigger automatic idle shutoff.',
    materials: 'Nickel-plated steel shroud, phosphor bronze spring leaves, sky polymer insert',
  },
  {
    id: 'pwr-led-display',
    deviceId: 'vision-power-20k',
    name: 'LED Display / Indicators',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'pwr-led-display',
    shortRole: 'Hidden-till-lit smart OLED telemetry window showing % and watts',
    functionDesc:
      'Streams real-time battery percentage, live per-port wattage (e.g. +140W IN / 96W OUT), and estimated remaining runtime cleanly behind a seamless smoked flush window.',
    specs: [
      { label: 'Display', value: 'Smoked-Glass Monochrome OLED' },
      { label: 'Readouts', value: 'SOC %, Live Watts, Time Remaining' },
      { label: 'Alerts', value: 'Temp Gauge & Fast-Charge Icon' },
      { label: 'Visibility', value: 'Invisible Dead-Front When Off' },
    ],
    funFact:
      'A smoked acrylic polarizer filter over the tiny OLED screen makes the bezel disappear into solid black until you wake the pack.',
    materials: 'Dead-front smoked polycarbonate lens, 128×64 OLED micro-panel, flex FPC',
  },
  {
    id: 'pwr-power-button',
    deviceId: 'vision-power-20k',
    name: 'Power Button',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'pwr-power-button',
    shortRole: 'Flush side wake switch, telemetry cycler, and trickle-mode toggle',
    functionDesc:
      'Wakes the OLED readout on single press, cycles live voltage/current diagnostics, and toggles low-current accessory mode on double-tap.',
    specs: [
      { label: 'Single Press', value: 'Wake Display & Output Check' },
      { label: 'Double Press', value: 'Toggle Low-Current Trickle Mode' },
      { label: 'Actuator', value: 'Dust-Sealed Side Tactile Dome' },
      { label: 'Finish', value: 'Anodized Aluminum Flush Cap' },
    ],
    funFact:
      'Unlike cheap banks that switch off if nothing pulls 100 mA, double-tapping this button keeps 5V active for hours to safely charge tiny Bluetooth wearables.',
    materials: 'CNC anodized aluminum keycap, stainless dome switch, side flex bracket',
  },
  {
    id: 'pwr-wireless-coil',
    deviceId: 'vision-power-20k',
    name: 'Wireless Charging Coil',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'pwr-wireless-coil',
    shortRole: '15W Qi2 magnetic induction coil & ferrite shield ring',
    functionDesc:
      'Aligns Vision One or Vision Buds One magnetically onto the top face via an N52 neodymium ring while a nanocrystalline ferrite sheet blocks stray magnetic flux from hitting the cells.',
    specs: [
      { label: 'Standard', value: '15W Qi2 Magnetic MPP Alignment' },
      { label: 'Windings', value: 'Litz-Wire High-Q Copper Coil' },
      { label: 'Magnets', value: '16-Segment N52 Alignment Ring' },
      { label: 'Shielding', value: 'Nanocrystalline Ferrite Backing' },
    ],
    funFact:
      'Braided multi-strand Litz wire reduces high-frequency "skin effect" resistance, keeping the wireless pad noticeably cooler when topping up your phone.',
    materials: 'Enamel Litz copper coil, flexible ferrite sheet, N52 magnet ring',
  },
  {
    id: 'pwr-cable',
    deviceId: 'vision-power-20k',
    name: 'Cable',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'pwr-cable',
    shortRole: 'Detachable 140W E-marked braided USB-C lanyard cord',
    functionDesc:
      'Clips cleanly into the side recessed slot to double as a rugged carry strap while staying ready to deliver full 140W PD 3.1 laptop fast charging anywhere.',
    specs: [
      { label: 'Rating', value: '140W (28V / 5A) E-Marker Chip' },
      { label: 'Function', value: 'Carry Lanyard + Detachable Cord' },
      { label: 'Conductors', value: 'Heavy-Gauge Tinned Copper' },
      { label: 'Length', value: '28 cm Reinforced Braided Loop' },
    ],
    funFact:
      'Embedding an active E-Marker microchip inside the compact lanyard plug guarantees safe 140W laptop charging without packing extra cords.',
    materials: 'Tight-weave ballistic nylon braid, anodized alloy plugs, 5A copper core',
  },
  {
    id: 'pwr-heat-shield',
    deviceId: 'vision-power-20k',
    name: 'Heat Shield / Insulation',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'pwr-heat-shield',
    shortRole: 'Graphene spreader, aluminum plate, and mica thermal isolation barrier',
    functionDesc:
      'Separates the warm 140W buck-boost power electronics from the 21700 battery pack with high-dielectric mica sheets while spreading converter heat uniformly across the outer shell.',
    specs: [
      { label: 'Layers', value: 'Copper-Graphene + Dielectric Mica' },
      { label: 'Isolation', value: 'Flameproof 600°C Mica Divider' },
      { label: 'Peak Temp', value: 'Reduces Hotspot Delta by 11°C' },
      { label: 'Contact', value: 'High-K Silicone Gap Pad' },
    ],
    funFact:
      'By spreading localized 140W inductor heat over the entire casing with synthetic graphene film, no single spot feels hot in your hand or pocket.',
    materials: 'Synthetic graphene thermal film, stamped aluminum spreader, mica sheet',
  },

  // =========================================================================
  // VISION CAR ONE (Electric Car — 10 3D Parts)
  // =========================================================================
  {
    id: 'car-body-chassis',
    deviceId: 'vision-car-one',
    name: 'Body / Chassis',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'car-body-chassis',
    shortRole: 'Aerodynamic fastback shell and mega-cast aluminum unibody frame',
    functionDesc:
      'Forms a rigid 0.21 Cd aerodynamic silhouette around the passenger safety cage while integrating front and rear single-piece aluminum mega-castings that carry suspension, crash-absorption rails, and the structural floor pan.',
    specs: [
      { label: 'Drag Coefficient', value: '0.21 Cd Wind-Tunnel Tuned' },
      { label: 'Structure', value: 'Mega-Cast Aluminum + UHSS Cage' },
      { label: 'Wheelbase', value: '2,920 mm Long-Platform Footprint' },
      { label: 'Finish', value: 'Multi-Coat Metallic Obsidian Pearl' },
    ],
    funFact:
      'Replacing 70 stamped steel rear underbody pieces with one high-pressure aluminum mega-casting cuts chassis weld joints by over 1,400.',
    materials: '6000-series aluminum castings, hot-stamped boron steel, clearcoated alloy skin',
  },
  {
    id: 'car-front-wheels',
    deviceId: 'vision-car-one',
    name: 'Front Wheels',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'car-front-wheels',
    shortRole: 'Steerable 20-inch forged aero wheels, disc brakes, and low-drag tires',
    functionDesc:
      'Steers and supports the front axle via double-wishbone geometry while housing ventilated 355 mm brake discs and directional flush alloy spokes designed to reduce wheel-well turbulence.',
    specs: [
      { label: 'Wheel Size', value: '20 × 8.5J Forged Aero Alloy' },
      { label: 'Tire Profile', value: '245/40R20 Low Rolling Resistance' },
      { label: 'Brakes', value: '355 mm Ventilated Iron Rotors' },
      { label: 'Noise Control', value: 'Acoustic Foam Tire Liner' },
    ],
    funFact:
      'Flush aero wheel covers and narrow spoke channels can add up to 4% real-world highway driving range simply by smoothing air off the spinning rim.',
    materials: 'Forged 6061 aluminum rim, silica-compound rubber tire, cast iron rotor',
  },
  {
    id: 'car-rear-wheels',
    deviceId: 'vision-car-one',
    name: 'Rear Wheels',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'car-rear-wheels',
    shortRole: 'Driven 20-inch wide rear traction wheels with regenerative braking hubs',
    functionDesc:
      'Transfers up to 540 Nm of instant electric motor torque to the road through staggered 275 mm contact patches while channeling regenerative deceleration torque back into the rear drive unit.',
    specs: [
      { label: 'Wheel Size', value: '20 × 9.5J Staggered Forged Alloy' },
      { label: 'Tire Profile', value: '275/35R20 High-Grip EV Compound' },
      { label: 'Suspension', value: '5-Link Independent Rear Subframe' },
      { label: 'Regen Coupling', value: 'Up to 220 kW Braking Recovery' },
    ],
    funFact:
      'Because the electric motor handles most everyday braking through regeneration, the rear mechanical brake pads often last well over 120,000 km.',
    materials: 'Forged aluminum hub, steel half-shaft spline, high-silica EV rubber',
  },
  {
    id: 'car-battery-pack',
    deviceId: 'vision-car-one',
    name: 'Battery Pack',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'car-battery-pack',
    shortRole: '92 kWh 800V cell-to-chassis skateboard energy floor',
    functionDesc:
      'Bolts directly into the underfloor chassis rails to lower the center of gravity while storing 92 kWh across liquid-cooled prismatic cells managed by a 16-zone high-voltage Battery Management System.',
    specs: [
      { label: 'Capacity', value: '92 kWh Usable · 800V Architecture' },
      { label: 'Chemistry', value: 'Cell-to-Chassis Prismatic Modules' },
      { label: 'Thermal Loop', value: 'Dual-Plate Glycol Serpentines' },
      { label: 'Protection', value: 'Titanium Ballistic Underbody Shield' },
    ],
    funFact:
      'Mounting the heavy 480 kg battery pack flat between the axles drops the car’s center of gravity below a mid-engine sports coupe, almost eliminating body roll.',
    materials: 'Extruded aluminum tray, prismatic lithium cells, ceramic thermal barriers',
  },
  {
    id: 'car-electric-motor',
    deviceId: 'vision-car-one',
    name: 'Electric Motor',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'car-electric-motor',
    shortRole: '320 kW permanent-magnet rear drive unit with silicon-carbide inverter',
    functionDesc:
      'Converts 800V DC battery power into three-phase AC inside a compact silicon-carbide inverter mounted atop a hairpin-wound rotor, single-speed helical gearbox, and open differential.',
    specs: [
      { label: 'Peak Output', value: '320 kW (429 hp) · 540 Nm Torque' },
      { label: 'Inverter', value: '800V Silicon-Carbide MOSFET Bridge' },
      { label: 'Max Speed', value: '18,500 RPM Oil-Cooled Rotor' },
      { label: 'Efficiency', value: '97.2% Peak Electromechanical' },
    ],
    funFact:
      'Unlike a piston engine with hundreds of reciprocating parts, a permanent-magnet EV drive unit has only one main spinning shaft and delivers 100% torque from 0 RPM.',
    materials: 'Die-cast aluminum housing, copper hairpin stator windings, NdFeB magnets',
  },
  {
    id: 'car-windshield-glass',
    deviceId: 'vision-car-one',
    name: 'Windshield / Glass',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'car-windshield-glass',
    shortRole: 'Continuous acoustic laminated windshield and panoramic glass roof',
    functionDesc:
      'Sweeps seamlessly from the front cowl up over both seating rows with an embedded PVB acoustic damping interlayer and metallic infrared-reflective coating to keep cabin noise and solar heat low.',
    specs: [
      { label: 'Construction', value: '5.2 mm Acoustic Laminated Glass' },
      { label: 'Solar Rejection', value: '99% UV + 82% Infrared Coating' },
      { label: 'Curvature', value: '27° Aerodynamic Rake Angle' },
      { label: 'Camera Cutout', value: 'Heated ADAS Stereo Housing' },
    ],
    funFact:
      'An invisible silver-oxide coating sandwiched inside the glass reflects summer infrared heat before it warms the seats, trimming air-conditioning power draw by up to 15%.',
    materials: 'Tempered low-iron soda-lime glass, acoustic PVB interlayer, frit ceramic border',
  },
  {
    id: 'car-headlights',
    deviceId: 'vision-car-one',
    name: 'Headlights',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'car-headlights',
    shortRole: 'Adaptive matrix LED projector pods and full-width daytime lightbar',
    functionDesc:
      'Projects high-intensity 6000K road illumination using independently dimmable 64-pixel matrix LEDs that carve shadows around oncoming vehicles while sweeping a sharp LED daytime running signature across the nose.',
    specs: [
      { label: 'Optics', value: '64-Pixel Adaptive Matrix LED' },
      { label: 'Color Temp', value: '6000K High-Contrast Daylight' },
      { label: 'Lightbar', value: 'Homogeneous Polycarbonate Lightguide' },
      { label: 'Cooling', value: 'Rear Finned Die-Cast Heatsink' },
    ],
    funFact:
      'Each headlamp houses a tiny aluminum heatsink and silent stepper leveling actuator so the beam stays level even when the trunk is loaded with luggage.',
    materials: 'Hard-coated polycarbonate lens, optical acrylic lightguide, LED array PCB',
  },
  {
    id: 'car-interior-seats',
    deviceId: 'vision-car-one',
    name: 'Interior / Seats',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'car-interior-seats',
    shortRole: 'Flat-floor 4-seat cabin tub, center console, and bolstered sport seats',
    functionDesc:
      'Utilizes the flat skateboard EV floor to maximize legroom with sculpted high-bolster front seats, a dual-zone center console, and a rear bench contoured around integrated steel seat frames.',
    specs: [
      { label: 'Layout', value: 'Flat-Floor 4-Seat Lounge Cabin' },
      { label: 'Upholstery', value: 'Perforated Vegan Microsuede Trim' },
      { label: 'Climate', value: 'Tri-Zone Heated & Ventilated Cores' },
      { label: 'Airbags', value: 'Side-Thorax & Far-Side Bolsters' },
    ],
    funFact:
      'Removing the traditional transmission tunnel lets the center console float cleanly above the carpet, creating extra storage space for bags underneath.',
    materials: 'Stamped tubular steel seat frames, dual-density foam, soft-touch polyurethane trim',
  },
  {
    id: 'car-steering-wheel',
    deviceId: 'vision-car-one',
    name: 'Steering Wheel',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'car-steering-wheel',
    shortRole: 'Flat-bottom ergonomic steering wheel, column, and haptic thumb pads',
    functionDesc:
      'Connects driver input to a variable-ratio electric power steering rack while integrating capacitive thumb scrollers, regen-paddle rockers, driver-monitoring indicator LEDs, and a dual-stage front airbag hub.',
    specs: [
      { label: 'Diameter', value: '355 mm Flat-Bottom Sport Rim' },
      { label: 'Ratio', value: 'Progressive 10.5:1 Steer-by-Wire' },
      { label: 'Inputs', value: 'Dual Haptic Thumbwheels + Paddles' },
      { label: 'Heating', value: '360° Rim NTC Heating Element' },
    ],
    funFact:
      'Two magnesium paddles behind the spokes let the driver dial regenerative braking strength up or down on the fly without touching the brake pedal.',
    materials: 'Cast magnesium armature, wrapped micro-leather rim, anodized alloy paddles',
  },
  {
    id: 'car-charging-port',
    deviceId: 'vision-car-one',
    name: 'Charging Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'car-charging-port',
    shortRole: 'Motorized 800V DC fast-charge inlet, pin lock, and status LED ring',
    functionDesc:
      'Mounts in the rear-quarter fender behind a flush motorized door, routing high-current DC fast-charging pins and Pilot/Proximity communication wires directly into the rear high-voltage junction box.',
    specs: [
      { label: 'Peak DC Input', value: '350 kW @ 800V (500A Liquid-Cooled)' },
      { label: 'AC Onboard', value: '22 kW 3-Phase Bi-Directional V2L' },
      { label: 'Thermal Safety', value: 'PT1000 Temp Sensors on Both Pins' },
      { label: 'Telemetry', value: 'Multi-Color Charge State Halo' },
    ],
    funFact:
      'Tiny platinum temperature sensors sit millimeters behind the thick copper DC pins to detect any worn public charger plug and throttle current safely in milliseconds.',
    materials: 'Glass-filled PA66 insulator, silver-plated copper pins, anodized fender flap',
  },

  // =========================================================================
  // VISION CYCLE ONE (Bicycle — 10 3D Parts)
  // =========================================================================
  {
    id: 'cycle-frame',
    deviceId: 'vision-cycle-one',
    name: 'Frame',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'cycle-frame',
    shortRole: 'Monocoque Toray T800 carbon diamond frame and bladed front fork',
    functionDesc:
      'Forms the structural triangle (head tube, top tube, down tube, seat tube, and asymmetric chainstays) alongside an aero carbon front fork engineered for high pedaling stiffness and vertical road-buzz compliance.',
    specs: [
      { label: 'Layup', value: 'Toray T800 / T1000 Carbon Composite' },
      { label: 'Frame Weight', value: '890 g (Size M) · Fork 365 g' },
      { label: 'Bottom Bracket', value: 'T47 Threaded Alloy Insert' },
      { label: 'Axles', value: '12 × 100 Front / 12 × 142 Rear' },
    ],
    funFact:
      'Modern carbon frames vary wall thickness from 0.7 mm in low-stress mid-tubes to over 3.5 mm around the bottom bracket to turn every pedal watt into forward motion.',
    materials: 'Unidirectional carbon fiber prepreg, epoxy resin matrix, titanium dropouts',
  },
  {
    id: 'cycle-front-wheel',
    deviceId: 'vision-cycle-one',
    name: 'Front Wheel',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'cycle-front-wheel',
    shortRole: '700c 45mm carbon aero rim, 24 radial/crossed spokes, and tubeless tire',
    functionDesc:
      'Guides steering and absorbs bumps through a toroidal carbon rim laced with bladed stainless spokes to a ceramic-bearing straight-pull hub wrapped in a 32 mm tubeless tire.',
    specs: [
      { label: 'Rim Depth', value: '45 mm Aero Carbon Hookless' },
      { label: 'Tire', value: '700 × 32c Tubeless Endurance' },
      { label: 'Spokes', value: '24 Straight-Pull Aero Stainless' },
      { label: 'Hub Bearings', value: 'Sealed Low-Friction Cartridge' },
    ],
    funFact:
      'Spokes work purely in tension—hanging the hub from the top of the rim arch while the air cushion inside the tire spreads road impacts.',
    materials: 'Carbon-epoxy rim, stainless steel bladed spokes, vulcanized natural/butyl rubber',
  },
  {
    id: 'cycle-rear-wheel',
    deviceId: 'vision-cycle-one',
    name: 'Rear Wheel',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'cycle-rear-wheel',
    shortRole: 'Driven 700c rear carbon wheel with 36-tooth ratchet freehub body',
    functionDesc:
      'Converts chain torque into forward thrust via a 10° quick-engagement ratchet freehub and 2-cross asymmetric spoke lacing built to resist pedaling twist and rear disc braking loads.',
    specs: [
      { label: 'Freehub', value: '36T Star-Ratchet (10° Engagement)' },
      { label: 'Rim Width', value: '23 mm Internal / 30 mm External' },
      { label: 'Cassette Mount', value: '12-Speed Splined Driver Body' },
      { label: 'Lacing', value: '24-Spoke 2-Cross Drive / Radial' },
    ],
    funFact:
      'That crisp clicking sound when you coast comes from spring-loaded hardened steel ratchet teeth skipping smoothly until you pedal again.',
    materials: 'Carbon composite rim, 7075 aluminum hub shell, hardened steel ratchet rings',
  },
  {
    id: 'cycle-handlebars',
    deviceId: 'vision-cycle-one',
    name: 'Handlebars',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'cycle-handlebars',
    shortRole: 'Integrated aero stem, flared drop bars, and brake/shift control hoods',
    functionDesc:
      'Routes hydraulic hoses and shift wires cleanly inside a flattened aero top wing that tapers into flared ergonomic drops with dual-control brake levers and anti-slip bar tape.',
    specs: [
      { label: 'Width / Flare', value: '420 mm Tops · 12° Gravel Flare' },
      { label: 'Stem Length', value: '100 mm One-Piece Carbon Cockpit' },
      { label: 'Tape', value: '3.0 mm Shock-Damping Silicone EVA' },
      { label: 'Routing', value: 'Full Internal Hose Channels' },
    ],
    funFact:
      'Flattening the top bar profile both lowers aerodynamic drag by ~4 watts at 35 km/h and lets carbon fibers flex slightly to soak up wrist vibration.',
    materials: 'Molded carbon composite cockpit, textured EVA grip tape, alloy steerer wedge',
  },
  {
    id: 'cycle-saddle',
    deviceId: 'vision-cycle-one',
    name: 'Saddle',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'cycle-saddle',
    shortRole: 'Pressure-relief ergonomic seat, carbon rails, and aero seatpost',
    functionDesc:
      'Supports sit-bone weight cleanly through an open central relief channel and tuned lattice cushioning mounted atop an oval carbon rails clamp and D-shaped compliance seatpost.',
    specs: [
      { label: 'Width', value: '143 mm Sit-Bone Anatomical Profile' },
      { label: 'Rails', value: '7 × 9 mm Braided Carbon Oval' },
      { label: 'Post Clamp', value: 'Micro-Adjust Twin-Bolt Alloy Head' },
      { label: 'Weight', value: '175 g Saddle + 165 g Seatpost' },
    ],
    funFact:
      'A D-shaped seatpost is round in front and flat on the back so it bends backward gently over potholes without needing heavy mechanical suspension.',
    materials: 'Carbon nylon base shell, multi-density lattice foam, braided carbon rails',
  },
  {
    id: 'cycle-drivetrain',
    deviceId: 'vision-cycle-one',
    name: 'Chain / Drivetrain',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'cycle-drivetrain',
    shortRole: 'Forged hollow crankset, 50/34T chainrings, and 12-speed roller chain',
    functionDesc:
      'Multiplies rider leg torque via stiff forged aluminum crankarms and CNC-machined 50/34T chainrings feeding a hardened nickel-plated 12-speed roller chain to the rear cassette.',
    specs: [
      { label: 'Crankset', value: '50/34T Compact · 172.5 mm Arms' },
      { label: 'Spindle', value: '24 mm Chromoly Hollow Axle' },
      { label: 'Chain Spec', value: '12-Speed 116-Link Hard-Chrome' },
      { label: 'Efficiency', value: '~98% Mechanical Power Transfer' },
    ],
    funFact:
      'A clean lubricated bicycle roller chain transmits mechanical power at roughly 98% efficiency—surpassing almost every automotive gearbox ever built.',
    materials: 'Forged 7075-T6 aluminum chainrings, chromoly spindle, hard-chrome steel links',
  },
  {
    id: 'cycle-pedals',
    deviceId: 'vision-cycle-one',
    name: 'Pedals',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'cycle-pedals',
    shortRole: 'CNC dual-bearing alloy pedals with stainless traction pins',
    functionDesc:
      'Transforms vertical and circular foot force into crank rotation around sealed needle and cartridge bearings spinning on hardened chromoly axles with adjustable cleat/grip tension.',
    specs: [
      { label: 'Body', value: 'CNC 6061 Aluminum Concave Platform' },
      { label: 'Axle', value: '9/16" Heat-Treated Chromoly Spindle' },
      { label: 'Bearings', value: 'Triple Sealed Cartridge + Bushings' },
      { label: 'Grip Pins', value: 'Replaceable Stainless Traction Studs' },
    ],
    funFact:
      'Look closely at the axle threads: the left pedal is reverse-threaded (left-hand thread) so pedaling forward naturally tightens both pedals instead of unscrewing the left one.',
    materials: 'Anodized CNC aluminum cage, hardened chromoly steel spindle, stainless studs',
  },
  {
    id: 'cycle-brakes',
    deviceId: 'vision-cycle-one',
    name: 'Brakes',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'cycle-brakes',
    shortRole: 'Front and rear 160 mm floating disc rotors and hydraulic twin-piston calipers',
    functionDesc:
      'Delivers modulated one-finger stopping power in rain or descents by forcing mineral hydraulic fluid into dual-piston flat-mount calipers that clamp ceramic-backed pads onto vented stainless rotors.',
    specs: [
      { label: 'Rotor Size', value: '160 mm Front & Rear Centerlock' },
      { label: 'Actuation', value: 'Hydraulic Mineral-Oil Twin-Piston' },
      { label: 'Pad Compound', value: 'Resin-Ceramic Finned Cooling' },
      { label: 'Mount Standard', value: 'Flat-Mount Aero Forged Alloy' },
    ],
    funFact:
      'Moving braking force from the wheel rim down to a central steel disc keeps carbon rims from overheating on long mountain descents and stays crisp in heavy mud.',
    materials: 'SUS410 martensitic stainless rotor, forged aluminum spider & caliper body',
  },
  {
    id: 'cycle-derailleur',
    deviceId: 'vision-cycle-one',
    name: 'Gears / Derailleur',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'cycle-derailleur',
    shortRole: '12-speed 10–36T wide cassette and clutch-stabilized rear derailleur',
    functionDesc:
      'Guides the chain smoothly across twelve rear sprockets using an upper guide pulley and spring-clutch carbon lower cage that prevents chain slap over rough pavement and gravel.',
    specs: [
      { label: 'Cassette', value: '12-Speed 10–36T Wide Range' },
      { label: 'Cage Material', value: 'Carbon-Composite + Ceramic Pulleys' },
      { label: 'Damping', value: 'One-Way Roller Chain-Slap Clutch' },
      { label: 'Gear Ratios', value: '360% Total Climb-to-Sprint Span' },
    ],
    funFact:
      'The upper jockey pulley spins slightly offset from the cage pivot so it automatically tracks the growing diameter of each bigger cassette cog as you shift.',
    materials: 'CNC steel & aluminum cassette cogs, carbon parallelogram, sealed pulley bearings',
  },
  {
    id: 'cycle-lights',
    deviceId: 'vision-cycle-one',
    name: 'Lights',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'cycle-lights',
    shortRole: '600-lumen anti-glare front headlight and accelerometer rear taillight',
    functionDesc:
      'Pairs an out-front CNC aluminum 600-lumen cutoff headlight that illuminates the road without dazzling oncoming traffic with a seatpost-mounted 120-lumen rear LED beacon featuring automatic braking brightness boost.',
    specs: [
      { label: 'Front Output', value: '600 Lumens · StVZO Cutoff Optics' },
      { label: 'Rear Output', value: '120 Lumens · 270° Side Visibility' },
      { label: 'Smart Mode', value: 'Built-In Deceleration Brake Flash' },
      { label: 'Charging', value: 'USB-C Rechargeable IPX6 Sealed' },
    ],
    funFact:
      'An embedded MEMS accelerometer inside the tiny tail lamp senses rapid bike deceleration and triples LED brightness automatically just like a car brake light.',
    materials: 'CNC anodized aluminum barrel, TIR optical polycarbonate lens, silicone straps',
  },

  // =========================================================================
  // VISION LAMP ONE (Desk Lamp — 10 3D Parts)
  // =========================================================================
  {
    id: 'lamp-base',
    deviceId: 'vision-lamp-one',
    name: 'Lamp Base',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'lamp-base',
    shortRole: '1.8 kg weighted anchor base with anti-slip silicone desk pad',
    functionDesc:
      'Houses a CNC-machined cast-iron ballast core inside a brushed anodized aluminum shell with a full-coverage micro-suction silicone pad underneath so the lamp never tips even when the arm extends fully forward.',
    specs: [
      { label: 'Footprint', value: '180 mm Diameter · 24 mm Low Profile' },
      { label: 'Total Mass', value: '1.82 kg Counterbalanced Core' },
      { label: 'Underside', value: 'Non-Marring Silicone Desk Pad' },
      { label: 'Finish', value: 'Bead-Blasted Anodized Obsidian' },
    ],
    funFact:
      'The internal iron ballast sits offset slightly toward the rear of the base so its center of mass resists the forward pull of the cantilevered lamp head.',
    materials: 'CNC 6061 aluminum outer shell, cast-iron ballast core, molded silicone foot',
  },
  {
    id: 'lamp-arm',
    deviceId: 'vision-lamp-one',
    name: 'Lamp Arm',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'lamp-arm',
    shortRole: 'Twin-strut extruded aluminum arm with concealed low-voltage wiring',
    functionDesc:
      'Supports vertical reach and forward projection using hollow precision-extruded aluminum struts that conceal the internal 24V DC silicone conductors cleanly without exposed wires.',
    specs: [
      { label: 'Reach', value: '440 mm Lower + 360 mm Upper Span' },
      { label: 'Channel', value: 'Concealed Internal 24V Conduit' },
      { label: 'Cross-Section', value: '16 × 10 mm Chamfered Alloy Beam' },
      { label: 'Finish', value: 'Hard-Anodized Matte Graphite' },
    ],
    funFact:
      'Running low-voltage 24V DC up the hollow aluminum arm instead of mains AC keeps the slender frame ultra-slim and cool to the touch.',
    materials: 'Extruded 6063-T5 aluminum alloy, silicone-insulated 24V twin wire',
  },
  {
    id: 'lamp-head',
    deviceId: 'vision-lamp-one',
    name: 'Lamp Head',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'lamp-head',
    shortRole: 'Finned die-cast aluminum optical housing and passive thermal sink',
    functionDesc:
      'Draws waste heat rapidly off the high-CRI LED MCPCB across rear micro-convection fins so the light engine runs silently with zero cooling fan and lasts over 50,000 hours.',
    specs: [
      { label: 'Dimensions', value: '320 × 62 × 18 mm Linear Bar' },
      { label: 'Cooling', value: '100% Passive Finned Aluminum Sink' },
      { label: 'Articulation', value: '180° Pitch / ±45° Swivel Ball' },
      { label: 'Max Temp', value: '< 44°C Steady Desk Operation' },
    ],
    funFact:
      'High-CRI LEDs lose color accuracy and lifespan if they run hot; bonding the circuit board directly to the cast-aluminum lamp head cuts junction temperature by nearly 25°C.',
    materials: 'Die-cast ADC12 aluminum alloy, thermal interface pad, anodized bevel rim',
  },
  {
    id: 'lamp-led-panel',
    deviceId: 'vision-lamp-one',
    name: 'LED Bulb / Panel',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'lamp-led-panel',
    shortRole: '14W CRI 98+ dual-spectrum flicker-free SMD LED array',
    functionDesc:
      'Alternates 24 warm 2700K and 24 cool 6500K high-CRI SMD emitter chips on an aluminum-core PCB driven by constant-current DC regulation for zero camera flicker and true-to-life color rendering.',
    specs: [
      { label: 'Color Accuracy', value: 'CRI Ra 98+ · R9 > 94' },
      { label: 'Color Tuning', value: '2700K Warm – 6500K Daylight' },
      { label: 'Luminous Flux', value: '950 Lumens · > 1,400 Lux Desk' },
      { label: 'Driver', value: 'Constant-Current Zero-PWM (No Flicker)' },
    ],
    funFact:
      'Cheap LED lamps dim by flashing hundreds of times per second (PWM), which tires your eyes; constant-current analog dimming lowers LED current smoothly with zero flicker.',
    materials: 'Aluminum-clad MCPCB, 48 dual-phosphor SMD emitters, gold wire bonds',
  },
  {
    id: 'lamp-power-switch',
    deviceId: 'vision-lamp-one',
    name: 'Power Switch',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'lamp-power-switch',
    shortRole: 'Tactile anodized power rocker and preset color-temperature button',
    functionDesc:
      'Toggles main illumination cleanly with a soft-click tactile dome and cycles color temperature presets (2700K Relax, 4000K Focus, 6500K Studio) while remembering the last brightness level.',
    specs: [
      { label: 'Functions', value: 'Power Toggle + Color Temp Cycle' },
      { label: 'Switch Life', value: '100,000-Cycle Tactile Dome' },
      { label: 'Memory', value: 'EEPROM Last-State Brightness Recall' },
      { label: 'Indicator', value: 'Subtle Pinpoint Amber/White Dot' },
    ],
    funFact:
      'A tiny non-volatile memory chip inside the switch board saves your exact dimmer and warmth setting even if you unplug the desk lamp.',
    materials: 'CNC anodized aluminum cap, brass tactile dome, base control daughterboard',
  },
  {
    id: 'lamp-power-cable',
    deviceId: 'vision-lamp-one',
    name: 'Power Cable',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'lamp-power-cable',
    shortRole: '2-meter nylon-braided 24V DC cord with molded strain-relief grommet',
    functionDesc:
      'Delivers clean 24V / 1.5A DC power from a compact wall adapter into the rear base jack via a supple woven-nylon cord reinforced against sharp desk-edge bending.',
    specs: [
      { label: 'Input Supply', value: '24V DC / 1.5A (36W Total System)' },
      { label: 'Jacket', value: 'Tangle-Free Braided Nylon Sheath' },
      { label: 'Length', value: '2.0 Meters with Silicone Tie' },
      { label: 'Connector', value: 'Recessed Right-Angle Coaxial Barrel' },
    ],
    funFact:
      'Putting the AC-to-DC transformer in the wall plug keeps dangerous high voltage off your desk and eliminates transformer hum near your microphone.',
    materials: 'Woven charcoal nylon braid, 18AWG copper conductors, TPU strain relief',
  },
  {
    id: 'lamp-shade',
    deviceId: 'vision-lamp-one',
    name: 'Shade',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'lamp-shade',
    shortRole: 'Glare-control optical diffuser plate and asymmetric aluminum baffle hood',
    functionDesc:
      'Softens raw LED die hotspots through a multi-layer frosted acrylic micro-prism diffuser while an angled perimeter aluminum shroud blocks direct glare from hitting your eyes or glossy monitors.',
    specs: [
      { label: 'Optics', value: 'Micro-Prismatic Acrylic + Louver Lip' },
      { label: 'Beam Angle', value: 'Asymmetric 110° Desk Spread' },
      { label: 'Glare Shield', value: 'UGR < 13 Screen-Friendly Cutoff' },
      { label: 'Attachment', value: 'Magnetic Quick-Clean Snap Frame' },
    ],
    funFact:
      'Thousands of microscopic etched honeycomb facets inside the diffuser bend light sideways across your entire keyboard instead of glaring off monitor glass.',
    materials: 'Optical-grade PMMA micro-prism sheet, matte powder-coated aluminum hood',
  },
  {
    id: 'lamp-hinge',
    deviceId: 'vision-lamp-one',
    name: 'Hinge / Joint',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'lamp-hinge',
    shortRole: 'Precision stainless friction clutch joints at base, elbow, and head',
    functionDesc:
      'Uses concentric hardened stainless-steel disc springs calibrated to hold the lamp head effortlessly at any angle with one-hand adjustment and zero exposed loose thumbscrews.',
    specs: [
      { label: 'Joints', value: '3 Calibrated Friction Axes' },
      { label: 'Endurance', value: '20,000 Articulation Cycles < 5% Drift' },
      { label: 'Hardware', value: 'Belleville Spring Washers + Bronze Sleeve' },
      { label: 'Wire Pass', value: 'Hollow Center Pivot Pin' },
    ],
    funFact:
      'Hollow stainless pivot pins let the power cable pass straight through the center of the hinge so rotating the joint never twists or pinches the wire.',
    materials: '304 stainless steel shaft, phosphor-bronze friction bushings, anodized knuckles',
  },
  {
    id: 'lamp-usb-port',
    deviceId: 'vision-lamp-one',
    name: 'USB Charging Port',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'lamp-usb-port',
    shortRole: '20W USB-C Power Delivery desk convenience port built into the base',
    functionDesc:
      'Shares the 36W 24V base supply through an isolated buck converter to output up to 20W USB-C PD fast charging for phones, earbuds, or mice even when the lamp LEDs are turned off.',
    specs: [
      { label: 'Output', value: '20W USB-C PD (5V/3A, 9V/2.22A)' },
      { label: 'Standby Ready', value: 'Active Even When Lamp Is Off' },
      { label: 'Isolation', value: 'Dedicated Step-Down Buck Stage' },
      { label: 'Housing', value: 'Stainless Front-Edge Bezel Slot' },
    ],
    funFact:
      'Because the 24V supply has 22W of headroom above the 14W LED panel, charging your smartphone at 20W never dims the desk light.',
    materials: 'Stainless USB-C receptacle, synchronous buck converter PCB, EMI shield',
  },
  {
    id: 'lamp-dimmer',
    deviceId: 'vision-lamp-one',
    name: 'Dimmer Control',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'lamp-dimmer',
    shortRole: 'Weighted knurled rotary dial for smooth 1%–100% stepless dimming',
    functionDesc:
      'Uses a magnetic Hall-effect rotary encoder beneath a diamond-knurled aluminum dial to adjust brightness logarithmically from 1% nightlight glow to 100% studio output with crisp physical inertia.',
    specs: [
      { label: 'Range', value: '1% – 100% Logarithmic Dimming' },
      { label: 'Sensing', value: 'Contactless 256-Step Magnetic Encoder' },
      { label: 'Press Action', value: 'Click Dial to Toggle Warm/Cool Shift' },
      { label: 'Feel', value: 'Weighted Dual-Bearing Knurled Cap' },
    ],
    funFact:
      'Human eyes perceive light logarithmically, so the dimmer ramps electrical current gently at low brightness and faster near full power for an even visual curve.',
    materials: 'Diamond-knurled CNC aluminum knob, brass inertia collar, Hall encoder IC',
  },
];

export interface AssistantReply {
  answer: string;
  relatedPartIds: HardwareComponentId[];
}

export function queryHardwareAssistant(query: string): AssistantReply {
  const q = query.toLowerCase().trim();

  // Electric Car / Vision Car One queries
  if (
    q.includes('car one') ||
    q.includes('electric car') ||
    q.includes('windshield') ||
    q.includes('headlight') ||
    q.includes('steering wheel') ||
    q.includes('electric motor') ||
    q.includes('battery pack') ||
    (q.includes('car') && !q.includes('card') && !q.includes('silicon-carbon'))
  ) {
    if (q.includes('battery') || q.includes('motor') || q.includes('charg')) {
      return {
        answer:
          'Vision Car One pairs a structural 92 kWh 800V skateboard Battery Pack bolted into the floor pan with a 320 kW permanent-magnet rear Electric Motor and a 350 kW motorized Charging Port.',
        relatedPartIds: ['car-battery-pack', 'car-electric-motor', 'car-charging-port'],
      };
    }
    return {
      answer:
        'Vision Car One is an 800V electric fastback built around a mega-cast Body / Chassis, 20-inch Front & Rear Wheels, 92 kWh Battery Pack, 320 kW Electric Motor, acoustic Windshield / Glass, Matrix LED Headlights, 4-seat Interior, Steering Wheel, and 350 kW Charging Port.',
      relatedPartIds: ['car-body-chassis', 'car-battery-pack', 'car-electric-motor', 'car-steering-wheel'],
    };
  }

  // Bicycle / Vision Cycle One queries
  if (
    q.includes('cycle') ||
    q.includes('bicycle') ||
    q.includes('bike') ||
    q.includes('handlebar') ||
    q.includes('saddle') ||
    q.includes('drivetrain') ||
    q.includes('pedal') ||
    q.includes('derailleur') ||
    q.includes('brake')
  ) {
    if (q.includes('chain') || q.includes('gear') || q.includes('derailleur') || q.includes('pedal')) {
      return {
        answer:
          'Vision Cycle One pairs alloy Pedals and a 50/34T Chain / Drivetrain crankset with a 12-speed 10–36T cassette and clutch-stabilized carbon Gears / Derailleur transmitting power at ~98% efficiency.',
        relatedPartIds: ['cycle-drivetrain', 'cycle-derailleur', 'cycle-pedals', 'cycle-rear-wheel'],
      };
    }
    return {
      answer:
        'Vision Cycle One is a 7.8 kg carbon bicycle featuring a monocoque Frame, 45mm Front & Rear Wheels, aero drop Handlebars, ergonomic Saddle, 12-speed Chain / Drivetrain, Pedals, 160 mm hydraulic disc Brakes, clutch Derailleur, and USB-C Lights.',
      relatedPartIds: ['cycle-frame', 'cycle-drivetrain', 'cycle-brakes', 'cycle-handlebars'],
    };
  }

  // Desk Lamp / Vision Lamp One queries
  if (
    q.includes('lamp') ||
    q.includes('dimmer') ||
    q.includes('led bulb') ||
    q.includes('led panel') ||
    q.includes('shade') ||
    q.includes('cri 98')
  ) {
    if (q.includes('led') || q.includes('dimmer') || q.includes('shade') || q.includes('usb')) {
      return {
        answer:
          'Vision Lamp One combines a 14W CRI 98+ flicker-free LED Panel behind a micro-prismatic glare Shade, controlled by a stepless rotary Dimmer Control and powered alongside a 20W USB Charging Port inside the weighted base.',
        relatedPartIds: ['lamp-led-panel', 'lamp-shade', 'lamp-dimmer', 'lamp-usb-port'],
      };
    }
    return {
      answer:
        'Vision Lamp One pairs a 1.8 kg weighted Lamp Base, concealed-wire Lamp Arm, stainless friction Hinge / Joint, finned Lamp Head, CRI 98+ LED Panel, anti-glare Shade, rotary Dimmer Control, tactile Power Switch, 24V braided Power Cable, and 20W USB Charging Port.',
      relatedPartIds: ['lamp-base', 'lamp-head', 'lamp-led-panel', 'lamp-hinge'],
    };
  }

  // Mechanical Keyboard / Vision Keys One queries
  if (
    q.includes('keys') ||
    q.includes('keyboard') ||
    q.includes('keycap') ||
    q.includes('switch') ||
    q.includes('stabilis') ||
    q.includes('stabiliz') ||
    q.includes('wrist rest') ||
    q.includes('rgb strip')
  ) {
    if (q.includes('switch') || q.includes('keycap') || q.includes('stabil')) {
      return {
        answer:
          'Vision Keys One combines 84 double-shot PBT keycaps over factory-lubed hot-swappable POM switches and screw-in gold-wire stabilisers mounted on a silicone gasket-isolated PCB.',
        relatedPartIds: ['keys-keycaps', 'keys-switches', 'keys-stabilisers', 'keys-pcb'],
      };
    }
    return {
      answer:
        'Vision Keys One is a 75% CNC aluminum wireless mechanical keyboard featuring PBT keycaps, hot-swap switches, screw-in stabilisers, QMK/VIA PCB, detachable USB-C cable, perimeter RGB LED strip, magnetic wrist rest, 4,000 mAh battery, and Bluetooth 5.3 module.',
      relatedPartIds: ['keys-case', 'keys-switches', 'keys-battery', 'keys-wrist-rest'],
    };
  }

  // Wireless Mouse / Vision Mouse One queries
  if (
    q.includes('mouse') ||
    q.includes('scroll wheel') ||
    q.includes('optical sensor') ||
    q.includes('dongle') ||
    q.includes('dpi') ||
    q.includes('left click') ||
    q.includes('right click')
  ) {
    if (q.includes('sensor') || q.includes('dpi') || q.includes('dongle') || q.includes('click')) {
      return {
        answer:
          'Vision Mouse One uses a 26,000 DPI 650 IPS optical surface-tracking sensor paired with zero-debounce 90M infrared optical L/R switches and a stowable 4,000Hz wireless receiver dongle.',
        relatedPartIds: ['mouse-optical-sensor', 'mouse-left-click', 'mouse-right-click', 'mouse-dongle'],
      };
    }
    return {
      answer:
        'Vision Mouse One is a 56g wireless mouse housing a 0.8 mm top shell, separated optical left/right buttons, skeletonized aluminum scroll wheel, 26,000 DPI sensor, 500 mAh centered battery, weight-relieved PCB, thumb side buttons, angled USB-C port, and 4KHz dongle.',
      relatedPartIds: ['mouse-top-shell', 'mouse-scroll-wheel', 'mouse-optical-sensor', 'mouse-battery'],
    };
  }

  // 27-inch Monitor / Vision Display 27 queries
  if (
    q.includes('display 27') ||
    q.includes('monitor') ||
    q.includes('scaler') ||
    q.includes('vesa') ||
    q.includes('displayport') ||
    q.includes('ips black') ||
    q.includes('5k')
  ) {
    if (q.includes('stand') || q.includes('vesa') || q.includes('port') || q.includes('scaler')) {
      return {
        answer:
          'Vision Display 27 pairs a counterbalanced aluminum stand and flat desk base with a quick-release 100×100 VESA plate, 5K 120Hz scaler board, 180W internal PSU, and HDMI 2.1 / DisplayPort 2.1 / 96W USB-C inputs.',
        relatedPartIds: ['mon-stand', 'mon-base', 'mon-scaler-board', 'mon-ports'],
      };
    }
    return {
      answer:
        'Vision Display 27 is a 27-inch 5K 120Hz IPS Black monitor featuring a nano-matte panel, height/pivot aluminum stand and flat base, fanless back cover, 10-bit scaler board, 180W internal PSU, dual 10W speakers, HDMI/DP/USB-C hub, 5-way OSD joystick, and VESA mount.',
      relatedPartIds: ['mon-display-panel', 'mon-stand', 'mon-scaler-board', 'mon-vesa-mount'],
    };
  }

  // Power Bank / Vision Power 20K queries
  if (
    q.includes('power 20k') ||
    q.includes('power bank') ||
    q.includes('20,000') ||
    q.includes('20000') ||
    q.includes('21700') ||
    q.includes('heat shield') ||
    q.includes('140w')
  ) {
    if (q.includes('cell') || q.includes('coil') || q.includes('heat') || q.includes('usb')) {
      return {
        answer:
          'Vision Power 20K packs four automotive 5,000 mAh 21700 cells isolated from a 140W bidirectional GaN buck-boost PCB by graphene/mica heat shielding, outputting power via 140W USB-C, 22.5W USB-A, a 15W Qi2 coil, and a detachable E-marked lanyard cable.',
        relatedPartIds: ['pwr-battery-cells', 'pwr-pcb', 'pwr-wireless-coil', 'pwr-heat-shield'],
      };
    }
    return {
      answer:
        'Vision Power 20K is a 20,000 mAh (74 Wh) 140W GaN power bank built with a flame-retardant case, 4× 21700 cells, buck-boost PCB, dual 140W USB-C & USB-A ports, live OLED wattage display, side button, 15W Qi2 coil, braided lanyard cable, and graphene heat shield.',
      relatedPartIds: ['pwr-outer-case', 'pwr-battery-cells', 'pwr-led-display', 'pwr-usbc-port'],
    };
  }

  // Smart Speaker / Vision Home One queries
  if (
    q.includes('home one') ||
    q.includes('smart speaker') ||
    q.includes('woofer') ||
    q.includes('tweeter') ||
    q.includes('led ring') ||
    q.includes('mic array') ||
    q.includes('microphone array') ||
    q.includes('power cable')
  ) {
    if (q.includes('woofer') || q.includes('tweeter') || q.includes('grille') || q.includes('audio')) {
      return {
        answer:
          'Vision Home One combines a downward-firing 4.0-inch long-throw neodymium woofer with an upward 20mm silk-dome tweeter firing into a 360° conical waveguide beneath seamless acoustic knit fabric.',
        relatedPartIds: ['home-woofer', 'home-tweeter', 'home-body'],
      };
    }
    return {
      answer:
        'Vision Home One is a 360° smart speaker housing a 4-inch woofer, 20mm silk-dome tweeter, 6-mic far-field beamforming array, quad-core DSP motherboard, Wi-Fi 6E / Thread radio, 65W internal PSU, capacitive glass touch plate, 24-LED halo ring, and recessed braided power cable.',
      relatedPartIds: ['home-woofer', 'home-mic-array', 'home-led-ring', 'home-motherboard'],
    };
  }

  // Wireless Earbuds / Vision Buds One queries
  if (
    q.includes('buds') ||
    q.includes('earbud') ||
    q.includes('ear tip') ||
    q.includes('charging case') ||
    q.includes('case battery') ||
    q.includes('55 mah') ||
    q.includes('600 mah')
  ) {
    if (q.includes('case') || q.includes('battery') || q.includes('usb')) {
      return {
        answer:
          'Each Vision Buds One earbud holds a 55 mAh laser-welded coin lithium cell for 8 hours of ANC playback, while the magnetic Hall-sensor charging case adds a 600 mAh pouch battery and fast USB-C charging port for 36 hours total.',
        relatedPartIds: ['buds-battery', 'buds-charging-case', 'buds-case-battery', 'buds-usbc-port'],
      };
    }
    return {
      answer:
        'Vision Buds One pairs ergonomic left and right ANC earbuds with dual-durometer silicone ear tips, sensitivity-matched 11mm titanium-dome speaker drivers, 55 mAh earbud coin cells, and a 600 mAh USB-C magnetic charging case.',
      relatedPartIds: ['buds-left-earbud', 'buds-left-driver', 'buds-charging-case', 'buds-battery'],
    };
  }

  // Camera Drone / Vision Drone One queries
  if (
    q.includes('drone') ||
    q.includes('propeller') ||
    q.includes('gimbal') ||
    q.includes('flight controller') ||
    q.includes('landing leg') ||
    q.includes('obstacle')
  ) {
    if (q.includes('gimbal') || q.includes('obstacle') || q.includes('sensor')) {
      return {
        answer:
          'Vision Drone One stabilizes a 48MP 4K 60fps camera on a 3-axis brushless gimbal with silicone vibration dampers, guided by binocular front stereo vision and downward Time-of-Flight obstacle sensors.',
        relatedPartIds: ['drone-gimbal', 'drone-obstacle-sensors', 'drone-flight-controller'],
      };
    }
    return {
      answer:
        'Vision Drone One features a folding carbon-composite body, four CW/CCW swept-tip propellers, a 3-axis 4K gimbal camera, 3,850 mAh 4S smart battery (38-minute flight), dual-IMU flight controller, shock-damped landing legs, and stereo obstacle avoidance sensors.',
      relatedPartIds: ['drone-body', 'drone-prop-fl', 'drone-gimbal', 'drone-battery'],
    };
  }

  // Wi-Fi Router / Vision Air One queries
  if (
    q.includes('air one') ||
    q.includes('router') ||
    q.includes('antenna') ||
    q.includes('ethernet') ||
    q.includes('wi-fi 7') ||
    q.includes('wifi 7') ||
    q.includes('led indicator')
  ) {
    if (q.includes('ethernet') || q.includes('radio') || q.includes('antenna')) {
      return {
        answer:
          'Vision Air One combines three articulated tri-band dipole blades with a shielded Wi-Fi 7 RF radio stage (6 GHz 320 MHz / 4096-QAM) and a 10GbE WAN + 4× 2.5GbE shielded RJ45 port bank.',
        relatedPartIds: ['air-antenna-2', 'air-wifi-radio', 'air-ethernet-ports'],
      };
    }
    return {
      answer:
        'Vision Air One is a tri-band Wi-Fi 7 router built around a chimney-cooled chassis, 3 articulated antennas, quad-core 2.2 GHz processor board, shielded Wi-Fi radio module, 10G/2.5G Ethernet port bank, 48W low-ripple PSU, front LED lightpipe bar, and rear power/WPS button.',
      relatedPartIds: ['air-body', 'air-motherboard', 'air-wifi-radio', 'air-ethernet-ports'],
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

  // 65-inch TV / Vision View 65 queries
  if (
    q.includes('tv') ||
    q.includes('view 65') ||
    q.includes('65') ||
    q.includes('qd-oled') ||
    q.includes('hdmi') ||
    q.includes('remote') ||
    q.includes('wall mount')
  ) {
    if (q.includes('hdmi') || q.includes('port') || q.includes('wifi') || q.includes('remote')) {
      return {
        answer:
          'Vision View 65 (illustrative concept) routes four HDMI 2.1 ports and three USB ports sideways alongside a Wi-Fi 7 + Bluetooth module and solar remote.',
        relatedPartIds: ['view-hdmi-usb', 'view-wifi-bt', 'view-remote'],
      };
    }
    return {
      answer:
        'Vision View 65 (illustrative concept) showcases a 65-inch TV assembly with display panel, processor board, power supply, speakers, HDMI/USB ports, stand/feet, wall mount, and remote.',
      relatedPartIds: ['view-display-panel', 'view-motherboard', 'view-speakers', 'view-wall-mount'],
    };
  }

  // Mirrorless Camera / Vision Cam One queries
  if (
    q.includes('cam one') ||
    q.includes('mirrorless') ||
    q.includes('shutter') ||
    q.includes('viewfinder') ||
    q.includes('evf') ||
    q.includes('dial') ||
    q.includes('flash') ||
    q.includes('sd') ||
    q.includes('cfexpress') ||
    q.includes('ibis') ||
    q.includes('45mp')
  ) {
    if (q.includes('sensor') || q.includes('lens') || q.includes('ibis')) {
      return {
        answer:
          'Vision Cam One (illustrative concept) pairs a 50mm prime lens assembly with a stabilized image sensor inside a camera grip body.',
        relatedPartIds: ['cam-lens', 'cam-sensor', 'cam-body-grip'],
      };
    }
    return {
      answer:
        'Vision Cam One is an illustrative mirrorless camera concept with 10 inspectable parts including lens, sensor, shutter button, display screen, battery, memory slot, flash, viewfinder, grip, and mode dial.',
      relatedPartIds: ['cam-lens', 'cam-sensor', 'cam-viewfinder', 'cam-mode-dial'],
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
        'Compare batteries across the real devices: Samsung Galaxy S25 Ultra (5000 mAh, 45W wired / 15W wireless), MacBook Air M4 (53.8Wh, up to 18h), Sony WH-1000XM5 (up to 30h ANC), and Apple Watch Series 10 (up to 18h, 80% in ~30 min), plus concept devices like Vision Power 20K.',
      relatedPartIds: ['battery', 'book-battery', 'sound-battery', 'watch-battery'],
    };
  }

  if (q.includes('camera') || q.includes('lens') || q.includes('photo') || q.includes('zoom')) {
    return {
      answer:
        'Samsung Galaxy S25 Ultra packs 200MP wide f/1.7 OIS, 50MP ultrawide, 50MP 5x telephoto, 10MP 3x telephoto, and a 12MP front camera. Apple iPad Air M3 includes 12MP rear and 12MP landscape Center Stage front cameras, and MacBook Air M4 features a 12MP Center Stage webcam.',
      relatedPartIds: ['camera-module', 'phone-front-camera', 'tab-rear-camera', 'book-webcam'],
    };
  }

  if (q.includes('logic') || q.includes('board') || q.includes('chip') || q.includes('ram') || q.includes('soc') || q.includes('processor')) {
    return {
      answer:
        'Inspect real processor boards including Snapdragon 8 Elite for Galaxy (S25 Ultra), Apple M4 (MacBook Air 13"), Apple M3 (iPad Air 11"), AMD Zen 2 + RDNA 2 (PlayStation 5), S10 SiP (Apple Watch Series 10), and Sony WH-1000XM5 dual ANC processors.',
      relatedPartIds: ['logic-board', 'book-motherboard', 'tab-motherboard', 'play-motherboard'],
    };
  }

  if (q.includes('display') || q.includes('screen') || q.includes('oled') || q.includes('refresh')) {
    return {
      answer:
        'Explore real displays: Samsung Galaxy S25 Ultra (6.9" Dynamic AMOLED 2X, 120Hz, 2600 nits), MacBook Air M4 (13.6" Liquid Retina, 500 nits), iPad Air M3 (11" Liquid Retina, 500 nits), and Apple Watch Series 10 (LTPO3 always-on OLED, 2000 nits).',
      relatedPartIds: ['front-display', 'book-display-panel', 'tab-display-panel', 'watch-display'],
    };
  }

  if (q.includes('frame') || q.includes('titanium') || q.includes('water') || q.includes('ip68')) {
    return {
      answer:
        'Samsung Galaxy S25 Ultra uses a Titanium frame with Gorilla Armor 2 and IP68 rating, MacBook Air M4 and iPad Air M3 use fanless aluminium enclosures, and Apple Watch Series 10 features a 42mm/46mm Aluminium/Titanium case rated to 50 metres.',
      relatedPartIds: ['frame', 'book-bottom-case', 'tab-frame', 'watch-case'],
    };
  }

  if (q.includes('speaker')) {
    return {
      answer:
        'Inspect speakers and audio drivers across Samsung Galaxy S25 Ultra, MacBook Air M4 (4-speaker sound), Sony WH-1000XM5 (30mm specially designed drivers), iPad Air M3, Apple Watch Series 10, and concept audio hardware like Vision Home One.',
      relatedPartIds: ['speaker', 'book-speakers', 'sound-left-driver', 'watch-speaker-mic'],
    };
  }

  if (q.includes('charg') || q.includes('usb') || q.includes('port')) {
    return {
      answer:
        'Explore ports and charging hardware: USB-C on Galaxy S25 Ultra (45W wired / 15W wireless), MagSafe 3 + 2× Thunderbolt 4 / USB-C on MacBook Air M4, USB-C charging on Sony WH-1000XM5, HDMI/USB on PlayStation 5, and wireless charging on Apple Watch Series 10.',
      relatedPartIds: ['charging-port', 'book-magsafe', 'sound-usb-controls', 'play-hdmi-port'],
    };
  }

  if (q.includes('explode') || q.includes('order') || q.includes('teardown') || q.includes('layer')) {
    return {
      answer:
        'Every device in Vision explodes smoothly from 0% to 100% along clear axes—separating displays, enclosures, motherboards, batteries, cameras, and ports into 10 clickable parts per real device.',
      relatedPartIds: ['front-display', 'book-motherboard', 'play-heatsink', 'watch-display'],
    };
  }

  return {
    answer:
      'Vision includes 6 real manufacturer-spec devices—Samsung Galaxy S25 Ultra, Apple MacBook Air 13-inch (M4, 2025), Sony WH-1000XM5, Sony PlayStation 5, Apple iPad Air 11-inch (M3, 2025), and Apple Watch Series 10—plus 13 illustrative concept assemblies. Tap any 3D part or ask a question!',
    relatedPartIds: ['logic-board', 'book-motherboard', 'play-motherboard', 'watch-motherboard'],
  };
}
