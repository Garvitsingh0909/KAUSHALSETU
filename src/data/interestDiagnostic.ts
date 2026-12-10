import { Skill, SkillCategory } from './skills';

export type InterestQuestionType = 'scenario' | 'rating';

export interface InterestScenarioOption {
  id: 'a' | 'b' | 'c' | 'd';
  label: string;
  weights: Partial<Record<SkillCategory, number>>;
  skillIds: string[];
}

export interface InterestQuestion {
  id: string;
  number: number;
  type: InterestQuestionType;
  primaryDomain: SkillCategory;
  prompt: string;
  context?: string;
  options?: InterestScenarioOption[];
  ratingSkillIds?: string[];
}

export interface InterestDiagnosticResult {
  completedAt: string;
  domainPercentages: Record<SkillCategory, number>;
  topDomains: SkillCategory[];
  summaryLabel: string;
  generatedInterests: string;
  recommendedSkillIds: string[];
  starterProficiencies: Record<string, 'Beginner' | 'Developing'>;
}

export const RATING_LABELS: { value: number; title: string; hint: string }[] = [
  { value: 1, title: '1', hint: 'Not for me' },
  { value: 2, title: '2', hint: 'Slightly' },
  { value: 3, title: '3', hint: 'Neutral' },
  { value: 4, title: '4', hint: 'Enjoy this' },
  { value: 5, title: '5', hint: 'Love doing this' },
];

export const ALL_SKILL_DOMAINS: SkillCategory[] = [
  'Technical',
  'Creative',
  'Communication',
  'Practical',
  'Entrepreneurial',
];

const DOMAIN_INTEREST_LABELS: Record<SkillCategory, string> = {
  Technical: 'Technology & Systems',
  Creative: 'Visual Design & Media',
  Communication: 'Communication & Teaching',
  Practical: 'Hands-On Craft & Engineering',
  Entrepreneurial: 'Ventures & Business Strategy',
};

const DOMAIN_ARCHETYPE_NAMES: Record<SkillCategory, string> = {
  Technical: 'Tech Builder',
  Creative: 'Creative Maker',
  Communication: 'Communicator',
  Practical: 'Hands-On Solver',
  Entrepreneurial: 'Venture Strategist',
};

const DOMAIN_FALLBACK_SKILLS: Record<SkillCategory, string[]> = {
  Technical: ['coding', 'electronics', 'data_analysis', 'robotics', 'python_programming', 'prompt_engineering'],
  Creative: ['graphic_design', 'ui_ux_design', 'video_editing', 'photography', 'canva_brand_design', 'content_creation'],
  Communication: ['communication', 'public_speaking', 'writing', 'teaching', 'client_handling', 'negotiation'],
  Practical: ['repair', 'electrical_work', 'mobile_repair', 'solar_maintenance', 'cooking', 'agriculture'],
  Entrepreneurial: ['problem_solving', 'financial_literacy', 'marketing', 'pricing', 'project_management', 'sales'],
};

