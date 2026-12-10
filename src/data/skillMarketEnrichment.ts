/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * KAUSHAL SETU — COMPLETE INDIAN MARKET & CURRICULUM ENRICHMENT FOR ALL 74 SKILLS
 * Realistic student-tier INR benchmarks, tool stacks, monetization models,
 * CBSE / NEP 2020 curriculum references, and verified cross-links.
 */

export interface SkillMarketProfile {
  realWorldDefinition: string;
  toolStack: string[];
  averageHourlyRate: string;
  projectRateRange: string;
  monthlyRevenuePotential: string;
  marketDemandRating: string;
  monetizationModels: string[];
  cbseCurriculumRef: string;
  estimatedRevenue: {
    perProject: string;
    monthlyPotential: string;
    pricingModel: string;
  };
  opportunities: string[];
  nextSkills: string[];
}

export const SKILL_MARKET_ENRICHMENT: Record<string, SkillMarketProfile> = {
  // ==========================================
  // 1. TECHNICAL DOMAIN (17 Skills)
  // ==========================================
  coding: {
    realWorldDefinition:
      'Building fast, mobile-first websites, school portals, and lightweight interactive tools that give neighborhood merchants and institutions a credible digital presence.',
    toolStack: ['React & Vite', 'Tailwind CSS', 'TypeScript', 'GitHub Pages / Vercel', 'VS Code'],
    averageHourlyRate: '₹350 – ₹750 / hr',
    projectRateRange: '₹3,000 – ₹10,000 / project',
    monthlyRevenuePotential: '₹12,000 – ₹32,000 / month',
    marketDemandRating: 'Very High (96/100)',
    monetizationModels: [
      'Single-page local business website build',
      'Monthly website update & hosting retainer',
      'School club registration & event portal'
    ],
    cbseCurriculumRef: 'CBSE Skill Module: Coding & Web Application Development (Class IX–XII, NSQF L3–4)',
    estimatedRevenue: {
      perProject: '₹3,000 – ₹10,000',
      monthlyPotential: '₹12,000 – ₹32,000',
      pricingModel: '50% advance on layout approval + 50% on mobile-tested launch'
    },
    opportunities: ['coding_and_design_experience_studio', 'educational_tech_tutor', 'school_tech_maintenance', 'electronics_entrepreneurship_iot_venture', 'automated_greenhouse_prototype', 'smart_agritech_iot'],
    nextSkills: ['ui_ux_design', 'data_analysis', 'project_management', 'problem_solving']
  },
  app_development: {
    realWorldDefinition:
      'Creating offline-friendly mobile micro-apps, digital loyalty cards, and field survey forms tailored for low-bandwidth Android smartphones.',
    toolStack: ['React Native / Expo', 'FlutterFlow', 'Progressive Web Apps', 'IndexedDB', 'Android Studio'],
    averageHourlyRate: '₹400 – ₹850 / hr',
    projectRateRange: '₹4,500 – ₹15,000 / project',
    monthlyRevenuePotential: '₹15,000 – ₹38,000 / month',
    marketDemandRating: 'Very High (93/100)',
    monetizationModels: [
      'Custom Android utility app for local clinic or coaching hub',
      'Offline inventory & delivery tracking PWA',
      'School companion timetable & notice app'
    ],
    cbseCurriculumRef: 'CBSE Skill Subject: Information Technology & Mobile Computing (NSQF Level 4)',
    estimatedRevenue: {
      perProject: '₹4,500 – ₹15,000',
      monthlyPotential: '₹15,000 – ₹38,000',
      pricingModel: 'Milestone split: Wireframe (30%) -> Beta APK (40%) -> Handover (30%)'
    },
    opportunities: ['mobile_micro_app_studio', 'pwa_society_directory_app', 'ux_wireframing_figma_studio', 'whatsapp_ai_study_bot_builder', 'python_coaching_fee_automator', 'coaching_app_prototype_audit'],
    nextSkills: ['ui_ux_design', 'coding', 'client_handling', 'pricing']
  },
  electronics: {
    realWorldDefinition:
      'Designing, breadboarding, soldering, and diagnosing safe low-voltage DC sensor circuits, power supplies, and microcontroller modules.',
    toolStack: ['Arduino Uno / Nano', 'Digital Multimeter', 'Soldering Iron & Flux', 'Breadboards', 'KiCad'],
    averageHourlyRate: '₹250 – ₹550 / hr',
    projectRateRange: '₹1,500 – ₹6,500 / prototype',
    monthlyRevenuePotential: '₹8,000 – ₹22,000 / month',
    marketDemandRating: 'High (89/100)',
    monetizationModels: [
      'Working science fair & ATL exhibition custom prototypes',
      'Small DC appliance & LED driver diagnostics',
      'Bespoke school lab circuit trainer kits'
    ],
    cbseCurriculumRef: 'CBSE Skill Subject: Electronics & Hardware / Atal Tinkering Lab Core (NSQF L3)',
    estimatedRevenue: {
      perProject: '₹1,500 – ₹6,500',
      monthlyPotential: '₹8,000 – ₹22,000',
      pricingModel: 'Parts bill at actuals + ₹800–₹2,500 assembly & calibration fee'
    },
    opportunities: ['electronics_entrepreneurship_iot_venture', 'automated_greenhouse_prototype', 'smart_agritech_iot', 'electronics_repair_bench', 'school_tech_maintenance', 'school_robotics_competition_mentor'],
    nextSkills: ['coding', 'iot_systems', 'repair', 'problem_solving']
  },
  robotics: {
    realWorldDefinition:
      'Combining microcontrollers, ultrasonic/IR sensors, motor drivers, and chassis mechanisms to build autonomous educational and utility bots.',
    toolStack: ['Arduino / ESP32', 'L298N Motor Drivers', 'Servo & Stepper Motors', 'Tinkercad', 'C++ Robotics Libs'],
    averageHourlyRate: '₹350 – ₹700 / hr',
    projectRateRange: '₹2,500 – ₹9,000 / kit or workshop',
    monthlyRevenuePotential: '₹10,000 – ₹26,000 / month',
    marketDemandRating: 'High (88/100)',
    monetizationModels: [
      'Weekend robotics bootcamp coaching for Grades 5–8',
      'Custom line-follower & obstacle-bot competition rigs',
      'Automated bell & smart bin school exhibition builds'
    ],
    cbseCurriculumRef: 'CBSE Artificial Intelligence & Robotics Innovation Module (ATL Curriculum)',
    estimatedRevenue: {
      perProject: '₹2,500 – ₹9,000',
      monthlyPotential: '₹10,000 – ₹26,000',
      pricingModel: 'Per-student workshop seat (₹600–₹1,200) or hardware prototype contract'
    },
    opportunities: ['stem_robotics_tutoring', 'atl_robotics_kit_assembly', 'school_robotics_competition_mentor', 'cad_3d_prototyping_lab'],
    nextSkills: ['electronics', 'coding', '3d_modeling', 'teaching']
  },
  iot_systems: {
    realWorldDefinition:
      'Deploying Wi-Fi/GSM microcontrollers like ESP32 with environmental sensors for live WhatsApp/dashboard alerts in gardens, water tanks, and cold rooms.',
    toolStack: ['ESP32 / NodeMCU', 'MQTT & Blynk', 'DHT22 / Capacitive Sensors', 'Relay Modules', 'Google Sheets Webhook'],
    averageHourlyRate: '₹400 – ₹800 / hr',
    projectRateRange: '₹3,500 – ₹12,000 / deployment',
    monthlyRevenuePotential: '₹12,000 – ₹30,000 / month',
    marketDemandRating: 'Very High (92/100)',
    monetizationModels: [
      'Apartment overhead tank overflow & pump alert install',
      'Nursery/polyhouse moisture alert telemetry kit',
      'Cold-storage temperature SMS monitor for pharmacies'
    ],
    cbseCurriculumRef: 'CBSE Skill Module: Internet of Things (IoT) & Smart Sensors (Class X–XII)',
    estimatedRevenue: {
      perProject: '₹3,500 – ₹12,000',
      monthlyPotential: '₹12,000 – ₹30,000',
      pricingModel: 'Hardware BOM (₹1,800) + Installation & Alert Setup Fee (₹2,500–₹8,000)'
    },
    opportunities: ['smart_agritech_telemetry_agency', 'urban_hydroponics_enterprise', 'smart_hydroponic_iot_sensor_kit', 'smart_agritech_iot'],
    nextSkills: ['electronics', 'coding', 'data_analysis', 'pricing']
  },
  data_analysis: {
    realWorldDefinition:
      'Transforming messy register data, POS sales exports, and student survey spreadsheets into crisp visual dashboards that uncover profit leaks and trends.',
    toolStack: ['Microsoft Excel / Google Sheets', 'Pivot Tables', 'Looker Studio', 'Python Pandas', 'SQL'],
    averageHourlyRate: '₹300 – ₹650 / hr',
    projectRateRange: '₹2,000 – ₹7,500 / audit',
    monthlyRevenuePotential: '₹10,000 – ₹28,000 / month',
    marketDemandRating: 'Very High (91/100)',
    monetizationModels: [
      'Monthly sales & fast-moving SKU dashboard for retailers',
      'School exam & attendance analytics workbook',
      'Customer feedback survey cleanup & summary deck'
    ],
    cbseCurriculumRef: 'CBSE Skill Subject: Data Science & Applied Statistics (Class IX–XII)',
    estimatedRevenue: {
      perProject: '₹2,000 – ₹7,500',
      monthlyPotential: '₹10,000 – ₹28,000',
      pricingModel: 'Fixed audit fee per workbook + optional monthly refresh subscription'
    },
    opportunities: ['local_business_analytics', 'python_data_cleaning_clinic', 'local_brand_competitor_price_audit', 'smart_agritech_telemetry_agency', 'pricing_and_cost_consultancy', 'market_research_service'],
    nextSkills: ['python_programming', 'problem_solving', 'communication', 'marketing']
  },
  digital_literacy: {
    realWorldDefinition:
      'Guiding first-time smartphone users, senior citizens, and kirana owners through safe UPI payments, DigiLocker, Google Maps listings, and scam prevention.',
    toolStack: ['UPI / BHIM Safety Checklists', 'Google Business Profile', 'DigiLocker', 'Google Workspace', 'WhatsApp Business'],
    averageHourlyRate: '₹200 – ₹450 / hr',
    projectRateRange: '₹500 – ₹2,500 / session or setup',
    monthlyRevenuePotential: '₹6,000 – ₹18,000 / month',
    marketDemandRating: 'High (87/100)',
    monetizationModels: [
      '1-on-1 senior citizen smartphone & cyber safety coaching',
      'Local shop Google Maps pin & WhatsApp catalog onboarding',
      'Housing society weekend digital literacy camps'
    ],
    cbseCurriculumRef: 'NEP 2020 & CBSE Digital Citizenship & Financial Cyber Safety Curriculum',
    estimatedRevenue: {
      perProject: '₹500 – ₹2,500',
      monthlyPotential: '₹6,000 – ₹18,000',
      pricingModel: 'Per-household coaching session (₹400) or shop onboarding bundle (₹1,500)'
    },
    opportunities: ['community_digital_empowerment', 'home_wifi_mesh_diagnostic_desk', 'senior_citizen_phone_tuneup_clinic', 'school_tech_maintenance', 'cyber_hygiene_school_clinic', 'school_prompt_literacy_bootcamp'],
    nextSkills: ['teaching', 'cybersecurity', 'communication', 'client_handling']
  },
  automation_tools: {
    realWorldDefinition:
      'Connecting forms, spreadsheets, PDF invoice builders, and WhatsApp/email triggers so small offices eliminate hours of repetitive copy-pasting.',
    toolStack: ['Google Apps Script', 'Make / Zapier', 'AppSheet', 'Excel Macros', 'Webhook Triggers'],
    averageHourlyRate: '₹400 – ₹800 / hr',
    projectRateRange: '₹2,500 – ₹9,000 / workflow',
    monthlyRevenuePotential: '₹12,000 – ₹32,000 / month',
    marketDemandRating: 'Very High (92/100)',
    monetizationModels: [
      'Automated Google Form -> PDF Certificate / Fee Receipt generator',
      'Coaching class automated attendance & parent alert sheet',
      'Clinic appointment reminder workflow setup'
    ],
    cbseCurriculumRef: 'CBSE Information Practices & Spreadsheet Automation Module',
    estimatedRevenue: {
      perProject: '₹2,500 – ₹9,000',
      monthlyPotential: '₹12,000 – ₹32,000',
      pricingModel: 'Per-workflow setup charge with 30-day troubleshooting support'
    },
    opportunities: ['python_data_automation_desk', 'whatsapp_ai_study_bot_builder', 'local_business_analytics', 'ai_assisted_content_production', 'python_coaching_fee_automator'],
    nextSkills: ['python_programming', 'coding', 'data_analysis', 'pricing']
  },
  prompt_engineering: {
    realWorldDefinition:
      'Crafting structured prompt templates, brand-voice guardrails, and human-verified content workflows to help teachers and small businesses draft clear material 5x faster.',
    toolStack: ['Structured Prompt Frameworks', 'Markdown Templates', 'Fact-Check Rubrics', 'Canva Bulk Create', 'Google Docs'],
    averageHourlyRate: '₹350 – ₹700 / hr',
    projectRateRange: '₹1,800 – ₹6,000 / playbook',
    monthlyRevenuePotential: '₹9,000 – ₹25,000 / month',
    marketDemandRating: 'Very High (94/100)',
    monetizationModels: [
      'Custom prompt playbook & FAQ assistant copy for local tutors',
      'Multilingual product catalog description packs',
      'School study-guide formatting & quiz bank workflows'
    ],
    cbseCurriculumRef: 'CBSE Artificial Intelligence (Subject Code 417) — Generative Workflows',
    estimatedRevenue: {
      perProject: '₹1,800 – ₹6,000',
      monthlyPotential: '₹9,000 – ₹25,000',
      pricingModel: 'Deliverable bundle (prompt SOPs + 20 verified outputs)'
    },
    opportunities: ['ai_assisted_content_production', 'whatsapp_ai_study_bot_builder', 'ai_catalog_copy_prompt_studio', 'school_prompt_literacy_bootcamp'],
    nextSkills: ['automation_tools', 'copywriting_storytelling', 'python_programming', 'communication']
  },
  cybersecurity: {
    realWorldDefinition:
      'Running practical device hygiene audits, 2FA lockdowns, Wi-Fi router hardening, and phishing simulations for schools, coaching centers, and small offices.',
    toolStack: ['Bitwarden / Password Managers', 'Router Admin Audits', '2FA Authenticator Setup', 'HaveIBeenPwned Checks', 'Browser Hardening'],
    averageHourlyRate: '₹350 – ₹700 / hr',
    projectRateRange: '₹1,500 – ₹5,500 / clinic audit',
    monthlyRevenuePotential: '₹8,000 – ₹24,000 / month',
    marketDemandRating: 'High (90/100)',
    monetizationModels: [
      'Small business laptop & Wi-Fi security hardening checklist',
      'School computer lab cyber hygiene workshop',
      'Family & senior citizen scam-proof phone audit'
    ],
    cbseCurriculumRef: 'CBSE Cyber Safety & Network Ethics Curriculum (Class IX–XII)',
    estimatedRevenue: {
      perProject: '₹1,500 – ₹5,500',
      monthlyPotential: '₹8,000 – ₹24,000',
      pricingModel: 'Fixed per-office audit (up to 5 devices) + written hardening report'
    },
    opportunities: ['cyber_hygiene_school_clinic', 'cyber_safety_parent_audit', 'home_wifi_mesh_diagnostic_desk', 'small_office_lan_backup_setup', 'senior_citizen_phone_tuneup_clinic'],
    nextSkills: ['network_troubleshooting', 'digital_literacy', 'python_programming', 'teaching']
  },
  '3d_printing_cad': {
    realWorldDefinition:
      'Modeling precise mechanical parts, custom enclosures, and architectural models in CAD and slicing them cleanly for FDM 3D printers.',
    toolStack: ['Fusion 360 / Onshape', 'Tinkercad', 'Ultimaker Cura / PrusaSlicer', 'Digital Vernier Caliper', 'PLA / PETG'],
    averageHourlyRate: '₹300 – ₹650 / hr',
    projectRateRange: '₹1,200 – ₹5,500 / batch',
    monthlyRevenuePotential: '₹8,000 – ₹24,000 / month',
    marketDemandRating: 'High (87/100)',
    monetizationModels: [
      'Custom sensor & Arduino project enclosures for students',
      'Architectural scale models for builders & school fairs',
      'Replacement plastic gears, clips, and phone stands'
    ],
    cbseCurriculumRef: 'CBSE Design Thinking & Innovation / Atal Tinkering Lab 3D Fabrication',
    estimatedRevenue: {
      perProject: '₹1,200 – ₹5,500',
      monthlyPotential: '₹8,000 – ₹24,000',
      pricingModel: 'CAD design fee (₹600–₹2,000) + filament weight/print-hour charge'
    },
    opportunities: ['cad_3d_prototyping_lab', 'custom_3d_enclosure_keychain_lab', 'atl_robotics_kit_assembly', 'pg_studio_3d_room_planner', 'exhibition_booth_spatial_mockup', 'terrazzo_plant_pot_candle_trays'],
    nextSkills: ['3d_modeling', 'robotics', 'interior_3d_spatial', 'pricing']
  },
  drone_operation: {
    realWorldDefinition:
      'Executing safe visual-line-of-sight UAV flights, pre-flight airspace/battery checks, and smooth cinematic gimbal captures in permitted zones.',
    toolStack: ['DGCA Green-Zone Checklists', 'DJI Fly / Waypoint Planner', 'ND Filters', 'LiPo Battery Safety Cases', 'CapCut / Resolve'],
    averageHourlyRate: '₹600 – ₹1,400 / hr',
    projectRateRange: '₹3,500 – ₹12,000 / shoot',
    monthlyRevenuePotential: '₹12,000 – ₹35,000 / month',
    marketDemandRating: 'High (89/100)',
    monetizationModels: [
      'School sports day & campus showcase aerial reels',
      'Local nursery, orchard, and plot overview clips',
      'Outdoor festival & community ground highlight footage'
    ],
    cbseCurriculumRef: 'CBSE Aerospace / Drone Technology Awareness Module (NSQF Aligned)',
    estimatedRevenue: {
      perProject: '₹3,500 – ₹12,000',
      monthlyPotential: '₹12,000 – ₹35,000',
      pricingModel: 'Half-day flight & edited 60s highlight video package'
    },
    opportunities: ['campus_event_drone_aftermovie', 'rooftop_drone_thermal_solar_check', 'aerial_survey_drone_studio', 'farm_crop_ndvi_drone_scouting'],
    nextSkills: ['drone_piloting', 'video_editing', 'photography', 'client_handling']
  },
  python_programming: {
    realWorldDefinition:
      'Writing clean Python scripts that parse CSVs, automate bulk file sorting, scrape public price/exam tables, and power beginner data analysis.',
    toolStack: ['Python 3', 'Pandas & OpenPyXL', 'VS Code', 'Jupyter / Google Colab', 'SQLite'],
    averageHourlyRate: '₹350 – ₹750 / hr',
    projectRateRange: '₹2,500 – ₹9,500 / script',
    monthlyRevenuePotential: '₹12,000 – ₹30,000 / month',
    marketDemandRating: 'Very High (94/100)',
    monetizationModels: [
      'Automated PDF fee/marksheet batch generator for institutes',
      'Messy Excel-to-clean-CSV reconciliation scripts',
      'Beginner Python & CBSE CS exam tutoring'
    ],
    cbseCurriculumRef: 'CBSE Computer Science (083) & Informatics Practices (065) — Python Core',
    estimatedRevenue: {
      perProject: '₹2,500 – ₹9,500',
      monthlyPotential: '₹12,000 – ₹30,000',
      pricingModel: 'Fixed utility script fee + walkthrough video for staff'
    },
    opportunities: ['python_data_automation_desk', 'python_coaching_fee_automator', 'whatsapp_excel_ledger_sync', 'python_data_cleaning_clinic', 'local_brand_competitor_price_audit'],
    nextSkills: ['data_analysis', 'coding', 'automation_tools', 'database_management']
  },
  database_management: {
    realWorldDefinition:
      'Designing normalized relational tables, inventory ledgers, and clean SQL queries so schools and small shops replace error-prone paper registers.',
    toolStack: ['SQLite / PostgreSQL', 'Airtable / Baserow', 'SQL Queries', 'ERD Diagrams', 'Automated CSV Backups'],
    averageHourlyRate: '₹350 – ₹700 / hr',
    projectRateRange: '₹2,500 – ₹8,500 / setup',
    monthlyRevenuePotential: '₹10,000 – ₹26,000 / month',
    marketDemandRating: 'High (88/100)',
    monetizationModels: [
      'School library book lending & overdue tracker database',
      'Coaching center student batch & fee ledger system',
      'Wholesale shop stock-reorder alert tables'
    ],
    cbseCurriculumRef: 'CBSE Class XII Computer Science (083) — Relational Database & SQL',
    estimatedRevenue: {
      perProject: '₹2,500 – ₹8,500',
      monthlyPotential: '₹10,000 – ₹26,000',
      pricingModel: 'Schema setup + data import fee with printed staff manual'
    },
    opportunities: ['small_office_lan_backup_setup', 'python_coaching_fee_automator', 'whatsapp_excel_ledger_sync', 'python_data_automation_desk', 'python_data_cleaning_clinic', 'pwa_society_directory_app'],
    nextSkills: ['coding', 'data_analysis', 'python_programming', 'tally_gst_accounting']
  },
  agritech_sensors: {
    realWorldDefinition:
      'Calibrating soil moisture, pH, EC, and ambient temperature probes for rooftop gardens, school eco-clubs, and peri-urban nurseries.',
    toolStack: ['Capacitive Soil Probes', 'ESP32', 'Waterproof DS18B20 Probes', 'Solar Li-Ion Chargers', 'PVC Sensor Enclosures'],
    averageHourlyRate: '₹300 – ₹650 / hr',
    projectRateRange: '₹3,000 – ₹10,000 / setup',
    monthlyRevenuePotential: '₹9,000 – ₹25,000 / month',
    marketDemandRating: 'High (86/100)',
    monetizationModels: [
      'Polyhouse humidity & soil-moisture alert kit',
      'Automated drip valve setup for terrace nurseries',
      'School biology lab live plant-telemetry station'
    ],
    cbseCurriculumRef: 'CBSE Skill Module: Smart Agriculture & Environmental Sensing (ATL)',
    estimatedRevenue: {
      perProject: '₹3,000 – ₹10,000',
      monthlyPotential: '₹9,000 – ₹25,000',
      pricingModel: 'Turnkey sensor kit + 1-week calibration support'
    },
    opportunities: ['smart_agritech_telemetry_agency', 'farm_crop_ndvi_drone_scouting', 'smart_hydroponic_iot_sensor_kit', 'school_terrace_pollinator_garden'],
    nextSkills: ['iot_systems', 'electronics', 'data_analysis', 'solar_maintenance']
  },
  drone_piloting: {
    realWorldDefinition:
      'Programming automated grid-flight waypoints and stitching overlapping nadir photographs into accurate 2D orthomosaic maps for farmland and plots.',
    toolStack: ['Pix4Dcapture / Waypoint Planners', 'WebODM', 'GPS UAV Platforms', 'DGCA DigitalSky', 'Premiere / Resolve'],
    averageHourlyRate: '₹650 – ₹1,500 / hr',
    projectRateRange: '₹4,500 – ₹15,000 / survey',
    monthlyRevenuePotential: '₹14,000 – ₹38,000 / month',
    marketDemandRating: 'High (89/100)',
    monetizationModels: [
      'Real estate plot boundary & neighborhood aerial showcase',
      'Farm crop-health orthomosaic scan',
      'Campus master-plan top-down visual map'
    ],
    cbseCurriculumRef: 'CBSE Vocational Geospatial & UAV Mapping Elective',
    estimatedRevenue: {
      perProject: '₹4,500 – ₹15,000',
      monthlyPotential: '₹14,000 – ₹38,000',
      pricingModel: 'Per-acre or half-day survey + stitched ortho-image deliverable'
    },
    opportunities: ['aerial_survey_drone_studio', 'farm_crop_ndvi_drone_scouting', 'campus_event_drone_aftermovie', 'rooftop_drone_thermal_solar_check'],
    nextSkills: ['photography', 'video_editing', 'electronics', '3d_modeling']
  },
  network_troubleshooting: {
    realWorldDefinition:
      'Diagnosing Wi-Fi dead zones, router channel interference, LAN cable crimping faults, and printer sharing bottlenecks in homes and coaching centers.',
    toolStack: ['RJ45 Crimping & Cable Tester', 'Wi-Fi Analyzer Apps', 'Ping / Traceroute Diagnostics', 'Mesh Router Setup', 'BIOS/Driver Checks'],
    averageHourlyRate: '₹250 – ₹550 / hr',
    projectRateRange: '₹800 – ₹3,500 / visit',
    monthlyRevenuePotential: '₹7,000 – ₹20,000 / month',
    marketDemandRating: 'High (88/100)',
    monetizationModels: [
      'Home & coaching Wi-Fi dead-zone optimization & repeater setup',
      'Shared office printer & scanner LAN configuration',
      'School computer lab annual network checkup'
    ],
    cbseCurriculumRef: 'CBSE Class XII Computer Science — Computer Networks & Troubleshooting',
    estimatedRevenue: {
      perProject: '₹800 – ₹3,500',
      monthlyPotential: '₹7,000 – ₹20,000',
      pricingModel: 'Per-site diagnostic visit (₹500) + router/cabling setup fee'
    },
    opportunities: ['cyber_hygiene_school_clinic', 'home_wifi_mesh_diagnostic_desk', 'cyber_safety_parent_audit', 'small_office_lan_backup_setup'],
    nextSkills: ['cybersecurity', 'repair', 'digital_literacy', 'client_handling']
  },

  // ==========================================
  // 2. CREATIVE DOMAIN (16 Skills)
  // ==========================================
  graphic_design: {
    realWorldDefinition:
      'Designing cohesive brand logos, festive offer flyers, Instagram carousels, and clean menus that make local Indian businesses look established and trustworthy.',
    toolStack: ['Canva Pro / Free', 'Figma', 'Adobe Illustrator', 'Google Fonts', 'Coolors'],
    averageHourlyRate: '₹250 – ₹550 / hr',
    projectRateRange: '₹1,200 – ₹5,000 / brand pack',
    monthlyRevenuePotential: '₹8,000 – ₹24,000 / month',
    marketDemandRating: 'Very High (95/100)',
    monetizationModels: [
      'Festival poster & WhatsApp status promo packs (₹1,500/mo)',
      'Starter logo + visiting card + menu print-ready kit',
      'School event & competition identity collateral'
    ],
    cbseCurriculumRef: 'CBSE Skill Subject: Design & Visual Communication / Applied Art (052)',
    estimatedRevenue: {
      perProject: '₹1,200 – ₹5,000',
      monthlyPotential: '₹8,000 – ₹24,000',
      pricingModel: 'Fixed package (2 design concepts + 2 revision rounds + print/web PDFs)'
    },
    opportunities: ['coding_and_design_experience_studio', 'local_business_digital_design', 'sustainable_craft_studio', 'digital_portrait_sticker_store', 'exhibition_booth_spatial_mockup', 'financial_literacy_content'],
    nextSkills: ['ui_ux_design', 'coding', 'canva_brand_design', 'pricing']
  },
  photography: {
    realWorldDefinition:
      'Using window lighting, white foam reflectors, and clean composition on a smartphone or entry DSLR to produce sharp, appetizing product and event photos.',
    toolStack: ['Smartphone Pro Mode / DSLR', 'Foam Board Reflectors', 'Snapseed / Lightroom', 'Tabletop Tripod', 'Color Checker'],
    averageHourlyRate: '₹350 – ₹750 / hr',
    projectRateRange: '₹800 – ₹4,500 / session',
    monthlyRevenuePotential: '₹7,000 – ₹22,000 / month',
    marketDemandRating: 'High (91/100)',
    monetizationModels: [
      '5-to-15 item catalog shoots for home bakers & jewelers',
      'Zomato/Swiggy clean menu photography for local tiffin kitchens',
      'School annual day & sports tournament photo coverage'
    ],
    cbseCurriculumRef: 'CBSE Skill Subject: Mass Media Studies & Applied Photography (NSQF L3)',
    estimatedRevenue: {
      perProject: '₹800 – ₹4,500',
      monthlyPotential: '₹7,000 – ₹22,000',
      pricingModel: 'Per-SKU fee (₹150/item) or half-day neighborhood catalog package'
    },
    opportunities: ['product_photography_service', 'aerial_survey_drone_studio', 'photo_restoration_family_archive', 'local_business_digital_design', 'sustainable_craft_studio', 'reels_short_video_studio'],
    nextSkills: ['photo_editing', 'marketing', 'reels_video_editing', 'client_handling']
  },
  photo_editing: {
    realWorldDefinition:
      'Transforming dim, cluttered raw photos into crisp, color-accurate, white-backdrop e-commerce visuals formatted for WhatsApp, Amazon, and Instagram.',
    toolStack: ['Adobe Lightroom Mobile', 'Snapseed', 'Photopea / Photoshop', 'Remove.bg / Pen Tool', 'WebP Compressors'],
    averageHourlyRate: '₹200 – ₹450 / hr',
    projectRateRange: '₹600 – ₹2,800 / batch (20 photos)',
    monthlyRevenuePotential: '₹6,000 – ₹18,000 / month',
    marketDemandRating: 'High (88/100)',
    monetizationModels: [
      'Amazon/Meesho white-background catalog cleanup batch',
      'Menu dish color enhancement for cloud kitchens',
      'Photo restoration & event album grading'
    ],
    cbseCurriculumRef: 'CBSE Multimedia & Digital Imaging Skill Module',
    estimatedRevenue: {
      perProject: '₹600 – ₹2,800',
      monthlyPotential: '₹6,000 – ₹18,000',
      pricingModel: 'Per-batch pricing (₹40–₹100 per retouched SKU photo)'
    },
    opportunities: ['product_photography_service', 'photo_restoration_family_archive', 'festival_ecommerce_retouch_pack', 'wedding_cafe_30s_reels_retainer', 'festive_bakery_hamper_preorders', 'upcycled_fabric_apron_tote_kit'],
    nextSkills: ['photography', 'graphic_design', 'canva_brand_design', 'e_commerce_operations']
  },
  video_editing: {
    realWorldDefinition:
      'Cutting crisp pacing, syncing audio, burning clean Hinglish/English subtitles, and color-grading YouTube explainers and client brand videos.',
    toolStack: ['DaVinci Resolve', 'CapCut Desktop', 'Premiere Pro', 'Audacity', 'Subtitle SRT Tools'],
    averageHourlyRate: '₹350 – ₹750 / hr',
    projectRateRange: '₹1,500 – ₹6,500 / video',
    monthlyRevenuePotential: '₹10,000 – ₹30,000 / month',
    marketDemandRating: 'Very High (95/100)',
    monetizationModels: [
      'Monthly 8-video editing package for local YouTube educators',
      'Event aftermovies for school fests and sports meets',
      'Founder interview & testimonial mini-documentaries'
    ],
    cbseCurriculumRef: 'CBSE Mass Media & Video Production Elective (Class XI–XII)',
    estimatedRevenue: {
      perProject: '₹1,500 – ₹6,500',
      monthlyPotential: '₹10,000 – ₹30,000',
      pricingModel: 'Per finished video minute or monthly retainer for 4–8 videos'
    },
    opportunities: ['motion_graphics_explainer_agency', 'freelance_content_creation', 'podcast_media_agency', 'campus_event_drone_aftermovie', 'coaching_youtube_shorts_factory', 'financial_literacy_content'],
    nextSkills: ['reels_video_editing', 'animation_motion_graphics', 'audio_podcasting', 'marketing']
  },
  illustration: {
    realWorldDefinition:
      'Drawing expressive vector mascots, packaging characters, storybook panels, and clean educational diagrams tailored for Indian publishers and student brands.',
    toolStack: ['Krita / Procreate', 'Adobe Illustrator', 'Wacom Drawing Tablet', 'Inkscape', 'Figma Vector'],
    averageHourlyRate: '₹300 – ₹650 / hr',
    projectRateRange: '₹1,500 – ₹6,000 / pack',
    monthlyRevenuePotential: '₹8,000 – ₹22,000 / month',
    marketDemandRating: 'High (85/100)',
    monetizationModels: [
      'Custom mascot & sticker packs for youth D2C brands',
      'Clean biology/physics vector diagrams for educators',
      'Illustrated children storybook & comic strip pages'
    ],
    cbseCurriculumRef: 'CBSE Fine Arts / Painting (049) & Commercial Art Track',
    estimatedRevenue: {
      perProject: '₹1,500 – ₹6,000',
      monthlyPotential: '₹8,000 – ₹22,000',
      pricingModel: 'Per illustration (₹400–₹1,200) or 10-asset education bundle'
    },
    opportunities: ['illustration_copywriting_studio', 'digital_portrait_sticker_store', 'childrens_bilingual_storybook_art', 'custom_comic_brand_mascots', 'pet_bottle_custom_resin_bookmarks'],
    nextSkills: ['graphic_design', 'animation_motion_graphics', 'ui_ux_design', 'terrazzo_resin_craft']
  },
  ui_ux_design: {
    realWorldDefinition:
      'Structuring frictionless user journeys, clickable Figma prototypes, and WCAG-accessible mobile screens before a single line of app code is written.',
    toolStack: ['Figma', 'FigJam User Flows', 'Auto-Layout Systems', 'Contrast Checkers', 'Interactive Prototypes'],
    averageHourlyRate: '₹400 – ₹850 / hr',
    projectRateRange: '₹3,500 – ₹12,000 / prototype',
    monthlyRevenuePotential: '₹12,000 – ₹32,000 / month',
    marketDemandRating: 'Very High (93/100)',
    monetizationModels: [
      'Clickable 8-screen Figma app prototype for student startups',
      'Clinic/coaching portal UX redesign audit',
      'Design system component library for developer peers'
    ],
    cbseCurriculumRef: 'CBSE Design Thinking & Human-Computer Interaction Module',
    estimatedRevenue: {
      perProject: '₹3,500 – ₹12,000',
      monthlyPotential: '₹12,000 – ₹32,000',
      pricingModel: 'Per-screen bundle (₹500/screen) + interactive user-flow prototype'
    },
    opportunities: ['mobile_micro_app_studio', 'ux_wireframing_figma_studio', 'pwa_society_directory_app', 'coaching_app_prototype_audit', 'kirana_whatsapp_menu_wireframe'],
    nextSkills: ['coding', 'ui_ux_wireframing', 'app_development', 'market_research']
  },
  '3d_modeling': {
    realWorldDefinition:
      'Creating accurate 3D assemblies, product mockups, and architectural walkthrough objects in Blender and CAD for printing, packaging, and demos.',
    toolStack: ['Blender 3D', 'Fusion 360', 'Onshape', 'Three.js Export (glTF)', 'Substance Materials'],
    averageHourlyRate: '₹350 – ₹750 / hr',
    projectRateRange: '₹2,000 – ₹8,500 / model set',
    monthlyRevenuePotential: '₹9,000 – ₹26,000 / month',
    marketDemandRating: 'High (87/100)',
    monetizationModels: [
      'Photorealistic 3D product jar/box renders for D2C brands',
      'Printable STL prototype parts for ATL robotics projects',
      'Animated 3D exploded views for science teachers'
    ],
    cbseCurriculumRef: 'CBSE Engineering Graphics (046) & 3D Digital Modeling',
    estimatedRevenue: {
      perProject: '₹2,000 – ₹8,500',
      monthlyPotential: '₹9,000 – ₹26,000',
      pricingModel: 'Per rendered product SKU or printable STL engineering file'
    },
    opportunities: ['cad_3d_prototyping_lab', 'custom_3d_enclosure_keychain_lab', 'pg_studio_3d_room_planner', 'aerial_survey_drone_studio', 'woodworking_artisan_shop'],
    nextSkills: ['3d_printing_cad', 'interior_3d_spatial', 'animation_motion_graphics', 'robotics']
  },
  content_creation: {
    realWorldDefinition:
      'Writing clear, culturally resonant captions, blog explainers, newsletter digests, and educational threads tailored for Indian audiences.',
    toolStack: ['Notion / Google Docs', 'Canva', 'Instagram Insights', 'Hemingway Editor', 'Content Calendars'],
    averageHourlyRate: '₹250 – ₹550 / hr',
    projectRateRange: '₹1,500 – ₹6,000 / monthly pack',
    monthlyRevenuePotential: '₹8,000 – ₹24,000 / month',
    marketDemandRating: 'Very High (92/100)',
    monetizationModels: [
      'Monthly 12-post carousel + caption pack for local shops',
      'Weekly WhatsApp community newsletter for coaching centers',
      'Student startup launch story & blog series'
    ],
    cbseCurriculumRef: 'CBSE English Core / Functional Writing & Mass Media Production',
    estimatedRevenue: {
      perProject: '₹1,500 – ₹6,000',
      monthlyPotential: '₹8,000 – ₹24,000',
      pricingModel: 'Monthly content calendar retainer (12–16 deliverables)'
    },
    opportunities: ['ai_assisted_content_production', 'freelance_content_creation', 'podcast_media_agency', 'wedding_cafe_30s_reels_retainer', 'coaching_youtube_shorts_factory', 'upcycled_pet_bed_quilted_mat_lab'],
    nextSkills: ['copywriting_storytelling', 'social_media_marketing', 'reels_video_editing', 'marketing']
  },
  reels_video_editing: {
    realWorldDefinition:
      'Producing scroll-stopping 15–45 second vertical videos with 3-second visual hooks, crisp beat-cuts, and clean kinetic captions for local cafes and clinics.',
    toolStack: ['CapCut', 'VN Editor', 'Instagram Reels Audio Trends', 'Smartphone Gimbal', 'Auto-Caption Stylers'],
    averageHourlyRate: '₹300 – ₹650 / hr',
    projectRateRange: '₹2,500 – ₹7,500 / 8-reel bundle',
    monthlyRevenuePotential: '₹10,000 – ₹28,000 / month',
    marketDemandRating: 'Very High (97/100)',
    monetizationModels: [
      'Monthly 8-reel hyperlocal package for cafes, gyms, & salons',
      '1-day event highlight reel delivered within 24 hours',
      'Tutor exam-tip short video batching'
    ],
    cbseCurriculumRef: 'CBSE Mass Media Studies — Short-Form Digital Storytelling',
    estimatedRevenue: {
      perProject: '₹2,500 – ₹7,500',
      monthlyPotential: '₹10,000 – ₹28,000',
      pricingModel: 'Monthly subscription of 8 edited vertical reels + cover thumbnails'
    },
    opportunities: ['reels_short_video_studio', 'wedding_cafe_30s_reels_retainer', 'coaching_youtube_shorts_factory', 'campus_event_drone_aftermovie', 'animated_whatsapp_invite_studio', 'hobby_club_whatsapp_moderator'],
    nextSkills: ['social_media_marketing', 'video_editing', 'photography', 'client_handling']
  },
  canva_brand_design: {
    realWorldDefinition:
      'Building editable Canva brand kits, festive discount templates, digital visiting cards, and menu flyers that small shop owners can reuse themselves.',
    toolStack: ['Canva Brand Kit', 'Magic Resize', 'Print-Ready CMYK Export', 'QR Code Generator', 'Font Pairing Guides'],
    averageHourlyRate: '₹200 – ₹450 / hr',
    projectRateRange: '₹1,000 – ₹4,000 / brand kit',
    monthlyRevenuePotential: '₹7,000 – ₹20,000 / month',
    marketDemandRating: 'Very High (93/100)',
    monetizationModels: [
      'Editable 15-template Instagram + WhatsApp shop starter kit',
      'School fest certificates, standees, and digital invites',
      'Printed/digital restaurant & bakery menu cards'
    ],
    cbseCurriculumRef: 'CBSE Design Thinking & Digital Publishing Elective',
    estimatedRevenue: {
      perProject: '₹1,000 – ₹4,000',
      monthlyPotential: '₹7,000 – ₹20,000',
      pricingModel: 'Fixed template kit handover + 30-min owner tutorial'
    },
    opportunities: ['kirana_whatsapp_menu_wireframe', 'animated_whatsapp_invite_studio', 'ai_assisted_content_production', 'reels_short_video_studio', 'ai_catalog_copy_prompt_studio', 'photo_restoration_family_archive'],
    nextSkills: ['graphic_design', 'social_media_marketing', 'e_commerce_operations', 'pricing']
  },
  podcast_audio_production: {
    realWorldDefinition:
      'Recording clear vocal tracks, removing background room echo, balancing loudness (-14 LUFS), and packaging episodic school/creator podcasts.',
    toolStack: ['Audacity / Reaper', 'Adobe Podcast Enhance', 'USB Condenser Mic Setup', 'RSS / Spotify for Creators', 'EQ & Compression'],
    averageHourlyRate: '₹300 – ₹600 / hr',
    projectRateRange: '₹1,200 – ₹4,500 / 4 episodes',
    monthlyRevenuePotential: '₹7,000 – ₹20,000 / month',
    marketDemandRating: 'High (84/100)',
    monetizationModels: [
      'School radio & alumni interview podcast series production',
      'Clean voiceover & audio cleanup for local educators',
      '4-episode creator launch pack with audiogram reels'
    ],
    cbseCurriculumRef: 'CBSE Mass Media Studies — Radio & Audio Production',
    estimatedRevenue: {
      perProject: '₹1,200 – ₹4,500',
      monthlyPotential: '₹7,000 – ₹20,000',
      pricingModel: 'Per episode cleanup & mastering (₹450–₹900/ep) or 4-episode pack'
    },
    opportunities: ['school_audiobook_voice_lab', 'local_founder_audio_podcast_kit', 'podcast_media_agency', 'ivr_voicemail_bilingual_voiceover'],
    nextSkills: ['audio_podcasting', 'spoken_english_voice', 'video_editing', 'content_creation']
  },
  ui_ux_wireframing: {
    realWorldDefinition:
      'Rapidly sketching user flows, low-fidelity wireframes, and usability-tested mobile interface mockups in Figma for web and app builders.',
    toolStack: ['Figma Wireframe Kits', 'Excalidraw', 'Maze Usability Tests', 'Component Variants', 'Design Tokens'],
    averageHourlyRate: '₹350 – ₹750 / hr',
    projectRateRange: '₹2,500 – ₹8,500 / flow pack',
    monthlyRevenuePotential: '₹10,000 – ₹28,000 / month',
    marketDemandRating: 'High (90/100)',
    monetizationModels: [
      'Hackathon & startup MVP wireframe + clickable prototype',
      'Local e-commerce checkout usability audit & redesign',
      'Hand-off ready UI kit for school coding teams'
    ],
    cbseCurriculumRef: 'CBSE Design Thinking & Digital Interface Prototyping',
    estimatedRevenue: {
      perProject: '₹2,500 – ₹8,500',
      monthlyPotential: '₹10,000 – ₹28,000',
      pricingModel: 'Fixed discovery + 6-to-10 screen Figma prototype deliverable'
    },
    opportunities: ['ux_wireframing_figma_studio', 'coaching_app_prototype_audit', 'kirana_whatsapp_menu_wireframe', 'pwa_society_directory_app'],
    nextSkills: ['ui_ux_design', 'coding', 'app_development', 'market_research']
  },
  animation_motion_graphics: {
    realWorldDefinition:
      'Animating clean vector logos, kinetic typography, and 30–60 second product explainers that capture attention in feeds without live camera shoots.',
    toolStack: ['After Effects / DaVinci Fusion', 'Rive / LottieFiles', 'Illustrator Vector Layers', 'CapCut Keyframes', 'SFX Packs'],
    averageHourlyRate: '₹400 – ₹850 / hr',
    projectRateRange: '₹2,500 – ₹10,000 / explainer',
    monthlyRevenuePotential: '₹12,000 – ₹32,000 / month',
    marketDemandRating: 'Very High (92/100)',
    monetizationModels: [
      '30-second animated festival offer & brand intro reels',
      'Lottie micro-animations for student web/mobile apps',
      'Animated syllabus topic explainers for coaching classes'
    ],
    cbseCurriculumRef: 'CBSE Skill Subject: Multimedia & 2D Animation (Class XI–XII)',
    estimatedRevenue: {
      perProject: '₹2,500 – ₹10,000',
      monthlyPotential: '₹12,000 – ₹32,000',
      pricingModel: 'Per 30–60s animated explainer (script + storyboard + motion)'
    },
    opportunities: ['motion_graphics_explainer_agency', 'custom_comic_brand_mascots', 'animated_whatsapp_invite_studio', 'coaching_youtube_shorts_factory'],
    nextSkills: ['video_editing', 'graphic_design', 'illustration', 'ui_ux_design']
  },
  audio_podcasting: {
    realWorldDefinition:
      'Mastering dialogue clarity, multitrack jingle mixing, noise gating, and audiogram snippets for educators, storytellers, and regional audio channels.',
    toolStack: ['Reaper / Audacity', 'iZotope / Noise Gates', 'LUFS Loudness Meters', 'Rode / Boya Mic Techniques', 'Headliner Audiograms'],
    averageHourlyRate: '₹300 – ₹600 / hr',
    projectRateRange: '₹1,200 – ₹4,800 / bundle',
    monthlyRevenuePotential: '₹7,000 – ₹21,000 / month',
    marketDemandRating: 'Moderate-High (83/100)',
    monetizationModels: [
      'Audio course & spoken lecture cleanup for teachers',
      'School morning assembly / campus radio production',
      'Branded audio intro jingles & podcast post-production'
    ],
    cbseCurriculumRef: 'CBSE Mass Media & Sound Recording Practicals',
    estimatedRevenue: {
      perProject: '₹1,200 – ₹4,800',
      monthlyPotential: '₹7,000 – ₹21,000',
      pricingModel: 'Per-hour audio restoration or 4-episode monthly mastering plan'
    },
    opportunities: ['school_audiobook_voice_lab', 'local_founder_audio_podcast_kit', 'ivr_voicemail_bilingual_voiceover', 'motion_graphics_explainer_agency'],
    nextSkills: ['content_creation', 'video_editing', 'spoken_english_voice', 'public_speaking']
  },
  interior_3d_spatial: {
    realWorldDefinition:
      'Creating scaled 2D room floorplans and daylight-lit 3D layout renders for study rooms, boutique shops, and exhibition booths before construction.',
    toolStack: ['SketchUp / Blender', 'Planner 5D / Sweet Home 3D', 'Laser Tape Measure', 'Lighting Presets', 'Material Swatch Boards'],
    averageHourlyRate: '₹350 – ₹750 / hr',
    projectRateRange: '₹2,500 – ₹9,000 / room render',
    monthlyRevenuePotential: '₹10,000 – ₹28,000 / month',
    marketDemandRating: 'High (86/100)',
    monetizationModels: [
      'Small boutique / cafe seating & shelf optimization render',
      'Student hostel & compact bedroom space-saving 3D layout',
      'Trade-fair & school science exhibition stall mockup'
    ],
    cbseCurriculumRef: 'CBSE Design & Spatial Visualization / Engineering Graphics',
    estimatedRevenue: {
      perProject: '₹2,500 – ₹9,000',
      monthlyPotential: '₹10,000 – ₹28,000',
      pricingModel: 'Per-room measured floorplan + 3 photorealistic camera views'
    },
    opportunities: ['pg_studio_3d_room_planner', 'exhibition_booth_spatial_mockup', 'cad_3d_prototyping_lab', 'woodworking_artisan_shop', 'custom_3d_enclosure_keychain_lab'],
    nextSkills: ['3d_modeling', 'graphic_design', 'pricing', 'client_handling']
  },
  copywriting_storytelling: {
    realWorldDefinition:
      'Crafting persuasive landing page headlines, WhatsApp sales messages, and authentic founder stories that turn casual readers into paying buyers.',
    toolStack: ['AIDA / PAS Frameworks', 'Google Docs', 'Customer Voice Mining Sheets', 'Headline Analyzers', 'WhatsApp Broadcast Templates'],
    averageHourlyRate: '₹300 – ₹700 / hr',
    projectRateRange: '₹1,500 – ₹6,500 / campaign',
    monthlyRevenuePotential: '₹9,000 – ₹26,000 / month',
    marketDemandRating: 'Very High (91/100)',
    monetizationModels: [
      'Website & landing page conversion copy rewrite',
      'Product launch WhatsApp & Instagram ad copy pack',
      'Founder bio & brochure messaging for local clinics/brands'
    ],
    cbseCurriculumRef: 'CBSE English Core — Persuasive Writing & Editorial Craft',
    estimatedRevenue: {
      perProject: '₹1,500 – ₹6,500',
      monthlyPotential: '₹9,000 – ₹26,000',
      pricingModel: 'Deliverable fee per landing page or 10-ad copy bundle'
    },
    opportunities: ['illustration_copywriting_studio', 'ai_catalog_copy_prompt_studio', 'childrens_bilingual_storybook_art', 'regional_menu_brochure_translator', 'motion_graphics_explainer_agency', 'ai_assisted_content_production'],
    nextSkills: ['writing', 'marketing', 'social_media_marketing', 'graphic_design']
  },

  // ==========================================
  // 3. COMMUNICATION DOMAIN (12 Skills)
  // ==========================================
  public_speaking: {
    realWorldDefinition:
      'Structuring memorable 3-minute pitches, stage talks, and classroom demonstrations with calm pacing, eye contact, and clear audience Q&A control.',
    toolStack: ['3-Act Pitch Arc', 'Speaker Cue Cards', 'Timer & Pacing Drills', 'Slide Deck Visual Rules', 'Smartphone Video Review'],
    averageHourlyRate: '₹300 – ₹700 / hr',
    projectRateRange: '₹1,200 – ₹4,500 / workshop or event',
    monthlyRevenuePotential: '₹6,000 – ₹18,000 / month',
    marketDemandRating: 'High (87/100)',
    monetizationModels: [
      'Weekend debate & stage-confidence coaching for juniors',
      'Startup demo-day pitch rehearsal & deck delivery prep',
      'School assembly & inter-school fest hosting'
    ],
    cbseCurriculumRef: 'CBSE Assessment of Speaking & Listening (ASL) & Literary Club Standard',
    estimatedRevenue: {
      perProject: '₹1,200 – ₹4,500',
      monthlyPotential: '₹6,000 – ₹18,000',
      pricingModel: 'Small-group workshop batch fee or per-event hosting honorarium'
    },
    opportunities: ['podcast_media_agency', 'public_speaking_coaching', 'spoken_english_confidence_circle', 'campus_quiz_cultural_emcee', 'peer_tutoring_network', 'community_digital_empowerment'],
    nextSkills: ['spoken_english_voice', 'event_emceeing', 'crowdfunding_pitching', 'leadership']
  },
  teaching: {
    realWorldDefinition:
      'Breaking complex topics into visual analogies, step-by-step practice worksheets, and encouraging 1-on-1 feedback for younger school students.',
    toolStack: ['Structured Lesson Plans', 'Concept Check Quizzes', 'Digital Whiteboard (Excalidraw)', 'Progress Trackers', 'Parent Summary Notes'],
    averageHourlyRate: '₹250 – ₹600 / hr',
    projectRateRange: '₹1,500 – ₹5,000 / student monthly',
    monthlyRevenuePotential: '₹8,000 – ₹24,000 / month',
    marketDemandRating: 'Very High (94/100)',
    monetizationModels: [
      'Peer academic & coding tutoring for Grades 5–9',
      'Summer STEM / Scratch / English foundation batches',
      'Digital safety 1-on-1 coaching for senior citizens'
    ],
    cbseCurriculumRef: 'NEP 2020 Peer-Assisted Learning & Foundational Literacy Pedagogy',
    estimatedRevenue: {
      perProject: '₹1,500 – ₹5,000',
      monthlyPotential: '₹8,000 – ₹24,000',
      pricingModel: 'Monthly per-student tuition (₹1,500–₹2,500 for 3 sessions/week)'
    },
    opportunities: ['educational_tech_tutor', 'peer_tutoring_network', 'community_digital_empowerment', 'stem_robotics_tutoring', 'school_prompt_literacy_bootcamp', 'cyber_hygiene_school_clinic'],
    nextSkills: ['communication', 'public_speaking', 'bilingual_translation', 'project_management']
  },
  writing: {
    realWorldDefinition:
      'Drafting crystal-clear SOPs, user manuals, research summaries, and structured reports that remove confusion for clients and teachers.',
    toolStack: ['Markdown & Notion', 'Structured Outline Templates', 'Plain-Language Checklists', 'Citation Organizers', 'Google Docs Review Mode'],
    averageHourlyRate: '₹250 – ₹550 / hr',
    projectRateRange: '₹1,200 – ₹4,800 / document pack',
    monthlyRevenuePotential: '₹7,000 – ₹21,000 / month',
    marketDemandRating: 'High (88/100)',
    monetizationModels: [
      'User manuals & FAQ handbooks for local products/software',
      'Science fair / ATL competition documentation & reports',
      'Clean newsletter & brochure copywriting'
    ],
    cbseCurriculumRef: 'CBSE English Core / Applied Technical Documentation Skills',
    estimatedRevenue: {
      perProject: '₹1,200 – ₹4,800',
      monthlyPotential: '₹7,000 – ₹21,000',
      pricingModel: 'Fixed per-manual or 1,000-word researched technical article'
    },
    opportunities: ['financial_literacy_content', 'grant_writing_consultancy', 'ngo_impact_report_grant_writer', 'market_research_service', 'python_data_cleaning_clinic', 'regional_menu_brochure_translator'],
    nextSkills: ['grant_proposal_writing', 'copywriting_storytelling', 'bilingual_translation', 'market_research']
  },
  communication: {
    realWorldDefinition:
      'Active listening, clear scoping summaries, polite conflict de-escalation, and structured client updates that keep projects smooth and stress-free.',
    toolStack: ['Discovery Call Scripts', 'Written Recap Templates', 'Empathy Mapping', 'Conflict Resolution Protocols', 'WhatsApp Business Etiquette'],
    averageHourlyRate: '₹250 – ₹500 / hr',
    projectRateRange: '₹1,000 – ₹4,000 / coordination role',
    monthlyRevenuePotential: '₹6,000 – ₹18,000 / month',
    marketDemandRating: 'Very High (93/100)',
    monetizationModels: [
      'Client coordinator for student freelancer collectives',
      'Customer support & inquiry handling for local boutiques',
      'Community workshop facilitator'
    ],
    cbseCurriculumRef: 'CBSE Life Skills & Effective Interpersonal Communication Framework',
    estimatedRevenue: {
      perProject: '₹1,000 – ₹4,000',
      monthlyPotential: '₹6,000 – ₹18,000',
      pricingModel: 'Project coordination commission (15–20%) or part-time monthly retainer'
    },
    opportunities: ['local_business_digital_design', 'community_event_organizer', 'product_photography_service', 'peer_tutoring_network', 'coding_and_design_experience_studio', 'educational_tech_tutor'],
    nextSkills: ['client_handling', 'negotiation', 'leadership', 'community_management']
  },
  client_handling: {
    realWorldDefinition:
      'Running professional client intake forms, defining exact deliverable limits, handling revision feedback gracefully, and closing milestone payments on time.',
    toolStack: ['Client Brief Forms', '1-Page Scope Agreements', 'Milestone Check-Ins', 'Revision Limit Clauses', 'UPI Invoice Templates'],
    averageHourlyRate: '₹300 – ₹600 / hr',
    projectRateRange: '₹1,500 – ₹5,000 / account cycle',
    monthlyRevenuePotential: '₹8,000 – ₹22,000 / month',
    marketDemandRating: 'High (90/100)',
    monetizationModels: [
      'Agency account management for peer creative/tech teams',
      'Structured freelance onboarding & testimonial capture',
      'Repeat retainer renewals for local SMB clients'
    ],
    cbseCurriculumRef: 'CBSE Entrepreneurship (066) — Customer Relations & Service Delivery',
    estimatedRevenue: {
      perProject: '₹1,500 – ₹5,000',
      monthlyPotential: '₹8,000 – ₹22,000',
      pricingModel: 'Account coordinator share or recurring client retention bonus'
    },
    opportunities: ['campus_ebike_fleet_tuneup', 'product_photography_service', 'electronics_repair_bench', 'mobile_micro_app_studio', 'cyber_hygiene_school_clinic', 'home_wifi_mesh_diagnostic_desk'],
    nextSkills: ['negotiation', 'pricing', 'sales', 'project_management']
  },
  negotiation: {
    realWorldDefinition:
      'Anchoring value before quoting price, trading scope adjustments instead of flat discounts, and securing win-win vendor rates for raw materials.',
    toolStack: ['3-Tier Proposal Matrix', 'BATNA Worksheets', 'Bulk Vendor Quote Sheets', 'Scope-Trade Checklists', 'Payment Terms'],
    averageHourlyRate: '₹350 – ₹750 / hr',
    projectRateRange: '₹1,500 – ₹6,000 / deal closed',
    monthlyRevenuePotential: '₹8,000 – ₹24,000 / month',
    marketDemandRating: 'High (88/100)',
    monetizationModels: [
      'Packaging & raw material vendor rate negotiation for D2C peers',
      'Sponsorship package closing for school & local events',
      'Higher average order values via 3-tier service quoting'
    ],
    cbseCurriculumRef: 'CBSE Business Studies & Entrepreneurship — Deal Structuring',
    estimatedRevenue: {
      perProject: '₹1,500 – ₹6,000',
      monthlyPotential: '₹8,000 – ₹24,000',
      pricingModel: 'Sponsor/sales commission (10–15%) or sourcing savings share'
    },
    opportunities: ['vendor_bulk_rate_negotiation_agent', 'local_shop_b2b_onboarding_rep', 'school_canteen_bulk_sourcing_audit', 'pricing_and_cost_consultancy', 'csr_school_club_sponsor_deck', 'society_two_wheeler_wash_polish'],
    nextSkills: ['pricing', 'sales', 'supply_chain_sourcing', 'grant_proposal_writing']
  },
  interviewing: {
    realWorldDefinition:
      'Conducting unbiased customer discovery interviews, asking non-leading "past behavior" questions, and turning field notes into product improvements.',
    toolStack: ['Mom-Test Question Guides', 'Consent & Audio Notes', 'Thematic Affinity Boards', 'Field Survey Sheets', 'Synthesis Reports'],
    averageHourlyRate: '₹250 – ₹550 / hr',
    projectRateRange: '₹1,500 – ₹5,000 / field study',
    monthlyRevenuePotential: '₹7,000 – ₹18,000 / month',
    marketDemandRating: 'High (84/100)',
    monetizationModels: [
      '20-person local consumer feedback study for a new shop/cafe',
      'Usability testing interviews for student app developers',
      'School cafeteria or community waste habit audit'
    ],
    cbseCurriculumRef: 'CBSE Design Thinking & Field Ethnography Methodology',
    estimatedRevenue: {
      perProject: '₹1,500 – ₹5,000',
      monthlyPotential: '₹7,000 – ₹18,000',
      pricingModel: 'Fixed fee per 15–20 structured interviews + synthesis deck'
    },
    opportunities: ['market_research_service', 'podcast_media_agency', 'ux_wireframing_figma_studio', 'coaching_app_prototype_audit', 'school_audiobook_voice_lab', 'local_founder_audio_podcast_kit'],
    nextSkills: ['market_research', 'data_analysis', 'writing', 'ui_ux_wireframing']
  },
  spoken_english_voice: {
    realWorldDefinition:
      'Delivering crisp, warm vocal articulation, clean mic pacing, and conversational English confidence for voiceovers, explainer videos, and peer coaching.',
    toolStack: ['Pop Filter & Mic Technique', 'Audacity Recording', 'Phonetic & Intonation Drills', 'Script Pacing Marks', 'Zoom Practice Rooms'],
    averageHourlyRate: '₹300 – ₹650 / hr',
    projectRateRange: '₹800 – ₹3,500 / voiceover or batch',
    monthlyRevenuePotential: '₹7,000 – ₹20,000 / month',
    marketDemandRating: 'High (89/100)',
    monetizationModels: [
      'Clean English/Hinglish voiceovers for explainer reels & e-learning',
      'Conversational spoken English practice clubs for middle schoolers',
      'IVR greeting & museum audio-guide narration'
    ],
    cbseCurriculumRef: 'CBSE ASL (Assessment of Speaking & Listening) Excellence Standard',
    estimatedRevenue: {
      perProject: '₹800 – ₹3,500',
      monthlyPotential: '₹7,000 – ₹20,000',
      pricingModel: 'Per finished voiceover script (₹500–₹1,500) or weekly coaching batch'
    },
    opportunities: ['public_speaking_coaching', 'spoken_english_confidence_circle', 'ivr_voicemail_bilingual_voiceover', 'school_prompt_literacy_bootcamp', 'cyber_safety_parent_audit', 'school_audiobook_voice_lab'],
    nextSkills: ['public_speaking', 'podcast_audio_production', 'bilingual_translation', 'event_emceeing']
  },
  grant_proposal_writing: {
    realWorldDefinition:
      'Structuring problem statements, measurable KPIs, milestone budgets, and sponsorship pitch letters for school innovation grants, ATL funds, and NGOs.',
    toolStack: ['Proposal Skeleton Templates', 'Impact Budget Spreadsheets', 'SMART KPI Frameworks', 'Sponsorship Tiers', 'Canva Deck Formatting'],
    averageHourlyRate: '₹400 – ₹800 / hr',
    projectRateRange: '₹2,500 – ₹8,500 / proposal',
    monthlyRevenuePotential: '₹10,000 – ₹28,000 / month',
    marketDemandRating: 'High (86/100)',
    monetizationModels: [
      'Fest & sports club local corporate sponsorship proposals',
      'ATL / youth social innovation grant applications',
      'Local NGO annual impact report & donor letter drafting'
    ],
    cbseCurriculumRef: 'CBSE Entrepreneurship & Social Impact Proposal Writing',
    estimatedRevenue: {
      perProject: '₹2,500 – ₹8,500',
      monthlyPotential: '₹10,000 – ₹28,000',
      pricingModel: 'Fixed drafting fee (₹2,000) + optional success/sponsorship honorarium'
    },
    opportunities: ['grant_writing_consultancy', 'csr_school_club_sponsor_deck', 'ngo_impact_report_grant_writer', 'science_fair_crowdfunding_campaign'],
    nextSkills: ['writing', 'financial_literacy', 'negotiation', 'crowdfunding_pitching']
  },
  bilingual_translation: {
    realWorldDefinition:
      'Adapting menus, safety guides, parent notices, and video subtitles accurately between English and regional Indian languages (Hindi, Marathi, Tamil, etc.) without robotic phrasing.',
    toolStack: ['Dual-Column Glossaries', 'SRT Subtitle Editors', 'Canva Multilingual Layouts', 'Cultural Idiom Checklists', 'Google Docs'],
    averageHourlyRate: '₹250 – ₹550 / hr',
    projectRateRange: '₹800 – ₹3,500 / localization pack',
    monthlyRevenuePotential: '₹7,000 – ₹19,000 / month',
    marketDemandRating: 'High (87/100)',
    monetizationModels: [
      'Bilingual digital menus & WhatsApp catalogs for local eateries',
      'Regional subtitle packs for educational YouTube creators',
      'Parent circulars, health camp flyers, and community pamphlets'
    ],
    cbseCurriculumRef: 'NEP 2020 Three-Language Formula & Applied Translation Skills',
    estimatedRevenue: {
      perProject: '₹800 – ₹3,500',
      monthlyPotential: '₹7,000 – ₹19,000',
      pricingModel: 'Per 500 words (₹600–₹1,200) or per 10-minute video subtitle file'
    },
    opportunities: ['bilingual_community_events_hub', 'regional_menu_brochure_translator', 'bilingual_parent_whatsapp_bulletin', 'ai_catalog_copy_prompt_studio', 'childrens_bilingual_storybook_art', 'animated_whatsapp_invite_studio'],
    nextSkills: ['writing', 'spoken_english_voice', 'teaching', 'client_handling']
  },
  community_management: {
    realWorldDefinition:
      'Keeping WhatsApp groups, Discord study servers, and Instagram comment sections welcoming, spam-free, and lively through weekly challenges and clear guidelines.',
    toolStack: ['WhatsApp Community Announcements', 'Discord Roles & Bots', 'Google Forms Event RSVP', 'Engagement Calendars', 'Moderation Rules'],
    averageHourlyRate: '₹200 – ₹450 / hr',
    projectRateRange: '₹2,000 – ₹6,000 / month per group',
    monthlyRevenuePotential: '₹6,000 – ₹18,000 / month',
    marketDemandRating: 'High (85/100)',
    monetizationModels: [
      'Managing student study cohorts & weekend workshop communities',
      'Instagram DM & comment moderation for local D2C brands',
      'Housing society or alumni hobby club coordination'
    ],
    cbseCurriculumRef: 'CBSE Digital Citizenship & Collaborative Leadership',
    estimatedRevenue: {
      perProject: '₹2,000 – ₹6,000',
      monthlyPotential: '₹6,000 – ₹18,000',
      pricingModel: 'Monthly part-time community moderation retainer'
    },
    opportunities: ['bilingual_parent_whatsapp_bulletin', 'hobby_club_whatsapp_moderator', 'bilingual_community_events_hub', 'pwa_society_directory_app', 'local_founder_audio_podcast_kit', 'spoken_english_confidence_circle'],
    nextSkills: ['communication', 'social_media_marketing', 'public_speaking', 'project_management']
  },
  event_emceeing: {
    realWorldDefinition:
      'Commanding live school fests, local store openings, quiz contests, and community awards with sharp cue-sheet timing, audience energy, and smooth recovery when tech glitches hit.',
    toolStack: ['Run-of-Show Cue Cards', 'Handheld Wireless Mic Technique', 'Crowd Icebreaker Prompts', 'Pronunciation Guides', 'Backup Filler Scripts'],
    averageHourlyRate: '₹500 – ₹1,200 / hr',
    projectRateRange: '₹1,500 – ₹5,500 / event',
    monthlyRevenuePotential: '₹6,000 – ₹20,000 / month',
    marketDemandRating: 'High (84/100)',
    monetizationModels: [
      'Quiz master & host for inter-school fests and science fairs',
      'Opening-day emcee for neighborhood boutiques, gyms, & fairs',
      'Online webinar & virtual summit host'
    ],
    cbseCurriculumRef: 'CBSE Co-Curricular Leadership & Stage Presentation Excellence',
    estimatedRevenue: {
      perProject: '₹1,500 – ₹5,500',
      monthlyPotential: '₹6,000 – ₹20,000',
      pricingModel: 'Half-day or full-day live event hosting fee'
    },
    opportunities: ['bilingual_community_events_hub', 'campus_quiz_cultural_emcee', 'public_speaking_coaching', 'spoken_english_confidence_circle', 'hobby_club_whatsapp_moderator', 'science_fair_crowdfunding_campaign'],
    nextSkills: ['public_speaking', 'spoken_english_voice', 'event_planning', 'negotiation']
  },

  // ==========================================
  // 4. PRACTICAL & VOCATIONAL DOMAIN (15 Skills)
  // ==========================================
  agriculture: {
    realWorldDefinition:
      'Growing pesticide-free leafy herbs, microgreens, and hydroponic veggies cleanly in balcony planters, grow-bags, or school polyhouses.',
    toolStack: ['Coco-Peat & Vermicompost Mix', 'pH & TDS Meters', 'Drip Irrigation Emitters', 'Seed Germination Trays', 'Neem Bio-Pest Sprays'],
    averageHourlyRate: '₹200 – ₹450 / hr',
    projectRateRange: '₹650 – ₹4,500 / kit or setup',
    monthlyRevenuePotential: '₹7,000 – ₹22,000 / month',
    marketDemandRating: 'High (88/100)',
    monetizationModels: [
      'Self-watering balcony kitchen herb starter kits (₹650)',
      'Weekly fresh microgreen punnet subscriptions to cafes/families',
      'Apartment terrace kitchen-garden setup & care'
    ],
    cbseCurriculumRef: 'CBSE Vocational Horticulture & Urban Gardening Curriculum (NSQF)',
    estimatedRevenue: {
      perProject: '₹650 – ₹4,500',
      monthlyPotential: '₹7,000 – ₹22,000',
      pricingModel: 'Kit margin (₹400/kit) or weekly fresh harvest box subscriptions'
    },
    opportunities: ['automated_greenhouse_prototype', 'smart_agritech_iot', 'organic_waste_composting', 'urban_hydroponics_enterprise', 'organic_balcony_farming', 'balcony_herb_vertical_planter'],
    nextSkills: ['agritech_sensors', 'mushroom_cultivation', 'food_processing', 'pricing']
  },
  cooking: {
    realWorldDefinition:
      'Preparing hygienic, portion-controlled, nutrient-balanced snacks, trail mixes, and millet lunch boxes using standardized weights and shelf-safe prep.',
    toolStack: ['Digital Kitchen Scale', 'Food Thermometer', 'FSSAI Basic Hygiene Gear', 'Food-Grade Kraft Containers', 'Batch Costing Sheet'],
    averageHourlyRate: '₹250 – ₹500 / hr',
    projectRateRange: '₹1,200 – ₹4,500 / weekly batch',
    monthlyRevenuePotential: '₹8,000 – ₹24,000 / month',
    marketDemandRating: 'Very High (92/100)',
    monetizationModels: [
      'Healthy millet & protein snack boxes for school events/gyms',
      'Weekend home-cooked regional specialty tiffin pre-orders',
      'No-maida healthy study-break snack packs'
    ],
    cbseCurriculumRef: 'CBSE Home Science (064) & Culinary Food Production (NSQF)',
    estimatedRevenue: {
      perProject: '₹1,200 – ₹4,500',
      monthlyPotential: '₹8,000 – ₹24,000',
      pricingModel: 'Pre-booked weekly snack boxes or per-plate catering batch'
    },
    opportunities: ['healthy_tiffin_culinary', 'food_preservation_microenterprise', 'artisan_bakery_preserving_kitchen', 'eggless_millet_brownie_club_boxes'],
    nextSkills: ['baking_culinary', 'food_processing', 'pricing', 'e_commerce_operations']
  },
  repair: {
    realWorldDefinition:
      'Systematically testing cords, fuses, thermal cutoffs, switches, and loose solder joints to revive household gadgets safely and cut neighborhood e-waste.',
    toolStack: ['Digital Multimeter', 'Precision Screwdriver Kit', 'Soldering Station', 'Contact Cleaner Spray', 'Heat-Shrink Tubing'],
    averageHourlyRate: '₹250 – ₹550 / hr',
    projectRateRange: '₹300 – ₹1,800 / repair',
    monthlyRevenuePotential: '₹7,000 – ₹20,000 / month',
    marketDemandRating: 'Very High (91/100)',
    monetizationModels: [
      'Fixed-fee diagnostic & repair for lamps, mixers, fans, keyboards',
      'Weekend housing society "Repair Cafe" pop-up desk',
      'School lab equipment & projector cable maintenance'
    ],
    cbseCurriculumRef: 'CBSE Vocational Electrical & Electronics Appliance Servicing',
    estimatedRevenue: {
      perProject: '₹300 – ₹1,800',
      monthlyPotential: '₹7,000 – ₹20,000',
      pricingModel: 'Standard ₹250 inspection + parts + repair fee (only charged if fixed)'
    },
    opportunities: ['electronics_repair_bench', 'screen_guard_battery_express_bench', 'cycle_ev_scooter_safety_checkup', 'school_tech_maintenance', 'smartphone_solar_micro_clinic', 'home_wifi_mesh_diagnostic_desk'],
    nextSkills: ['mobile_repair', 'electronics', 'electrical_work', 'pricing']
  },
  electrical_work: {
    realWorldDefinition:
      'Executing Lockout-Tagout safe low-voltage/AC wiring checks, earthing verification, surge-protected extension boards, and clean circuit labeling.',
    toolStack: ['Insulated Pliers & Testers', 'Multimeter & Clamp Meter', 'MCB & ELCB Test Plug', 'Wire Strippers & Ferrule Crimpers', 'PPE Gloves'],
    averageHourlyRate: '₹300 – ₹600 / hr',
    projectRateRange: '₹500 – ₹2,500 / setup',
    monthlyRevenuePotential: '₹8,000 – ₹22,000 / month',
    marketDemandRating: 'High (89/100)',
    monetizationModels: [
      'Custom surge-protected workshop power strips & bench wiring',
      'LED strip lighting & study-desk task lamp installs',
      'Campus lab safety earthing & socket audit'
    ],
    cbseCurriculumRef: 'CBSE Field Technician & Electrical Technology (NSQF Level 3–4)',
    estimatedRevenue: {
      perProject: '₹500 – ₹2,500',
      monthlyPotential: '₹8,000 – ₹22,000',
      pricingModel: 'Materials + safety-certified installation fee'
    },
    opportunities: ['solar_lantern_battery_bank_lab', 'electronics_repair_bench', 'school_tech_maintenance', 'smartphone_solar_micro_clinic', 'rooftop_drone_thermal_solar_check', 'cycle_ev_scooter_safety_checkup'],
    nextSkills: ['solar_maintenance', 'electronics', 'repair', 'problem_solving']
  },
  tailoring: {
    realWorldDefinition:
      'Drafting paper patterns with exact seam allowances and sewing durable tote bags, laptop sleeves, aprons, and neat alterations from upcycled textiles.',
    toolStack: ['Sewing Machine', 'Pattern Drafting Paper & French Curve', 'Fabric Shears', 'Heavyweight Denim/Canvas Thread', 'Measuring Tape'],
    averageHourlyRate: '₹200 – ₹450 / hr',
    projectRateRange: '₹250 – ₹2,500 / order',
    monthlyRevenuePotential: '₹6,000 – ₹18,000 / month',
    marketDemandRating: 'High (86/100)',
    monetizationModels: [
      'Upcycled denim laptop sleeves & book-fair tote bags',
      'School uniform & sports jersey quick alterations',
      'Custom embroidered club aprons & pouch sets'
    ],
    cbseCurriculumRef: 'CBSE Fashion Studies (053) & Apparel Tailoring (NSQF)',
    estimatedRevenue: {
      perProject: '₹250 – ₹2,500',
      monthlyPotential: '₹6,000 – ₹18,000',
      pricingModel: 'Per handcrafted bag (₹250–₹650) or bulk 10-piece club order'
    },
    opportunities: ['sustainable_craft_studio', 'tailoring_and_alteration_hub', 'school_uniform_upcycled_tote_drive', 'upcycled_pet_bed_quilted_mat_lab', 'healthy_tiffin_culinary', 'upcycled_fabric_apron_tote_kit'],
    nextSkills: ['sewing_textile_upcycling', 'graphic_design', 'pricing', 'e_commerce_operations']
  },
  woodworking: {
    realWorldDefinition:
      'Measuring cut-lists accurately, assembling clean dowel/pocket joints, and sanding/oiling pine, bamboo, or reclaimed wood into compact desk organizers and stands.',
    toolStack: ['Hand Saw / Jigsaw', 'Orbital Sander', 'Carpenter Square & Clamps', 'Wood Glue & Dowels', 'Beeswax / Matte Finish'],
    averageHourlyRate: '₹250 – ₹550 / hr',
    projectRateRange: '₹600 – ₹3,500 / piece',
    monthlyRevenuePotential: '₹8,000 – ₹24,000 / month',
    marketDemandRating: 'High (85/100)',
    monetizationModels: [
      'Ergonomic wooden laptop risers, pen stands, and phone docks',
      'Custom retail display racks for local bakeries & jewelers',
      'Upcycled crate bookshelves for student dorms'
    ],
    cbseCurriculumRef: 'CBSE Craft & Carpentry / Design Workshop Skill Module',
    estimatedRevenue: {
      perProject: '₹600 – ₹3,500',
      monthlyPotential: '₹8,000 – ₹24,000',
      pricingModel: 'Reclaimed timber + precision craft fee per organizer/rack'
    },
    opportunities: ['woodworking_artisan_shop', 'sustainable_craft_studio', 'organic_waste_composting', 'pg_studio_3d_room_planner'],
    nextSkills: ['interior_3d_spatial', '3d_modeling', 'pricing', 'photography']
  },
  food_processing: {
    realWorldDefinition:
      'Dehydrating seasonal fruits, preparing low-sugar pickles/chutneys, and designing clear ingredient, nutrition, and best-before labels for shelf-stable pantry goods.',
    toolStack: ['Food Dehydrator / Solar Dryer', 'Glass Jars & Heat Sealer', 'Moisture & pH Strips', 'Nutrition Label Templates', 'Silica Food-Safe Packs'],
    averageHourlyRate: '₹250 – ₹500 / hr',
    projectRateRange: '₹1,000 – ₹4,500 / batch',
    monthlyRevenuePotential: '₹8,000 – ₹22,000 / month',
    marketDemandRating: 'High (87/100)',
    monetizationModels: [
      'Solar-dried fruit chips, herb teas, and masala blends',
      'Small-batch homemade mango/amla pickles & jams',
      'School exhibition & weekend farmers market stalls'
    ],
    cbseCurriculumRef: 'CBSE Food Production & Post-Harvest Preservation (NSQF L3)',
    estimatedRevenue: {
      perProject: '₹1,000 – ₹4,500',
      monthlyPotential: '₹8,000 – ₹22,000',
      pricingModel: 'Retail jar margin (₹180–₹350/jar across 20–40 jar batches)'
    },
    opportunities: ['food_preservation_microenterprise', 'festive_bakery_hamper_preorders', 'dried_oyster_mushroom_pickle_pack', 'healthy_tiffin_culinary', 'artisan_bakery_preserving_kitchen', 'mushroom_terrazzo_eco_studio'],
    nextSkills: ['cooking', 'baking_culinary', 'supply_chain_sourcing', 'canva_brand_design']
  },
  gardening_landscaping: {
    realWorldDefinition:
      'Transforming bare concrete balconies, school courtyards, and office corners into low-maintenance green zones using hardy native plants and drip lines.',
    toolStack: ['Soil EC/Moisture Probes', 'Potting Trowels & Pruners', 'Micro-Drip Tubing Kits', 'Native Plant Selection Guide', 'Organic Compost'],
    averageHourlyRate: '₹250 – ₹500 / hr',
    projectRateRange: '₹1,800 – ₹7,500 / makeover',
    monthlyRevenuePotential: '₹8,000 – ₹24,000 / month',
    marketDemandRating: 'High (86/100)',
    monetizationModels: [
      'Balcony green makeover with drip timer for busy families',
      'Monthly plant health & pruning subscription for clinics/cafes',
      'School kitchen garden & composting pit setup'
    ],
    cbseCurriculumRef: 'CBSE Environmental Education & Floriculture/Landscaping Elective',
    estimatedRevenue: {
      perProject: '₹1,800 – ₹7,500',
      monthlyPotential: '₹8,000 – ₹24,000',
      pricingModel: 'Design + pots/soil at cost + installation & 1-month care plan'
    },
    opportunities: ['organic_waste_composting', 'organic_balcony_farming', 'balcony_herb_vertical_planter', 'school_terrace_pollinator_garden', 'terrazzo_plant_pot_candle_trays', 'smart_hydroponic_iot_sensor_kit'],
    nextSkills: ['agriculture', 'interior_3d_spatial', 'pricing', 'client_handling']
  },
  mobile_repair: {
    realWorldDefinition:
      'Safely diagnosing charging ports, battery health degradation, swollen cells, screen connector reseating, and software storage bottlenecks on smartphones.',
    toolStack: ['Spudgers & Suction Tools', 'USB Power Doctor Tester', 'ESD Anti-Static Mat', 'Isopropyl 99% Cleaner', 'Precision Torx/Pentalobe Bits'],
    averageHourlyRate: '₹300 – ₹650 / hr',
    projectRateRange: '₹350 – ₹2,200 / service',
    monthlyRevenuePotential: '₹8,000 – ₹24,000 / month',
    marketDemandRating: 'Very High (94/100)',
    monetizationModels: [
      'Charging port lint cleanup, battery health test & tempered glass bundle',
      'Slow phone cleanup, malware removal & cloud backup service',
      'Screen & battery swap guidance with honest part sourcing'
    ],
    cbseCurriculumRef: 'CBSE Telecom / Smartphone Hardware Technician (NSQF L3–4)',
    estimatedRevenue: {
      perProject: '₹350 – ₹2,200',
      monthlyPotential: '₹8,000 – ₹24,000',
      pricingModel: 'Quick tune-up fee (₹300–₹500) or hardware replacement labor + part'
    },
    opportunities: ['smartphone_solar_micro_clinic', 'screen_guard_battery_express_bench', 'senior_citizen_phone_tuneup_clinic', 'campus_gadget_cable_repair_camp', 'home_wifi_mesh_diagnostic_desk'],
    nextSkills: ['repair', 'electronics', 'network_troubleshooting', 'pricing']
  },
  solar_maintenance: {
    realWorldDefinition:
      'Inspecting rooftop solar panels, clearing dust shading, checking MC4 connectors & battery acid/voltage levels, and measuring irradiance output gains.',
    toolStack: ['DC Clamp Multimeter', 'Soft Non-Abrasive Solar Brushes', 'MC4 Crimping Tool', 'Distilled Water & Battery Hydrometer', 'Voltage Log Sheets'],
    averageHourlyRate: '₹300 – ₹650 / hr',
    projectRateRange: '₹800 – ₹3,500 / array service',
    monthlyRevenuePotential: '₹8,000 – ₹22,000 / month',
    marketDemandRating: 'High (89/100)',
    monetizationModels: [
      'Monthly dust-cleaning & output-check plan for home rooftop solar',
      'Off-grid solar lantern & garden sensor battery rebuilds',
      'Residential inverter backup runtime audit'
    ],
    cbseCurriculumRef: 'CBSE Renewable Energy & Solar Panel Technician (NSQF)',
    estimatedRevenue: {
      perProject: '₹800 – ₹3,500',
      monthlyPotential: '₹8,000 – ₹22,000',
      pricingModel: 'Per kW array cleaning + health audit or quarterly AMC contract'
    },
    opportunities: ['smartphone_solar_micro_clinic', 'rooftop_drone_thermal_solar_check', 'solar_lantern_battery_bank_lab', 'campus_gadget_cable_repair_camp', 'smart_agritech_telemetry_agency'],
    nextSkills: ['electrical_work', 'agritech_sensors', 'data_analysis', 'pricing']
  },
  baking_culinary: {
    realWorldDefinition:
      'Formulating consistent small-batch sourdough, ragi cookies, eggless brownies, and healthy granola bars using gram-accurate baking ratios and attractive eco-packaging.',
    toolStack: ['OTG Oven & Oven Thermometer', 'Digital Scale (0.1g)', 'Silicone Mats', 'Butter-Paper Kraft Boxes', 'Allergen & Batch Labels'],
    averageHourlyRate: '₹250 – ₹550 / hr',
    projectRateRange: '₹900 – ₹4,000 / batch order',
    monthlyRevenuePotential: '₹8,000 – ₹26,000 / month',
    marketDemandRating: 'Very High (92/100)',
    monetizationModels: [
      'Festive gift hampers (whole-wheat cookies & brownies)',
      'Weekly campus teacher-lounge snack pre-orders',
      'Eggless birthday mini-cakes & celebration cupcakes'
    ],
    cbseCurriculumRef: 'CBSE Bakery & Confectionery Vocational Track (NSQF)',
    estimatedRevenue: {
      perProject: '₹900 – ₹4,000',
      monthlyPotential: '₹8,000 – ₹26,000',
      pricingModel: 'Pre-ordered weekend batch hampers with 45–55% gross margin'
    },
    opportunities: ['artisan_bakery_preserving_kitchen', 'eggless_millet_brownie_club_boxes', 'festive_bakery_hamper_preorders', 'dried_oyster_mushroom_pickle_pack'],
    nextSkills: ['cooking', 'food_processing', 'pricing', 'photography']
  },
  sewing_textile_upcycling: {
    realWorldDefinition:
      'Deconstructing torn clothes, excess tailor clippings, and worn denim into patched tote bags, scrunchies, aprons, and visible-mending denim art.',
    toolStack: ['Zigzag/Overlock Stitch Machine', 'Sashiko Mending Needles', 'Rotary Cutter & Mat', 'Denim Scrap Sourcing', 'Screen-Print Stamps'],
    averageHourlyRate: '₹200 – ₹450 / hr',
    projectRateRange: '₹300 – ₹2,500 / order',
    monthlyRevenuePotential: '₹6,000 – ₹18,000 / month',
    marketDemandRating: 'High (85/100)',
    monetizationModels: [
      'Visible-mending & custom jacket repair for students',
      'Zero-waste fabric book covers, bottle slings & pouches',
      'School craft-fair eco accessory line'
    ],
    cbseCurriculumRef: 'CBSE Sustainable Textile Craft & Circular Fashion Module',
    estimatedRevenue: {
      perProject: '₹300 – ₹2,500',
      monthlyPotential: '₹6,000 – ₹18,000',
      pricingModel: 'Per upcycled pouch/sleeve (₹250–₹550) or alteration bundle'
    },
    opportunities: ['tailoring_and_alteration_hub', 'school_uniform_upcycled_tote_drive', 'upcycled_fabric_apron_tote_kit', 'upcycled_pet_bed_quilted_mat_lab'],
    nextSkills: ['tailoring', 'pricing', 'graphic_design', 'e_commerce_operations']
  },
  vehicle_maintenance: {
    realWorldDefinition:
      'Performing preventative safety checks on bicycles, scooters, and e-bikes: tire pressure & tread checks, brake cable tensioning, chain lubing, and EV battery care.',
    toolStack: ['Tire Pressure Gauge', 'Allen Keys & Torque Wrench', 'Chain Cleaner & Dry Lube', 'Multimeter (EV Packs)', 'Safety Inspection Checklists'],
    averageHourlyRate: '₹250 – ₹500 / hr',
    projectRateRange: '₹250 – ₹1,200 / tune-up',
    monthlyRevenuePotential: '₹7,000 – ₹19,000 / month',
    marketDemandRating: 'High (86/100)',
    monetizationModels: [
      'Weekend housing society bicycle & e-cycle tune-up camp',
      'Pre-monsoon scooter brake, light & battery checkup',
      'School student cycle safety & puncture clinic'
    ],
    cbseCurriculumRef: 'CBSE Automotive Service Technician Curriculum (NSQF Level 3)',
    estimatedRevenue: {
      perProject: '₹250 – ₹1,200',
      monthlyPotential: '₹7,000 – ₹19,000',
      pricingModel: 'Flat tune-up service (₹250–₹400/cycle, ₹600–₹1,200/scooter)'
    },
    opportunities: ['cycle_ev_scooter_safety_checkup', 'society_two_wheeler_wash_polish', 'campus_ebike_fleet_tuneup', 'smartphone_solar_micro_clinic', 'campus_gadget_cable_repair_camp'],
    nextSkills: ['repair', 'electrical_work', 'mobile_repair', 'pricing']
  },
  mushroom_cultivation: {
    realWorldDefinition:
      'Growing clean oyster mushrooms on pasteurized straw bags inside low-cost humidified racks and drying/packing excess harvests cleanly for local markets.',
    toolStack: ['Clean Oyster Spawn', 'Wheat/Paddy Straw Bags', 'Humidity Spray & Hygrometer', '70% Isopropyl Sanitizer', 'Breathable Punnet Packs'],
    averageHourlyRate: '₹200 – ₹450 / hr',
    projectRateRange: '₹1,500 – ₹6,000 / harvest cycle',
    monthlyRevenuePotential: '₹8,000 – ₹24,000 / month',
    marketDemandRating: 'High (88/100)',
    monetizationModels: [
      'Fresh weekly oyster mushroom punnets for apartments & cafes',
      'Ready-to-fruit home grow-bags for families & biology labs',
      'Solar-dried mushroom powder for soups and snacks'
    ],
    cbseCurriculumRef: 'CBSE Applied Agriculture & Bio-Entrepreneurship Module',
    estimatedRevenue: {
      perProject: '₹1,500 – ₹6,000',
      monthlyPotential: '₹8,000 – ₹24,000',
      pricingModel: '₹150–₹220 per 250g fresh punnet or ₹300 DIY fruiting bag'
    },
    opportunities: ['mushroom_terrazzo_eco_studio', 'dried_oyster_mushroom_pickle_pack', 'organic_balcony_farming', 'balcony_herb_vertical_planter'],
    nextSkills: ['agriculture', 'food_processing', 'pricing', 'e_commerce_operations']
  },
  terrazzo_resin_craft: {
    realWorldDefinition:
      'Pouring pigmented eco-resin or Jesmonite embedded with reclaimed marble/tile terrazzo chips, wet-sanding smoothly, and sealing coasters and desk trays.',
    toolStack: ['Silicone Mold Sets', 'Eco-Resin / Jesmonite Base', 'Digital Gram Scale', 'Wet Sandpaper (220–2000 Grit)', 'N95 Mask & Nitrile Gloves'],
    averageHourlyRate: '₹250 – ₹500 / hr',
    projectRateRange: '₹450 – ₹3,500 / gift set',
    monthlyRevenuePotential: '₹7,000 – ₹22,000 / month',
    marketDemandRating: 'High (87/100)',
    monetizationModels: [
      'Recycled marble-chip coaster sets & pen trays',
      'Personalized floral keepsakes & keychains for fests',
      'Corporate & Diwali boutique desk hampers'
    ],
    cbseCurriculumRef: 'CBSE Handicrafts, Ceramics & Material Design Track',
    estimatedRevenue: {
      perProject: '₹450 – ₹3,500',
      monthlyPotential: '₹7,000 – ₹22,000',
      pricingModel: 'Per 4-coaster gift set (₹450–₹850) or bulk 20-set corporate order'
    },
    opportunities: ['mushroom_terrazzo_eco_studio', 'terrazzo_plant_pot_candle_trays', 'pet_bottle_custom_resin_bookmarks', 'terrazzo_festive_diya_gift_box'],
    nextSkills: ['graphic_design', 'photography', 'pricing', 'e_commerce_operations']
  },

  // ==========================================
  // 5. ENTREPRENEURIAL DOMAIN (14 Skills)
  // ==========================================
  problem_solving: {
    realWorldDefinition:
      'Dissecting messy operational bottlenecks via root-cause trees (5 Whys), scoping minimal testable fixes, and validating impact before scaling costs.',
    toolStack: ['5-Whys Root Cause Map', 'Value Proposition Canvas', 'Decision Matrices', 'Time-Motion Logs', 'Pilot Experiment Cards'],
    averageHourlyRate: '₹350 – ₹750 / hr',
    projectRateRange: '₹2,000 – ₹7,000 / diagnostic audit',
    monthlyRevenuePotential: '₹9,000 – ₹25,000 / month',
    marketDemandRating: 'Very High (92/100)',
    monetizationModels: [
      'Workflow bottleneck audit for local coaching/retail shops',
      'School club & canteen queue reduction blueprint',
      'Venture feasibility & risk triage consulting'
    ],
    cbseCurriculumRef: 'CBSE Entrepreneurship (066) & Design Thinking Core',
    estimatedRevenue: {
      perProject: '₹2,000 – ₹7,000',
      monthlyPotential: '₹9,000 – ₹25,000',
      pricingModel: '1-day diagnostic sprint fee with prioritized action sheet'
    },
    opportunities: ['local_business_analytics', 'educational_tech_tutor', 'automated_greenhouse_prototype', 'smart_agritech_iot', 'peer_tutoring_network', 'electronics_repair_bench'],
    nextSkills: ['market_research', 'data_analysis', 'pricing', 'project_management']
  },
  leadership: {
    realWorldDefinition:
      'Coordinating multi-skill student teams, assigning clear owners and deadlines, resolving handoff friction, and motivating peers across school and pilot launches.',
    toolStack: ['RACI Responsibility Grid', 'Weekly Standup Checklists', 'Shared Kanban Boards', 'Retrospective Templates', 'Conflict Checklists'],
    averageHourlyRate: '₹300 – ₹650 / hr',
    projectRateRange: '₹2,000 – ₹6,500 / initiative lead',
    monthlyRevenuePotential: '₹8,000 – ₹22,000 / month',
    marketDemandRating: 'High (89/100)',
    monetizationModels: [
      'Leading multi-student freelance pods for local brand builds',
      'Organizing ticketed inter-school STEM & cultural fests',
      'Managing neighborhood community clean-up / literacy drives'
    ],
    cbseCurriculumRef: 'CBSE Life Skills, NCC / NSS & Student Council Leadership Framework',
    estimatedRevenue: {
      perProject: '₹2,000 – ₹6,500',
      monthlyPotential: '₹8,000 – ₹22,000',
      pricingModel: 'Lead producer margin (15–20% of pod contract value)'
    },
    opportunities: ['community_event_organizer', 'electronics_entrepreneurship_iot_venture', 'peer_tutoring_network', 'organic_waste_composting'],
    nextSkills: ['project_management', 'negotiation', 'event_planning', 'communication']
  },
  marketing: {
    realWorldDefinition:
      'Positioning clear customer benefits, running low-budget hyperlocal WhatsApp/Instagram campaigns, and tracking real inquiry cost per lead.',
    toolStack: ['Google Business Profile', 'Meta Ad Library', 'UTM & QR Lead Tracking', 'Canva Campaign Kits', 'WhatsApp Broadcast Lists'],
    averageHourlyRate: '₹300 – ₹650 / hr',
    projectRateRange: '₹2,000 – ₹8,000 / campaign',
    monthlyRevenuePotential: '₹10,000 – ₹28,000 / month',
    marketDemandRating: 'Very High (95/100)',
    monetizationModels: [
      'Monthly local Google Maps + WhatsApp promo campaign for SMBs',
      'School exhibition & workshop ticket marketing sprint',
      'Shop launch flyer + neighborhood QR promo campaign'
    ],
    cbseCurriculumRef: 'CBSE Skill Subject: Marketing (812) — Consumer Positioning & Promotion',
    estimatedRevenue: {
      perProject: '₹2,000 – ₹8,000',
      monthlyPotential: '₹10,000 – ₹28,000',
      pricingModel: 'Base campaign retainer + measurable footfall/lead target'
    },
    opportunities: ['freelance_content_creation', 'coding_and_design_experience_studio', 'electronics_entrepreneurship_iot_venture', 'local_business_digital_design', 'community_event_organizer', 'product_photography_service'],
    nextSkills: ['social_media_marketing', 'copywriting_storytelling', 'pricing', 'sales']
  },
  pricing: {
    realWorldDefinition:
      'Calculating exact material variable cost, fixed monthly overhead, unit contribution margin, and 3-tier Good/Better/Best packages so ventures never lose cash.',
    toolStack: ['Break-Even Calculators', 'Contribution Margin Sheets', '3-Tier Packaging Matrix', 'Time-Value Rate Cards', 'Competitor Price Grid'],
    averageHourlyRate: '₹350 – ₹750 / hr',
    projectRateRange: '₹1,800 – ₹6,000 / menu & margin audit',
    monthlyRevenuePotential: '₹9,000 – ₹26,000 / month',
    marketDemandRating: 'High (90/100)',
    monetizationModels: [
      'Menu engineering & margin re-pricing for home bakers & cafes',
      '3-tier service package design for student freelancers',
      'Break-even & discount-impact modeling for retail shops'
    ],
    cbseCurriculumRef: 'CBSE Entrepreneurship (066) — Unit Economics & Break-Even Analysis',
    estimatedRevenue: {
      perProject: '₹1,800 – ₹6,000',
      monthlyPotential: '₹9,000 – ₹26,000',
      pricingModel: 'Fixed audit fee per product/service catalog + Excel calculator handover'
    },
    opportunities: ['pricing_and_cost_consultancy', 'woodworking_artisan_shop', 'society_two_wheeler_wash_polish', 'product_photography_service', 'smart_agritech_iot', 'healthy_tiffin_culinary'],
    nextSkills: ['financial_literacy', 'tally_gst_accounting', 'negotiation', 'supply_chain_sourcing']
  },
  financial_literacy: {
    realWorldDefinition:
      'Maintaining clean daily cashbooks, separating personal vs venture money, tracking UPI receipts, and creating monthly P&L summaries.',
    toolStack: ['Digital Cashbook Ledgers', 'UPI Reconciliation Sheets', 'P&L & Cashflow Templates', 'Receipt Archiving', 'GST Basic Checklists'],
    averageHourlyRate: '₹250 – ₹550 / hr',
    projectRateRange: '₹1,500 – ₹5,000 / ledger setup',
    monthlyRevenuePotential: '₹8,000 – ₹22,000 / month',
    marketDemandRating: 'Very High (92/100)',
    monetizationModels: [
      'Monthly digital expense & profit tracker setup for micro-shops',
      'School student financial literacy & pocket-money workshops',
      'Budgeting template packs for college hostelers & clubs'
    ],
    cbseCurriculumRef: 'CBSE Financial Literacy & Banking Curriculum (Class IX–XII)',
    estimatedRevenue: {
      perProject: '₹1,500 – ₹5,000',
      monthlyPotential: '₹8,000 – ₹22,000',
      pricingModel: 'One-time spreadsheet ledger setup + optional monthly reconciliation'
    },
    opportunities: ['electronics_entrepreneurship_iot_venture', 'financial_literacy_content', 'healthy_tiffin_culinary', 'pricing_and_cost_consultancy', 'msme_monthly_tally_gst_bookkeeping', 'community_event_organizer'],
    nextSkills: ['tally_gst_accounting', 'pricing', 'data_analysis', 'grant_proposal_writing']
  },
  sales: {
    realWorldDefinition:
      'Approaching local shop owners and buyers with live sample demos, handling price objections calmly, and building repeatable referral follow-up habits.',
    toolStack: ['Sample Demo Kits', 'Objection Handling Playbook', 'Google Sheets Mini-CRM', 'Follow-Up Cadence', 'Referral Reward Cards'],
    averageHourlyRate: '₹300 – ₹700 / hr',
    projectRateRange: '₹2,000 – ₹8,000 / commission cycle',
    monthlyRevenuePotential: '₹10,000 – ₹30,000 / month',
    marketDemandRating: 'Very High (94/100)',
    monetizationModels: [
      'Commission-based local client acquisition for student tech/design pods',
      'Pop-up exhibition stall selling & pre-order collection',
      'Local sponsorship outreach for campus events'
    ],
    cbseCurriculumRef: 'CBSE Marketing & Salesmanship Elective (NSQF Aligned)',
    estimatedRevenue: {
      perProject: '₹2,000 – ₹8,000',
      monthlyPotential: '₹10,000 – ₹30,000',
      pricingModel: '15–20% finder/sales commission on closed local contracts'
    },
    opportunities: ['local_shop_b2b_onboarding_rep', 'illustration_copywriting_studio', 'custom_comic_brand_mascots', 'kirana_whatsapp_menu_wireframe', 'wedding_cafe_30s_reels_retainer', 'exhibition_booth_spatial_mockup'],
    nextSkills: ['negotiation', 'client_handling', 'marketing', 'e_commerce_operations']
  },
  project_management: {
    realWorldDefinition:
      'Breaking complex builds into timed milestones, maintaining shared checklists, tracking vendor lead times, and delivering client orders reliably on schedule.',
    toolStack: ['Trello / Notion Kanban', 'Gantt Milestone Sheets', 'Daily Standup Logs', 'Risk Checklists', 'Delivery Sign-Off Forms'],
    averageHourlyRate: '₹350 – ₹700 / hr',
    projectRateRange: '₹2,000 – ₹7,500 / project',
    monthlyRevenuePotential: '₹9,000 – ₹25,000 / month',
    marketDemandRating: 'High (89/100)',
    monetizationModels: [
      'Managing multi-vendor event or store renovation schedules',
      'Coordinating student web/design delivery sprints',
      'Setting up Notion/Trello task trackers for small teams'
    ],
    cbseCurriculumRef: 'CBSE Work Experience & Project-Based Enterprise Management',
    estimatedRevenue: {
      perProject: '₹2,000 – ₹7,500',
      monthlyPotential: '₹9,000 – ₹25,000',
      pricingModel: 'Fixed project coordination fee or 15% of team milestone budget'
    },
    opportunities: ['rwa_carnival_stall_logistics_hub', 'mobile_micro_app_studio', 'grant_writing_consultancy', 'small_office_lan_backup_setup', 'school_robotics_competition_mentor', 'coaching_app_prototype_audit'],
    nextSkills: ['event_planning', 'supply_chain_sourcing', 'leadership', 'client_handling']
  },
  market_research: {
    realWorldDefinition:
      'Surveying local footfall, auditing neighborhood competitor prices, and validating true customer demand before a shop or startup invests capital.',
    toolStack: ['Google Forms Surveys', 'Footfall Counter Sheets', 'Competitor Pricing Matrix', 'Local Maps Density Audits', 'Summary Slides'],
    averageHourlyRate: '₹300 – ₹600 / hr',
    projectRateRange: '₹1,800 – ₹6,500 / report',
    monthlyRevenuePotential: '₹8,000 – ₹22,000 / month',
    marketDemandRating: 'High (86/100)',
    monetizationModels: [
      'Competitor price & menu gap audit for aspiring local cafes',
      '50-respondent neighborhood demand survey before product launch',
      'Coaching center catchment & student preference report'
    ],
    cbseCurriculumRef: 'CBSE Entrepreneurship (066) — Market Sensing & Opportunity Spotting',
    estimatedRevenue: {
      perProject: '₹1,800 – ₹6,500',
      monthlyPotential: '₹8,000 – ₹22,000',
      pricingModel: 'Fixed field research fee per 50 responses + insight slide deck'
    },
    opportunities: ['grant_writing_consultancy', 'market_research_service', 'local_brand_competitor_price_audit', 'python_data_cleaning_clinic', 'ngo_impact_report_grant_writer', 'local_shop_b2b_onboarding_rep'],
    nextSkills: ['interviewing', 'data_analysis', 'pricing', 'marketing']
  },
  tally_gst_accounting: {
    realWorldDefinition:
      'Recording purchase/sale vouchers accurately, categorizing HSN/GST tax slabs, reconciling bank statements, and preparing neat monthly books for kiranas and clinics.',
    toolStack: ['TallyPrime', 'Zoho Books Free', 'GST Slab Reference Tables', 'Voucher Filing Organizers', 'Bank Reconciliation Sheets'],
    averageHourlyRate: '₹300 – ₹650 / hr',
    projectRateRange: '₹2,000 – ₹6,000 / monthly books',
    monthlyRevenuePotential: '₹10,000 – ₹28,000 / month',
    marketDemandRating: 'Very High (94/100)',
    monetizationModels: [
      'Weekly voucher entry & digital invoice prep for local traders',
      'Backlog expense sheet cleanup before CA filing deadlines',
      'Inventory & credit-ledger digitalization in Tally/Zoho'
    ],
    cbseCurriculumRef: 'CBSE Accountancy (055) & Computerized Accounting (Tally)',
    estimatedRevenue: {
      perProject: '₹2,000 – ₹6,000',
      monthlyPotential: '₹10,000 – ₹28,000',
      pricingModel: 'Monthly part-time bookkeeping retainer per shop (up to 150 invoices)'
    },
    opportunities: ['tally_gst_retail_desk', 'msme_monthly_tally_gst_bookkeeping', 'small_office_lan_backup_setup', 'python_coaching_fee_automator', 'school_canteen_bulk_sourcing_audit', 'rwa_carnival_stall_logistics_hub'],
    nextSkills: ['financial_literacy', 'pricing', 'data_analysis', 'database_management']
  },
  social_media_marketing: {
    realWorldDefinition:
      'Growing organic local Instagram, YouTube Shorts, and WhatsApp Channel reach through geo-tagged reels, consistency calendars, and interactive polls.',
    toolStack: ['Instagram Insights', 'Meta Business Suite', 'Local Geotag Research', 'Canva Carousels', 'Linktree / WhatsApp Deep Links'],
    averageHourlyRate: '₹300 – ₹650 / hr',
    projectRateRange: '₹3,000 – ₹8,500 / month',
    monthlyRevenuePotential: '₹12,000 – ₹32,000 / month',
    marketDemandRating: 'Very High (96/100)',
    monetizationModels: [
      'Monthly social account growth + 8 reels/posts for cafes or salons',
      'Festival flash-sale campaign setup for local fashion stores',
      'Creator engagement & collaboration outreach management'
    ],
    cbseCurriculumRef: 'CBSE Marketing & Digital Promotion Curriculum',
    estimatedRevenue: {
      perProject: '₹3,000 – ₹8,500',
      monthlyPotential: '₹12,000 – ₹32,000',
      pricingModel: 'Monthly retainer covering content calendar, posting & analytics report'
    },
    opportunities: ['reels_short_video_studio', 'wedding_cafe_30s_reels_retainer', 'hobby_club_whatsapp_moderator', 'custom_comic_brand_mascots', 'local_founder_audio_podcast_kit', 'eggless_millet_brownie_club_boxes'],
    nextSkills: ['marketing', 'reels_video_editing', 'copywriting_storytelling', 'pricing']
  },
  e_commerce_operations: {
    realWorldDefinition:
      'Listing SKUs cleanly on WhatsApp Catalog, ONDC/Meesho, or Shopify starter stores with weight-accurate shipping slabs, UPI checkouts, and return tracking.',
    toolStack: ['WhatsApp Business Catalog', 'Shopify Starter / Swiggy Minis', 'Shiprocket Rate Calculator', 'SKU Barcode Sheets', 'UPI QR Checkouts'],
    averageHourlyRate: '₹300 – ₹650 / hr',
    projectRateRange: '₹2,500 – ₹8,000 / store launch',
    monthlyRevenuePotential: '₹10,000 – ₹28,000 / month',
    marketDemandRating: 'Very High (92/100)',
    monetizationModels: [
      '30-SKU WhatsApp/ONDC storefront launch for neighborhood artisans',
      'Packaging & courier rate optimization for home bakers',
      'Monthly catalog updates & festive banner refreshes'
    ],
    cbseCurriculumRef: 'CBSE Retail Operations & E-Commerce Entrepreneurship (NSQF)',
    estimatedRevenue: {
      perProject: '₹2,500 – ₹8,000',
      monthlyPotential: '₹10,000 – ₹28,000',
      pricingModel: 'Storefront setup charge + ₹1,000/mo seasonal catalog update retainer'
    },
    opportunities: ['tally_gst_retail_desk', 'festival_ecommerce_retouch_pack', 'upcycled_fabric_apron_tote_kit', 'tailoring_and_alteration_hub', 'ai_catalog_copy_prompt_studio', 'whatsapp_excel_ledger_sync'],
    nextSkills: ['supply_chain_sourcing', 'photography', 'marketing', 'tally_gst_accounting']
  },
  event_planning: {
    realWorldDefinition:
      'Building minute-by-minute run sheets, sourcing caterers/AV vendors within strict budgets, and coordinating smooth guest registration for fests and launches.',
    toolStack: ['Minute-by-Minute Run Sheets', 'Vendor Comparison Matrix', 'QR Registration Check-In', 'Contingency Rain/Power Plans', 'Expense Reconciliation'],
    averageHourlyRate: '₹300 – ₹650 / hr',
    projectRateRange: '₹3,000 – ₹12,000 / event',
    monthlyRevenuePotential: '₹10,000 – ₹28,000 / month',
    marketDemandRating: 'High (88/100)',
    monetizationModels: [
      'Neighborhood store launch & apartment weekend mela coordination',
      'School workshop series logistics & ticketing management',
      'Birthday / milestone pop-up curation'
    ],
    cbseCurriculumRef: 'CBSE Hospitality & Event Coordination Skill Track',
    estimatedRevenue: {
      perProject: '₹3,000 – ₹12,000',
      monthlyPotential: '₹10,000 – ₹28,000',
      pricingModel: 'Flat event management fee or 15% of coordinated event budget'
    },
    opportunities: ['rwa_carnival_stall_logistics_hub', 'bilingual_community_events_hub', 'campus_event_drone_aftermovie', 'animated_whatsapp_invite_studio', 'exhibition_booth_spatial_mockup', 'bilingual_parent_whatsapp_bulletin'],
    nextSkills: ['project_management', 'negotiation', 'event_emceeing', 'marketing']
  },
  supply_chain_sourcing: {
    realWorldDefinition:
      'Comparing wholesale packaging, raw ingredients, and courier partners across local mandis and B2B suppliers to slash per-unit production cost by 15–30%.',
    toolStack: ['Vendor Quote Comparison Matrix', 'MOQ & Lead-Time Calculators', 'Safety-Stock Formulas', 'Packaging Drop-Test Checklists', 'Courier Rate Slabs'],
    averageHourlyRate: '₹300 – ₹650 / hr',
    projectRateRange: '₹2,000 – ₹7,000 / sourcing audit',
    monthlyRevenuePotential: '₹9,000 – ₹25,000 / month',
    marketDemandRating: 'High (86/100)',
    monetizationModels: [
      'Packaging box & eco-mailer wholesale sourcing for home brands',
      'Raw ingredient vendor consolidation for tiffin/bakery hubs',
      'Inventory reorder threshold setup to prevent stockouts'
    ],
    cbseCurriculumRef: 'CBSE Logistics, Procurement & Retail Supply Chain Basics',
    estimatedRevenue: {
      perProject: '₹2,000 – ₹7,000',
      monthlyPotential: '₹9,000 – ₹25,000',
      pricingModel: 'Fixed sourcing vendor dossier fee (top 5 vetted suppliers + unit quotes)'
    },
    opportunities: ['vendor_bulk_rate_negotiation_agent', 'school_canteen_bulk_sourcing_audit', 'terrazzo_festive_diya_gift_box', 'tally_gst_retail_desk', 'whatsapp_excel_ledger_sync', 'screen_guard_battery_express_bench'],
    nextSkills: ['pricing', 'negotiation', 'e_commerce_operations', 'financial_literacy']
  },
  crowdfunding_pitching: {
    realWorldDefinition:
      'Structuring compelling 10-slide venture decks, reward-tier campaign pages, and transparent seed-budget breakdowns for student competitions and community crowdfunding.',
    toolStack: ['10-Slide Investor Pitch Template', 'Reward Tier Margin Matrix', 'Campaign Script Outline', 'Canva / Pitch Deck Design', '1-Minute Teaser Videos'],
    averageHourlyRate: '₹350 – ₹750 / hr',
    projectRateRange: '₹2,500 – ₹9,000 / pitch & campaign kit',
    monthlyRevenuePotential: '₹10,000 – ₹26,000 / month',
    marketDemandRating: 'High (85/100)',
    monetizationModels: [
      'Pitch deck + unit-economics build for student startup teams',
      'Community crowdfunding campaign setup for local libraries/charities',
      'Demo-day pitch coaching & Q&A preparation'
    ],
    cbseCurriculumRef: 'CBSE Entrepreneurship (066) — Capital Raising & Business Plan Pitching',
    estimatedRevenue: {
      perProject: '₹2,500 – ₹9,000',
      monthlyPotential: '₹10,000 – ₹26,000',
      pricingModel: 'Fixed pitch deck + reward campaign copy fee'
    },
    opportunities: ['csr_school_club_sponsor_deck', 'science_fair_crowdfunding_campaign', 'illustration_copywriting_studio', 'public_speaking_coaching', 'childrens_bilingual_storybook_art', 'school_uniform_upcycled_tote_drive'],
    nextSkills: ['grant_proposal_writing', 'financial_literacy', 'public_speaking', 'copywriting_storytelling']
  }
};
