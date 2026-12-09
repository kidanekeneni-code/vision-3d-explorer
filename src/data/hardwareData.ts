export type AppTab =
  | 'discover'
  | 'explorer'
  | 'library'
  | 'assistant'
  | 'collection';

export type DeviceId =
  | 'vision-one'
  | 'vision-book-14'
  | 'vision-sound-pro'
  | 'vision-play-one';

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
  // Vision One (existing - unchanged)
  | 'back-glass'
  | 'frame'
  | 'battery'
  | 'logic-board'
  | 'camera-module'
  | 'speaker'
  | 'front-display'
  // Vision Book 14
  | 'book-display-panel'
  | 'book-webcam'
  | 'book-hinge'
  | 'book-keyboard'
  | 'book-trackpad'
  | 'book-motherboard'
  | 'book-cooling-fan'
  | 'book-ssd'
  | 'book-battery'
  | 'book-speakers'
  | 'book-bottom-case'
  // Vision Sound Pro
  | 'sound-headband'
  | 'sound-left-cup'
  | 'sound-right-cup'
  | 'sound-left-cushion'
  | 'sound-right-cushion'
  | 'sound-driver'
  | 'sound-battery'
  | 'sound-bluetooth'
  | 'sound-microphone'
  | 'sound-usb-controls'
  // Vision Play One
  | 'play-console-body'
  | 'play-motherboard'
  | 'play-cooling-fan'
  | 'play-ssd'
  | 'play-psu'
  | 'play-disc-drive'
  | 'play-controller-body'
  | 'play-joysticks'
  | 'play-buttons'
  | 'play-triggers';

export type HardwareComponentId =
  | LayerPartId
  | 'charging-port'
  | 'buttons'
  | 'sim-tray'
  | 'sensors';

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
  name: 'Vision One',
  deviceType: 'Smartphone',
  subtitle: 'Flagship Slate Architecture',
  releaseYear: '2026',
  summary:
    'Engineered around a Grade 5 titanium unibody mid-frame, a stacked 8-core 3nm logic board, and a 5000 mAh high-density battery behind a 6.7-inch LTPO OLED panel.',
  highlights: [
    { label: 'Display', value: '6.7-inch LTPO OLED · 120Hz' },
    { label: 'Battery', value: '5000 mAh · 65W Fast Charge' },
    { label: 'Camera', value: '50MP Triple OIS Array' },
    { label: 'Processor', value: '8-Core Vision X1 · 3nm' },
    { label: 'Memory', value: '12GB LPDDR5X RAM' },
    { label: 'Storage', value: '256GB UFS 4.0 NVMe' },
  ],
  fullSpecs: [
    {
      group: 'Display',
      items: [
        { label: 'Panel Type', value: '6.7-inch LTPO AMOLED' },
        { label: 'Resolution', value: '3120 × 1440 px (512 ppi)' },
        { label: 'Refresh Rate', value: '1–120Hz Adaptive' },
        { label: 'Peak Brightness', value: '2,800 nits HDR' },
        { label: 'Cover Glass', value: 'Micro-crystalline Ceramic Shield' },
      ],
    },
    {
      group: 'Silicon & Memory',
      items: [
        { label: 'System-on-Chip', value: 'Vision X1 8-Core (3nm)' },
        { label: 'CPU Cluster', value: '1× 3.4 GHz Prime + 3× Perf + 4× Eff' },
        { label: 'Memory', value: '12GB LPDDR5X (8533 MT/s)' },
        { label: 'Storage', value: '256GB UFS 4.0' },
        { label: 'Thermal', value: '3D Vapor Chamber + Graphite Sheet' },
      ],
    },
    {
      group: 'Camera System',
      items: [
        { label: 'Main Wide', value: '50MP · 1/1.28" · f/1.6 · Sensor-Shift OIS' },
        { label: 'Ultrawide', value: '48MP · 120° FOV · f/2.0 · Macro Focus' },
        { label: 'Telephoto', value: '50MP · 3.5× Optical · f/2.4 · OIS' },
        { label: 'Front Selfie', value: '16MP · f/2.0 · Autofocus' },
        { label: 'Depth Sensor', value: 'dToF Laser Rangefinder' },
      ],
    },
    {
      group: 'Power & Connectivity',
      items: [
        { label: 'Battery Capacity', value: '5000 mAh Silicon-Carbon Li-Ion' },
        { label: 'Wired Charging', value: '65W USB-PD 3.1 (0–80% in 24 min)' },
        { label: 'Wireless Charging', value: '30W Magnetic Induction Coil' },
        { label: 'Port', value: 'USB-C 3.2 Gen 2 (10 Gbps + DisplayPort)' },
        { label: 'Ingress Protection', value: 'IP68 (6m for 30 min)' },
      ],
    },
    {
      group: 'Chassis & Acoustics',
      items: [
        { label: 'Dimensions', value: '161.4 × 76.8 × 8.2 mm' },
        { label: 'Weight', value: '204 g' },
        { label: 'Frame Material', value: 'Grade 5 Brushed Titanium' },
        { label: 'Audio', value: 'Dual Stereo Box Speakers + 3 Mics' },
      ],
    },
  ],
};

export const VISION_BOOK_14: PhoneModel = {
  id: 'vision-book-14',
  name: 'Vision Book 14',
  deviceType: 'Laptop',
  subtitle: 'CNC Aluminum Ultrabook Architecture',
  releaseYear: '2026',
  summary:
    'Built around a milled 6000-series aluminum unibody, 14.2-inch 3K OLED lid on a twin-torque clutch hinge, 12-core Vision M1 silicon, dual-heatpipe cooling fan, and 72 Wh battery.',
  highlights: [
    { label: 'Display', value: '14.2-inch 3K OLED · 120Hz' },
    { label: 'Processor', value: '12-Core Vision M1 · 3nm' },
    { label: 'Memory', value: '24GB Unified LPDDR5X' },
    { label: 'Storage', value: '1TB PCIe 4.0 NVMe SSD' },
    { label: 'Battery', value: '72 Wh · 18 hr Playback' },
    { label: 'Weight', value: '1.34 kg · 14.8 mm Thin' },
  ],
  fullSpecs: [
    {
      group: 'Display & Webcam',
      items: [
        { label: 'Panel', value: '14.2-inch Tandem OLED (2880 × 1800)' },
        { label: 'Refresh & Color', value: '120Hz Adaptive · 100% DCI-P3' },
        { label: 'Webcam', value: '1080p RGB + IR Depth · Hardware Shutter' },
        { label: 'Hinge', value: 'Twin-Torque Anodized Clutch (135° Max)' },
      ],
    },
    {
      group: 'Compute & Cooling',
      items: [
        { label: 'SoC', value: 'Vision M1 12-Core CPU / 16-Core GPU' },
        { label: 'Memory', value: '24GB Unified LPDDR5X' },
        { label: 'Storage', value: 'M.2 2280 1TB PCIe Gen 4 NVMe SSD' },
        { label: 'Thermal', value: 'Dual Copper Heatpipes + 76-Blade Blower' },
      ],
    },
    {
      group: 'Input, Audio & Power',
      items: [
        { label: 'Keyboard', value: 'Backlit Scissor-Switch (1.2 mm Travel)' },
        { label: 'Trackpad', value: 'Haptic Glass Force-Sensing Surface' },
        { label: 'Speakers', value: 'Quad-Driver Stereo Array (2 Woofers + 2 Tweeters)' },
        { label: 'Battery', value: '72 Wh 4-Cell Li-Po · 100W USB-C PD' },
        { label: 'Chassis', value: 'CNC Recycled 6061 Aluminum Unibody' },
      ],
    },
  ],
};

export const VISION_SOUND_PRO: PhoneModel = {
  id: 'vision-sound-pro',
  name: 'Vision Sound Pro',
  deviceType: 'Wireless Headphones',
  subtitle: 'Spatial Acoustic Over-Ear Reference',
  releaseYear: '2026',
  summary:
    'Precision over-ear wireless headphones pairing CNC aluminum ear cups and 40mm planar-dynamic drivers with hybrid 48 dB active noise cancellation and a Bluetooth 5.4 lossless DSP.',
  highlights: [
    { label: 'Drivers', value: '40mm Planar-Dynamic Custom' },
    { label: 'ANC', value: 'Hybrid 6-Mic · -48 dB Depth' },
    { label: 'Wireless', value: 'Bluetooth 5.4 + USB-C Lossless' },
    { label: 'Battery', value: '850 mAh · 42 hr ANC Playback' },
    { label: 'Materials', value: 'Anodized Aluminum + Spring Steel' },
    { label: 'Weight', value: '295 g Balanced Fit' },
  ],
  fullSpecs: [
    {
      group: 'Acoustics & Drivers',
      items: [
        { label: 'Transducers', value: '40mm Beryllium-Coated Planar Drivers' },
        { label: 'Frequency Response', value: '8 Hz – 40 kHz (Hi-Res)' },
        { label: 'Microphones', value: '6× MEMS Beamforming + ANC Feedback' },
        { label: 'Cushions', value: 'Viscoelastic Memory Foam + Acoustic Seal' },
      ],
    },
    {
      group: 'Wireless & Power',
      items: [
        { label: 'Bluetooth SoC', value: 'Dual-Core BT 5.4 + 24-bit/96kHz DSP' },
        { label: 'Battery', value: '850 mAh Li-Po (42 hrs ANC / 60 hrs Off)' },
        { label: 'Fast Charge', value: '10 min USB-C = 5 hrs Listening' },
        { label: 'Controls', value: 'Knurled Digital Crown + ANC Mode Button' },
      ],
    },
  ],
};