export const INTEREST_QUESTIONS: InterestQuestion[] = [
  {
    id: 'q01',
    number: 1,
    type: 'scenario',
    primaryDomain: 'Technical',
    prompt: 'Your school announces a Science & Innovation Fair next month. Which team role do you naturally volunteer for first?',
    context: 'Real-world team scenario',
    options: [
      {
        id: 'a',
        label: 'Program a sensor circuit or interactive web demo that powers the exhibit',
        weights: { Technical: 4, Practical: 1 },
        skillIds: ['coding', 'electronics', 'iot_systems'],
      },
      {
        id: 'b',
        label: 'Design the exhibition posters, visual storyboard, and display showcase',
        weights: { Creative: 4, Communication: 1 },
        skillIds: ['graphic_design', 'canva_brand_design', 'illustration'],
      },
      {
        id: 'c',
        label: 'Present the live pitch to judges and explain how the exhibit helps visitors',
        weights: { Communication: 4, Entrepreneurial: 1 },
        skillIds: ['public_speaking', 'communication', 'teaching'],
      },
      {
        id: 'd',
        label: 'Manage the project schedule, budget materials, and organize team tasks',
        weights: { Entrepreneurial: 4, Practical: 1 },
        skillIds: ['project_management', 'leadership', 'pricing'],
      },
    ],
  },
  {
    id: 'q02',
    number: 2,
    type: 'rating',
    primaryDomain: 'Creative',
    prompt: 'How much do you enjoy designing logos, digital posters, or visual layouts that catch people’s attention?',
    context: 'Preference rating',
    ratingSkillIds: ['graphic_design', 'canva_brand_design', 'ui_ux_design'],
  },
  {
    id: 'q03',
    number: 3,
    type: 'scenario',
    primaryDomain: 'Practical',
    prompt: 'A ceiling fan or desk lamp at home suddenly stops working cleanly. What is your first instinct?',
    context: 'Everyday problem scenario',
    options: [
      {
        id: 'a',
        label: 'Safely inspect loose wires, switches, or parts to figure out how to repair it',
        weights: { Practical: 4, Technical: 1 },
        skillIds: ['repair', 'electrical_work'],
      },
      {
        id: 'b',
        label: 'Look up circuit diagrams or sensor upgrade ideas to see how it operates',
        weights: { Technical: 4, Practical: 1 },
        skillIds: ['electronics', 'digital_literacy'],
      },
      {
        id: 'c',
        label: 'Compare repair cost versus buying a better energy-saving replacement',
        weights: { Entrepreneurial: 4 },
        skillIds: ['financial_literacy', 'pricing', 'problem_solving'],
      },
      {
        id: 'd',
        label: 'Call the technician and clearly explain the exact symptoms and timeline',
        weights: { Communication: 4 },
        skillIds: ['communication', 'client_handling'],
      },
    ],
  },
  {
    id: 'q04',
    number: 4,
    type: 'rating',
    primaryDomain: 'Technical',
    prompt: 'How excited are you to write code, automate repetitive digital work, or build useful websites and apps?',
    context: 'Preference rating',
    ratingSkillIds: ['coding', 'app_development', 'python_programming'],
  },
  {
    id: 'q05',
    number: 5,
    type: 'scenario',
    primaryDomain: 'Entrepreneurial',
    prompt: 'Your class wants to raise ₹10,000 for a school trip over two weekends. Which idea excites you most?',
    context: 'Student initiative scenario',
    options: [
      {
        id: 'a',
        label: 'Plan product pricing, bundle deals, and track daily profit margins',
        weights: { Entrepreneurial: 4, Technical: 1 },
        skillIds: ['pricing', 'financial_literacy', 'sales'],
      },
      {
        id: 'b',
        label: 'Set up a freshly baked snack or craft stall and manage preparation',
        weights: { Practical: 4, Entrepreneurial: 1 },
        skillIds: ['baking_culinary', 'cooking', 'food_processing'],
      },
      {
        id: 'c',
        label: 'Shoot promo reels, design flyers, and build buzz across student groups',
        weights: { Creative: 3, Entrepreneurial: 2 },
        skillIds: ['reels_video_editing', 'social_media_marketing', 'content_creation'],
      },
      {
        id: 'd',
        label: 'Build a simple online pre-order form and track orders on a spreadsheet',
        weights: { Technical: 3, Entrepreneurial: 2 },
        skillIds: ['digital_literacy', 'data_analysis', 'coding'],
      },
    ],
  },
  {
    id: 'q06',
    number: 6,
    type: 'rating',
    primaryDomain: 'Communication',
    prompt: 'How comfortable and energized do you feel explaining a tough concept clearly to classmates or younger students?',
    context: 'Preference rating',
    ratingSkillIds: ['teaching', 'public_speaking', 'communication'],
  },
  {
    id: 'q07',
    number: 7,
    type: 'scenario',
    primaryDomain: 'Creative',
    prompt: 'A neighborhood sports club asks you to help promote their weekend tournament. What would you offer to handle?',
    context: 'Community scenario',
    options: [
      {
        id: 'a',
        label: 'Capture action photos and edit highlight videos for players and parents',
        weights: { Creative: 4 },
        skillIds: ['photography', 'video_editing', 'photo_editing'],
      },
      {
        id: 'b',
        label: 'Handle match announcements, live commentary, and sponsor thank-you notes',
        weights: { Communication: 4 },
        skillIds: ['event_emceeing', 'public_speaking', 'writing'],
      },
      {
        id: 'c',
        label: 'Design team registration workflows and live digital scoreboards',
        weights: { Technical: 4 },
        skillIds: ['coding', 'data_analysis', 'automation_tools'],
      },
      {
        id: 'd',
        label: 'Coordinate booth rentals, local shop sponsorships, and event logistics',
        weights: { Entrepreneurial: 4 },
        skillIds: ['event_planning', 'marketing', 'negotiation'],
      },
    ],
  },
  {
    id: 'q08',
    number: 8,
    type: 'rating',
    primaryDomain: 'Practical',
    prompt: 'How much do you enjoy working directly with tools, wiring, hardware repairs, or hands-on making rather than sitting at a screen?',
    context: 'Preference rating',
    ratingSkillIds: ['repair', 'electrical_work', 'woodworking'],
  },
  {
    id: 'q09',
    number: 9,
    type: 'scenario',
    primaryDomain: 'Communication',
    prompt: 'Two classmates disagree strongly on how to finish a shared group assignment before Friday. What do you do?',
    context: 'Collaboration scenario',
    options: [
      {
        id: 'a',
        label: 'Listen to both sides, mediate calmly, and align everyone around shared goals',
        weights: { Communication: 4, Entrepreneurial: 1 },
        skillIds: ['communication', 'negotiation', 'leadership'],
      },
      {
        id: 'b',
        label: 'Break the work into a clear checklist with owners and realistic deadlines',
        weights: { Entrepreneurial: 4 },
        skillIds: ['project_management', 'problem_solving'],
      },
      {
        id: 'c',
        label: 'Volunteer to build the technical prototype while others finish the report',
        weights: { Technical: 4 },
        skillIds: ['coding', 'digital_literacy'],
      },
      {
        id: 'd',
        label: 'Combine both ideas visually into a clean presentation deck everyone likes',
        weights: { Creative: 4 },
        skillIds: ['ui_ux_design', 'graphic_design'],
      },
    ],
  },
  {
    id: 'q10',
    number: 10,
    type: 'rating',
    primaryDomain: 'Entrepreneurial',
    prompt: 'How interested are you in learning how small businesses price services, find customers, and earn monthly profit?',
    context: 'Preference rating',
    ratingSkillIds: ['financial_literacy', 'pricing', 'marketing'],
  },
  {
    id: 'q11',
    number: 11,
    type: 'scenario',
    primaryDomain: 'Technical',
    prompt: 'You receive an Arduino microcontroller kit or robotics starter box as a gift. What happens over the weekend?',
    context: 'Discovery scenario',
    options: [
      {
        id: 'a',
        label: 'Wire up sensors, test motors, and build a working automatic plant monitor or rover',
        weights: { Technical: 4, Practical: 1 },
        skillIds: ['robotics', 'electronics', 'iot_systems'],
      },
      {
        id: 'b',
        label: 'Film a neat unboxing and step-by-step build video to share with friends',
        weights: { Creative: 3, Communication: 2 },
        skillIds: ['video_editing', 'content_creation', 'photography'],
      },
      {
        id: 'c',
        label: 'Invite younger cousins or classmates over to learn how the parts fit together',
        weights: { Communication: 4 },
        skillIds: ['teaching', 'communication'],
      },
      {
        id: 'd',
        label: 'Figure out if local workshops or schools would buy assembled STEM demo kits',
        weights: { Entrepreneurial: 4 },
        skillIds: ['market_research', 'pricing', 'sales'],
      },
    ],
  },
  {
    id: 'q12',
    number: 12,
    type: 'rating',
    primaryDomain: 'Creative',
    prompt: 'How much do you enjoy shooting photos or editing short videos, reels, or audio podcasts?',
    context: 'Preference rating',
    ratingSkillIds: ['video_editing', 'photography', 'reels_video_editing'],
  },
  {
    id: 'q13',
    number: 13,
    type: 'scenario',
    primaryDomain: 'Practical',
    prompt: 'Your school wants to make the campus greener and cut wasted electricity. Which project would you lead?',
    context: 'Campus sustainability scenario',
    options: [
      {
        id: 'a',
        label: 'Build an herb/vegetable garden or maintain solar panels and energy meters',
        weights: { Practical: 4 },
        skillIds: ['gardening_landscaping', 'solar_maintenance', 'agriculture'],
      },
      {
        id: 'b',
        label: 'Log weekly electricity meter readings in spreadsheets to spot high-waste rooms',
        weights: { Technical: 4 },
        skillIds: ['data_analysis', 'iot_systems'],
      },
      {
        id: 'c',
        label: 'Write weekly eco-bulletins and lead student assemblies on habit change',
        weights: { Communication: 4 },
        skillIds: ['writing', 'public_speaking', 'community_management'],
      },
      {
        id: 'd',
        label: 'Design visual signboards and reminder posters placed near every switchboard',
        weights: { Creative: 4 },
        skillIds: ['graphic_design', 'illustration'],
      },
    ],
  },
  {
    id: 'q14',
    number: 14,
    type: 'rating',
    primaryDomain: 'Technical',
    prompt: 'How curious are you about exploring datasets, spreadsheets, or AI prompt workflows to solve messy problems faster?',
    context: 'Preference rating',
    ratingSkillIds: ['data_analysis', 'prompt_engineering', 'automation_tools'],
  },
  {
    id: 'q15',
    number: 15,
    type: 'scenario',
    primaryDomain: 'Entrepreneurial',
    prompt: 'A local bakery near your school makes delicious bread, but very few students know their afternoon menu. What do you suggest?',
    context: 'Local business scenario',
    options: [
      {
        id: 'a',
        label: 'Create an after-school combo offer, test pricing, and track repeat buyers',
        weights: { Entrepreneurial: 4 },
        skillIds: ['marketing', 'pricing', 'sales'],
      },
      {
        id: 'b',
        label: 'Redesign their menu board, shoot mouth-watering photos, and style their packaging',
        weights: { Creative: 4 },
        skillIds: ['photography', 'canva_brand_design', 'graphic_design'],
      },
      {
        id: 'c',
        label: 'Build a lightweight WhatsApp catalog or QR menu page for fast student orders',
        weights: { Technical: 4 },
        skillIds: ['coding', 'digital_literacy', 'ui_ux_design'],
      },
      {
        id: 'd',
        label: 'Help bake new snack varieties and improve kitchen display organization',
        weights: { Practical: 4 },
        skillIds: ['baking_culinary', 'cooking'],
      },
    ],
  },
  {
    id: 'q16',
    number: 16,
    type: 'rating',
    primaryDomain: 'Communication',
    prompt: 'How much do you enjoy writing clear articles, stories, scripts, or translating ideas cleanly between languages?',
    context: 'Preference rating',
    ratingSkillIds: ['writing', 'copywriting_storytelling', 'bilingual_translation'],
  },
  {
    id: 'q17',
    number: 17,
    type: 'scenario',
    primaryDomain: 'Creative',
    prompt: 'You are asked to redesign an app screen that students find confusing to use. What part do you enjoy most?',
    context: 'Product improvement scenario',
    options: [
      {
        id: 'a',
        label: 'Sketch cleaner layouts, typography, and intuitive user flows so it feels effortless',
        weights: { Creative: 4, Technical: 1 },
        skillIds: ['ui_ux_design', 'ui_ux_wireframing', 'graphic_design'],
      },
      {
        id: 'b',
        label: 'Interview five classmates, watch where they get stuck, and summarize feedback',
        weights: { Communication: 3, Entrepreneurial: 2 },
        skillIds: ['interviewing', 'market_research', 'communication'],
      },
      {
        id: 'c',
        label: 'Code the interactive prototype in the browser and fix slow bugs',
        weights: { Technical: 4 },
        skillIds: ['coding', 'app_development'],
      },
      {
        id: 'd',
        label: 'Decide which features matter most for launch and prioritize the rollout plan',
        weights: { Entrepreneurial: 4 },
        skillIds: ['project_management', 'problem_solving'],
      },
    ],
  },
  {
    id: 'q18',
    number: 18,
    type: 'rating',
    primaryDomain: 'Practical',
    prompt: 'How satisfying do you find cooking, baking, tailoring, crafting, or growing plants where you see a tangible result in your hands?',
    context: 'Preference rating',
    ratingSkillIds: ['cooking', 'tailoring', 'terrazzo_resin_craft'],
  },
  {
    id: 'q19',
    number: 19,
    type: 'scenario',
    primaryDomain: 'Communication',
    prompt: 'A classmate has a brilliant project idea but feels nervous explaining it to teachers and parents. How do you help?',
    context: 'Mentoring & presentation scenario',
    options: [
      {
        id: 'a',
        label: 'Coach them on vocal delivery, storytelling structure, and Q&A practice',
        weights: { Communication: 4 },
        skillIds: ['public_speaking', 'spoken_english_voice', 'teaching'],
      },
      {
        id: 'b',
        label: 'Turn their notes into crisp pitch slides and clear visual diagrams',
        weights: { Creative: 4 },
        skillIds: ['canva_brand_design', 'graphic_design'],
      },
      {
        id: 'c',
        label: 'Help calculate the startup cost, break-even target, and practical execution plan',
        weights: { Entrepreneurial: 4 },
        skillIds: ['financial_literacy', 'crowdfunding_pitching', 'pricing'],
      },
      {
        id: 'd',
        label: 'Build a quick working demo or proof-of-concept to back up their claim',
        weights: { Technical: 4 },
        skillIds: ['coding', 'electronics'],
      },
    ],
  },
  {
    id: 'q20',
    number: 20,
    type: 'rating',
    primaryDomain: 'Entrepreneurial',
    prompt: 'How comfortable are you stepping up to lead a team, coordinate deadlines, and make practical trade-offs under pressure?',
    context: 'Preference rating',
    ratingSkillIds: ['leadership', 'project_management', 'problem_solving'],
  },
  {
    id: 'q21',
    number: 21,
    type: 'scenario',
    primaryDomain: 'Practical',
    prompt: 'During a community repair drive, neighbors bring broken chargers, torn backpacks, and scratched wooden stools. Which station do you pick?',
    context: 'Community workshop scenario',
    options: [
      {
        id: 'a',
        label: 'The hardware & smartphone diagnostics bench—testing cables, batteries, and parts',
        weights: { Practical: 4, Technical: 1 },
        skillIds: ['mobile_repair', 'repair', 'electrical_work'],
      },
      {
        id: 'b',
        label: 'The sewing, upcycling, and woodwork station—restoring bags and furniture by hand',
        weights: { Practical: 4, Creative: 1 },
        skillIds: ['sewing_textile_upcycling', 'tailoring', 'woodworking'],
      },
      {
        id: 'c',
        label: 'The intake desk—welcoming neighbors, logging items, and setting fair pickup times',
        weights: { Communication: 4 },
        skillIds: ['client_handling', 'communication'],
      },
      {
        id: 'd',
        label: 'The spare-parts & operations counter—tracking inventory and repair turnaround speed',
        weights: { Entrepreneurial: 4 },
        skillIds: ['supply_chain_sourcing', 'project_management'],
      },
    ],
  },
  {
    id: 'q22',
    number: 22,
    type: 'rating',
    primaryDomain: 'Technical',
    prompt: 'How excited are you to explore cybersecurity, computer networking, robotics, or drone technology?',
    context: 'Preference rating',
    ratingSkillIds: ['cybersecurity', 'network_troubleshooting', 'drone_operation'],
  },
  {
    id: 'q23',
    number: 23,
    type: 'scenario',
    primaryDomain: 'Entrepreneurial',
    prompt: 'You notice students spend too much time searching for reliable past exam notes and practice kits. What is your move?',
    context: 'Opportunity spotting scenario',
    options: [
      {
        id: 'a',
        label: 'Survey 20 students to see what they would actually pay for, then launch a small pilot',
        weights: { Entrepreneurial: 4 },
        skillIds: ['market_research', 'sales', 'e_commerce_operations'],
      },
      {
        id: 'b',
        label: 'Organize clean study guides and run weekend peer-tutoring sessions',
        weights: { Communication: 4 },
        skillIds: ['teaching', 'writing', 'community_management'],
      },
      {
        id: 'c',
        label: 'Create an illustrated workbook series with easy-to-remember visual charts',
        weights: { Creative: 4 },
        skillIds: ['illustration', 'graphic_design'],
      },
      {
        id: 'd',
        label: 'Code a searchable flashcard quiz site so students can test themselves on mobile',
        weights: { Technical: 4 },
        skillIds: ['coding', 'app_development'],
      },
    ],
  },
  {
    id: 'q24',
    number: 24,
    type: 'rating',
    primaryDomain: 'Creative',
    prompt: 'How much do you enjoy 3D modeling, motion animation, sketching illustrations, or spatial room design?',
    context: 'Preference rating',
    ratingSkillIds: ['3d_modeling', 'animation_motion_graphics', 'illustration'],
  },
  {
    id: 'q25',
    number: 25,
    type: 'scenario',
    primaryDomain: 'Technical',
    prompt: 'You have 4 free hours on Saturday to learn one practical skill from scratch using free guides. Which one grabs you first?',
    context: 'Self-learning scenario',
    options: [
      {
        id: 'a',
        label: 'Writing a Python script or building a small AI-assisted study productivity tool',
        weights: { Technical: 4 },
        skillIds: ['python_programming', 'prompt_engineering', 'coding'],
      },
      {
        id: 'b',
        label: 'Learning clean photo retouching, motion graphics, or brand design in Canva/Figma',
        weights: { Creative: 4 },
        skillIds: ['photo_editing', 'canva_brand_design', 'ui_ux_design'],
      },
      {
        id: 'c',
        label: 'Practicing confident client negotiation, storytelling, or spoken presentation skills',
        weights: { Communication: 4 },
        skillIds: ['negotiation', 'spoken_english_voice', 'communication'],
      },
      {
        id: 'd',
        label: 'Learning solar panel wiring, smartphone screen replacement, or gourmet baking basics',
        weights: { Practical: 4 },
        skillIds: ['solar_maintenance', 'mobile_repair', 'baking_culinary'],
      },
    ],
  },
  {
    id: 'q26',
    number: 26,
    type: 'rating',
    primaryDomain: 'Communication',
    prompt: 'How confident and curious do you feel talking with shopkeepers, customers, or mentors to understand what they genuinely need?',
    context: 'Preference rating',
    ratingSkillIds: ['client_handling', 'interviewing', 'negotiation'],
  },
  {
    id: 'q27',
    number: 27,
    type: 'scenario',
    primaryDomain: 'Creative',
    prompt: 'When you watch an educational video or browse a website, what do you notice right away?',
    context: 'Attention & taste scenario',
    options: [
      {
        id: 'a',
        label: 'Whether the color contrast, pacing, audio clarity, and visual edits feel sharp',
        weights: { Creative: 4 },
        skillIds: ['video_editing', 'ui_ux_design', 'podcast_audio_production'],
      },
      {
        id: 'b',
        label: 'Whether the interactive features work fast without glitches or broken forms',
        weights: { Technical: 4 },
        skillIds: ['coding', 'digital_literacy'],
      },
      {
        id: 'c',
        label: 'Whether the speaker explains examples clearly without confusing jargon',
        weights: { Communication: 4 },
        skillIds: ['communication', 'teaching', 'writing'],
      },
      {
        id: 'd',
        label: 'How the creator attracts viewers and turns attention into real income',
        weights: { Entrepreneurial: 4 },
        skillIds: ['social_media_marketing', 'marketing', 'market_research'],
      },
    ],
  },
  {
    id: 'q28',
    number: 28,
    type: 'rating',
    primaryDomain: 'Entrepreneurial',
    prompt: 'How excited are you to launch a small weekend project or student service and earn your first ₹1,000–₹5,000 through your own effort?',
    context: 'Preference rating',
    ratingSkillIds: ['sales', 'marketing', 'e_commerce_operations'],
  },
  {
    id: 'q29',
    number: 29,
    type: 'scenario',
    primaryDomain: 'Communication',
    prompt: 'Looking ahead two years, which daily work rhythm sounds most rewarding to you?',
    context: 'Future work style scenario',
    options: [
      {
        id: 'a',
        label: 'Working closely with people—teaching, hosting workshops, advising clients, or leading discussions',
        weights: { Communication: 4 },
        skillIds: ['teaching', 'client_handling', 'public_speaking'],
      },
      {
        id: 'b',
        label: 'Building digital products, smart hardware systems, or analytical tools that scale cleanly',
        weights: { Technical: 4 },
        skillIds: ['coding', 'iot_systems', 'data_analysis'],
      },
      {
        id: 'c',
        label: 'Producing visual designs, digital media, brand stories, or creative prototypes',
        weights: { Creative: 4 },
        skillIds: ['graphic_design', 'video_editing', 'content_creation'],
      },
      {
        id: 'd',
        label: 'Building physical goods, repairing real-world equipment, or running a hands-on craft enterprise',
        weights: { Practical: 3, Entrepreneurial: 2 },
        skillIds: ['repair', 'solar_maintenance', 'cooking'],
      },
    ],
  },
  {
    id: 'q30',
    number: 30,
    type: 'rating',
    primaryDomain: 'Practical',
    prompt: 'How strongly do you prefer learning by building, testing, or fixing something physically real right away rather than reading theory first?',
    context: 'Preference rating',
    ratingSkillIds: ['repair', 'electronics', 'agriculture'],
  },
];

