import type { SkillCategory } from './skills';

export interface ShowcaseSkill {
  id: string;
  name: string;
  category: SkillCategory;
  shortDesc: string;
}

export interface ShowcaseOpportunity {
  id: string;
  title: string;
  category: 'Technology' | 'Service' | 'Product' | 'Community';
  requiredSkills: string[];
  compensationLabel: string;
  compensationValueINR: number;
  summary: string;
  deliverable: string;
}

export interface DemoPreset {
  id: string;
  label: string;
  skillIds: string[];
}

export interface SkillTrackInfo {
  id: SkillCategory;
  label: string;
  headline: string;
  description: string;
  cbseContext: string;
  tools: string[];
  sampleProjects: string[];
  featuredSkillIds: string[];
}

export interface LandingFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SHOWCASE_STATS = {
  totalSkills: 74,
  totalOpportunities: 109,
  totalDomains: 5,
  diagnosticQuestions: 20,
} as const;

export const SHOWCASE_SKILLS: ShowcaseSkill[] = [
  // Technical
  { id: 'coding', name: 'Coding & Web Development', category: 'Technical', shortDesc: 'Responsive web pages and simple automations' },
  { id: 'electronics', name: 'Electronics & Circuits', category: 'Technical', shortDesc: 'Sensors, breadboards, and safe DC prototyping' },
  { id: 'data_analysis', name: 'Data Analysis', category: 'Technical', shortDesc: 'Spreadsheets, charts, and local shop insights' },
  { id: 'app_development', name: 'Mobile App Development', category: 'Technical', shortDesc: 'Lightweight utility and community micro-apps' },
  { id: 'iot_systems', name: 'IoT & Embedded Systems', category: 'Technical', shortDesc: 'Connected ESP32/Arduino monitoring rigs' },
  { id: 'digital_literacy', name: 'Digital Literacy', category: 'Technical', shortDesc: 'Everyday software, safety, and online workflows' },

  // Creative
  { id: 'graphic_design', name: 'Graphic Design', category: 'Creative', shortDesc: 'Posters, brand kits, and clear visual layouts' },
  { id: 'photography', name: 'Photography & Lighting', category: 'Creative', shortDesc: 'Natural-light product and event framing' },
  { id: 'photo_editing', name: 'Photo Editing & Retouching', category: 'Creative', shortDesc: 'Clean catalog cutouts and color balance' },
  { id: 'video_editing', name: 'Video Editing', category: 'Creative', shortDesc: 'Short-form educational and promo reels' },
  { id: 'ui_ux_design', name: 'UI/UX Design', category: 'Creative', shortDesc: 'User flows, wireframes, and readable screens' },
  { id: 'tailoring', name: 'Tailoring & Apparel Craft', category: 'Creative', shortDesc: 'Stitching, alterations, and upcycled goods' },

  // Communication
  { id: 'teaching', name: 'Teaching & Mentoring', category: 'Communication', shortDesc: 'Explaining concepts clearly to peers' },
  { id: 'communication', name: 'Communication & Dialogue', category: 'Communication', shortDesc: 'Active listening and structured updates' },
  { id: 'public_speaking', name: 'Public Speaking', category: 'Communication', shortDesc: 'Confident demos, pitches, and hosting' },

  // Practical
  { id: 'agriculture', name: 'Agriculture & Hydroponics', category: 'Practical', shortDesc: 'Soil care, herbs, and kitchen gardens' },
  { id: 'cooking', name: 'Cooking & Culinary Arts', category: 'Practical', shortDesc: 'Hygienic meal prep and portion planning' },
  { id: 'repair', name: 'Device Repair', category: 'Practical', shortDesc: 'Diagnostics and basic hardware fixes' },

  // Entrepreneurial
  { id: 'financial_literacy', name: 'Financial Literacy', category: 'Entrepreneurial', shortDesc: 'Cost tracking, margins, and budgeting' },
  { id: 'marketing', name: 'Marketing & Outreach', category: 'Entrepreneurial', shortDesc: 'Local discovery and clear offers' },
  { id: 'pricing', name: 'Pricing & Unit Economics', category: 'Entrepreneurial', shortDesc: 'Break-even math and fair service quotes' },
  { id: 'problem_solving', name: 'Problem Solving', category: 'Entrepreneurial', shortDesc: 'Breaking local problems into testable steps' },
];