export const VISION_PLAY_ONE: PhoneModel = {
  id: 'vision-play-one',
  name: 'Vision Play One',
  deviceType: 'Games Console',
  subtitle: '4K/120Hz Living Room Console & Controller',
  releaseYear: '2026',
  summary:
    'A custom 12-TFLOP APU gaming console featuring a 120mm radial blower, modular 1TB NVMe bay, 350W GaN power supply, and ultra-HD disc drive paired with a Hall-effect wireless controller.',
  highlights: [
    { label: 'Graphics', value: '12 TFLOPS Custom RDNA GPU' },
    { label: 'Memory', value: '16GB Unified GDDR6 (448 GB/s)' },
    { label: 'Storage', value: '1TB PCIe 4.0 NVMe SSD' },
    { label: 'Cooling', value: '120mm Dual-Intake Blower + Vapor' },
    { label: 'Output', value: '4K @ 120Hz HDMI 2.1 VRR' },
    { label: 'Controller', value: 'Hall-Effect Sticks + Adaptive Triggers' },
  ],
  fullSpecs: [
    {
      group: 'Console Architecture',
      items: [
        { label: 'APU', value: '8-Core 3.8 GHz CPU + 40-CU Ray-Tracing GPU' },
        { label: 'Memory', value: '16GB GDDR6 Shared Pool' },
        { label: 'SSD Storage', value: '1TB PCIe Gen 4.0 NVMe (5.5 GB/s)' },
        { label: 'Optical Drive', value: '4K Ultra-HD Blu-ray Slot-Load' },
        { label: 'Power Supply', value: '350W Internal High-Efficiency GaN PSU' },
        { label: 'Cooling', value: '120mm Radial Fan + Liquid-Metal TIM' },
      ],
    },
    {
      group: 'Wireless Controller',
      items: [
        { label: 'Thumbsticks', value: 'Zero-Drift Hall-Effect Magnetic Sensors' },
        { label: 'Triggers', value: 'Motorized Adaptive Resistance L2/R2' },
        { label: 'Buttons', value: 'Tactile Micro-Switch D-Pad & Action Face' },
        { label: 'Haptics & Audio', value: 'Dual Voice-Coil Actuators + 3.5mm Jack' },
      ],
    },
  ],
};

export const ALL_DEVICES: PhoneModel[] = [
  VISION_ONE_PHONE,
  VISION_BOOK_14,
  VISION_SOUND_PRO,
  VISION_PLAY_ONE,
];

