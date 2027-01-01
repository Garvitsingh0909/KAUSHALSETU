/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * KAUSHAL SETU — EXTENDED TECHNICAL ASSESSMENT QUESTION BANKS & RUBRICS
 * Covers remaining 9 Technical skills:
 * prompt_engineering, cybersecurity, 3d_printing_cad, drone_operation,
 * python_programming, database_management, agritech_sensors, drone_piloting, network_troubleshooting
 */

import type { AssessmentProfile, PracticalTask, QuestionItem } from '../../src/data/assessmentTypes.ts';

function buildStandardRubric(
  prefix: string,
  criteria: [string, string, string, string]
): PracticalTask['rubric'] {
  return [
    {
      id: `${prefix}_c1`,
      name: criteria[0],
      maxPoints: 5,
      description: `Demonstrates sound command of ${criteria[0].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Complete, error-free technical precision with edge cases covered.',
        3: 'Solid core execution with minor oversights.',
        1: 'Incomplete or technically flawed execution.'
      }
    },
    {
      id: `${prefix}_c2`,
      name: criteria[1],
      maxPoints: 5,
      description: `Applies structured standards in ${criteria[1].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Clean, repeatable workflow using industry-standard parameters.',
        3: 'Workable steps lacking detailed verification.',
        1: 'Ad-hoc trial and error without structure.'
      }
    },
    {
      id: `${prefix}_c3`,
      name: criteria[2],
      maxPoints: 5,
      description: `Validates safety, reliability, and output quality under ${criteria[2].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Proactive safety checks, fallback handling, and verifiable test outputs.',
        3: 'Basic validation checks applied.',
        1: 'No testing or safety verification documented.'
      }
    },
    {
      id: `${prefix}_c4`,
      name: criteria[3],
      maxPoints: 5,
      description: `Packages documentation clearly for ${criteria[3].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Hand-off ready deliverable a non-technical client or team can immediately adopt.',
        3: 'Clear enough for peer review.',
        1: 'Cryptic or missing operational instructions.'
      }
    }
  ];
}

function q(
  id: string,
  skillId: string,
  difficulty: QuestionItem['difficulty'],
  type: QuestionItem['type'],
  competency: string,
  arg6: string,
  arg7: string[] | string,
  arg8: QuestionItem['correctAnswer'] | string[],
  arg9: string | QuestionItem['correctAnswer'],
  arg10?: string
): QuestionItem {
  if (typeof arg7 === 'string') {
    return {
      id,
      skillId,
      difficulty,
      type,
      competency,
      scenarioContext: arg6,
      question: arg7,
      options: arg8 as string[],
      correctAnswer: arg9 as QuestionItem['correctAnswer'],
      explanation: arg10 || '',
      validationStatus: 'Validated',
      version: 1
    };
  }
  return {
    id,
    skillId,
    difficulty,
    type,
    competency,
    question: arg6,
    options: arg7,
    correctAnswer: arg8 as QuestionItem['correctAnswer'],
    explanation: arg9 as string,
    ...(arg10 ? { scenarioContext: arg10 } : {}),
    validationStatus: 'Validated',
    version: 1
  };
}