export const SHOWCASE_OPPORTUNITIES: ShowcaseOpportunity[] = [
  {
    id: 'coding_and_design_experience_studio',
    title: 'Digital UI/UX & Web Experience Studio',
    category: 'Technology',
    requiredSkills: ['coding', 'graphic_design'],
    compensationLabel: '₹3,000 – ₹10,000 / project',
    compensationValueINR: 10000,
    summary: 'Build clean, mobile-first web pages and digital catalogs for nearby shops, clinics, and school clubs.',
    deliverable: 'Responsive catalog page with WhatsApp inquiry link',
  },
  {
    id: 'product_photography_service',
    title: 'Product Photography & Digital Catalog Service',
    category: 'Service',
    requiredSkills: ['photography', 'photo_editing'],
    compensationLabel: '₹800 – ₹4,500 / shoot',
    compensationValueINR: 4500,
    summary: 'Shoot crisp daylight product photos for home bakers, artisans, and local sellers listing on WhatsApp or catalogs.',
    deliverable: '5 calibrated photos + 2 ready-to-share story tiles',
  },
  {
    id: 'smart_agritech_iot',
    title: 'Smart AgriTech & Environmental IoT Solutions',
    category: 'Technology',
    requiredSkills: ['electronics', 'agriculture'],
    compensationLabel: '₹3,500 – ₹11,000 / installation',
    compensationValueINR: 11000,
    summary: 'Assemble capacitive soil-moisture kits and automated drip watering for school gardens and rooftop growers.',
    deliverable: 'Enclosed sensor hub + 5V drip pump demo rig',
  },
  {
    id: 'school_tech_maintenance',
    title: 'Campus Tech Infrastructure & Maintenance Desk',
    category: 'Service',
    requiredSkills: ['coding', 'electronics'],
    compensationLabel: '₹1,500 – ₹7,000 / campus contract',
    compensationValueINR: 7000,
    summary: 'Help schools keep lab software updated, organize cables, and log routine hardware checks safely.',
    deliverable: 'Device health checklist and monthly lab audit log',
  },
  {
    id: 'local_business_analytics',
    title: 'Local Retail Inventory & Footfall Analytics',
    category: 'Service',
    requiredSkills: ['data_analysis', 'problem_solving'],
    compensationLabel: '₹2,500 – ₹7,500 / dashboard audit',
    compensationValueINR: 7500,
    summary: 'Turn daily register numbers into clear spreadsheet trackers showing fast-moving stock and peak hours.',
    deliverable: 'Simple inventory sheet with weekly reorder alerts',
  },
  {
    id: 'mobile_micro_app_studio',
    title: 'Custom Mobile Micro-App Studio',
    category: 'Technology',
    requiredSkills: ['app_development', 'ui_ux_design'],
    compensationLabel: '₹4,500 – ₹15,000 / micro-app',
    compensationValueINR: 15000,
    summary: 'Design focused single-purpose tools like attendance trackers, club schedules, or appointment queues.',
    deliverable: 'Clickable prototype and tested mobile web app',
  },
  {
    id: 'freelance_content_creation',
    title: 'Social Media Content & Video Editing Pack',
    category: 'Service',
    requiredSkills: ['video_editing', 'marketing'],
    compensationLabel: '₹3,000 – ₹8,500 / monthly pack',
    compensationValueINR: 8500,
    summary: 'Produce short, clean explainer reels and event highlights for coaching centers, NGOs, and local brands.',
    deliverable: 'Monthly batch of edited short videos + posting plan',
  },
  {
    id: 'peer_tutoring_network',
    title: 'Peer-to-Peer Academic & Skill Tutoring',
    category: 'Service',
    requiredSkills: ['teaching', 'communication'],
    compensationLabel: '₹1,200 – ₹2,500 / student mo',
    compensationValueINR: 2500,
    summary: 'Run structured homework help or beginner digital workshops for younger students with clear lesson sheets.',
    deliverable: 'Weekly lesson guide and learner progress summary',
  },
  {
    id: 'electronics_repair_bench',
    title: 'Community Device Diagnostic & Repair Bench',
    category: 'Service',
    requiredSkills: ['electronics', 'repair'],
    compensationLabel: '₹300 – ₹1,800 / repair',
    compensationValueINR: 1800,
    summary: 'Troubleshoot loose cables, chargers, desk lamps, and basic household electronics safely under supervision.',
    deliverable: 'Diagnostic checklist and safe repair log',
  },
  {
    id: 'healthy_tiffin_culinary',
    title: 'Nutritious Student Tiffin & Meal Prep Venture',
    category: 'Product',
    requiredSkills: ['cooking', 'financial_literacy'],
    compensationLabel: '₹1,800 – ₹2,800 / monthly subscriber',
    compensationValueINR: 2800,
    summary: 'Prepare hygienic roasted snack boxes or light mini-tiffins with transparent ingredient cost tracking.',
    deliverable: 'Weekly menu card with cost-per-box breakdown',
  },
  {
    id: 'pricing_and_cost_consultancy',
    title: 'Venture Unit Economics & Pricing Advisory',
    category: 'Service',
    requiredSkills: ['pricing', 'financial_literacy'],
    compensationLabel: '₹1,800 – ₹6,000 / audit',
    compensationValueINR: 6000,
    summary: 'Help student clubs and neighborhood makers calculate break-even quantities, material costs, and fair pricing.',
    deliverable: 'One-page margin and break-even calculator sheet',
  },
  {
    id: 'podcast_media_agency',
    title: 'Educational Podcast & Audio Hub',
    category: 'Service',
    requiredSkills: ['public_speaking', 'video_editing'],
    compensationLabel: '₹1,500 – ₹6,500 / 4-episode pack',
    compensationValueINR: 6500,
    summary: 'Record and edit school interviews, science explainers, and community stories into crisp audio episodes.',
    deliverable: '4 edited episodes with show notes and cover art',
  },
];