export const HARDWARE_COMPONENTS: HardwareComponent[] = [
  // =========================================================================
  // VISION ONE (Existing Smartphone — Unchanged)
  // =========================================================================
  {
    id: 'back-glass',
    deviceId: 'vision-one',
    name: 'Back Glass',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'back-glass',
    shortRole: 'Protective rear shell and wireless power window',
    functionDesc:
      'Seals the rear chassis against dust and water while allowing RF signals and 30W magnetic wireless charging energy to pass through without eddy-current heat loss. Features an integrated copper induction coil and precision-milled camera bezel.',
    specs: [
      { label: 'Material', value: 'Ion-Exchanged Frosted Glass' },
      { label: 'Thickness', value: '0.75 mm' },
      { label: 'Wireless Coil', value: '30W Qi2 Copper Induction Ring' },
      { label: 'Seal Rating', value: 'IP68 Perimeter Adhesive' },
    ],
    funFact:
      'Unlike metal backs that block wireless charging and cellular waves, ion-exchanged glass is chemically tempered in molten potassium salt so surface compression reaches over 900 MPa.',
    materials: 'Aluminosilicate glass, matte micro-etched finish, copper coil laminate',
  },
  {
    id: 'frame',
    deviceId: 'vision-one',
    name: 'Frame',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'frame',
    shortRole: 'Grade 5 titanium structural spine and antenna array',
    functionDesc:
      'Provides torsional rigidity for all internal electronics and acts as the primary thermal heatsink. Polymer-filled antenna splits divide the titanium perimeter into tuned 5G, Wi-Fi 7, and UWB radiating segments.',
    specs: [
      { label: 'Alloy', value: 'Ti-6Al-4V Grade 5 Titanium' },
      { label: 'Antenna Splits', value: '6 Laser-Molded RF Bands' },
      { label: 'Midplate', value: 'CNC Vapor-Chamber Cavity' },
      { label: 'Finish', value: 'Micro-Brushed PVD Obsidian' },
    ],
    funFact:
      'CNC machining a single smartphone titanium rail takes over 45 minutes of 5-axis milling and uses solid-state diffusion bonding to fuse the titanium exterior to an internal aluminum thermal core.',
    materials: 'Grade 5 Titanium rails, 6061 Aluminum midplate, glass-filled polymer',
  },
  {
    id: 'battery',
    deviceId: 'vision-one',
    name: 'Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'battery',
    shortRole: '5000 mAh high-density energy reservoir',
    functionDesc:
      'Delivers regulated DC power across all rails via an integrated Battery Management System (BMS) strip. Uses a silicon-carbon anode blend to pack 5000 mAh into an ultra-thin 4.1 mm pouch without swelling.',
    specs: [
      { label: 'Capacity', value: '5000 mAh / 19.35 Wh' },
      { label: 'Nominal Voltage', value: '3.87 V' },
      { label: 'Chemistry', value: 'Silicon-Carbon Lithium-Ion' },
      { label: 'Charge Cycles', value: '1,200 cycles at >85% health' },
    ],
    funFact:
      'Replacing traditional pure graphite anodes with 8% nano-silicon boosts energy density by nearly 15%, fitting 5000 mAh into a footprint that used to hold only 4300 mAh.',
    materials: 'Aluminum-laminated pouch, silicon-carbon anode, copper/aluminum current collectors',
  },
  {
    id: 'logic-board',
    deviceId: 'vision-one',
    name: 'Logic Board',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'logic-board',
    shortRole: '12-layer stacked PCB housing the 8-core SoC and memory',
    functionDesc:
      'The computational nerve center of Vision One. Connects the 8-core Vision X1 processor, 12GB LPDDR5X RAM, 256GB UFS 4.0 flash storage, power management ICs, and 5G RF front-end using microscopic buried vias.',
    specs: [
      { label: 'Processor', value: '8-Core Vision X1 (3nm)' },
      { label: 'Memory', value: '12GB LPDDR5X (PoP Stacked)' },
      { label: 'Storage', value: '256GB UFS 4.0 NAND' },
      { label: 'PCB Architecture', value: '12-Layer Dual-Stacked HDI' },
    ],
    funFact:
      'The 12GB RAM chip sits directly on top of the 8-core processor in a Package-on-Package (PoP) sandwich less than 1.2 mm tall, shortening data paths to reduce latency and power draw.',
    materials: 'FR-4 high-Tg substrate, ENIG gold-plated traces, stamped nickel-silver EMI shields',
  },
  {
    id: 'camera-module',
    deviceId: 'vision-one',
    name: 'Camera Module',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'camera-module',
    shortRole: '50MP triple-lens stabilized optical imaging array',
    functionDesc:
      'Combines a 50MP sensor-shift OIS main camera, a 48MP ultrawide lens, and a 50MP 3.5× telephoto barrel inside a single rigid aluminum bracket, paired with a dToF laser depth sensor for rapid low-light focus.',
    specs: [
      { label: 'Main Sensor', value: '50MP · 1/1.28" · f/1.6 · OIS' },
      { label: 'Ultrawide', value: '48MP · 120° · f/2.0' },
      { label: 'Telephoto', value: '50MP · 3.5× Optical · f/2.4' },
      { label: 'Actuators', value: 'Voice-Coil Motor + Sensor Shift' },
    ],
    funFact:
      'The main camera suspension floats on microscopic magnetic coils that sample gyroscope motion over 5,000 times per second, counteracting hand shake in real time.',
    materials: 'Sapphire crystal elements, multi-coated optical glass, anodized aluminum housing',
  },
  {
    id: 'speaker',
    deviceId: 'vision-one',
    name: 'Speaker',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'speaker',
    shortRole: 'Acoustic resonance box and bass-enhancing transducer',
    functionDesc:
      'Converts digital audio signals into full-range sound using a micro-neodymium magnet, copper voice coil, and a sealed resonance chamber filled with acoustic foam microspheres that trick the driver into behaving like a larger enclosure.',
    specs: [
      { label: 'Driver Type', value: '11×15 mm Super-Linear Box' },
      { label: 'Peak Output', value: '91 dB SPL @ 10 cm' },
      { label: 'Waterproofing', value: 'ePTFE Hydrophobic Mesh' },
      { label: 'Frequency Range', value: '180 Hz – 20 kHz' },
    ],
    funFact:
      'Tiny porous zeolite beads inside the speaker chamber absorb air molecules under pressure, acoustically expanding the virtual air volume of the tiny box by up to 35% for deeper bass.',
    materials: 'Neodymium magnet, copper voice coil, glass-fiber acoustic housing',
  },
  {
    id: 'front-display',
    deviceId: 'vision-one',
    name: 'Front Display',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'front-display',
    shortRole: '6.7-inch LTPO OLED touchscreen and optical fingerprint plane',
    functionDesc:
      'Emits per-pixel light from an organic electroluminescent layer bonded to a flexible polyimide substrate, allowing ultra-slim 1.3 mm uniform bezels. Integrates a 240Hz capacitive touch matrix and under-display ultrasonic fingerprint reader.',
    specs: [
      { label: 'Size & Matrix', value: '6.7" LTPO OLED (3120 × 1440)' },
      { label: 'Refresh Rate', value: '1Hz – 120Hz Dynamic' },
      { label: 'Touch Sampling', value: '240Hz Capacitive Grid' },
      { label: 'Brightness', value: '2,800 nits Peak HDR' },
    ],
    funFact:
      'Because each OLED subpixel generates its own light without a backlight, displaying pure black pixels cuts display power draw to near zero and enables a 1,000,000:1 contrast ratio.',
    materials: 'Ceramic Shield glass, flexible polyimide OLED substrate, copper graphite backing',
  },
  {
    id: 'charging-port',
    deviceId: 'vision-one',
    name: 'Charging Port',
    category: 'Power',
    is3DLayer: false,
    linked3DPartId: 'frame',
    shortRole: 'USB-C 3.2 Gen 2 power delivery and high-speed data port',
    functionDesc:
      'Mounted on a modular daughterboard at the base of the titanium frame so high-wear mechanical insertion never damages the main logic board. Supports 65W USB-PD charging, 10 Gbps transfers, and external 4K DisplayPort output.',
    specs: [
      { label: 'Standard', value: 'USB-C 3.2 Gen 2 (24-Pin)' },
      { label: 'Max Power', value: '65W PPS / USB-PD 3.1' },
      { label: 'Data Rate', value: '10 Gbps + DP Alt Mode' },
      { label: 'Protection', value: 'Liquid Detection + IP68 Gasket' },
    ],
    funFact:
      'The tiny plastic tongue inside the USB-C port houses 24 gold-plated spring contacts spaced just 0.5 mm apart, with moisture-sensing impedance logic that disables charging if water bridges two pins.',
    materials: 'Stainless steel shell, gold-plated copper contacts, silicone perimeter O-ring',
  },
  {
    id: 'buttons',
    deviceId: 'vision-one',
    name: 'Buttons',
    category: 'Body',
    is3DLayer: false,
    linked3DPartId: 'frame',
    shortRole: 'Tactile titanium power, volume, and action switches',
    functionDesc:
      'Machined titanium keycaps press against waterproof silicone-sealed metal dome switches soldered onto an internal side-rail flex cable, delivering crisp 180-gram actuation feedback without compromising IP68 water resistance.',
    specs: [
      { label: 'Controls', value: 'Power / Action + Volume Rocker' },
      { label: 'Actuation Force', value: '180 gf ± 20 gf' },
      { label: 'Lifecycle', value: '500,000+ Mechanical Presses' },
      { label: 'Switch Type', value: 'Sealed Stainless Tactile Dome' },
    ],
    funFact:
      'Each external titanium button floats inside a microscopic sleeve with a hidden C-clip retention pin, keeping the button rattle-free while sealing the frame cutout against 6 meters of water pressure.',
    materials: 'Grade 5 Titanium keycaps, stainless dome switches, polyimide flex ribbon',
  },
  {
    id: 'sim-tray',
    deviceId: 'vision-one',
    name: 'SIM Tray',
    category: 'Body',
    is3DLayer: false,
    linked3DPartId: 'frame',
    shortRole: 'Water-sealed carrier card sled for cellular identity',
    functionDesc:
      'Slides into a precision spring-loaded reader on the logic board edge along the lower left titanium rail. Supports dual Nano-SIM cards alongside an embedded eSIM chip soldered directly onto the board.',
    specs: [
      { label: 'Format', value: 'Dual Nano-SIM + Integrated eSIM' },
      { label: 'Ejection', value: '0.8 mm Lever-Pin Mechanism' },
      { label: 'Seal', value: 'Compression Silicone Ring' },
      { label: 'Connectivity', value: '5G Sub-6 + mmWave Profiles' },
    ],
    funFact:
      'The angled pinhole inside the SIM slot pushes a tiny L-shaped stainless steel lever rather than touching the tray directly, preventing users from poking internal components with the ejector pin.',
    materials: 'Anodized aluminum sled, titanium exterior cap, fluorosilicone O-ring',
  },
  {
    id: 'sensors',
    deviceId: 'vision-one',
    name: 'Sensors',
    category: 'Board',
    is3DLayer: false,
    linked3DPartId: 'logic-board',
    shortRole: 'MEMS motion, orientation, light, and environmental array',
    functionDesc:
      'Distributed across the logic board and upper display bezel: a 6-axis MEMS gyroscope/accelerometer tracks motion, a 3-axis magnetometer acts as a compass, a barometer gauges altitude, and an ambient light sensor auto-tunes OLED brightness and color.',
    specs: [
      { label: 'Inertial IMU', value: '6-Axis MEMS Gyro + Accel' },
      { label: 'Environmental', value: 'Barometer (±0.1 m) + Temp' },
      { label: 'Optical', value: 'RGB Ambient Light + IR Proximity' },
      { label: 'Biometric', value: 'Ultrasonic Under-Display Reader' },
    ],
    funFact:
      'Inside the 2×2 mm MEMS gyroscope chip, microscopic silicon tuning forks vibrate at 20,000 Hz; when you tilt your phone, Coriolis forces bend the silicon forks by nanometers to measure angular rotation.',
    materials: 'Monocrystalline silicon MEMS dies, ceramic package, IR-transparent filter',
  },

  // =========================================================================
  // VISION BOOK 14 (Laptop — 11 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'book-display-panel',
    deviceId: 'vision-book-14',
    name: 'Display Panel',
    category: 'Display',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'book-display-panel',
    shortRole: '14.2-inch 3K Tandem OLED lid assembly',
    functionDesc:
      'Houses a 2880 × 1800 Tandem OLED panel inside a CNC-milled anodized aluminum lid shell with anti-reflective low-iron cover glass and micro-thin 3.5 mm side bezels.',
    specs: [
      { label: 'Resolution', value: '2880 × 1800 (240 ppi)' },
      { label: 'Refresh Rate', value: '24–120Hz Adaptive' },
      { label: 'Color Gamut', value: '100% DCI-P3 · Delta-E < 1' },
      { label: 'Luminance', value: '1,000 nits HDR Peak' },
    ],
    funFact:
      'Tandem OLED stacks two emissive organic layers in series, doubling peak brightness and extending panel lifespan by 3× compared with single-stack laptop OLEDs.',
    materials: 'Anodized 6061 aluminum lid, anti-reflective glass, tandem OLED matrix',
  },
  {
    id: 'book-webcam',
    deviceId: 'vision-book-14',
    name: 'Webcam',
    category: 'Camera',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'book-webcam',
    shortRole: '1080p RGB + IR biometric camera bar and mic array',
    functionDesc:
      'Integrates an ultra-thin 4-element glass lens, an infrared dot illuminator for instant face unlock, and dual far-field studio microphones inside the top display bezel.',
    specs: [
      { label: 'Sensor', value: '1080p 60fps Back-Illuminated' },
      { label: 'Biometrics', value: '940 nm IR Depth Camera' },
      { label: 'Privacy', value: 'Hardware Lens Cutoff Switch' },
      { label: 'Audio Pickup', value: 'Dual Beamforming MEMS Mics' },
    ],
    funFact:
      'Fitting a full 1080p lens stack into a lid less than 3.6 mm thick requires aspheric molded glass elements sliced flat on top and bottom.',
    materials: 'Molded optical glass, sapphire cover strip, braided eDP flex',
  },
  {
    id: 'book-hinge',
    deviceId: 'vision-book-14',
    name: 'Hinge',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'book-hinge',
    shortRole: 'Twin-torque anodized friction clutch mechanism',
    functionDesc:
      'Calibrated so the lid opens smoothly with one finger without lifting the base, while holding the 14.2-inch display rock steady against desk vibrations and touch.',
    specs: [
      { label: 'Opening Angle', value: '0° – 135° Smooth Travel' },
      { label: 'Torque Curve', value: 'Dual-Cam Progressive Clutch' },
      { label: 'Cycle Rating', value: '50,000+ Open/Close Cycles' },
      { label: 'Routing', value: 'Hollow eDP + Antenna Conduit' },
    ],
    funFact:
      'Inside the hinge barrel, stamped spring-steel washers alternate with sintered bronze spacers bathed in high-viscosity damping grease to keep torque identical for years.',
    materials: 'Hardened stainless steel shafts, sintered bronze washers, aluminum shroud',
  },
  {
    id: 'book-keyboard',
    deviceId: 'vision-book-14',
    name: 'Keyboard',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'book-keyboard',
    shortRole: 'Backlit scissor-switch QWERTY typing deck',
    functionDesc:
      'Uses precision glass-reinforced scissor stabilizers beneath matte PBT-coated keycaps with 1.2 mm travel and individual white micro-LED edge guides for uniform key legend illumination.',
    specs: [
      { label: 'Mechanism', value: 'Dual-Arm Scissor Switch' },
      { label: 'Key Travel', value: '1.2 mm · 62 gf Actuation' },
      { label: 'Backlight', value: 'Multi-Zone Adaptive White LED' },
      { label: 'Layout', value: '79-Key Full-Pitch ANSI' },
    ],
    funFact:
      'An ultra-thin black Mylar light-blocker sheet sits beneath every keycap rim so the LED light illuminates only the laser-etched characters without spilling around the edges.',
    materials: 'PBT-coated polycarbonate keycaps, stainless scissor springs, aluminum deck',
  },
  {
    id: 'book-trackpad',
    deviceId: 'vision-book-14',
    name: 'Trackpad',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'book-trackpad',
    shortRole: 'Large haptic glass precision force-sensing surface',
    functionDesc:
      'Replaces mechanical diving-board hinges with four corner strain-gauge force sensors and a linear resonant actuator underneath, producing uniform crisp click feedback anywhere on the glass.',
    specs: [
      { label: 'Surface', value: '132 × 84 mm Etched Glass' },
      { label: 'Sensing', value: '4-Corner Strain Gauge + Capacitive' },
      { label: 'Haptics', value: 'Linear Resonant Actuator (<1 ms)' },
      { label: 'Gestures', value: '5-Finger Multi-Touch @ 240Hz' },
    ],
    funFact:
      'Because the trackpad never physically pivots downward, it can simulate a tactile click even at the very top edge near the spacebar where mechanical trackpads feel stiff.',
    materials: 'Chemically strengthened matte glass, copper piezo coil, aluminum bracket',
  },
  {
    id: 'book-motherboard',
    deviceId: 'vision-book-14',
    name: 'Motherboard / CPU',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'book-motherboard',
    shortRole: '10-layer mainboard with 12-core Vision M1 SoC and 24GB RAM',
    functionDesc:
      'Integrates the 3nm 12-core Vision M1 processor, 24GB unified LPDDR5X memory packages mounted right beside the silicon die, multi-phase VRM power delivery, and Thunderbolt/USB-C controllers.',
    specs: [
      { label: 'Processor', value: 'Vision M1 12-Core CPU / 16-Core GPU' },
      { label: 'Memory', value: '24GB Unified LPDDR5X (256-bit)' },
      { label: 'Ports', value: '3× USB4 / Thunderbolt + Audio Jack' },
      { label: 'Wireless', value: 'Wi-Fi 7 (320 MHz) + Bluetooth 5.4' },
    ],
    funFact:
      'Placing the 24GB RAM packages millimeters away from the Vision M1 silicon on the same interposer substrate delivers over 270 GB/s memory bandwidth at a fraction of desktop power.',
    materials: '10-layer black matte PCB, gold ENIG pads, copper power planes',
  },
  {
    id: 'book-cooling-fan',
    deviceId: 'vision-book-14',
    name: 'Cooling Fan',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'book-cooling-fan',
    shortRole: 'Dual-heatpipe vapor sink and 76-blade radial blower',
    functionDesc:
      'Draws waste heat from the Vision M1 processor through dual sintered-copper heatpipes into a dense array of 0.15 mm aluminum exhaust fins, swept silently by a fluid-dynamic bearing blower turbine.',
    specs: [
      { label: 'Impeller', value: '76-Blade Liquid-Crystal Polymer' },
      { label: 'Bearing', value: 'Fluid-Dynamic Silent Bearing' },
      { label: 'Thermal Design', value: '45W Sustained Dissipation' },
      { label: 'Noise Floor', value: '< 24 dBA Under Typical Load' },
    ],
    funFact:
      'Staggering the fan blades at slightly irregular spacing breaks up single-frequency whine, turning an audible tone into a soft, barely perceptible whisper.',
    materials: 'Sintered copper heatpipes, aluminum fin stack, LCP turbine blades',
  },
  {
    id: 'book-ssd',
    deviceId: 'vision-book-14',
    name: 'SSD Storage',
    category: 'Storage',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'book-ssd',
    shortRole: '1TB M.2 2280 PCIe 4.0 NVMe solid-state drive',
    functionDesc:
      'Socketed high-speed NVMe flash blade delivering 7,200 MB/s sequential reads via 4 lanes of PCIe 4.0, topped with a thin graphene thermal spreader for sustained file transfers.',
    specs: [
      { label: 'Capacity', value: '1TB TLC NAND Flash' },
      { label: 'Form Factor', value: 'M.2 2280 Socketed Blade' },
      { label: 'Interface', value: 'PCIe Gen 4.0 ×4 NVMe 2.0' },
      { label: 'Peak Speed', value: '7,200 MB/s Read · 6,400 MB/s Write' },
    ],
    funFact:
      'Because the SSD uses a standard M.2 slot rather than soldered flash chips, you can upgrade capacity or recover data effortlessly with a single screw.',
    materials: '8-layer miniature PCB, gold M-key edge pins, graphene thermal pad',
  },
  {
    id: 'book-battery',
    deviceId: 'vision-book-14',
    name: 'Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'book-battery',
    shortRole: '72 Wh 4-cell segmented lithium-polymer power pack',
    functionDesc:
      'Fills the forward palmrest bay with four independently monitored high-density pouch cells wired in series-parallel, delivering up to 18 hours of mobile runtime and 100W fast charging.',
    specs: [
      { label: 'Energy Capacity', value: '72 Wh (4,680 mAh @ 15.4 V)' },
      { label: 'Configuration', value: '4-Cell Segmented Pouch Array' },
      { label: 'Fast Charge', value: '50% in 28 min via 100W USB-PD' },
      { label: 'Lifecycle', value: '1,000 Full Cycles @ >80%' },
    ],
    funFact:
      'Segmenting the 72 Wh pack into four separate pouches lets engineers sculpt around the haptic trackpad recess while minimizing mechanical stress as the chassis flexes.',
    materials: 'Aluminum-polymer pouches, BMS protection PCB, braided power harness',
  },
  {
    id: 'book-speakers',
    deviceId: 'vision-book-14',
    name: 'Speakers',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'book-speakers',
    shortRole: 'Force-canceling quad-driver stereo speaker chambers',
    functionDesc:
      'Mounts opposing back-to-back woofers inside sealed side chambers flanking the keyboard so bass vibrations cancel out instead of rattling the aluminum palmrest or keyboard deck.',
    specs: [
      { label: 'Drivers', value: '2× Force-Canceling Woofers + 2× Tweeters' },
      { label: 'Amplifier', value: '4× Smart Current-Sense Class-D' },
      { label: 'Frequency Range', value: '95 Hz – 20 kHz' },
      { label: 'Spatial Support', value: 'Binaural Head-Related Stereo' },
    ],
    funFact:
      'Facing two low-frequency drivers in opposite directions inside a single chamber doubles bass air displacement while cutting chassis vibration by over 80%.',
    materials: 'Glass-reinforced polymer enclosures, neodymium magnets, silicone grommets',
  },
  {
    id: 'book-bottom-case',
    deviceId: 'vision-book-14',
    name: 'Bottom Case',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 10,
    linked3DPartId: 'book-bottom-case',
    shortRole: 'CNC unibody lower plate with intake vents and feet',
    functionDesc:
      'Completes the rigid structural box section of Vision Book 14, guiding cool intake air across the bottom thermal vents toward the blower fan while isolating desk vibrations on four silicone feet.',
    specs: [
      { label: 'Material', value: 'CNC 6061 Recycled Aluminum' },
      { label: 'Fasteners', value: '8× Captive Torx T5 Screws' },
      { label: 'Ventilation', value: 'Laser-Slotted Rear Intake Channels' },
      { label: 'Thickness', value: '1.1 mm Structural Wall' },
    ],
    funFact:
      'Internal machined ribs milled directly into the aluminum bottom plate let the laptop stay razor thin without bending when picked up by one corner.',
    materials: 'Anodized 6061 aluminum, molded silicone feet, stainless screw bosses',
  },

  // =========================================================================
  // VISION SOUND PRO (Wireless Headphones — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'sound-headband',
    deviceId: 'vision-sound-pro',
    name: 'Headband',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'sound-headband',
    shortRole: 'Spring-steel structural arch with breathable knit cushion',
    functionDesc:
      'Distributes clamping pressure evenly across the crown via a braided acoustic mesh canopy suspended beneath twin stainless spring-steel telescoping stems that carry internal audio wiring.',
    specs: [
      { label: 'Core Material', value: '301 Stainless Spring Steel' },
      { label: 'Clamping Force', value: '3.8 N Balanced Ergonomic' },
      { label: 'Adjustment', value: 'Stepless 42 mm Telescopic Arm' },
      { label: 'Canopy', value: 'Tensioned Breathable Knit Mesh' },
    ],
    funFact:
      'Hollow stainless steel yokes conceal the left-to-right crossover cable completely inside the pivot hinge so no exposed ribbon wires snag when adjusting headband height.',
    materials: 'Stainless spring steel, woven acoustic knit, anodized aluminum yokes',
  },
  {
    id: 'sound-left-cup',
    deviceId: 'vision-sound-pro',
    name: 'Left Ear Cup',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'sound-left-cup',
    shortRole: 'CNC anodized aluminum left acoustic enclosure',
    functionDesc:
      'Forms a damped, resonance-free rear chamber for the left 40mm planar-dynamic driver and houses the 850 mAh Li-Po battery pack and dual-beamforming voice microphones.',
    specs: [
      { label: 'Enclosure', value: 'Spun & CNC Anodized Aluminum' },
      { label: 'Damping', value: 'Internal Felt Acoustic Baffle' },
      { label: 'Pivot Range', value: '110° Swivel · 15° Tilt Yoke' },
      { label: 'Venting', value: 'Micro-Tuned Bass Reflex Port' },
    ],
    funFact:
      'Machined aluminum ear cups block external mid-to-high frequency noise passively before the active noise cancellation microphones even engage.',
    materials: 'Bead-blasted 6063 aluminum, acoustic damping felt, stainless swivel',
  },
  {
    id: 'sound-right-cup',
    deviceId: 'vision-sound-pro',
    name: 'Right Ear Cup',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'sound-right-cup',
    shortRole: 'CNC anodized aluminum right acoustic enclosure',
    functionDesc:
      'Mirrors the left acoustic volume while integrating the main Bluetooth 5.4 DSP logic board, digital crown control housing, and lossless USB-C audio interface.',
    specs: [
      { label: 'Enclosure', value: 'Spun & CNC Anodized Aluminum' },
      { label: 'RF Window', value: 'Hidden Polymer Antenna Ring' },
      { label: 'Pivot Range', value: '110° Swivel · 15° Tilt Yoke' },
      { label: 'Shielding', value: 'Conductive Copper Inner Coat' },
    ],
    funFact:
      'Because solid aluminum blocks Bluetooth 2.4 GHz radio waves, a microscopic ring beneath the outer trim acts as an invisible slot antenna radiating cleanly in 360°.',
    materials: 'Bead-blasted 6063 aluminum, RF-transparent polymer rim',
  },
  {
    id: 'sound-left-cushion',
    deviceId: 'vision-sound-pro',
    name: 'Left Ear Cushion',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'sound-left-cushion',
    shortRole: 'Magnetic viscoelastic memory-foam left acoustic seal',
    functionDesc:
      'Snaps onto the left baffle via hidden neodymium magnets and seals cleanly around the ear and glasses temples to preserve sub-bass linearity and passive noise isolation.',
    specs: [
      { label: 'Core', value: 'Slow-Rebound Viscoelastic Foam' },
      { label: 'Wrap', value: 'Perforated Acoustic Fabric / Leatherette' },
      { label: 'Attachment', value: '8-Point Magnetic Snap Ring' },
      { label: 'Inner Cavity', value: '62 × 44 × 24 mm Ergonomic' },
    ],
    funFact:
      'The interior fabric scrim is woven with controlled airflow resistance so it tunes upper-treble reflections just like an acoustic studio diffuser.',
    materials: 'Memory foam, breathable acoustic mesh, neodymium snap ring',
  },
  {
    id: 'sound-right-cushion',
    deviceId: 'vision-sound-pro',
    name: 'Right Ear Cushion',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'sound-right-cushion',
    shortRole: 'Magnetic viscoelastic memory-foam right acoustic seal',
    functionDesc:
      'Provides an identical acoustic chamber seal for the right ear and includes an embedded capacitive proximity mesh that auto-pauses audio within 0.2 seconds when lifted.',
    specs: [
      { label: 'Core', value: 'Slow-Rebound Viscoelastic Foam' },
      { label: 'Wrap', value: 'Perforated Acoustic Fabric / Leatherette' },
      { label: 'Attachment', value: '8-Point Magnetic Snap Ring' },
      { label: 'Wear Detect', value: 'Capacitive + Optical Sensor Window' },
    ],
    funFact:
      'Magnetic ear cushions can be popped off in one second for cleaning or replacement without glue, clips, or tools.',
    materials: 'Memory foam, breathable acoustic mesh, neodymium snap ring',
  },
  {
    id: 'sound-driver',
    deviceId: 'vision-sound-pro',
    name: 'Audio Driver',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'sound-driver',
    shortRole: 'Dual 40mm beryllium-coated planar-dynamic transducers',
    functionDesc:
      'Drives air with ultra-low harmonic distortion across 8 Hz to 40 kHz using lightweight beryllium-coated diaphragms suspended inside high-flux N52 neodymium ring magnets and OFC copper voice coils.',
    specs: [
      { label: 'Diameter', value: '40 mm Dynamic-Planar Hybrid' },
      { label: 'Magnet', value: 'N52 High-Flux Neodymium Ring' },
      { label: 'Impedance', value: '32 Ω · 104 dB/mW Sensitivity' },
      { label: 'Distortion', value: '< 0.1% THD @ 1 kHz / 100 dB' },
    ],
    funFact:
      'Angling both 40mm drivers 12° backward inside the cups aligns sound waves with the natural shape of the outer ear, creating a wider frontal soundstage.',
    materials: 'Beryllium-vaporized film, oxygen-free copper coil, N52 neodymium',
  },
  {
    id: 'sound-battery',
    deviceId: 'vision-sound-pro',
    name: 'Battery',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'sound-battery',
    shortRole: '850 mAh Li-Po cell powering 42 hours of ANC listening',
    functionDesc:
      'Tucks cleanly into the left ear cup to counterbalance the Bluetooth PCB on the right, supplying regulated power for 42 hours with Active Noise Cancellation enabled or 60 hours in passive wireless mode.',
    specs: [
      { label: 'Capacity', value: '850 mAh / 3.23 Wh @ 3.8 V' },
      { label: 'ANC Runtime', value: '42 Hours Continuous Playback' },
      { label: 'Quick Charge', value: '10 min Charge = 5 hrs Audio' },
      { label: 'Safety', value: 'Dual NTC Thermal Protection' },
    ],
    funFact:
      'Balancing the battery in the left cup against the electronics board in the right cup keeps left-right weight within 2 grams so the headphones never tilt on your head.',
    materials: 'Lithium-polymer pouch, aluminum laminate, NTC thermistor strip',
  },
  {
    id: 'sound-bluetooth',
    deviceId: 'vision-sound-pro',
    name: 'Bluetooth Module',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'sound-bluetooth',
    shortRole: 'Dual-core Bluetooth 5.4 + dedicated ANC DSP board',
    functionDesc:
      'Processes 6 simultaneous microphone streams at 48,000 samples per second to cancel ambient engine roar and office chatter while decoding lossless and LDAC/AAC wireless streams.',
    specs: [
      { label: 'Radio', value: 'Bluetooth 5.4 + Multipoint' },
      { label: 'DSP Engine', value: 'Dedicated 32-bit Adaptive ANC Core' },
      { label: 'Codecs', value: 'AAC, SBC, LDAC, LC3 LE Audio' },
      { label: 'Latency', value: '< 38 ms Ultra-Low Mode' },
    ],
    funFact:
      'The ANC chip measures ambient noise inside and outside the ear cup 48,000 times per second, inverting the sound wave in under 20 microseconds.',
    materials: '8-layer rigid-flex PCB, gold RF shield, ceramic Bluetooth antenna',
  },
  {
    id: 'sound-microphone',
    deviceId: 'vision-sound-pro',
    name: 'Microphone',
    category: 'Audio',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'sound-microphone',
    shortRole: '6-mic hybrid ANC and wind-filtered voice array',
    functionDesc:
      'Pairs four outward-facing feedforward & voice-beamforming MEMS capsules behind stainless wind screens with two inward feedback microphones mounted right in front of each driver.',
    specs: [
      { label: 'Array Count', value: '6× Digital MEMS Capsules' },
      { label: 'SNR', value: '69 dB High-Sensitivity Pickup' },
      { label: 'ANC Depth', value: 'Up to -48 dB Broadband Reduction' },
      { label: 'Wind Mesh', value: 'Acoustic Stainless Micro-Screen' },
    ],
    funFact:
      'When wind hits one outer mic, the DSP instantly cross-fades to the sheltered opposite capsule and internal feedback mic so your voice stays clear outdoors.',
    materials: 'Silicon MEMS acoustic dies, stainless steel mesh grilles, silicone gaskets',
  },
  {
    id: 'sound-usb-controls',
    deviceId: 'vision-sound-pro',
    name: 'USB-C Port / Controls',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'sound-usb-controls',
    shortRole: 'Digital volume crown, ANC button, and 24-bit USB-C port',
    functionDesc:
      'Mounts an optical-encoder aluminum volume crown and tactile ANC/Transparency toggle along the right cup rim beside a recessed USB-C port supporting both fast charging and wired 24-bit/96kHz DAC audio.',
    specs: [
      { label: 'Volume Wheel', value: 'Optical Encoder Anodized Crown' },
      { label: 'Mode Switch', value: 'Tactile Dome (ANC / Ambient)' },
      { label: 'USB-C Audio', value: '24-bit / 96 kHz Lossless DAC' },
      { label: 'Charging Input', value: '5V–9V USB-PD Fast Charge' },
    ],
    funFact:
      'An optical encoder reads laser pulses off tiny etched stripes inside the crown shaft—meaning zero mechanical potentiometer wear or crackle over decades of turns.',
    materials: 'Machined aluminum crown, stainless USB-C shell, optical encoder IC',
  },

  // =========================================================================
  // VISION PLAY ONE (Games Console & Controller — 10 Clickable 3D Parts)
  // =========================================================================
  {
    id: 'play-console-body',
    deviceId: 'vision-play-one',
    name: 'Console Body',
    category: 'Body',
    is3DLayer: true,
    layerOrder: 0,
    linked3DPartId: 'play-console-body',
    shortRole: 'Sculpted dual-tone outer chassis and intake shroud',
    functionDesc:
      'Channels cool air across sculpted front/top louvers into the internal radial blower while encasing the motherboard, PSU, and disc bay in a damped matte-obsidian and brushed-titanium shell.',
    specs: [
      { label: 'Dimensions', value: '318 × 236 × 78 mm' },
      { label: 'Finish', value: 'Matte Polycarbonate + Brushed Trim' },
      { label: 'Airflow Path', value: 'Dual Front Intake -> Rear Exhaust' },
      { label: 'Orientation', value: 'Horizontal or Vertical Stand' },
    ],
    funFact:
      'Tool-free magnetic side panels let owners vacuum dust traps or access the M.2 NVMe expansion slot in under 30 seconds.',
    materials: 'Glass-filled matte ABS/PC, anodized aluminum trim strip, steel inner cage',
  },
  {
    id: 'play-motherboard',
    deviceId: 'vision-play-one',
    name: 'Motherboard / GPU',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 1,
    linked3DPartId: 'play-motherboard',
    shortRole: 'Custom 12-TFLOP 8-core APU and 16GB GDDR6 board',
    functionDesc:
      'Combines an 8-core gaming CPU and 40-CU ray-tracing GPU onto a single monolithic silicon die surrounded by 8 GDDR6 memory modules, 10-phase VRMs, and rear HDMI 2.1 4K/120Hz output.',
    specs: [
      { label: 'Compute APU', value: '8-Core 3.8 GHz + 12 TFLOPS GPU' },
      { label: 'Memory Pool', value: '16GB Unified GDDR6 (448 GB/s)' },
      { label: 'Display Out', value: 'HDMI 2.1 (4K @ 120Hz · VRR · HDR)' },
      { label: 'TIM Interface', value: 'Gallium Liquid-Metal Thermal Compound' },
    ],
    funFact:
      'Using liquid-metal gallium alloy instead of traditional paste drops peak APU silicon temperatures by over 10°C, allowing whisper-quiet fan speeds in intense scenes.',
    materials: '12-layer high-power PCB, GDDR6 BGA chips, solid polymer VRM capacitors',
  },
  {
    id: 'play-cooling-fan',
    deviceId: 'vision-play-one',
    name: 'Cooling Fan',
    category: 'Board',
    is3DLayer: true,
    layerOrder: 2,
    linked3DPartId: 'play-cooling-fan',
    shortRole: '120mm dual-intake radial blower and copper heatsink stack',
    functionDesc:
      'Pulls fresh air from both top and bottom console faces through a swept 120mm impeller, pushing high-static-pressure airflow across a massive copper vapor-chamber fin array and PSU.',
    specs: [
      { label: 'Diameter', value: '120 × 38 mm Dual-Intake Blower' },
      { label: 'Heatsink', value: 'Copper Vapor Base + 42 Aluminum Fins' },
      { label: 'Thermal Capacity', value: '240W Continuous Heat Removal' },
      { label: 'Control', value: 'Closed-Loop PWM Silicon Temp Curve' },
    ],
    funFact:
      'Drawing air simultaneously from both faces of the impeller eliminates high-pitched turbulence even when pushing massive airflow through tight console vents.',
    materials: 'Fiberglass-reinforced impeller, copper vapor plate, stamped aluminum fins',
  },
  {
    id: 'play-ssd',
    deviceId: 'vision-play-one',
    name: 'SSD Storage',
    category: 'Storage',
    is3DLayer: true,
    layerOrder: 3,
    linked3DPartId: 'play-ssd',
    shortRole: '1TB PCIe 4.0 NVMe asset-streaming drive with heatsink',
    functionDesc:
      'Delivers 5.5 GB/s raw throughput and hardware decompression directly to the GPU memory pool, cutting game boot times to seconds and eliminating loading corridors.',
    specs: [
      { label: 'Capacity', value: '1TB High-Endurance TLC NAND' },
      { label: 'Bus', value: 'PCIe Gen 4.0 ×4 NVMe' },
      { label: 'Bandwidth', value: '5.5 GB/s Raw · 9 GB/s Compressed' },
      { label: 'Thermal', value: 'Extruded Ribbed Aluminum Heatsink' },
    ],
    funFact:
      'Dedicated hardware decompression silicon on the console motherboard decodes compressed game textures on the fly, freeing up the main CPU cores completely.',
    materials: 'Extruded aluminum finned heatsink, M.2 NVMe PCB, thermal elastomer pad',
  },
  {
    id: 'play-psu',
    deviceId: 'vision-play-one',
    name: 'Power Supply',
    category: 'Power',
    is3DLayer: true,
    layerOrder: 4,
    linked3DPartId: 'play-psu',
    shortRole: '350W internal high-efficiency GaN AC/DC power unit',
    functionDesc:
      'Converts 100–240V mains AC into ultra-clean 12V DC power rails inside the base of the console using Gallium Nitride switching transistors, eliminating bulky external power bricks.',
    specs: [
      { label: 'Output Rating', value: '350W Continuous · 12V / 29A' },
      { label: 'Efficiency', value: '93% Peak (80 Plus Platinum Class)' },
      { label: 'Input Range', value: 'Universal 100–240V AC 50/60Hz' },
      { label: 'Switching', value: 'GaN FET High-Frequency Topology' },
    ],
    funFact:
      'Gallium Nitride transistors switch 4× faster than conventional silicon MOSFETs, shrinking the heavy copper transformer inside the console by nearly 40%.',
    materials: 'Flame-retardant casing, copper toroidal coils, GaN power semiconductors',
  },
  {
    id: 'play-disc-drive',
    deviceId: 'vision-play-one',
    name: 'Disc Drive',
    category: 'Storage',
    is3DLayer: true,
    layerOrder: 5,
    linked3DPartId: 'play-disc-drive',
    shortRole: 'Modular 4K Ultra-HD Blu-ray slot-loading optical drive',
    functionDesc:
      'Reads triple-layer 100GB optical game discs and 4K UHD movies via dual-wavelength blue/red lasers on damped anti-vibration rubber mounts.',
    specs: [
      { label: 'Media', value: '4K UHD Blu-ray (Up to 100GB)' },
      { label: 'Mechanism', value: 'Motorized Slot-Load Roller Feed' },
      { label: 'Laser Diode', value: '405 nm Blue + 650 nm Red Dual' },
      { label: 'Mounting', value: '4-Point Silicone Isolation Grommets' },
    ],
    funFact:
      'Soft silicone isolation mounts suspend the optical drive cage inside the chassis so a disc spinning at 5,000 RPM transmits almost zero hum into your TV stand.',
    materials: 'Brushed aluminum faceplate, galvanized steel sled, optical pickup carriage',
  },
  {
    id: 'play-controller-body',
    deviceId: 'vision-play-one',
    name: 'Controller Body',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 6,
    linked3DPartId: 'play-controller-body',
    shortRole: 'Ergonomic wireless shell with dual voice-coil haptics',
    functionDesc:
      'Houses twin voice-coil haptic actuators in each palm grip, a 1500 mAh USB-C rechargeable battery, and a 6-axis gyro IMU inside a micro-textured matte ergonomic shell.',
    specs: [
      { label: 'Connectivity', value: 'Low-Latency 2.4 GHz + Bluetooth 5.3' },
      { label: 'Haptics', value: 'Dual Wideband Voice-Coil Motors' },
      { label: 'Battery', value: '1,500 mAh Li-Ion (14 hr Playtime)' },
      { label: 'Weight', value: '278 g Balanced Grip' },
    ],
    funFact:
      'Instead of off-balance spinning rumble weights, wideband voice coils vibrate like precision speakers to let you feel differences between gravel, ice, and rain.',
    materials: 'Micro-textured polycarbonate grips, internal ABS frame, status light diffuser',
  },
  {
    id: 'play-joysticks',
    deviceId: 'vision-play-one',
    name: 'Joysticks',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 7,
    linked3DPartId: 'play-joysticks',
    shortRole: 'Zero-drift Hall-effect magnetic dual thumbsticks',
    functionDesc:
      'Detects 360° thumb movement using contactless magnetic Hall-effect sensors instead of rubbing carbon wiper pads, eliminating stick drift permanently.',
    specs: [
      { label: 'Sensing', value: 'Contactless 3D Hall-Effect Magnetic' },
      { label: 'Resolution', value: '12-bit (4,096 Steps per Axis)' },
      { label: 'Deadzone', value: '< 1.5% Factory Calibrated' },
      { label: 'Click Switch', value: 'Integrated L3/R3 Tactile Dome' },
    ],
    funFact:
      'Because the magnet inside a Hall-effect thumbstick never touches the sensor chip, the stick can endure millions of rotations without ever developing electrical wear or drift.',
    materials: 'Anodized aluminum stems, TPE concave thumb caps, neodymium magnet rings',
  },
  {
    id: 'play-buttons',
    deviceId: 'vision-play-one',
    name: 'Buttons',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 8,
    linked3DPartId: 'play-buttons',
    shortRole: 'Micro-switch D-pad and four tactile face action switches',
    functionDesc:
      'Pairs a pivoting 8-way concave D-pad with four crisp low-travel face switches rated for 5 million actuations and a dedicated center Home/Share bar.',
    specs: [
      { label: 'Face Switches', value: '4× Optical/Mechanical Micro-Switches' },
      { label: 'D-Pad', value: 'Precision Pivoting 8-Way Cross' },
      { label: 'Actuation', value: '0.6 mm Travel · 65 gf Crisp Click' },
      { label: 'Durability', value: '5,000,000+ Press Rating' },
    ],
    funFact:
      'Double-shot molded legends ensure the action symbols run all the way through the plastic keycap so they can never rub off after thousands of hours of play.',
    materials: 'Double-shot ABS keycaps, gold-contact dome switches, silicone rebound pad',
  },
  {
    id: 'play-triggers',
    deviceId: 'vision-play-one',
    name: 'Triggers',
    category: 'Controls',
    is3DLayer: true,
    layerOrder: 9,
    linked3DPartId: 'play-triggers',
    shortRole: 'Motorized adaptive resistance L2/R2 triggers & bumpers',
    functionDesc:
      'Uses miniature worm-gear servo motors inside the controller shoulders to dynamically vary trigger resistance, simulating bowstring tension, brake lockup, or crisp weapon stops.',
    specs: [
      { label: 'Analog Triggers', value: 'Hall-Effect L2 / R2 with Servo Force' },
      { label: 'Bumpers', value: 'Micro-Switch L1 / R1 Shoulder Blades' },
      { label: 'Force Range', value: 'Up to 12 N Dynamic Resistance' },
      { label: 'Response Time', value: '< 4 ms Motor Engagement' },
    ],
    funFact:
      'A tiny spiral gear train locks against an internal cam inside each trigger, letting games create a hard physical wall halfway down the pull.',
    materials: 'Nylon-reinforced triggers, brass worm gear, stainless return springs',
  },
];