export const TECHNICAL_ASSESSMENTS_EXTENDED: AssessmentProfile[] = [
  // 1. Prompt Engineering & AI Workflows
  {
    skillId: 'prompt_engineering',
    skillName: 'Prompt Engineering & AI Workflows',
    category: 'Technical',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Writing single-line vague prompts without target audience, output schema, or negative constraints.',
        guidance: 'Specify Role, Context, Constraints, Output Format (e.g., table/JSON), and 1–2 few-shot examples.'
      },
      {
        mistake: 'Pasting confidential student phone numbers, medical records, or client GST invoices straight into public AI chat.',
        guidance: 'Always anonymize or replace personally identifiable data with placeholder tokens before prompting.'
      }
    ],
    recommendedNextSkills: ['workflow_automation', 'python_programming', 'copywriting_storytelling'],
    recommendedProjects: ['Tutor Quiz Generator Prompt Kit', 'Kirana WhatsApp Catalog Copy Pipeline', 'School Newsletter Proofreading SOP'],
    practicalTask: {
      id: 'task_prompt_eng_sop',
      skillId: 'prompt_engineering',
      title: 'Design a Few-Shot Reusable AI Prompt Template for a Local Business',
      instructions: 'Draft a structured prompt SOP that transforms rough bullet notes from a local coaching teacher or bakery into a clean WhatsApp announcement, complete with Role, Inputs, Constraints, Output Format, and Verification Step.',
      starterTemplate: `# Reusable Prompt SOP: Coaching Parent Update Generator
Role: Act as a concise, respectful academic coordinator.
Input Variables: [Student Name], [Topic Tested], [Score / 25], [Homework Note]
Rules & Constraints:
- Maximum 75 words, warm Indian parent tone, no jargon.
- Include exact score and 1 clear 15-minute home practice action.
Few-Shot Example Output:
"Namaste! Aarav scored 19/25 in Linear Equations today..."`,
      expectedOutput: 'Repeatable, parameterized prompt blueprint producing consistent client-ready WhatsApp updates without hallucinations.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'file', 'link'],
      rubric: buildStandardRubric('pe', ['Constraint Specificity', 'Few-Shot Structure', 'Data Privacy & Guardrails', 'Client Handover Clarity'])
    },
    questions: [
      q('q_pe_01', 'prompt_engineering', 'Foundation', 'multiple_choice', 'Prompt Structure', 'Which element in a structured prompt most reliably controls tone and formatting consistency across repeated runs?', ['Role + explicit Output Schema + Few-Shot Example', 'Adding exclamation marks at the end', 'Making the prompt as short as 4 words', 'Using all capital letters'], 'Role + explicit Output Schema + Few-Shot Example', 'Defining role, explicit format rules, and showing a concrete sample dramatically stabilizes model output.'),
      q('q_pe_02', 'prompt_engineering', 'Developing', 'true_false', 'Data Privacy', 'It is safe practice to paste unmasked customer Aadhaar numbers and bank statements into public AI assistants as long as you write "keep private".', ['True', 'False'], 'False', 'Confidential customer PII must always be redacted or tokenized before sending to external model tools.'),
      q('q_pe_03', 'prompt_engineering', 'Intermediate', 'scenario', 'Hallucination Mitigation', 'A student asks an AI tool to generate FSSAI license fee rules for a home bakery.', 'What safeguard is mandatory before printing the output on a client handbook?', ['Cross-verify all legal numbers and URLs against the official foscos.fssai.gov.in portal', 'Trust the answer if it sounds confident', 'Ask the AI "are you sure?" in the same chat', 'Translate it to another language'], 'Cross-verify all legal numbers and URLs against the official foscos.fssai.gov.in portal', 'Language models can fabricate regulatory fees; authoritative source checking is non-negotiable.'),
      q('q_pe_04', 'prompt_engineering', 'Strong', 'multi_select', 'Few-Shot & Iteration', 'Which techniques improve reliability when extracting structured product prices from messy WhatsApp messages? (Select all that apply)', ['Defining strict JSON or CSV column headers', 'Providing 2 representative input-to-output examples', 'Handling missing price fields with "PRICE_MISSING" fallback rule', 'Asking the model to invent approximate market prices if blank'], ['Defining strict JSON or CSV column headers', 'Providing 2 representative input-to-output examples', 'Handling missing price fields with "PRICE_MISSING" fallback rule'], 'Explicit schema, few-shot examples, and null-fallback rules prevent invented data.'),
      q('q_pe_05', 'prompt_engineering', 'Advanced', 'ordering', 'Workflow Pipeline Design', 'Order the stages of deploying a repeatable AI workflow for a school newsletter club:', ['Collect anonymized raw teacher notes', 'Run structured draft prompt with style constraints', 'Run separate fact-check and word-count validation pass', 'Human editor approves final newsletter copy'], [0, 1, 2, 3], 'Clean input hygiene, structured generation, verification, and human editorial sign-off form an industrial AI SOP.')
    ]
  },

  // 2. Cyber Hygiene & Security Auditing
  {
    skillId: 'cybersecurity',
    skillName: 'Cyber Hygiene & Security Auditing',
    category: 'Technical',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Reusing a single password across WhatsApp Business, Gmail, and school portals.',
        guidance: 'Enforce unique passphrases stored in an encrypted password manager plus authenticator-app 2FA.'
      },
      {
        mistake: 'Clicking shortened UPI payment request links to "receive" prize money or client advances.',
        guidance: 'Teach merchants that entering a UPI PIN is ONLY required to send money, never to receive funds.'
      }
    ],
    recommendedNextSkills: ['network_troubleshooting', 'digital_literacy', 'database_management'],
    recommendedProjects: ['Clinic Reception Cyber Hygiene Audit', 'Senior Citizen UPI Fraud Awareness Card', 'School Lab Router Hardening Checklist'],
    practicalTask: {
      id: 'task_cyber_audit',
      skillId: 'cybersecurity',
      title: 'Compile a 12-Point Cyber Hygiene & UPI Fraud Prevention Audit for a Local Clinic or Shop',
      instructions: 'Draft a plain-English security audit covering router Wi-Fi guest isolation, Gmail 2FA recovery, password hygiene, daily Google Drive backup rules, and WhatsApp impersonation red flags.',
      starterTemplate: `# Neighborhood Clinic 12-Point Cyber Audit
1. Account Recovery & 2FA: Primary Gmail secured with App-based 2FA + printed 8-digit backup codes.
2. Separate Guest Wi-Fi: Patient Wi-Fi isolated from billing computer LAN.
3. UPI Verification: Counter speaker + bank SMS checked before releasing goods (never trust screenshot alone).`,
      expectedOutput: 'Actionable, jargon-free 12-point checklist tailored to small non-technical shop operators.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'file', 'link'],
      rubric: buildStandardRubric('cyb', ['Threat Coverage', 'UPI & Phishing Controls', 'Backup & Recovery Hygiene', 'Plain-Language Clarity'])
    },
    questions: [
      q('q_cyb_01', 'cybersecurity', 'Foundation', 'multiple_choice', 'Authentication Security', 'Which two-factor authentication (2FA) method provides the strongest protection against SIM-swap attacks?', ['TOTP Authenticator App (or hardware passkey)', 'SMS OTP only', 'Security question ("Mother\'s maiden name")', 'Birthday PIN'], 'TOTP Authenticator App (or hardware passkey)', 'SMS OTPs can be intercepted via SIM swapping; time-based authenticator codes stay bound to the device.'),
      q('q_cyb_02', 'cybersecurity', 'Developing', 'scenario', 'UPI Scam Detection', 'A caller claims to be a bulk customer paying ₹5,000 advance and sends a QR/Collect request asking the shopkeeper to enter their UPI PIN to "accept" funds.', 'What should the shopkeeper do immediately?', ['Decline immediately—entering a UPI PIN ALWAYS debits money, never credits it', 'Enter the PIN quickly before it expires', 'Forward the OTP from SMS to confirm delivery', 'Send ₹1 first to unlock the ₹5,000'], 'Decline immediately—entering a UPI PIN ALWAYS debits money, never credits it', 'UPI Collect PIN prompts authorize outgoing payments only.'),
      q('q_cyb_03', 'cybersecurity', 'Intermediate', 'true_false', 'Backup Strategy', 'Keeping a synced folder on OneDrive or Google Drive alone guarantees immunity from ransomware without offline/versioned snapshots.', ['True', 'False'], 'False', 'Real-time sync can replicate encrypted files to the cloud unless file version history or an offline/immutable backup exists.'),
      q('q_cyb_04', 'cybersecurity', 'Strong', 'multi_select', 'Router & LAN Hardening', 'Which actions immediately reduce unauthorized access on a small office Wi-Fi network? (Select all that apply)', ['Changing the default admin login on the router', 'Using WPA2/WPA3 encryption instead of WEP/Open', 'Creating an isolated Guest SSID for visitors', 'Posting the admin router password on the front reception desk'], ['Changing the default admin login on the router', 'Using WPA2/WPA3 encryption instead of WEP/Open', 'Creating an isolated Guest SSID for visitors'], 'Default credentials and shared guest networks let attackers inspect billing computers on the same subnet.'),
      q('q_cyb_05', 'cybersecurity', 'Advanced', 'ordering', 'Incident Response Sequence', 'Order the immediate containment steps when a staff email account shows an unknown login from another city:', ['Sign out of all active sessions and revoke unfamiliar OAuth apps', 'Reset password to a unique passphrase via clean device', 'Enable/verify App 2FA and check forwarding filters for hidden rules', 'Notify school IT or clients if phishing emails were sent from the account'], [0, 1, 2, 3], 'Evicting attacker sessions, rotating credentials, inspecting hidden mail-forwarding rules, and alerting affected contacts contain account compromise.')
    ]
  },

  // 3. 3D CAD Design & Additive Fabrication
  {
    skillId: '3d_printing_cad',
    skillName: '3D CAD Design & Additive Fabrication',
    category: 'Technical',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Designing interlocking plastic lids with 0.0mm clearance so parts fuse or jam off the printer.',
        guidance: 'Leave 0.25mm–0.4mm radial tolerance for FDM PLA press/sliding fits.'
      },
      {
        mistake: 'Ignoring overhangs greater than 45 degrees without chamfering or support structures.',
        guidance: 'Orient flat faces onto the build plate and use 45° chamfers to eliminate ugly print supports.'
      }
    ],
    recommendedNextSkills: ['electronics', 'robotics', 'interior_3d_spatial'],
    recommendedProjects: ['Custom ESP32 Sensor Case', 'Ergonomic Chalk & Marker Holder', 'Microscope Phone Mount Adapter'],
    practicalTask: {
      id: 'task_3dcad_enclosure',
      skillId: '3d_printing_cad',
      title: 'Specify a Snap-Fit Sensor Enclosure & FDM Slicer Profile',
      instructions: 'Detail critical dimensions, wall thickness (multiples of 0.4mm nozzle), fit tolerance (0.3mm), layer height, infill %, and build-plate orientation for a classroom soil-sensor plastic enclosure.',
      starterTemplate: `# Parametric CAD & Print Spec: Soil Sensor Box (60x40x25mm)
- Nozzle & Wall Thickness: 0.4mm nozzle -> 2.0mm walls (5 perimeters)
- Lid Clearance Tolerance: 0.30mm gap on mating lip
- Print Orientation: Open box face UP to eliminate internal overhangs
- Slicer Profile: PLA, 0.2mm layer height, 20% Gyroid infill, 205C nozzle / 60C bed`,
      expectedOutput: 'Manufacturable CAD dimension specification and slicer plan minimizing filament waste and warping.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'link', 'image', 'file'],
      rubric: buildStandardRubric('cad', ['Tolerance & Fit Math', 'FDM Print Orientation', 'Wall & Infill Efficiency', 'Measurement Precision'])
    },
    questions: [
      q('q_cad_01', '3d_printing_cad', 'Foundation', 'multiple_choice', 'FDM Geometry & Tolerances', 'On a standard 0.4mm FDM printer printing PLA, what clearance gap is typically ideal between a lid and box lip for a smooth snug fit?', ['0.25mm – 0.35mm', '0.00mm exact flush', '3.0mm gap', '0.01mm'], '0.25mm – 0.35mm', 'FDM filament swells slightly upon extrusion; ~0.3mm tolerance accommodates real printer variance.'),
      q('q_cad_02', '3d_printing_cad', 'Developing', 'true_false', 'Layer Adhesion & Strength', 'A 3D-printed shelf bracket is stronger when layer lines run perpendicular to the bending load rather than peeling apart between horizontal layers.', ['True', 'False'], 'True', 'Parts are weakest along layer-to-layer Z seams; orienting load along continuous perimeters dramatically boosts strength.'),
      q('q_cad_03', '3d_printing_cad', 'Intermediate', 'scenario', 'Part Warping Fix', 'A tall flat box printed in PETG or ABS begins lifting up at all four sharp 90-degree corners mid-print.', 'Which design + slicer adjustments solve corner warping?', ['Add rounded bottom corner fillets, clean bed with IPA, and enable a 5mm slicer Brim', 'Increase print speed to 200mm/s and turn cooling fans to 100% on Layer 1', 'Reduce infill to 0%', 'Scale the model to 50%'], 'Add rounded bottom corner fillets, clean bed with IPA, and enable a 5mm slicer Brim', 'Sharp corners concentrate thermal shrink stress; fillets and brims anchor corners cleanly.'),
      q('q_cad_04', '3d_printing_cad', 'Strong', 'multi_select', 'Material Selection', 'Which statements accurately compare PLA vs PETG filament for student engineering prototypes? (Select all that apply)', ['PLA prints easily at lower temperatures (~200°C) with crisp surface detail', 'PETG resists outdoor UV heat and mild bending better than PLA', 'PLA should be used inside hot car dashboards (>60°C) because it never softens', 'Both filaments should be stored dry away from humidity'], ['PLA prints easily at lower temperatures (~200°C) with crisp surface detail', 'PETG resists outdoor UV heat and mild bending better than PLA', 'Both filaments should be stored dry away from humidity'], 'PLA softens around 55–60°C in parked cars; PETG handles higher thermal loads.'),
      q('q_cad_05', '3d_printing_cad', 'Advanced', 'ordering', 'CAD-to-Print Pipeline', 'Order the engineering workflow from caliper measurement to delivered replacement gear:', ['Measure broken gear shaft OD, pitch diameter, and height with vernier calipers', 'Model parametric CAD part adding 0.25mm bore tolerance', 'Export manifold STL/3MF and slice with appropriate wall count & orientation', 'Print test hub first, check shaft fit, then run full strength print'], [0, 1, 2, 3], 'Prototyping small critical-fit test hubs saves hours of wasted full prints.')
    ]
  },

  // 4. Drone Piloting & Aerial Inspection
  {
    skillId: 'drone_operation',
    skillName: 'Drone Piloting & Aerial Inspection',
    category: 'Technical',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Launching flights in DGCA Red Zones, near power lines, or without checking DigitalSky airspace clearance.',
        guidance: 'Always inspect DigitalSky Green/Yellow/Red airspace maps and obtain land-owner permission before powering motors.'
      },
      {
        mistake: 'Draining LiPo flight batteries below 20% in windy conditions causing emergency mid-air voltage drop.',
        guidance: 'Trigger Return-to-Home (RTH) by 30% battery and set RTH altitude 15m above tallest nearby trees.'
      }
    ],
    recommendedNextSkills: ['drone_piloting', 'photography', 'agritech_sensors'],
    recommendedProjects: ['Solar Array Rooftop Thermal Check Flight Plan', 'School Campus Top-Down Event Map', 'Safe LiPo Battery Logbook'],
    practicalTask: {
      id: 'task_drone_preflight',
      skillId: 'drone_operation',
      title: 'Author a DGCA-Aligned Pre-Flight Safety & Inspection Flight Plan',
      instructions: 'Write a complete 3-phase UAV inspection plan for surveying a school solar rooftop or 2-acre sports ground: airspace zone check, battery/propeller checklist, RTH height math, and emergency wind/interference abort procedure.',
      starterTemplate: `# UAV Inspection Plan: School Roof Solar Check
1. Airspace Check: DigitalSky Green Zone verified (<120m AGL limit), Nano (<250g) or Micro UIN logged.
2. Hardware Inspection: Prop tightness, gimbal cover removed, controller & aircraft LiPo >=95%, GPS >=12 sats.
3. RTH Altitude: Tallest tree/building = 18m -> RTH set at 35m.`,
      expectedOutput: 'Safety-first flight SOP protecting bystanders, battery longevity, and regulatory compliance.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'file', 'link'],
      rubric: buildStandardRubric('drop', ['Airspace & Legal Compliance', 'Hardware Pre-Flight Check', 'RTH & Wind Safety Math', 'Mission Log Clarity'])
    },
    questions: [
      q('q_do_01', 'drone_operation', 'Foundation', 'multiple_choice', 'Regulatory Zones (India DGCA)', 'Under India\'s DigitalSky airspace classification, where may compliant micro/nano drones fly without prior ATC permission up to 120m (or designated ceiling)?', ['Green Zones', 'Red Zones', 'Airport 5km Perimeter', 'Restricted Defence Zones'], 'Green Zones', 'Green Zones permit compliant visual-line-of-sight flights up to specified altitude ceilings.'),
      q('q_do_02', 'drone_operation', 'Developing', 'scenario', 'Return-to-Home Altitude', 'You are inspecting a residential roof surrounded by 22-meter communication towers and palm trees.', 'What should your Return-to-Home (RTH) altitude be configured to before takeoff?', ['At least 38–40 meters above home point', '5 meters to save battery', '0 meters (land immediately anywhere)', 'Same 22 meters height'], 'At least 38–40 meters above home point', 'Setting RTH 15m+ above the tallest obstacle ensures signal-loss auto-return clears every tower safely.'),
      q('q_do_03', 'drone_operation', 'Intermediate', 'true_false', 'LiPo Storage Care', 'Storing LiPo drone batteries permanently at 100% full charge for several months extends their lifespan.', ['True', 'False'], 'False', 'Storing LiPos fully charged degrades cell chemistry; store at ~50–60% (~3.8V/cell) in a fire-safe bag.'),
      q('q_do_04', 'drone_operation', 'Strong', 'multi_select', 'Pre-Flight Risk Checks', 'Which checks must occur BEFORE arming motors on site? (Select all that apply)', ['Verify zero cracks or chips on propeller blades', 'Wait for strong GPS satellite lock and recorded Home Point', 'Verify DigitalSky airspace status and wind gusts', 'Take off surrounded closely by spectators holding phones'], ['Verify zero cracks or chips on propeller blades', 'Wait for strong GPS satellite lock and recorded Home Point', 'Verify DigitalSky airspace status and wind gusts'], 'Keep spectators behind a clear safety perimeter at takeoff and landing.'),
      q('q_do_05', 'drone_operation', 'Advanced', 'ordering', 'Flight Mission Execution', 'Order the standard inspection flight lifecycle:', ['Check DigitalSky map, weather wind gusts, and walk perimeter', 'Inspect propellers, firmware, batteries, and compass calibration', 'Hover at 2m briefly to test control response and trim stability', 'Execute planned inspection passes, land by 25–30% battery, log flight hours'], [0, 1, 2, 3], 'Low-hover control verification catches compass or motor anomalies before climbing.')
    ]
  },

  // 5. Python Programming & Automation
  {
    skillId: 'python_programming',
    skillName: 'Python Programming & Automation',
    category: 'Technical',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Modifying original client CSVs in-place instead of writing cleaned outputs to a new file.',
        guidance: 'Treat raw inputs as immutable and output cleanly named `cleaned_<date>.csv` files.'
      },
      {
        mistake: 'Using floating-point floats for currency calculations causing subtle rounding drift in invoices.',
        guidance: 'Calculate financial paise as integers or Python `Decimal` rather than unrounded binary floats.'
      }
    ],
    recommendedNextSkills: ['data_analysis', 'database_management', 'workflow_automation'],
    recommendedProjects: ['Coaching Fee Defaulter Filter Script', 'Automated Certificate Batch Generator', 'Kirana Daily Expense Summarizer'],
    practicalTask: {
      id: 'task_py_csv_cleaner',
      skillId: 'python_programming',
      title: 'Write a Python Student Attendance / Fee CSV Summarizer',
      instructions: 'Write clean Python code (standard `csv` or `pandas`) that reads raw records, strips whitespace around names, skips empty rows, calculates pending fees safely, and outputs a summary dictionary/CSV.',
      starterTemplate: `import csv

def summarize_dues(rows: list[dict[str, str]]) -> dict[str, int]:
    pending_by_student: dict[str, int] = {}
    for row in rows:
        name = (row.get("name") or "").strip().title()
        if not name:
            continue
        due = int(float(row.get("due_inr") or 0))
        if due > 0:
            pending_by_student[name] = pending_by_student.get(name, 0) + due
    return pending_by_student`,
      expectedOutput: 'Working Python script handling whitespace, blank rows, and accurate rupee summation without crashing on missing values.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'link', 'file'],
      rubric: buildStandardRubric('py', ['Data Cleaning Logic', 'Safe File & Null Handling', 'Code Readability & Types', 'Client Usability'])
    },
    questions: [
      q('q_py_01', 'python_programming', 'Foundation', 'multiple_choice', 'Data Structures', 'Which Python data structure gives O(1) instant lookup when aggregating total sales per product SKU?', ['Dictionary (dict)', 'Unsorted List scanned with loop', 'Set of strings only', 'Tuple'], 'Dictionary (dict)', 'Dictionaries map unique keys (like SKU) directly to cumulative totals in constant average time.'),
      q('q_py_02', 'python_programming', 'Developing', 'scenario', 'Context Managers', 'A beginner opens 500 PDF files in a loop using `f = open(path)` without `close()`.', 'What Python construct prevents leaked file handles even when an error occurs?', ['Use `with open(path, "r", encoding="utf-8") as f:` context manager', 'Use global variables', 'Convert files to uppercase', 'Restart the script after 10 files'], 'Use `with open(path, "r", encoding="utf-8") as f:` context manager', 'The `with` statement guarantees automatic file closure when exiting the block.'),
      q('q_py_03', 'python_programming', 'Intermediate', 'true_false', 'Immutable Source Hygiene', 'Automation scripts sold to coaching centers should overwrite the user\'s original master Excel sheet directly to save disk space.', ['True', 'False'], 'False', 'Always keep source data read-only and save transformed reports to a separate output file.'),
      q('q_py_04', 'python_programming', 'Strong', 'multi_select', 'Defensive Parsing', 'When parsing real-world client CSVs exported from Google Forms, which edge cases should Python code explicitly guard against? (Select all that apply)', ['Leading/trailing whitespace around emails or phone numbers', 'Blank trailing lines or missing numeric cells', 'UTF-8 characters / regional names (`encoding="utf-8"`)', 'Assuming every user typed dates in identical YYYY-MM-DD format'], ['Leading/trailing whitespace around emails or phone numbers', 'Blank trailing lines or missing numeric cells', 'UTF-8 characters / regional names (`encoding="utf-8"`)'], 'Client CSVs routinely contain stray spaces, blank cells, and mixed encodings.'),
      q('q_py_05', 'python_programming', 'Advanced', 'ordering', 'Script Packaging Flow', 'Order the workflow to turn a raw Python automation into a tool a school receptionist can run safely:', ['Lock Python version and `requirements.txt` inside a virtual environment (`venv`)', 'Write parameterized config path + automated dry-run mode', 'Test script on 5 dirty sample rows (blanks, commas, duplicates)', 'Hand over 1-click launcher script + 1-page troubleshooting guide'], [0, 1, 2, 3], 'Reproducible dependencies, dry runs, dirty-data testing, and simple operator launch complete client handoff.')
    ]
  },

  // 6. SQL & Database Architecture
  {
    skillId: 'database_management',
    skillName: 'SQL & Database Architecture',
    category: 'Technical',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Storing comma-separated item lists ("pen,notebook,bag") inside one text column instead of a normalized line-items table.',
        guidance: 'Normalize repeating items into a child table linked by foreign key (`invoice_id`).'
      },
      {
        mistake: 'Running `UPDATE` or `DELETE` queries without first verifying the `WHERE` filter via a `SELECT`.',
        guidance: 'Always preview affected rows with `SELECT` and wrap multi-step updates in transactions.'
      }
    ],
    recommendedNextSkills: ['python_programming', 'data_analysis', 'workflow_automation'],
    recommendedProjects: ['Coaching Fee & Attendance Relational Schema', 'Library Book Lending SQL Tracker', 'Small Pharmacy Expiry Alert Query'],
    practicalTask: {
      id: 'task_db_schema',
      skillId: 'database_management',
      title: 'Design a 3-Table Normalized Schema & Reporting Query for a Coaching Hub',
      instructions: 'Write SQL DDL (`CREATE TABLE`) for `students`, `batches`, and `fee_payments` using primary/foreign keys, plus one `SELECT ... JOIN ... GROUP BY` query listing total fees collected per batch.',
      starterTemplate: `CREATE TABLE batches (
  batch_id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  monthly_fee_inr INTEGER NOT NULL
);
CREATE TABLE students (
  student_id INTEGER PRIMARY KEY,
  full_name TEXT NOT NULL,
  batch_id INTEGER REFERENCES batches(batch_id)
);
CREATE TABLE fee_payments (
  payment_id INTEGER PRIMARY KEY,
  student_id INTEGER REFERENCES students(student_id),
  amount_inr INTEGER NOT NULL,
  paid_on TEXT NOT NULL
);`,
      expectedOutput: 'Normalized schema avoiding duplicate batch names and an accurate `JOIN` query aggregating INR totals.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'file', 'link'],
      rubric: buildStandardRubric('db', ['Normalization & Keys', 'SQL Query Accuracy', 'Data Integrity Constraints', 'Schema Clarity'])
    },
    questions: [
      q('q_db_01', 'database_management', 'Foundation', 'multiple_choice', 'Relational Keys', 'What is the main role of a Foreign Key constraint between `orders.customer_id` and `customers.id`?', ['Prevents orphan orders pointing to non-existent customers', 'Encrypts passwords automatically', 'Compresses images inside the database', 'Replaces the need for backups'], 'Prevents orphan orders pointing to non-existent customers', 'Foreign keys enforce referential integrity across related tables.'),
      q('q_db_02', 'database_management', 'Developing', 'scenario', 'SQL Query Clauses', 'You need total INR revenue per payment mode (`UPI`, `Cash`) for the current month only, sorted highest first.', 'Which clause sequence filters individual rows before aggregating groups?', ['`WHERE month = ... GROUP BY payment_mode ORDER BY total DESC`', '`GROUP BY payment_mode WHERE month = ...`', '`HAVING` before `FROM`', '`ORDER BY` before `SELECT`'], '`WHERE month = ... GROUP BY payment_mode ORDER BY total DESC`', '`WHERE` filters rows prior to `GROUP BY`, while `HAVING` filters after aggregation.'),
      q('q_db_03', 'database_management', 'Intermediate', 'true_false', 'Schema Normalization', 'Storing a customer\'s phone number in 15 separate invoice rows with no separate `customers` table makes phone updates fast and error-free.', ['True', 'False'], 'False', 'Duplicating customer details across invoices causes update anomalies when numbers change.'),
      q('q_db_04', 'database_management', 'Strong', 'multi_select', 'Safe Production Queries', 'Which habits protect live databases from accidental data loss? (Select all that apply)', ['Testing `WHERE` filters with `SELECT` before running `DELETE`/`UPDATE`', 'Using parameterized queries instead of string-concatenated SQL inputs', 'Maintaining scheduled automated backups with tested restores', 'Hardcoding database admin credentials inside frontend React code'], ['Testing `WHERE` filters with `SELECT` before running `DELETE`/`UPDATE`', 'Using parameterized queries instead of string-concatenated SQL inputs', 'Maintaining scheduled automated backups with tested restores'], 'Parameterized queries block SQL injection, and pre-checking `WHERE` clauses prevents wiping tables.'),
      q('q_db_05', 'database_management', 'Advanced', 'ordering', 'SQL Execution Order', 'Order the logical sequence in which a SQL engine evaluates a `SELECT` query:', ['`FROM` & `JOIN` tables', '`WHERE` row-level filters', '`GROUP BY` & `HAVING` group filters', '`SELECT` expressions, `ORDER BY`, & `LIMIT`'], [0, 1, 2, 3], 'Understanding SQL logical execution explains why column aliases from `SELECT` cannot be filtered in `WHERE`.')
    ]
  },

  // 7. Agritech Telemetry & Soil Sensing
  {
    skillId: 'agritech_sensors',
    skillName: 'Agritech Telemetry & Soil Sensing',
    category: 'Technical',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Using cheap resistive copper-PCB soil probes that corrode and give drifting false readings in 2 weeks.',
        guidance: 'Always specify capacitive corrosion-resistant probes calibrated against actual pot dry/wet weights.'
      },
      {
        mistake: 'Mounting open ESP32 breadboards in humid greenhouses without waterproof potting or silicone sealants.',
        guidance: 'House boards inside IP65 gasket boxes with downward-facing cable glands (drip loops).'
      }
    ],
    recommendedNextSkills: ['iot_systems', 'agriculture', 'solar_maintenance'],
    recommendedProjects: ['Polyhouse Capacitive Moisture Probe Calibration', 'Drip Loop & IP65 Enclosure Assembly', 'Solar Battery Telemetry Log'],
    practicalTask: {
      id: 'task_agri_sensor_cal',
      skillId: 'agritech_sensors',
      title: 'Create a 2-Point Soil Moisture Sensor Calibration & Relay Safety Plan',
      instructions: 'Document how to calibrate raw analog ADC readings from a capacitive sensor (Air Value vs Water Value -> 0–100%), choose hysteresis thresholds so the pump doesn\'t chatter, and add a 25-second fail-safe cutoff timer.',
      starterTemplate: `# Capacitive Sensor Calibration SOP
- Air Dry Baseline (0%): Raw ADC = 3100
- Saturated Soil Baseline (100%): Raw ADC = 1450
- Pump ON Threshold: Moisture < 35% (Hysteresis OFF at > 58%)
- Max Pump Run Failsafe: Cutoff after 25s even if sensor disconnects`,
      expectedOutput: 'Repeatable math mapping ADC voltage to soil moisture % plus anti-flooding relay safeguards.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'file', 'image'],
      rubric: buildStandardRubric('ags', ['2-Point Calibration Math', 'Hysteresis & Pump Chatter', 'IP65 Moisture Protection', 'Fail-Safe Flood Cutoff'])
    },
    questions: [
      q('q_ags_01', 'agritech_sensors', 'Foundation', 'multiple_choice', 'Sensor Hardware Longevity', 'Why are capacitive soil moisture sensors strongly preferred over cheap exposed resistive probes for polyhouses?', ['Capacitive probes have insulated electrodes and do not electroplate/corrode in wet soil', 'Resistive probes measure temperature instead', 'Capacitive probes need 220V AC power', 'Resistive probes never lose accuracy'], 'Capacitive probes have insulated electrodes and do not electroplate/corrode in wet soil', 'Direct DC electrolysis rapidly destroys exposed copper pads on resistive forks.'),
      q('q_ags_02', 'agritech_sensors', 'Developing', 'scenario', 'Pump Relay Chattering', 'A moisture controller turns the pump ON at <40% moisture and OFF at >=40%, causing the relay to click rapidly ON-OFF every 3 seconds.', 'How do you stop rapid relay chatter?', ['Add hysteresis: turn pump ON below 35% and keep running until 55%', 'Remove the pump fuse', 'Shorten the cable', 'Invert the LED polarity'], 'Add hysteresis: turn pump ON below 35% and keep running until 55%', 'Hysteresis bands stabilize mechanical relays and extend pump motor life.'),
      q('q_ags_03', 'agritech_sensors', 'Intermediate', 'true_false', 'Soil Salinity vs EC', 'Soil Electrical Conductivity (EC) helps polyhouse growers verify dissolved fertilizer salt concentration in coco-peat fertigation water.', ['True', 'False'], 'True', 'Monitoring EC warns against nutrient lock-out or fertilizer burn before leaves wilt.'),
      q('q_ags_04', 'agritech_sensors', 'Strong', 'multi_select', 'Field Deployment Reliability', 'Which engineering measures protect greenhouse sensor nodes over a full monsoon season? (Select all that apply)', ['Drip loops on external sensor cables so rainwater drips off before entering glands', 'Silica gel desiccant pack inside sealed ABS enclosure', 'Firmware watchdog / max-pump runtime limit in case a tube detaches', 'Exposing bare Dupont jumper pins directly above misting nozzles'], ['Drip loops on external sensor cables so rainwater drips off before entering glands', 'Silica gel desiccant pack inside sealed ABS enclosure', 'Firmware watchdog / max-pump runtime limit in case a tube detaches'], 'Physical water deflection, desiccant control, and runtime safety keep field hardware dependable.'),
      q('q_ags_05', 'agritech_sensors', 'Advanced', 'ordering', 'Field Calibration Sequence', 'Order the calibration steps before deploying a soil node into a new nursery substrate (coco-peat vs clay):', ['Record sensor ADC reading in clean dry air (0% baseline)', 'Pack representative damp nursery substrate to field density and record saturated reading', 'Compute linear mapping formula and verify midpoint moisture pot by hand-feel', 'Enable hysteresis limits and 24-hour serial log check before live pump hookup'], [0, 1, 2, 3], 'Different substrates hold water differently, requiring substrate-matched baselines.')
    ]
  },

  // 8. Drone Operation & Aerial Mapping
  {
    skillId: 'drone_piloting',
    skillName: 'Drone Operation & Aerial Mapping',
    category: 'Technical',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Flying lawnmower survey grids with <50% image overlap, leaving giant black holes in 2D orthomosaic maps.',
        guidance: 'Configure at least 75% frontlap and 65% sidelap so photogrammetry finds matching tie points.'
      },
      {
        mistake: 'Shooting mapping photos at noon under harsh shadows with auto-exposure shifting every frame.',
        guidance: 'Lock shutter speed (>=1/1000s) and fixed white balance to stop blurry stitches and exposure striping.'
      }
    ],
    recommendedNextSkills: ['photography', '3d_printing_cad', 'drone_operation'],
    recommendedProjects: ['75%/65% Survey Grid Mission Sheet', 'Fixed-Exposure Photogrammetry Checklist', 'Campus Ground Orthomosaic Workflow'],
    practicalTask: {
      id: 'task_drone_mapping_grid',
      skillId: 'drone_piloting',
      title: 'Plan a High-Overlap Aerial Mapping Grid & Camera Exposure Setting',
      instructions: 'Create a mapping flight specification for a 4-acre agricultural plot or sports campus: flight altitude (AGL), front/side photo overlap %, gimbal pitch (-90° nadir), fixed shutter speed, and estimated battery swaps.',
      starterTemplate: `# Photogrammetry Grid Plan: 4-Acre Campus Survey
- Altitude: 55m AGL (~1.5 cm/px GSD)
- Overlap: 75% Frontlap / 70% Sidelap
- Camera: Nadir (-90°), Manual Shutter 1/1250s, Daylight White Balance
- Safety Buffer: Swap battery cleanly at 32% remaining`,
      expectedOutput: 'Stitch-ready mission configuration producing sharp tie-points with zero motion blur.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'file', 'link'],
      rubric: buildStandardRubric('drm', ['Overlap & GSD Math', 'Camera Shutter & Exposure Lock', 'Battery Swap Planning', 'Airspace Safety Hygiene'])
    },
    questions: [
      q('q_drm_01', 'drone_piloting', 'Foundation', 'multiple_choice', 'Photogrammetry Overlap', 'What minimum photo overlap is typically recommended for reliable 2D orthomosaic stitching over uniform green fields or roofs?', ['75% front overlap and 65%+ side overlap', '10% overlap', '50% front and 10% side', '1 frame covering the whole town'], '75% front overlap and 65%+ side overlap', 'Photogrammetry software needs repeated visual tie points across multiple angles to reconstruct geometry.'),
      q('q_drm_02', 'drone_piloting', 'Developing', 'scenario', 'Blurred Map Edges', 'A student flies fast at low altitude with slow auto-shutter (`1/120s`) in cloudy light, producing smeared grass blades.', 'Which two settings fix motion blur in mapping grids?', ['Faster shutter speed (>=1/1000s) + moderate cruise speed or Timed Hover-Capture', 'Turning gimbal upside down', 'Lowering ISO to 50 with 1/10s shutter', 'Enabling digital zoom'], 'Faster shutter speed (>=1/1000s) + moderate cruise speed or Timed Hover-Capture', 'High shutter speed freezes ground motion while maintaining crisp feature edges.'),
      q('q_drm_03', 'drone_piloting', 'Intermediate', 'true_false', 'Ground Sampling Distance (GSD)', 'Flying higher doubles the ground area covered per battery at the cost of a slightly larger (less sharp) Ground Sampling Distance (cm per pixel).', ['True', 'False'], 'True', 'Altitude trades spatial resolution (GSD) for broader per-flight coverage.'),
      q('q_drm_04', 'drone_piloting', 'Strong', 'multi_select', 'Real Estate & Farm Deliverables', 'Which outputs can be generated safely from a well-shot mapping grid using open-source tools like WebODM? (Select all that apply)', ['Stitched high-resolution 2D Orthomosaic map', 'Digital Surface Model (elevation contour heatmap)', 'Textured 3D terrain mesh preview', 'Underground soil pH measurement without any ground probe'], ['Stitched high-resolution 2D Orthomosaic map', 'Digital Surface Model (elevation contour heatmap)', 'Textured 3D terrain mesh preview'], 'Optical cameras cannot measure underground chemical pH directly—only surface geometry and canopy color.'),
      q('q_drm_05', 'drone_piloting', 'Advanced', 'ordering', '3D Reconstruction Workflow', 'Order the mapping workflow from client site brief to delivered orthomosaic:', ['Verify airspace, obstacles, and target plot boundaries', 'Configure 75/70 grid, manual shutter, and nadir (-90°) camera angle', 'Fly grid swapping batteries cleanly at 30% remaining', 'Process geotagged RAW/JPEG dataset in WebODM and export scaled PDF map'], [0, 1, 2, 3], 'Clean boundary planning and locked exposure save hours during stitching.')
    ]
  },

  // 9. Network & Hardware Diagnostics
  {
    skillId: 'network_troubleshooting',
    skillName: 'Network & Hardware Diagnostics',
    category: 'Technical',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Reformatting a slow PC OS before checking failing SSD SMART health, dust-clogged cooling fans, or low RAM.',
        guidance: 'Run layered Layer-1 physical/thermal and ping/DNS diagnostics before touching OS installs.'
      },
      {
        mistake: 'Blaming "the internet is broken" without separating Wi-Fi signal loss from router WAN drop or DNS failure.',
        guidance: 'Ping `192.168.1.1` (router), `1.1.1.1` (external IP), and `google.com` (DNS) in order.'
      }
    ],
    recommendedNextSkills: ['cybersecurity', 'electronics', 'repair'],
    recommendedProjects: ['Computer Lab 6-Step Network Triage Sheet', 'Dual-Band Mesh Placement Audit', 'PC Thermal & SSD Bottleneck Diagnostic'],
    practicalTask: {
      id: 'task_net_triage',
      skillId: 'network_troubleshooting',
      title: 'Document a Layered Network & Slow-PC Triage Flowchart for a School Lab',
      instructions: 'Write a logical isolation playbook separating physical cable/Wi-Fi link faults, gateway ping, external IP ping, DNS resolution, and PC thermal/RAM bottlenecks—ready for a student helpdesk.',
      starterTemplate: `# 5-Minute Lab Diagnostic Tree
Step 1 (Layer 1): Ethernet link LED ON? Cable Cat5e/Cat6 seated cleanly?
Step 2 (LAN): ping 192.168.1.1 -> Passes = Wi-Fi/Cable healthy.
Step 3 (WAN): ping 1.1.1.1 -> Passes, google.com fails = DNS fault!
Step 4 (Hardware): Check Task Manager Disk 100% (failing HDD -> SSD upgrade) & CPU temps.`,
      expectedOutput: 'Fast binary isolation workflow cutting guesswork from 45 minutes down to 5 minutes.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'file', 'link'],
      rubric: buildStandardRubric('net', ['OSI Layered Isolation', 'DNS vs WAN Distinction', 'PC Thermal & Storage Triage', 'Helpdesk Readability'])
    },
    questions: [
      q('q_net_01', 'network_troubleshooting', 'Foundation', 'scenario', 'DNS Isolation', 'A classroom computer pings `8.8.8.8` with 12ms latency, yet Chrome says "DNS_PROBE_FINISHED_NXDOMAIN" for every website.', 'Where is the fault located?', ['DNS server lookup configuration—not the physical internet cable', 'Broken monitor HDMI cable', 'Dead CPU fan', 'Insufficient printer ink'], 'DNS server lookup configuration—not the physical internet cable', 'If raw IP pings succeed, IP routing works and only hostname-to-IP translation (DNS) is broken.'),
      q('q_net_02', 'network_troubleshooting', 'Developing', 'multiple_choice', 'Wi-Fi Band Selection', 'Which Wi-Fi frequency band penetrates thick concrete walls across two rooms better, even though its peak close-range speed is slightly lower?', ['2.4 GHz', '5 GHz', '6 GHz', 'Infrared'], '2.4 GHz', 'Lower-frequency 2.4 GHz waves diffract and penetrate masonry walls much farther than 5 GHz.'),
      q('q_net_03', 'network_troubleshooting', 'Intermediate', 'true_false', '2.4GHz Channel Overlap', 'In crowded apartment buildings, selecting channels 1, 6, or 11 on 2.4 GHz avoids partial adjacent-channel interference with neighboring routers.', ['True', 'False'], 'True', 'Channels 1, 6, and 11 are the three non-overlapping 20MHz channels in the 2.4 GHz band.'),
      q('q_net_04', 'network_troubleshooting', 'Strong', 'multi_select', 'Slow Laptop Bottleneck Audit', 'An old school Windows laptop takes 4 minutes to boot and freezes when opening 3 browser tabs. Which diagnostics immediately locate hardware bottlenecks? (Select all that apply)', ['Checking Task Manager for Disk stuck at 100% (mechanical HDD bottleneck)', 'Inspecting RAM usage at 95%+ (needs 4GB -> 8GB/16GB upgrade)', 'Checking CPU temperature throttling due to dust-clogged vents', 'Replacing the mouse pad with a black cloth one'], ['Checking Task Manager for Disk stuck at 100% (mechanical HDD bottleneck)', 'Inspecting RAM usage at 95%+ (needs 4GB -> 8GB/16GB upgrade)', 'Checking CPU temperature throttling due to dust-clogged vents'], 'Spinning HDDs and thermal throttling account for the vast majority of old-laptop slowdowns.'),
      q('q_net_05', 'network_troubleshooting', 'Advanced', 'ordering', 'Diagnostic Escalation Sequence', 'Order the fastest diagnostic sequence when a school office loses internet:', ['Check modem/router power and optical LOS red blink on ISP fiber box', 'Verify LAN IP assignment (`ipconfig`) and ping default gateway', 'Test external IP (`ping 1.1.1.1`) then hostname (`nslookup`)', 'Escalate with concrete ping/LOS evidence to ISP support ticket'], [0, 1, 2, 3], 'Providing ISP engineers exact optical LOS and ping proof skips 20 minutes of repetitive Tier-1 scripting.')
    ]
  }
];
