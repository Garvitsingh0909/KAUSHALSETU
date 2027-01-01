/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * KAUSHAL SETU — MODULE 2: SKILL ASSESSMENT & QUESTION BANK DATABASE (PHASE 5B)
 * Comprehensive, verified pre-seeded assessment profiles across vocational & academic skills.
 */

import type {
  AssessmentCoverageResponse,
  AssessmentProfile,
  GradeAnswerResult,
  PublicAssessmentProfile,
  PublicQuestionItem,
  SkillCoverageEntry,
} from '../src/data/assessmentTypes.ts';
import { TECHNICAL_ASSESSMENTS } from './assessments/technicalAssessments.ts';
import { TECHNICAL_ASSESSMENTS_EXTENDED } from './assessments/technicalAssessmentsExtended.ts';
import { CREATIVE_ASSESSMENTS } from './assessments/creativeAssessments.ts';
import { CREATIVE_ASSESSMENTS_EXTENDED } from './assessments/creativeAssessmentsExtended.ts';
import { COMMUNICATION_ASSESSMENTS } from './assessments/communicationAssessments.ts';
import { COMMUNICATION_ASSESSMENTS_EXTENDED } from './assessments/communicationAssessmentsExtended.ts';
import { PRACTICAL_ASSESSMENTS } from './assessments/practicalAssessments.ts';
import { PRACTICAL_ASSESSMENTS_EXTENDED } from './assessments/practicalAssessmentsExtended.ts';
import { ENTREPRENEURIAL_ASSESSMENTS } from './assessments/entrepreneurialAssessments.ts';
import { ENTREPRENEURIAL_ASSESSMENTS_EXTENDED } from './assessments/entrepreneurialAssessmentsExtended.ts';
import { generateDynamicAssessmentForSkill } from './assessments/dynamicGenerator.ts';

// Consolidated master array of all curated assessment profiles (74/74 built-in skills covered)
export const INITIAL_ASSESSMENT_PROFILES: AssessmentProfile[] = [
  ...TECHNICAL_ASSESSMENTS,
  ...TECHNICAL_ASSESSMENTS_EXTENDED,
  ...CREATIVE_ASSESSMENTS,
  ...CREATIVE_ASSESSMENTS_EXTENDED,
  ...COMMUNICATION_ASSESSMENTS,
  ...COMMUNICATION_ASSESSMENTS_EXTENDED,
  ...PRACTICAL_ASSESSMENTS,
  ...PRACTICAL_ASSESSMENTS_EXTENDED,
  ...ENTREPRENEURIAL_ASSESSMENTS,
  ...ENTREPRENEURIAL_ASSESSMENTS_EXTENDED
];

/**
 * Helper to get an assessment profile by skill ID, with intelligent dynamic
 * synthesis whenever a skill is created or not yet explicitly present.
 */
export function getAssessmentProfileForSkill(
  skillId: string,
  skillName?: string,
  category?: any,
  skillDetails?: {
    description?: string;
    applications?: string[];
    problemsSolved?: string[];
    opportunities?: string[];
  }
): AssessmentProfile {
  if (!skillId) {
    return generateDynamicAssessmentForSkill('custom_skill', skillName, category, skillDetails);
  }

  const cleanId = skillId.trim().toLowerCase();

  // Check exact ID match or alias mapping (e.g. organic_farming -> agriculture)
  const found = INITIAL_ASSESSMENT_PROFILES.find(p =>
    p.skillId.toLowerCase() === cleanId ||
    (cleanId === 'organic_farming' && p.skillId === 'agriculture') ||
    (cleanId === 'agriculture' && p.skillId === 'organic_farming')
  );

  if (found) {
    return found;
  }

  // If not found in curated static banks (e.g. newly created custom skill by user/admin),
  // dynamically generate a complete, authentic profile tailored to its domain!
  return generateDynamicAssessmentForSkill(cleanId, skillName, category, skillDetails);
}

/**
 * Removes answer keys and pedagogical explanations before sending an assessment
 * profile over the network to the browser.
 */
export function sanitizeAssessmentProfile(profile: AssessmentProfile): PublicAssessmentProfile {
  const publicQuestions: PublicQuestionItem[] = profile.questions.map((q) => {
    const { correctAnswer: _correctAnswer, explanation: _explanation, ...rest } = q;
    return rest;
  });

  return {
    ...profile,
    questions: publicQuestions,
  };
}

/**
 * Grades a single student response against the server-side question bank and
 * returns the authoritative correctness verdict, answer key, and explanation.
 */
