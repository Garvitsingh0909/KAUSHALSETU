import { Skill, SkillCategory } from '../data/skills';
import { Opportunity } from '../data/opportunities';
import { synthesizeWebGroundedOpportunity } from '../data/webMarketIntelligence';

export function generateLocalSkillProfile(skillName: string): Skill {
  const trimmed = skillName.trim();
  const safeId =
    trimmed
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'custom_skill';
  const lower = trimmed.toLowerCase();

  let category: SkillCategory = 'Practical';
  let tools = ['Industry Standard Tools', 'Standard Operating Procedures', 'Digital Workspace'];
  let perProject = '₹2,000 – ₹5,000';
  let monthlyPotential = '₹15,000 – ₹35,000';

  if (
    lower.includes('code') ||
    lower.includes('software') ||
    lower.includes('web') ||
    lower.includes('data') ||
    lower.includes('iot') ||
    lower.includes('robot') ||
    lower.includes('hardware') ||
    lower.includes('python') ||
    lower.includes('ai') ||
    lower.includes('app') ||
    lower.includes('cyber') ||
    lower.includes('electronics')
  ) {
    category = 'Technical';
    tools = ['TypeScript & React', 'Python & Automation', 'REST APIs', 'Git & GitHub', 'Cloud Services'];
    perProject = '₹3,500 – ₹8,500';
    monthlyPotential = '₹24,000 – ₹50,000';
  } else if (
    lower.includes('design') ||
    lower.includes('video') ||
    lower.includes('audio') ||
    lower.includes('photo') ||
    lower.includes('art') ||
    lower.includes('media') ||
    lower.includes('graphic') ||
    lower.includes('ui') ||
    lower.includes('ux') ||
    lower.includes('music') ||
    lower.includes('motion')
  ) {
    category = 'Creative';
    tools = ['Figma & Design Systems', 'Canva & Adobe CC', 'CapCut & Video Editors', 'Typography & Color Palettes'];
    perProject = '₹2,500 – ₹6,500';
    monthlyPotential = '₹18,000 – ₹42,000';
  } else if (
    lower.includes('speak') ||
    lower.includes('writing') ||
    lower.includes('pitch') ||
    lower.includes('negotiat') ||
    lower.includes('present') ||
    lower.includes('story') ||
    lower.includes('english') ||
    lower.includes('copy') ||
    lower.includes('brand') ||
    lower.includes('teach') ||
    lower.includes('tutor')
  ) {
    category = 'Communication';
    tools = ['Public Speaking Frameworks', 'Digital Copywriting', 'Presentation Decks', 'Active Listening'];
    perProject = '₹1,800 – ₹4,500';
    monthlyPotential = '₹14,000 – ₹32,000';
  } else if (
    lower.includes('market') ||
    lower.includes('sale') ||
    lower.includes('finance') ||
    lower.includes('budget') ||
    lower.includes('cost') ||
    lower.includes('business') ||
    lower.includes('pricing') ||
    lower.includes('startup') ||
    lower.includes('growth')
  ) {
    category = 'Entrepreneurial';
    tools = ['Unit Economics Sheets', 'Digital Payment Integration', 'CRM & Outreach', 'Cost Modeling'];
    perProject = '₹3,000 – ₹7,000';
    monthlyPotential = '₹20,000 – ₹45,000';
  }

  return {
    id: safeId,
    name: trimmed,
    category,
    description: `Applied capability in ${trimmed}, focusing on hands-on execution, real-world deliverables, and community or client value creation.`,
    realWorldDefinition: `${trimmed} involves practical execution, problem solving, and toolchain mastery. Learners applying ${trimmed} build tangible projects, solve local bottlenecks, and develop entrepreneurial confidence.`,
    toolStack: tools,
    applications: [
      `Turnkey ${trimmed} client service packages`,
      `Interactive school exhibition and community demonstration projects`,
      `Standardized workflow templates and operational guides for ${trimmed}`,
      `Peer mentoring and digital knowledge-sharing workshops`,
    ],
    problemsSolved: [
      `Lack of structured execution standards in ${trimmed}`,
      `High costs and complexity of agency services for local small businesses`,
      `Workflow bottlenecks and inefficient manual processes`,
    ],
    opportunities: [
      `Turnkey ${trimmed} Micro-Service Specialist`,
      `Freelance Project Consultant & Lead`,
      `Digital Workflow & Media Developer`,
      `Vocational Workshop Facilitator & Mentor`,
    ],
    nextSkills: [
      category === 'Entrepreneurial' ? 'Financial Accounting' : 'Pricing & Cost Modeling',
      'Client Discovery & Communication',
      'Digital Presentation & Pitching',
      'Project Management & Quality Control',
    ],
    projectIdeas: [
      `Build an introductory 3-piece portfolio demonstrating ${trimmed}`,
      `Deliver a pilot ${trimmed} solution for a school club or local shop`,
    ],
    estimatedRevenue: {
      perProject,
      monthlyPotential,
      pricingModel: 'Deliverable-based fixed project fee with 50% advance deposit.',
    },
  };
}

export function generateLocalOpportunity(params: {
  skillIds?: string[];
  skillNames?: string[];
  query?: string;
  categoryHint?: string;
}): Opportunity {
  const effectiveSkillIds = Array.isArray(params.skillIds) ? params.skillIds : [];
  const effectiveSkillNames =
    Array.isArray(params.skillNames) && params.skillNames.length > 0
      ? params.skillNames
      : params.query
      ? [params.query]
      : ['Applied Innovation'];

  return synthesizeWebGroundedOpportunity({
    skillIds: effectiveSkillIds,
    skillNames: effectiveSkillNames,
    query: params.query,
    categoryHint: params.categoryHint,
  });
}
