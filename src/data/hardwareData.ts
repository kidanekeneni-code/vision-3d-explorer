export type AppTab =
  | 'discover'
  | 'explorer'
  | 'library'
  | 'assistant'
  | 'collection';

export type ComponentCategory = 'Display' | 'Power' | 'Camera' | 'Board' | 'Body';

export type LayerPartId =
  | 'back-glass'
  | 'frame'
  | 'battery'
  | 'logic-board'
  | 'camera-module'
  | 'speaker'
  | 'front-display';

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
  name: string;
  category: ComponentCategory;
  is3DLayer: boolean;
  layerOrder?: number; // 0 = backmost, 6 = frontmost
  linked3DPartId: LayerPartId;
  shortRole: string;
  functionDesc: string;
  specs: ComponentSpec[];
  funFact: string;
  materials: string;
}

export interface PhoneModel {
  id: string;
  name: string;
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

export const HARDWARE_COMPONENTS: HardwareComponent[] = [
  {
    id: 'back-glass',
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
];

export interface AssistantReply {
  answer: string;
  relatedPartIds: HardwareComponentId[];
}

export function queryHardwareAssistant(query: string): AssistantReply {
  const q = query.toLowerCase().trim();

  if (q.includes('battery') || q.includes('mah') || q.includes('power') || q.includes('life')) {
    return {
      answer:
        'Vision One packs a 5000 mAh (19.35 Wh) Silicon-Carbon Lithium-Ion battery inside a slim 4.1 mm laminated pouch. Replacing pure graphite with an 8% nano-silicon anode increases capacity by roughly 15% without increasing thickness. Paired with the 3nm Vision X1 chip and 1–120Hz LTPO OLED display, it supports 65W wired USB-PD charging (0–80% in 24 minutes) and 30W wireless charging.',
      relatedPartIds: ['battery', 'charging-port'],
    };
  }

  if (q.includes('camera') || q.includes('lens') || q.includes('50mp') || q.includes('photo') || q.includes('zoom')) {
    return {
      answer:
        'The Camera Module uses a 50MP triple-optic array housed in an anodized aluminum optical bracket: a 50MP f/1.6 main sensor (1/1.28") with sensor-shift OIS, a 48MP 120° ultrawide lens with macro focus, and a 50MP 3.5× optical telephoto barrel. A dToF laser depth sensor maps subjects instantly in low light, while magnetic voice-coil actuators compensate for hand shake over 5,000 times per second.',
      relatedPartIds: ['camera-module', 'back-glass'],
    };
  }

  if (q.includes('logic') || q.includes('board') || q.includes('chip') || q.includes('cpu') || q.includes('ram') || q.includes('storage') || q.includes('soc') || q.includes('processor')) {
    return {
      answer:
        'The Logic Board is a 12-layer High-Density Interconnect (HDI) stacked PCB. At its center sits the 8-core 3nm Vision X1 processor with 12GB LPDDR5X RAM stacked directly on top via Package-on-Package (PoP) bonding, alongside 256GB UFS 4.0 flash storage. Stamped nickel-silver EMI shields block electromagnetic interference and transfer heat into the frame’s vapor chamber.',
      relatedPartIds: ['logic-board', 'sensors'],
    };
  }

  if (q.includes('display') || q.includes('screen') || q.includes('oled') || q.includes('refresh') || q.includes('fingerprint')) {
    return {
      answer:
        'Vision One uses a 6.7-inch LTPO OLED panel (3120 × 1440, 512 ppi) protected by micro-crystalline Ceramic Shield glass. Its adaptive refresh rate scales smoothly from 1Hz for static Always-On views up to 120Hz for scrolling and 3D interaction, reaching 2,800 nits peak HDR brightness with an under-display ultrasonic fingerprint reader.',
      relatedPartIds: ['front-display', 'sensors'],
    };
  }

  if (q.includes('frame') || q.includes('titanium') || q.includes('body') || q.includes('water') || q.includes('ip68') || q.includes('antenna')) {
    return {
      answer:
        'The Frame is CNC-milled from Grade 5 titanium (Ti-6Al-4V) bonded to an internal aluminum thermal midplate and vapor chamber. Six laser-molded polymer antenna splits isolate the titanium perimeter into tuned cellular 5G and Wi-Fi 7 segments, while perimeter silicone seals maintain IP68 water resistance up to 6 meters.',
      relatedPartIds: ['frame', 'buttons', 'sim-tray'],
    };
  }

  if (q.includes('back') || q.includes('glass') || q.includes('wireless') || q.includes('coil')) {
    return {
      answer:
        'The Back Glass is 0.75 mm ion-exchanged aluminosilicate glass with a matte micro-etched texture. Because glass does not induce eddy currents like metal, the 30W copper wireless charging coil beneath it transfers magnetic power cleanly while allowing 5G and NFC signals through.',
      relatedPartIds: ['back-glass', 'battery'],
    };
  }

  if (q.includes('speaker') || q.includes('audio') || q.includes('sound')) {
    return {
      answer:
        'The bottom Speaker module is an 11×15 mm super-linear acoustic box speaker paired with the top earpiece for stereo output. Micro-porous zeolite spheres inside the chamber acoustically expand the effective air volume by ~35% for richer low-frequency response, while a hydrophobic ePTFE mesh keeps water out.',
      relatedPartIds: ['speaker', 'frame'],
    };
  }

  if (q.includes('charg') || q.includes('usb') || q.includes('port') || q.includes('cable')) {
    return {
      answer:
        'The Charging Port is a modular 24-pin USB-C 3.2 Gen 2 receptacle mounted on its own daughterboard at the bottom of the frame. It supports 65W USB-PD 3.1 fast charging, 10 Gbps data transfers, DisplayPort video output, and built-in liquid-detection impedance checks.',
      relatedPartIds: ['charging-port', 'battery'],
    };
  }

  if (q.includes('button') || q.includes('sim') || q.includes('tray') || q.includes('sensor') || q.includes('gyro')) {
    return {
      answer:
        'Secondary hardware modules keep the core clean and serviceable: titanium tactile Buttons press sealed metal domes; the SIM Tray uses a fluorosilicone O-ring and lever-pin eject mechanism; and the MEMS Sensor suite (6-axis gyro, barometer, magnetometer, ambient light) measures motion down to nanometers.',
      relatedPartIds: ['buttons', 'sim-tray', 'sensors'],
    };
  }

  if (q.includes('explode') || q.includes('order') || q.includes('teardown') || q.includes('layer') || q.includes('repair')) {
    return {
      answer:
        'In a physical teardown of Vision One, layers open from rear to front: 1) Back Glass, 2) Titanium Frame, 3) 5000 mAh Battery, 4) 12-Layer Logic Board, 5) 50MP Triple Camera Module, 6) Bottom Box Speaker, and 7) 6.7-inch Front Display. Use the Explode slider in the 3D Explorer to separate all 7 layers in real time.',
      relatedPartIds: ['back-glass', 'logic-board', 'front-display'],
    };
  }

  return {
    answer:
      'Vision One combines a 6.7-inch 120Hz LTPO OLED display, 8-core 3nm Vision X1 chip, 12GB LPDDR5X RAM, 256GB UFS 4.0 storage, 50MP triple OIS camera array, and a 5000 mAh battery inside a Grade 5 titanium frame. Ask me specifically about the battery, camera, logic board, display, speaker, charging port, or teardown order to dive deeper.',
    relatedPartIds: ['logic-board', 'camera-module', 'battery'],
  };
}
