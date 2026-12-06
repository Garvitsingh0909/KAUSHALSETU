import { integer, pgTable, serial, text, timestamp, boolean } from 'drizzle-orm/pg-core';

export const userProfiles = pgTable('user_profiles', {
  id: serial('id').primaryKey(),
  name: text('name').notNull().default('garvit Singh'),
  grade: text('grade').notNull().default('Class 10'),
  school: text('school').notNull().default('Sunbeam Mau'),
  role: text('role').notNull().default('Student'),
  bio: text('bio').default('Vocational learner exploring design, prototyping, and micro-ventures.'),
  location: text('location').default('Mau, Uttar Pradesh'),
  interests: text('interests').default('Design, Electronics, Digital Marketing'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const userSkills = pgTable('user_skills', {
  id: serial('id').primaryKey(),
  skillId: text('skill_id').notNull(),
  proficiency: text('proficiency').notNull().default('Beginner'),
  assessed: boolean('assessed').default(false),
  evidenceCount: integer('evidence_count').default(0),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const businessScenarios = pgTable('business_scenarios', {
  id: text('id').primaryKey(),
  scenarioName: text('scenario_name').notNull(),
  opportunityId: text('opportunity_id').notNull(),
  opportunityTitle: text('opportunity_title'),
  skillName: text('skill_name'),
  problem: text('problem'),
  customerSegment: text('customer_segment'),
  solution: text('solution'),
  pricePerUnit: integer('price_per_unit').notNull().default(500),
  customerCount: integer('customer_count').notNull().default(10),
  fixedCostsJson: text('fixed_costs_json'),
  variableCostsJson: text('variable_costs_json'),
  revenue: integer('revenue').notNull().default(0),
  totalCost: integer('total_cost').notNull().default(0),
  surplus: integer('surplus').notNull().default(0),
  breakEvenCustomers: integer('break_even_customers').default(3),
  createdAt: timestamp('created_at').defaultNow(),
});

export const projects = pgTable('projects', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  targetOpportunityId: text('target_opportunity_id'),
  targetOpportunityTitle: text('target_opportunity_title'),
  skillsUsedJson: text('skills_used_json'),
  problemSolved: text('problem_solved'),
  whatICreated: text('what_i_created'),
  deliverablesJson: text('deliverables_json'),
  date: text('date'),
  status: text('status').notNull().default('in_progress'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const roadmapActions = pgTable('roadmap_actions', {
  id: text('id').primaryKey(),
  stageId: text('stage_id').notNull(),
  title: text('title').notNull(),
  action: text('action').notNull(),
  purpose: text('purpose'),
  output: text('output'),
  status: text('status').notNull().default('not_started'),
  isCustom: boolean('is_custom').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});