export const DEMO_PRESETS: DemoPreset[] = [
  {
    id: 'web_builder',
    label: 'Web & Design',
    skillIds: ['coding', 'graphic_design', 'ui_ux_design'],
  },
  {
    id: 'agritech_maker',
    label: 'STEM & AgriTech',
    skillIds: ['electronics', 'agriculture', 'repair'],
  },
  {
    id: 'creator_tutor',
    label: 'Media & Teaching',
    skillIds: ['teaching', 'communication', 'video_editing'],
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01.',
    title: 'Discover & Assess',
    description:
      'Students begin with a 20-question interest diagnostic, then complete adaptive quizzes and practical rubric tasks across chosen skills.',
    detail: 'Objective checks · Practical rubrics · Verified level badges',
  },
  {
    number: '02.',
    title: 'Match Real Pathways',
    description:
      'Verified skill combinations are scored automatically against 109 INR-benchmarked projects, freelance services, and campus ventures.',
    detail: 'Live skill-gap view · Transparent INR ranges · Next-skill guidance',
  },
  {
    number: '03.',
    title: 'Model, Build & Prove',
    description:
      'Students turn top matches into step-by-step roadmaps, unit-economics sheets, and printable PDF skill certificates for portfolios.',
    detail: 'Break-even planning · Peer arena ranks · A4 printable reports',
  },
] as const;

export const PLATFORM_TOOLS = [
  {
    id: 'diagnostic',
    title: '20-Question Interest Diagnostic',
    description:
      'Maps natural strengths across five practical domains to recommend starter skills without guesswork or long surveys.',
    meta: 'Adaptive onboarding · Instant starter profile',
    span: 'lg:col-span-2',
  },
  {
    id: 'assessments',
    title: 'Multi-Mode Assessments',
    description:
      'Combines server-graded quizzes with real-world task templates and structured rubric criteria for authentic verification.',
    meta: '74 skill profiles · Rubric scoring',
    span: 'lg:col-span-1',
  },
  {
    id: 'explorer',
    title: 'INR Opportunity Explorer',
    description:
      'Filters 109 local and digital pathways by exact skill match, earning range, startup effort, and concrete first deliverable.',
    meta: 'Local market data · Filter by match',
    span: 'lg:col-span-1',
  },
  {
    id: 'business',
    title: 'Micro-Venture Business Builder',
    description:
      'Guides students through target audience discovery, material cost lists, pricing sensitivity, and simple break-even math.',
    meta: 'Unit economics · Printable venture plan',
    span: 'lg:col-span-2',
  },
] as const;