export interface AssistantReply {
  answer: string;
  relatedPartIds: HardwareComponentId[];
}

export function queryHardwareAssistant(query: string): AssistantReply {
  const q = query.toLowerCase().trim();

  // Laptop / Vision Book 14 queries
  if (
    q.includes('book') ||
    q.includes('laptop') ||
    q.includes('keyboard') ||
    q.includes('trackpad') ||
    q.includes('hinge') ||
    q.includes('webcam') ||
    q.includes('vision m1') ||
    q.includes('bottom case') ||
    q.includes('72 wh')
  ) {
    if (q.includes('keyboard') || q.includes('trackpad')) {
      return {
        answer:
          'Vision Book 14 pairs a backlit 1.2 mm scissor-switch keyboard with a 132 × 84 mm etched-glass haptic trackpad. Four corner strain-gauge sensors and a linear resonant actuator underneath provide uniform click feedback anywhere across the glass surface.',
        relatedPartIds: ['book-keyboard', 'book-trackpad'],
      };
    }
    if (q.includes('cool') || q.includes('fan') || q.includes('heat') || q.includes('cpu') || q.includes('motherboard')) {
      return {
        answer:
          'The Vision Book 14 Motherboard carries a 3nm 12-core Vision M1 processor with 24GB unified LPDDR5X RAM right next to the die. Dual sintered-copper heatpipes channel up to 45W of heat into a 76-blade fluid-dynamic blower fan that stays below 24 dBA under typical load.',
        relatedPartIds: ['book-motherboard', 'book-cooling-fan', 'book-ssd'],
      };
    }
    if (q.includes('ssd') || q.includes('storage')) {
      return {
        answer:
          'Vision Book 14 uses a socketed M.2 2280 1TB PCIe Gen 4.0 NVMe SSD reaching up to 7,200 MB/s read speeds, topped with a thin graphene heat spreader for easy future upgrades.',
        relatedPartIds: ['book-ssd', 'book-motherboard'],
      };
    }
    if (q.includes('hinge') || q.includes('webcam') || q.includes('display')) {
      return {
        answer:
          'Vision Book 14 features a 14.2-inch 3K 120Hz Tandem OLED display inside an aluminum lid with a 1080p RGB + IR webcam bar at the top bezel, mounted on a twin-torque anodized clutch hinge that opens effortlessly with one finger.',
        relatedPartIds: ['book-display-panel', 'book-hinge', 'book-webcam'],
      };
    }
    return {
      answer:
        'Vision Book 14 is an aluminum-unibody laptop built around a 14.2-inch 3K 120Hz Tandem OLED display, 12-core Vision M1 SoC with 24GB unified RAM, socketed 1TB PCIe 4.0 SSD, dual-heatpipe blower fan, force-canceling quad speakers, and a 72 Wh 4-cell battery.',
      relatedPartIds: ['book-display-panel', 'book-motherboard', 'book-battery', 'book-cooling-fan'],
    };
  }

  // Headphones / Vision Sound Pro queries
  if (
    q.includes('sound') ||
    q.includes('headphone') ||
    q.includes('ear') ||
    q.includes('cushion') ||
    q.includes('headband') ||
    q.includes('driver') ||
    q.includes('bluetooth') ||
    q.includes('anc') ||
    q.includes('mic')
  ) {
    if (q.includes('driver') || q.includes('audio') || q.includes('cushion')) {
      return {
        answer:
          'Vision Sound Pro uses dual 40mm beryllium-coated planar-dynamic drivers angled 12° inside anodized aluminum ear cups, sealed against your head by magnetic viscoelastic memory-foam ear cushions for deep, low-distortion bass.',
        relatedPartIds: ['sound-driver', 'sound-left-cushion', 'sound-right-cushion'],
      };
    }
    if (q.includes('bluetooth') || q.includes('anc') || q.includes('mic') || q.includes('battery')) {
      return {
        answer:
          'Inside Vision Sound Pro, the right ear cup houses a dual-core Bluetooth 5.4 + 32-bit ANC DSP module processing 6 MEMS microphones at 48,000 samples/sec for -48 dB noise cancellation, balanced by an 850 mAh Li-Po battery in the left ear cup for 42 hours of ANC playback.',
        relatedPartIds: ['sound-bluetooth', 'sound-microphone', 'sound-battery'],
      };
    }
    return {
      answer:
        'Vision Sound Pro combines a stainless spring-steel headband, CNC aluminum left and right ear cups, magnetic memory-foam cushions, 40mm planar-dynamic drivers, 6 ANC microphones, an 850 mAh battery, Bluetooth 5.4 DSP, and a knurled optical volume crown with 24-bit USB-C audio.',
      relatedPartIds: ['sound-headband', 'sound-driver', 'sound-bluetooth', 'sound-usb-controls'],
    };
  }

  // Console / Vision Play One queries
  if (
    q.includes('play') ||
    q.includes('console') ||
    q.includes('controller') ||
    q.includes('joystick') ||
    q.includes('trigger') ||
    q.includes('disc') ||
    q.includes('psu') ||
    q.includes('power supply') ||
    q.includes('gpu')
  ) {
    if (q.includes('controller') || q.includes('joystick') || q.includes('trigger') || q.includes('button')) {
      return {
        answer:
          'The Vision Play One wireless controller features contactless 3D Hall-effect magnetic joysticks (zero stick drift), micro-switch face buttons & 8-way D-pad, dual voice-coil haptics, and motorized adaptive L2/R2 triggers that dynamically vary physical pull resistance.',
        relatedPartIds: ['play-controller-body', 'play-joysticks', 'play-buttons', 'play-triggers'],
      };
    }
    if (q.includes('gpu') || q.includes('cooling') || q.includes('fan') || q.includes('psu') || q.includes('disc')) {
      return {
        answer:
          'Vision Play One packs a 12-TFLOP 8-core APU with 16GB GDDR6 and liquid-metal TIM, cooled by a 120mm dual-intake radial blower. Power comes from an internal 350W GaN PSU alongside a 1TB PCIe 4.0 SSD and a damped 4K UHD slot-load disc drive.',
        relatedPartIds: ['play-motherboard', 'play-cooling-fan', 'play-psu', 'play-disc-drive'],
      };
    }
    return {
      answer:
        'Vision Play One is a 4K/120Hz gaming console with a custom 12-TFLOP APU motherboard, 120mm dual-intake cooling fan, 1TB PCIe 4.0 SSD, internal 350W GaN power supply, and 4K disc drive—paired with a Hall-effect joystick & adaptive trigger wireless controller.',
      relatedPartIds: ['play-console-body', 'play-motherboard', 'play-controller-body', 'play-joysticks'],
    };
  }

  // Vision One smartphone queries
  if (q.includes('battery') || q.includes('mah') || q.includes('power') || q.includes('life')) {
    return {
      answer:
        'Vision One packs a 5000 mAh (19.35 Wh) Silicon-Carbon Lithium-Ion battery inside a slim 4.1 mm laminated pouch. Paired with the 3nm Vision X1 chip and 1–120Hz LTPO OLED display, it supports 65W wired USB-PD charging and 30W wireless charging. (Looking for another device? Vision Book 14 carries a 72 Wh pack and Vision Sound Pro uses an 850 mAh cell.)',
      relatedPartIds: ['battery', 'charging-port'],
    };
  }

  if (q.includes('camera') || q.includes('lens') || q.includes('50mp') || q.includes('photo') || q.includes('zoom')) {
    return {
      answer:
        'The Vision One Camera Module uses a 50MP triple-optic array housed in an anodized aluminum optical bracket: a 50MP f/1.6 main sensor with sensor-shift OIS, a 48MP 120° ultrawide lens, and a 50MP 3.5× optical telephoto barrel, paired with a dToF laser depth sensor.',
      relatedPartIds: ['camera-module', 'back-glass'],
    };
  }

  if (q.includes('logic') || q.includes('board') || q.includes('chip') || q.includes('ram') || q.includes('soc') || q.includes('processor')) {
    return {
      answer:
        'The Vision One Logic Board is a 12-layer stacked HDI PCB housing the 8-core 3nm Vision X1 processor, 12GB LPDDR5X RAM stacked via Package-on-Package bonding, and 256GB UFS 4.0 flash storage under nickel-silver EMI shields.',
      relatedPartIds: ['logic-board', 'sensors'],
    };
  }

  if (q.includes('display') || q.includes('screen') || q.includes('oled') || q.includes('refresh') || q.includes('fingerprint')) {
    return {
      answer:
        'Vision One uses a 6.7-inch LTPO OLED panel (3120 × 1440, 1–120Hz, 2,800 nits) with an under-display ultrasonic fingerprint reader, while Vision Book 14 steps up to a 14.2-inch 3K Tandem OLED laptop panel.',
      relatedPartIds: ['front-display', 'book-display-panel'],
    };
  }

  if (q.includes('frame') || q.includes('titanium') || q.includes('water') || q.includes('ip68') || q.includes('antenna')) {
    return {
      answer:
        'The Vision One Frame is CNC-milled from Grade 5 titanium (Ti-6Al-4V) bonded to an internal aluminum thermal midplate and vapor chamber, with six laser-molded polymer antenna splits and IP68 perimeter sealing.',
      relatedPartIds: ['frame', 'buttons', 'sim-tray'],
    };
  }

  if (q.includes('back') || q.includes('glass') || q.includes('wireless') || q.includes('coil')) {
    return {
      answer:
        'The Vision One Back Glass is 0.75 mm ion-exchanged aluminosilicate glass with a matte micro-etched texture, allowing the 30W copper wireless charging coil beneath it to transfer magnetic power cleanly.',
      relatedPartIds: ['back-glass', 'battery'],
    };
  }

  if (q.includes('speaker')) {
    return {
      answer:
        'Vision One includes an 11×15 mm super-linear bottom acoustic box speaker with zeolite microspheres, while Vision Book 14 uses force-canceling quad stereo chambers flanking its keyboard.',
      relatedPartIds: ['speaker', 'book-speakers'],
    };
  }

  if (q.includes('charg') || q.includes('usb') || q.includes('port')) {
    return {
      answer:
        'Vision One uses a modular 24-pin USB-C 3.2 Gen 2 daughterboard supporting 65W USB-PD and moisture detection, while Vision Sound Pro integrates a recessed 24-bit/96kHz lossless USB-C port on its right ear cup.',
      relatedPartIds: ['charging-port', 'sound-usb-controls'],
    };
  }

  if (q.includes('explode') || q.includes('order') || q.includes('teardown') || q.includes('layer')) {
    return {
      answer:
        'Every device in Vision Version 1 explodes along clean engineering axes from 0% to 100%: Vision One fans its 7 smartphone layers back to front; Vision Book 14 lifts its keyboard, trackpad, cooling, SSD, and OLED lid vertically; Vision Sound Pro expands ear cups, cushions, drivers, and internals radially; and Vision Play One separates its console shroud, APU, blower, PSU, disc drive, and controller.',
      relatedPartIds: ['back-glass', 'book-display-panel', 'sound-driver', 'play-motherboard'],
    };
  }

  return {
    answer:
      'Vision Version 1 now lets you explore four complete devices in 3D: Vision One (Smartphone), Vision Book 14 (Laptop), Vision Sound Pro (Wireless Headphones), and Vision Play One (Games Console & Controller). Ask about any device or part—such as the laptop cooling fan, headphone planar drivers, console Hall-effect joysticks, or smartphone 5000 mAh battery.',
    relatedPartIds: ['logic-board', 'book-motherboard', 'sound-driver', 'play-motherboard'],
  };
}