export function evaluateInterestDiagnostic(
  answers: Record<string, string | number>,
  allSkills: Skill[]
): InterestDiagnosticResult {
  const domainRaw: Record<SkillCategory, number> = {
    Technical: 0,
    Creative: 0,
    Communication: 0,
    Practical: 0,
    Entrepreneurial: 0,
  };
  const domainMax: Record<SkillCategory, number> = {
    Technical: 0,
    Creative: 0,
    Communication: 0,
    Practical: 0,
    Entrepreneurial: 0,
  };
  const skillAffinity: Record<string, number> = {};

  for (const question of INTEREST_QUESTIONS) {
    const answer = answers[question.id];

    if (question.type === 'scenario' && question.options) {
      // Max possible weight contributed per domain across options of this question
      const optionMaxPerDomain: Partial<Record<SkillCategory, number>> = {};
      for (const opt of question.options) {
        for (const dom of ALL_SKILL_DOMAINS) {
          const w = opt.weights[dom] || 0;
          if (w > (optionMaxPerDomain[dom] || 0)) {
            optionMaxPerDomain[dom] = w;
          }
        }
      }
      for (const dom of ALL_SKILL_DOMAINS) {
        domainMax[dom] += optionMaxPerDomain[dom] || 0;
      }

      const chosen = question.options.find((opt) => opt.id === answer);
      if (chosen) {
        for (const dom of ALL_SKILL_DOMAINS) {
          domainRaw[dom] += chosen.weights[dom] || 0;
        }
        chosen.skillIds.forEach((skId, idx) => {
          skillAffinity[skId] = (skillAffinity[skId] || 0) + (idx === 0 ? 4 : 2.5);
        });
      }
    } else if (question.type === 'rating') {
      domainMax[question.primaryDomain] += 5;
      const numericVal =
        typeof answer === 'number' && Number.isFinite(answer)
          ? Math.max(1, Math.min(5, answer))
          : 3;
      domainRaw[question.primaryDomain] += numericVal;

      if (question.ratingSkillIds && numericVal >= 3) {
        const boost = numericVal === 5 ? 4.5 : numericVal === 4 ? 3 : 1;
        question.ratingSkillIds.forEach((skId, idx) => {
          skillAffinity[skId] = (skillAffinity[skId] || 0) + (idx === 0 ? boost : boost * 0.75);
        });
      }
    }
  }

  const domainPercentages: Record<SkillCategory, number> = {
    Technical: 0,
    Creative: 0,
    Communication: 0,
    Practical: 0,
    Entrepreneurial: 0,
  };

  for (const dom of ALL_SKILL_DOMAINS) {
    const maxVal = domainMax[dom] || 1;
    domainPercentages[dom] = Math.min(100, Math.max(12, Math.round((domainRaw[dom] / maxVal) * 100)));
  }

  const sortedDomains = [...ALL_SKILL_DOMAINS].sort(
    (a, b) => domainPercentages[b] - domainPercentages[a]
  );

  const validSkillIds = new Set(allSkills.map((s) => s.id));
  const pickedSkills: string[] = [];

  // 1. Add top affinity skills directly observed from answers
  const sortedAffinitySkills = Object.entries(skillAffinity)
    .filter(([skId]) => validSkillIds.has(skId))
    .sort((a, b) => b[1] - a[1])
    .map(([skId]) => skId);

  for (const skId of sortedAffinitySkills) {
    if (!pickedSkills.includes(skId)) {
      pickedSkills.push(skId);
    }
    if (pickedSkills.length >= 6) break;
  }

  // 2. Guarantee balanced representation from top 3 domains up to 6 starter skills
  for (const dom of sortedDomains.slice(0, 3)) {
    for (const fallbackId of DOMAIN_FALLBACK_SKILLS[dom]) {
      if (pickedSkills.length >= 6) break;
      if (validSkillIds.has(fallbackId) && !pickedSkills.includes(fallbackId)) {
        pickedSkills.push(fallbackId);
      }
    }
  }

  const starterProficiencies: Record<string, 'Beginner' | 'Developing'> = {};
  pickedSkills.forEach((skId, idx) => {
    starterProficiencies[skId] = idx < 2 ? 'Developing' : 'Beginner';
  });

  const topTwo = sortedDomains.slice(0, 2);
  const topThree = sortedDomains.slice(0, 3);

  const summaryLabel = `${DOMAIN_ARCHETYPE_NAMES[topTwo[0]]} & ${DOMAIN_ARCHETYPE_NAMES[topTwo[1]]}`;
  const generatedInterests = topThree.map((dom) => DOMAIN_INTEREST_LABELS[dom]).join(', ');

  return {
    completedAt: new Date().toISOString(),
    domainPercentages,
    topDomains: topThree,
    summaryLabel,
    generatedInterests,
    recommendedSkillIds: pickedSkills,
    starterProficiencies,
  };
}