export function gradeQuestionAnswer(params: {
  skillId: string;
  questionId: string;
  selectedAnswer: unknown;
  skillName?: string;
  category?: string;
}): GradeAnswerResult | null {
  const profile = getAssessmentProfileForSkill(params.skillId, params.skillName, params.category);
  const question = profile.questions.find((q) => q.id === params.questionId);
  if (!question) {
    return null;
  }

  let isCorrect = false;
  const selected = params.selectedAnswer;

  if (question.type === 'multiple_choice' || question.type === 'scenario') {
    isCorrect = selected === question.correctAnswer;
  } else if (question.type === 'true_false') {
    const strAnswer = String(selected ?? '').toLowerCase();
    const strCorrect = String(question.correctAnswer).toLowerCase();
    isCorrect = strAnswer === strCorrect;
  } else if (question.type === 'multi_select') {
    const correctArr = (
      Array.isArray(question.correctAnswer) ? question.correctAnswer : [question.correctAnswer]
    )
      .map(String)
      .map((s) => s.trim());
    const userArr = (Array.isArray(selected) ? selected : [])
      .map(String)
      .map((s) => s.trim());
    isCorrect =
      correctArr.length === userArr.length &&
      correctArr.every((item) => userArr.includes(item));
  } else if (question.type === 'ordering') {
    const correctOrder = Array.isArray(question.correctAnswer) ? question.correctAnswer : [];
    const userOrder = Array.isArray(selected) ? selected : [];
    isCorrect = JSON.stringify(userOrder) === JSON.stringify(correctOrder);
  } else if (question.type === 'short_answer') {
    const expected = String(question.correctAnswer).toLowerCase().trim();
    const userText = String(selected ?? '').toLowerCase().trim();
    isCorrect =
      userText.length > 3 && (userText.includes(expected) || expected.includes(userText));
  }

  return {
    questionId: question.id,
    isCorrect,
    correctAnswer: question.correctAnswer,
    explanation: question.explanation,
  };
}

/**
 * Computes aggregate coverage analytics and per-skill summary counts without
 * exposing any quiz questions, answer keys, or explanations.
 */
export function computeAssessmentCoverage(
  skills: Array<{
    id: string;
    name: string;
    category?: string;
    description?: string;
    applications?: string[];
    problemsSolved?: string[];
    opportunities?: string[];
  }>
): AssessmentCoverageResponse {
  const totalSkills = skills.length;
  let skillsWithQuiz = 0;
  let skillsWithPracticalTask = 0;
  let skillsWithRubric = 0;
  let skillsWithCompleteAssessment = 0;

  const categoryBreakdown: Record<
    string,
    { total: number; complete: number; percentage: number }
  > = {};

  const skillEntries: SkillCoverageEntry[] = skills.map((skill) => {
    const cat = skill.category || 'General';
    if (!categoryBreakdown[cat]) {
      categoryBreakdown[cat] = { total: 0, complete: 0, percentage: 0 };
    }
    categoryBreakdown[cat].total += 1;

    const profile = getAssessmentProfileForSkill(skill.id, skill.name, skill.category, {
      description: skill.description,
      applications: skill.applications,
      problemsSolved: skill.problemsSolved,
      opportunities: skill.opportunities,
    });

    const questionCount = profile?.questions?.length || 0;
    const hasQuiz = questionCount >= 3;
    const hasTask = Boolean(profile?.practicalTask?.instructions);
    const rubricCount = profile?.practicalTask?.rubric?.length || 0;
    const hasRubric = rubricCount >= 2;
    const isComplete = hasQuiz && hasTask && hasRubric;

    if (hasQuiz) skillsWithQuiz += 1;
    if (hasTask) skillsWithPracticalTask += 1;
    if (hasRubric) skillsWithRubric += 1;
    if (isComplete) {
      skillsWithCompleteAssessment += 1;
      categoryBreakdown[cat].complete += 1;
    }

    return {
      skillId: skill.id,
      skillName: skill.name,
      category: cat,
      questionCount,
      hasTask: Boolean(profile?.practicalTask?.title),
      rubricCount,
      isComplete,
    };
  });

  Object.keys(categoryBreakdown).forEach((cat) => {
    const entry = categoryBreakdown[cat];
    entry.percentage = entry.total > 0 ? Math.round((entry.complete / entry.total) * 100) : 0;
  });

  return {
    coverage: {
      totalSkills,
      skillsWithQuiz,
      skillsWithPracticalTask,
      skillsWithRubric,
      skillsWithCompleteAssessment,
      categoryBreakdown,
    },
    skills: skillEntries,
  };
}
