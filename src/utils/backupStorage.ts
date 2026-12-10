export const STUDENT_STORAGE_KEYS = [
  'ks_profile',
  'ks_skills',
  'ks_custom_skills',
  'ks_custom_opps',
  'ks_onboarding_completed',
  'ks_has_seen_intro',
  'kaushal_setu_view_mode',
  'ks_assessment_profiles_v1',
  'ks_assessment_attempts_v1',
  'ks_roadmap_actions',
  'ks_roadmap_target',
  'ks_roadmap_pathway',
  'ks_roadmap_goal',
  'ks_roadmap_projects',
  'ks_roadmap_experiences',
  'ks_gone_role_view',
  'ks_gone_answers_history_v6',
  'ks_business_scenarios',
  'ks_kb_skills_v6',
  'ks_kb_opps_v6',
  'ks_kb_combos_v6',
  'ks_kb_projects_v6',
  'ks_kb_roadmaps_v6',
  'ks_arena_state_v1',
  'ks_interest_draft_v1',
  'ks_interest_result_v1',
] as const;

export interface KaushalSetuBackupV1 {
  app: 'Kaushal Setu';
  schemaVersion: '1.0';
  exportedAt: string;
  studentSummary: {
    name: string;
    school: string;
    grade: string;
  };
  storagePayload: Record<string, string>;
}

export function exportStudentBackup(): { fileName: string; studentName: string } {
  const storagePayload: Record<string, string> = {};

  for (const key of STUDENT_STORAGE_KEYS) {
    const val = localStorage.getItem(key);
    if (val !== null) {
      storagePayload[key] = val;
    }
  }

  let name = 'Student';
  let school = '';
  let grade = '';

  try {
    const rawProfile = localStorage.getItem('ks_profile');
    if (rawProfile) {
      const parsed = JSON.parse(rawProfile);
      if (parsed?.name) name = String(parsed.name);
      if (parsed?.schoolOrOrg) school = String(parsed.schoolOrOrg);
      if (parsed?.academicGrade) grade = String(parsed.academicGrade);
    }
  } catch {
    // Use defaults if profile parsing fails
  }

  const backup: KaushalSetuBackupV1 = {
    app: 'Kaushal Setu',
    schemaVersion: '1.0',
    exportedAt: new Date().toISOString(),
    studentSummary: { name, school, grade },
    storagePayload,
  };

  const slug =
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'student';
  const dateStamp = new Date().toISOString().slice(0, 10);
  const fileName = `kaushal-setu-${slug}-${dateStamp}.json`;

  const blob = new Blob([JSON.stringify(backup, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);

  return { fileName, studentName: name };
}

export async function importStudentBackup(file: File): Promise<{
  studentName: string;
  school: string;
  restoredKeys: number;
}> {
  const text = await file.text();
  let parsed: unknown;

  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('The selected file is not valid JSON.');
  }

  if (
    !parsed ||
    typeof parsed !== 'object' ||
    (parsed as KaushalSetuBackupV1).app !== 'Kaushal Setu' ||
    !(parsed as KaushalSetuBackupV1).storagePayload ||
    typeof (parsed as KaushalSetuBackupV1).storagePayload !== 'object'
  ) {
    throw new Error('This file is not a valid Kaushal Setu student backup.');
  }

  const backup = parsed as KaushalSetuBackupV1;
  const allowedKeys = new Set<string>(STUDENT_STORAGE_KEYS);

  // Clear existing student data before restoring snapshot
  for (const key of STUDENT_STORAGE_KEYS) {
    localStorage.removeItem(key);
  }

  let restoredKeys = 0;
  for (const [key, value] of Object.entries(backup.storagePayload)) {
    if (allowedKeys.has(key) && typeof value === 'string') {
      localStorage.setItem(key, value);
      restoredKeys += 1;
    }
  }

  localStorage.setItem('ks_onboarding_completed', 'true');

  return {
    studentName: backup.studentSummary?.name || 'Student',
    school: backup.studentSummary?.school || '',
    restoredKeys,
  };
}

export function resetAllStudentSessionData(): void {
  for (const key of STUDENT_STORAGE_KEYS) {
    localStorage.removeItem(key);
  }
  sessionStorage.removeItem('ks_has_loaded_session');
}