export const SKILL_TRACKS: SkillTrackInfo[] = [
  {
    id: 'Technical',
    label: 'Technical',
    headline: 'Build websites, hardware rigs, and clear data tools',
    description:
      'Equips students to move past textbook syntax into responsive sites, microcontroller kits, spreadsheets, and campus tech support.',
    cbseContext: 'Aligns with Computer Applications, Information Technology, and ATL STEM tinkering modules.',
    tools: ['HTML / CSS / JS', 'Python & Spreadsheets', 'Arduino / ESP32', 'Git basics'],
    sampleProjects: ['Local shop digital catalog', 'Automated school garden watering rig', 'Inventory tracker sheet'],
    featuredSkillIds: ['coding', 'electronics', 'data_analysis'],
  },
  {
    id: 'Creative',
    label: 'Creative',
    headline: 'Communicate ideas through crisp design, photo, and video',
    description:
      'Covers layout systems, daylight product photography, short-form video editing, UI wireframing, and handmade textile craft.',
    cbseContext: 'Supports Art Integration, Mass Media Studies, Design Thinking, and Fashion Studies.',
    tools: ['Figma & wireframes', 'Canva & layout grids', 'Smartphone lighting', 'Video timelines'],
    sampleProjects: ['Home-baker catalog shoot', 'School event reel pack', 'App wireframe showcase'],
    featuredSkillIds: ['graphic_design', 'photography', 'video_editing'],
  },
  {
    id: 'Communication',
    label: 'Communication',
    headline: 'Teach peers, interview clearly, and present real work',
    description:
      'Develops structured writing, active listening, client discovery, negotiation basics, and confident public speaking.',
    cbseContext: 'Builds speaking and listening assessments, debate readiness, and collaborative project defense.',
    tools: ['Lesson outlines', 'Interview question cards', 'Slide structure', 'Audio recording'],
    sampleProjects: ['Peer tutoring study circle', 'School interview podcast', 'Project pitch deck'],
    featuredSkillIds: ['teaching', 'communication', 'public_speaking'],
  },
  {
    id: 'Practical',
    label: 'Practical',
    headline: 'Apply hands-on craft in food, repair, and sustainability',
    description:
      'Values vocational fluency—soil science, urban hydroponics, hygienic meal prep, safe DC repairs, and everyday fabrication.',
    cbseContext: 'Maps directly to Vocational Education, Home Science, and eco-club sustainability drives.',
    tools: ['Soil & pH checklists', 'Multimeters & DC rigs', 'Portion scales', 'Safety SOP sheets'],
    sampleProjects: ['Terrace herb & microgreen tray', 'Device diagnostic desk', 'Healthy staffroom snack box'],
    featuredSkillIds: ['agriculture', 'cooking', 'repair'],
  },
  {
    id: 'Entrepreneurial',
    label: 'Entrepreneurial',
    headline: 'Price fairly, solve real problems, and plan unit economics',
    description:
      'Teaches students how to estimate startup costs, validate local demand, avoid underpricing, and manage small team projects.',
    cbseContext: 'Complements Entrepreneurship, Business Studies, and Financial Literacy curriculum objectives.',
    tools: ['Break-even spreadsheets', 'Cost breakdown cards', 'Offer one-pagers', 'Feedback logs'],
    sampleProjects: ['Club fundraiser margin plan', 'Neighborhood service quote sheet', 'Customer discovery log'],
    featuredSkillIds: ['financial_literacy', 'pricing', 'marketing'],
  },
];

export const OUTCOME_METRICS = [
  { value: '74', label: 'Curated Skills', context: 'Across 5 practical tracks' },
  { value: '109', label: 'INR Pathways', context: 'Real project & service benchmarks' },
  { value: '20', label: 'Diagnostic Questions', context: 'Instant starter profile mapping' },
  { value: '100%', label: 'School Isolated', context: 'Role-scoped workspace per campus' },
] as const;

export const LANDING_FAQS: LandingFaqItem[] = [
  {
    id: 'student-id',
    question: 'How does the Student ID login work?',
    answer:
      'When a student joins once using their school Join Code, Kaushal Setu generates a unique ID formatted as SCHOOL-NAME-ROLLNO-XX (with two unique letters to avoid duplicates) alongside their 6-digit PIN. On future visits, students sign in directly with that ID and PIN—no school code or personal email required.',
  },
  {
    id: 'privacy',
    question: 'Do students need to share personal email addresses or phone numbers?',
    answer:
      'No. Student accounts use their school-issued code, first name, last initial, class, and roll number. Leaderboards display only first name, last initial, and class, and each school’s data stays strictly isolated from other schools.',
  },
  {
    id: 'bulk-onboarding',
    question: 'Can a principal or teacher onboard an entire class at once?',
    answer:
      'Yes. Principals can manage their own school roster, pause or open enrollment anytime, share class Join Codes or Teacher Invite Codes, and bulk-register students with generated IDs and printable access details—all restricted strictly to their own campus.',
  },
  {
    id: 'cbse-alignment',
    question: 'How does Kaushal Setu align with CBSE and NEP skill goals?',
    answer:
      'Skill tracks reflect practical competency expectations across Computer Applications, Vocational Education, Entrepreneurship, Art Integration, and ATL/STEM tinkering. Assessments combine knowledge checks with applied task rubrics and printable A4 competency reports.',
  },
  {
    id: 'earnings-meaning',
    question: 'Are the INR figures on opportunities guaranteed earnings?',
    answer:
      'No. The INR ranges are realistic local-market benchmarks showing what similar student-scale projects, catalogs, tutoring, or micro-ventures typically quote in India. They help students practice honest pricing, cost tracking, and break-even planning.',
  },
  {
    id: 'onboard-school',
    question: 'How can a new school get started on Kaushal Setu?',
    answer:
      'Reach out with your school name, city, board, and approximate student count using the support email below. Once your school workspace is activated, the principal receives full access to invite teachers, open enrollment, and track student progress.',
  },
];
