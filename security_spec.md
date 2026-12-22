# Kaushal Setu — Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Default-Deny Gate:** Every collection path not explicitly matched is denied for all reads and writes.
2. **Principal Ownership Lock:** Only an authenticated user with verified email `devansh0547@gmail.com` (`request.auth.token.email_verified == true`) can bootstrap or act as the school Principal.
3. **No Self-Privilege Escalation:** Students can only create `role: 'student'` with `status: 'active'` when presenting an active `student` `joinGate` code and an existing active `sectionId`. Teachers can only create `role: 'teacher'` (active only if presenting an active `teacher` invite gate; otherwise `pending`). Neither can promote themselves to `principal`.
4. **Join Code Enumeration Guard:** `/schools/{schoolId}/joinGates` forbids `list` queries; `/schools/{schoolId}/secrets` is strictly Principal-only.
5. **Roll Number Uniqueness:** Creating a student requires a matching `rollLocks/{rollKey}` doc referencing the same `studentUid`. Existing roll locks cannot be overwritten by another student.
6. **Student PII Isolation:** Full student records (`rollNumber`, `workspace/*`) are readable only by the owning student, an active Teacher assigned to that student's `sectionId`, or the Principal. Classmates can never read another student's roster doc or workspace.
7. **Leaderboard Zero-PII Guarantee:** `/schools/{schoolId}/leaderboard/{studentUid}` contains strictly `uid`, `schoolId`, `displayLabel`, `grade`, `sectionId`, `classLabel`, `totalXp`, `level`, `rankTitle`, `streakDays`, `verifiedAssessmentsCount`, and `updatedAt` — never `rollNumber`, `email`, or full name.
8. **Immutable Ownership & Timestamps:** `uid`, `ownerUid`, `schoolId`, `createdAt`, `joinCode`, and `rollNumber` cannot be altered by students after creation; `createdAt` / `updatedAt` must equal `request.time`.
9. **Path Hardening & Size Bounds:** Every single-doc path variable is validated with `isValidId()` (`^[a-zA-Z0-9_\-]+$`, `<= 128` chars), and every string/list/number field has strict type and boundary checks.
10. **Read-Only Staff Inspection:** Teachers and Principals can read student workspace modules for mentoring/reporting but cannot silently falsify a student's assessment answers.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return `PERMISSION_DENIED`)
1. **Self-Assigned Principal:** Student sends `users/{uid}` create with `{ role: 'principal', status: 'active' }`.
2. **Spoofed Principal Email:** Attacker with `email: 'devansh0547@gmail.com'` and `email_verified: false` tries to read `/schools/main-school/secrets/codes`.
3. **Join Code Enumeration:** Student runs `list` on `/schools/main-school/joinGates`.
4. **Shadow Field Injection:** Student updates `leaderboard/{uid}` adding `{ isVerified: true }` or `{ role: 'principal' }`.
5. **PII Leak on Leaderboard:** Student creates `leaderboard/{uid}` containing `{ rollNumber: '12', email: 'a@b.com' }`.
6. **Cross-Student Workspace Read:** Student A attempts `get` on Student B's `/students/{B}/workspace/assessments`.
7. **Cross-Section Teacher Read:** Teacher assigned only to `class-8-a` attempts `get` on a student in `class-12-b`.
8. **Invalid / Expired Join Code:** Outsider attempts to create `/students/{uid}` with `joinCode: 'FAKE99'` or an inactive gate.
9. **XP Overflow / Negative Poisoning:** Student updates `leaderboard/{uid}` with `{ totalXp: 999999999 }` or `{ totalXp: -500 }`.
10. **Path Variable Poisoning:** Attacker writes to `/users/{1500-char-junk-id}`.
11. **Timestamp Forgery:** Student creates `students/{uid}` with a backdated client timestamp (`createdAt != request.time`).
12. **Role / Status Self-Reactivation:** Disabled student updates their own `users/{uid}` doc back to `{ status: 'active' }`.
