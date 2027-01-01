/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { COMPREHENSIVE_SKILLS_DB } from './comprehensiveSkills.ts';

export type SkillCategory =
  | 'Technical'
  | 'Creative'
  | 'Communication'
  | 'Practical'
  | 'Entrepreneurial';

export type Proficiency = 'Beginner' | 'Developing' | 'Intermediate' | 'Strong' | 'Advanced';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  description: string;
  realWorldDefinition?: string;
  toolStack?: string[];
  averageHourlyRate?: string;
  monthlyRevenuePotential?: string;
  projectRateRange?: string;
  marketDemandRating?: string;
  monetizationModels?: string[];
  cbseCurriculumRef?: string;
  applications: string[];
  problemsSolved: string[];
  opportunities: string[];
  nextSkills: string[];
  projectIdeas?: string[];
  estimatedRevenue?: {
    perProject: string;
    monthlyPotential: string;
    pricingModel: string;
  };
}

export const SKILLS_DB: Skill[] = COMPREHENSIVE_SKILLS_DB.map(s => {
  const lower = s.id.toLowerCase();
  let defaultTools = ['Industry Standard Tools', 'Standard Operating Checklists', 'Digital Workspace'];

  if (s.category === 'Technical' || lower.includes('code') || lower.includes('iot') || lower.includes('data')) {
    defaultTools = ['React & Vite', 'Python & Scripts', 'PostgreSQL / SQLite', 'Git & GitHub', 'VS Code'];
  } else if (s.category === 'Creative' || lower.includes('design') || lower.includes('photo') || lower.includes('video')) {
    defaultTools = ['Figma & UI Kits', 'Canva & Adobe CC', 'DaVinci Resolve / CapCut', 'Color Systems'];
  } else if (s.category === 'Entrepreneurial' || lower.includes('finance') || lower.includes('market') || lower.includes('sale')) {
    defaultTools = ['Spreadsheets & Unit Economics Models', 'UPI Merchant Gateways', 'Mini-CRM & Email', 'Canva Kits'];
  } else if (s.category === 'Communication') {
    defaultTools = ['Structured Communication Templates', 'Presentation Decks', 'Audit Checklists', 'Recording Mic'];
  }

  return {
    id: s.id,
    name: s.name,
    category: s.category,
    description: s.description,
    realWorldDefinition:
      s.realWorldDefinition ||
      `${s.name} is a practical vocational skill focused on real-world project execution, problem solving, and client value delivery.`,
    toolStack: s.toolStack && s.toolStack.length > 0 ? s.toolStack : defaultTools,
    averageHourlyRate: s.averageHourlyRate || '₹250 – ₹550 / hr',
    monthlyRevenuePotential: s.monthlyRevenuePotential || '₹8,000 – ₹24,000 / month',
    projectRateRange: s.projectRateRange || '₹1,500 – ₹5,500 / project',
    marketDemandRating: s.marketDemandRating || 'High (88/100)',
    monetizationModels: s.monetizationModels || [
      'Fixed-scope micro-service package',
      'Monthly neighborhood retainer',
      'School peer mentoring workshop'
    ],
    cbseCurriculumRef: s.cbseCurriculumRef || `CBSE Vocational Skill Track: ${s.category} Competency`,
    applications: s.applications || [],
    problemsSolved: s.problemsSolved || [],
    opportunities: s.opportunities || [],
    nextSkills: s.nextSkills || [],
    projectIdeas: s.projectIdeas || [`Build initial portfolio proof using ${s.name}`],
    estimatedRevenue: s.estimatedRevenue
      ? {
          perProject: s.estimatedRevenue.perProject,
          monthlyPotential: s.estimatedRevenue.monthlyPotential,
          pricingModel:
            s.estimatedRevenue.pricingModel ||
            'Deliverable-based fixed project fee with 50% advance deposit.'
        }
      : {
          perProject: '₹1,500 – ₹5,500',
          monthlyPotential: '₹8,000 – ₹24,000',
          pricingModel: 'Deliverable-based fixed project fee with 50% advance deposit.'
        }
  };
});

export interface CombinedOpportunity {
  skillIds: string[];
  title: string;
  description: string;
  applications: string[];
  nextSkills: string[];
}

export function getCombination(selectedSkills: Skill[]): CombinedOpportunity | null {
  const validSkills = (selectedSkills || []).filter(s => s && s.id && s.name);
  if (validSkills.length < 2) return null;
  
  const skillIds = validSkills.map(s => s.id);
  const skillNames = validSkills.map(s => s.name);
  const title = `Interdisciplinary Specialist: ${skillNames.join(' + ')}`;
  
  const allApps = new Set<string>();
  validSkills.forEach(s => (s.applications || []).slice(0, 2).forEach(app => allApps.add(app)));
  
  const allNext = new Set<string>();
  validSkills.forEach(s => (s.nextSkills || []).slice(0, 2).forEach(ns => allNext.add(ns)));
  
  return {
    skillIds,
    title,
    description: `A unique pathway created by merging the capabilities of ${skillNames[0]} with the strengths of ${skillNames[1]}. This opens up innovative opportunities that neither skill could achieve alone.`,
    applications: Array.from(allApps).slice(0, 4),
    nextSkills: Array.from(allNext).slice(0, 4)
  };
}
