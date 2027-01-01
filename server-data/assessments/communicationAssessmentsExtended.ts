/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * KAUSHAL SETU — EXTENDED COMMUNICATION ASSESSMENT QUESTION BANKS & RUBRICS
 * Covers remaining 5 Communication skills:
 * spoken_english_voice, grant_proposal_writing, bilingual_translation,
 * community_management, event_emceeing
 */

import type { AssessmentProfile, PracticalTask, QuestionItem } from '../../src/data/assessmentTypes.ts';

function buildCommRubric(
  prefix: string,
  criteria: [string, string, string, string]
): PracticalTask['rubric'] {
  return [
    {
      id: `${prefix}_c1`,
      name: criteria[0],
      maxPoints: 5,
      description: `Clarity, empathy, and precision in ${criteria[0].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Crystal-clear, culturally tuned messaging free of ambiguity.',
        3: 'Understood clearly with minor phrasing stiffness.',
        1: 'Confusing, overly robotic, or misaligned tone.'
      }
    },
    {
      id: `${prefix}_c2`,
      name: criteria[1],
      maxPoints: 5,
      description: `Logical structure and pacing in ${criteria[1].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Strong narrative flow, natural transitions, and disciplined structure.',
        3: 'Logical points with minor pacing jumps.',
        1: 'Disorganized or rambling sequence.'
      }
    },
    {
      id: `${prefix}_c3`,
      name: criteria[2],
      maxPoints: 5,
      description: `Audience responsiveness and ${criteria[2].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Directly engages target audience with proactive conflict/question handling.',
        3: 'Meets audience expectations adequately.',
        1: 'One-sided delivery ignoring audience context.'
      }
    },
    {
      id: `${prefix}_c4`,
      name: criteria[3],
      maxPoints: 5,
      description: `Professional reliability and ${criteria[3].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Ready for school assembly, CSR boardroom, or live public delivery.',
        3: 'Suitable for informal club use.',
        1: 'Lacks basic verification or polish.'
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

export const COMMUNICATION_ASSESSMENTS_EXTENDED: AssessmentProfile[] = [
  // 1. Spoken English & Voice Modulation
  {
    skillId: 'spoken_english_voice',
    skillName: 'Spoken English & Voice Modulation',
    category: 'Communication',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Rushing through spoken scripts in a flat monotone without strategic 1-second pauses.',
        guidance: 'Aim for ~135 words per minute with clear pauses after key points so listeners absorb numbers and ideas.'
      },
      {
        mistake: 'Filling thinking gaps with repetitive "like, basically, umm" habits during customer calls or vivas.',
        guidance: 'Replace filler words with a calm half-second silent breath before answering.'
      }
    ],
    recommendedNextSkills: ['public_speaking', 'event_emceeing', 'bilingual_translation'],
    recommendedProjects: ['60-Second Cafe Voiceover Demo', 'Parent Helpline Welcome Script', 'Peer Pronunciation Confidence Circle'],
    practicalTask: {
      id: 'task_sev_voice_script',
      skillId: 'spoken_english_voice',
      title: 'Annotate a 60-Second Voiceover Script with Pace, Pause & Stress Marks',
      instructions: 'Write a 130-word bilingual-friendly spoken intro for an educational explainer or local service IVR, explicitly marking [PAUSE 1s], **EMPHASIS** words, and breath cues for natural warm delivery.',
      starterTemplate: `# Marked Voiceover Script (~55 Seconds)
"Namaste, and welcome to **[SCHOOL STEM LAB]**! [PAUSE 0.8s]
Have you ever wondered why rooftop solar panels lose **twenty-five percent** of their daily power? [PAUSE 1s]
It isn't broken wiring—it's simply invisible monsoon dust..."`,
      expectedOutput: 'Conversational, jargon-free spoken script engineered for vocal clarity and warmth.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'audio_video', 'file'],
      rubric: buildCommRubric('sev', ['Vocal Pacing & Pauses', 'Word Stress & Modulation', 'Conversational Warmth', 'Pronunciation Clarity'])
    },
    questions: [
      q('q_sev_01', 'spoken_english_voice', 'Foundation', 'multiple_choice', 'Articulation & Pacing', 'What speaking speed gives listeners the clearest comprehension on phone explainers and presentations?', ['125–145 words per minute with deliberate short pauses', '240+ words per minute nonstop', '60 words per minute whispering', 'Speaking without pausing between sentences'], '125–145 words per minute with deliberate short pauses', 'Moderate pacing plus brief pauses improves comprehension and projects calm confidence.'),
      q('q_sev_02', 'spoken_english_voice', 'Developing', 'scenario', 'Breaking Filler Words', 'During mock client interviews, a student says "actually basically umm" four times per sentence.', 'What daily 2-minute drill eliminates filler habits fastest?', ['Record a 60-second unscripted voice note on a phone, count fillers, and practice silent 0.5-second pauses between thoughts', 'Read faster without breathing', 'Memorize 50 uncommon dictionary words', 'Speak softer'], 'Record a 60-second unscripted voice note on a phone, count fillers, and practice silent 0.5-second pauses between thoughts', 'Silent micro-pauses sound authoritative to listeners whereas "umm" breaks flow.'),
      q('q_sev_03', 'spoken_english_voice', 'Intermediate', 'true_false', 'Active Smile & Tone', 'Smiling slightly while recording warm customer welcome voiceovers subtly brightens vocal resonance even when the listener cannot see your face.', ['True', 'False'], 'True', 'Facial posture physically alters vocal tract shaping, producing noticeably warmer acoustic tone.'),
      q('q_sev_04', 'spoken_english_voice', 'Strong', 'multi_select', 'Polite Professional Phrasing', 'Which habits elevate everyday spoken English clarity with parents and clients? (Select all that apply)', ['Replacing complex academic phrases with crisp, respectful everyday words', 'Enunciating final word consonants ("helped", "next", "first") cleanly', 'Lowering pitch calmly at the end of statements rather than rising like a hesitant question', 'Using heavy slang abbreviations on formal discovery calls'], ['Replacing complex academic phrases with crisp, respectful everyday words', 'Enunciating final word consonants ("helped", "next", "first") cleanly', 'Lowering pitch calmly at the end of statements rather than rising like a hesitant question'], 'Crisp articulation and grounded downward inflection reinforce trustworthiness.'),
      q('q_sev_05', 'spoken_english_voice', 'Advanced', 'ordering', 'Peer Speaking Class Flow', 'Order a 45-minute spoken fluency coaching session for hesitant schoolmates:', ['Warm 5-min icebreaker in low-stakes pairs (no stage spotlight)', 'Model 2 real-life phone/shop dialogue roleplay cards', 'Give every learner 2 turns practicing with supportive "1 strength + 1 gentle tip" feedback', 'Assign a fun 45-second WhatsApp voice-note challenge for mid-week'], [0, 1, 2, 3], 'Pair warm-ups lower anxiety before individual feedback.')
    ]
  },

  // 2. Grant & Sponsorship Proposal Writing
  {
    skillId: 'grant_proposal_writing',
    skillName: 'Grant & Sponsorship Proposal Writing',
    category: 'Communication',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Asking sponsors vaguely for "any cash help please" with no itemized budget or visible deliverable.',
        guidance: 'Submit exact line-item budgets (e.g. ₹12,500 = 10 Arduino kits) plus clear branding/impact metrics.'
      },
      {
        mistake: 'Pitching every business with identical copy-paste letters ignoring what that donor cares about.',
        guidance: 'Align each ask to the partner\'s goals (e.g., local bank CSR literacy vs hardware store STEM kits).'
      }
    ],
    recommendedNextSkills: ['writing', 'market_research', 'crowdfunding_pitching'],
    recommendedProjects: ['₹15,000 Robotics Lab CSR Micro-Grant Deck', 'Tiered School Fest Sponsor Brochure', 'Post-Event Impact Summary Report'],
    practicalTask: {
      id: 'task_grant_onepager',
      skillId: 'grant_proposal_writing',
      title: 'Draft a 1-Page CSR / Neighborhood Sponsor Proposal with Itemized ₹ Budget',
      instructions: 'Write a structured funding ask for a school eco-composter or science kit lab: Target Beneficiaries (exact headcount), 3 Measurable Outcomes, Itemized ₹ Budget Table (₹10,000–₹25,000), and Gold/Silver Sponsor Recognition Tiers.',
      starterTemplate: `# Community Sponsor Brief: Clean-Campus Hydroponic Lab (Target: ₹18,000)
- Beneficiaries: 120 Class VII–IX students + 15kg/month fresh greens for school midday Kitchen
- Itemized Budget: PVC NFT Frame (₹7,500) + Pump & Timer (₹3,000) + Nutrients/Cups (₹4,500) + Signage (₹3,000)
- Sponsor Return: Branded plaque at lab entrance + monthly harvest photo report + assembly mention`,
      expectedOutput: 'Transparent, donor-ready proposal demonstrating clear accountability and mutual value.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 20,
      demonstrationOptions: ['text', 'file', 'link'],
      rubric: buildCommRubric('gpw', ['Impact Metrics & Alignment', 'Budget Itemization Precision', 'Sponsor Value Exchange', 'Executive Formatting'])
    },
    questions: [
      q('q_gpw_01', 'grant_proposal_writing', 'Foundation', 'multiple_choice', 'Donor Alignment', 'What makes a local bank branch or factory CSR officer most confident approving a ₹20,000 school lab grant?', ['Specific beneficiary numbers, itemized equipment bill quotes, and measurable post-project reporting', 'A 6-page emotional poem about youth dreams', 'Asking for cash without mentioning what is bought', 'Promising zero accountability receipts'], 'Specific beneficiary numbers, itemized equipment bill quotes, and measurable post-project reporting', 'Grant reviewers require transparent budget justification and verifiable beneficiary counts.'),
      q('q_gpw_02', 'grant_proposal_writing', 'Developing', 'scenario', 'Sponsorship Tiers', 'A neighborhood bookstore refuses a flat ₹15,000 event sponsorship because their annual marketing budget is tight.', 'How do you preserve the partnership cleanly?', ['Offer an in-kind or co-sponsor Silver Tier (e.g., ₹5,000 gift vouchers for winners + stall banner visibility)', 'Demand they pay ₹15,000 anyway', 'Give up immediately', 'Remove all sponsor mentions from the event'], 'Offer an in-kind or co-sponsor Silver Tier (e.g., ₹5,000 gift vouchers for winners + stall banner visibility)', 'Modular cash + in-kind prize tiers let small local merchants participate joyfully.'),
      q('q_gpw_03', 'grant_proposal_writing', 'Intermediate', 'true_false', 'Post-Grant Stewardship', 'Sending a 1-page thank-you report with photos, invoice receipts, and actual student attendance 2 weeks after the event makes sponsors far more likely to renew next year.', ['True', 'False'], 'True', 'Closing the accountability loop converts one-time donors into recurring patrons.'),
      q('q_gpw_04', 'grant_proposal_writing', 'Strong', 'multi_select', 'Essential Proposal Sections', 'Which components belong in every serious micro-grant or sponsorship proposal? (Select all that apply)', ['Problem statement backed by local data/observation', 'Timeline of project milestones from purchase to showcase', 'Transparent itemized budget table matching quotes', 'Unverified claims of guaranteeing national press TV coverage'], ['Problem statement backed by local data/observation', 'Timeline of project milestones from purchase to showcase', 'Transparent itemized budget table matching quotes'], 'Honest timelines, verified costs, and grounded problem statements sustain institutional trust.'),
      q('q_gpw_05', 'grant_proposal_writing', 'Advanced', 'ordering', 'Grant Campaign Sequence', 'Order the lifecycle of securing sponsorship for a school innovation club:', ['Define exact equipment goal, student headcount, and itemized ₹ budget', 'Research 10 aligned local CSR firms, rotary clubs, or alumni businesses', 'Deliver concise 2-page pitch deck with tiered benefits and book 10-min intro', 'Execute project, collect vendor bills, and send 1-page photo impact report'], [0, 1, 2, 3], 'Clean alignment before pitching saves effort and boosts conversion.')
    ]
  },

  // 3. Bilingual Translation & Localization
  {
    skillId: 'bilingual_translation',
    skillName: 'Bilingual Translation & Localization',
    category: 'Communication',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Translating idioms word-for-word via raw machine tools so clinics or parents receive comical or robotic sentences.',
        guidance: 'Localize meaning, respectful pronouns (Aap/Ji/regional equivalents), and cultural examples naturally.'
      },
      {
        mistake: 'Changing crucial safety measurements, medicine dosages, or legal prices during translation.',
        guidance: 'Double-check every numeral, date, currency symbol, and warning notice word-for-word against the source.'
      }
    ],
    recommendedNextSkills: ['writing', 'spoken_english_voice', 'copywriting_storytelling'],
    recommendedProjects: ['Clinic Bilingual Patient Instruction Card', 'School Circular Parent Localization', 'Subtitled Educational Video Pack'],
    practicalTask: {
      id: 'task_biling_localize',
      skillId: 'bilingual_translation',
      title: 'Localize an English Clinic / School Notice into Natural Regional Bilingual Copy',
      instructions: 'Take a 90-word formal notice (e.g., Monsoon Dengue Safety or Parent Fee Portal Guide), rewrite it in warm plain English, localize it into respectful Hinglish/Regional conversational phrasing, and list 3 terms kept intentionally in English for everyday clarity.',
      starterTemplate: `# Localization Deliverable: Diagnostic Lab Fasting Notice
- Source: "Ensure 12-hr nocturnal fasting excluding plain H2O prior to phlebotomy."
- Plain English: "Please do not eat or drink tea/milk for 12 hours before your morning blood test (plain water is fine)."
- Regional Localized Note: Clear respectful family instruction keeping familiar words like "Blood Test" and "Water" clear instead of overly archaic textbook words.`,
      expectedOutput: 'Culturally natural, safety-accurate localization prioritizing real parent/patient comprehension.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'file'],
      rubric: buildCommRubric('btl', ['Cultural & Tone Localization', 'Numeral & Safety Accuracy', 'Glossary Consistency', 'Zero Machine-Translation Stiffness'])
    },
    questions: [
      q('q_btl_01', 'bilingual_translation', 'Foundation', 'multiple_choice', 'Translation vs Localization', 'How does "localization" differ from literal word-for-word translation?', ['Localization adapts idioms, honorifics, units (₹/kg), and everyday vocabulary so the text feels naturally written for local readers', 'Localization only translates headlines and skips body paragraphs', 'Localization uses random slang', 'Literal translation is always better for patient warnings'], 'Localization adapts idioms, honorifics, units (₹/kg), and everyday vocabulary so the text feels naturally written for local readers', 'Natural localized copy removes stiffness while preserving exact facts.'),
      q('q_btl_02', 'bilingual_translation', 'Developing', 'scenario', 'Machine Translation Pitfall', 'An automated translator turns a bakery\'s "Fresh Whole-Wheat Loaf" into an unnatural formal textbook phrase nobody in town uses.', 'How do skilled bilingual localizers polish product menus?', ['Preserve widely understood loanwords ("Fresh Atta Bread") alongside friendly regional descriptions', 'Keep only complex Sanskritized terms', 'Delete all product names', 'Print English words in reverse order'], 'Preserve widely understood loanwords ("Fresh Atta Bread") alongside friendly regional descriptions', 'Shoppers recognize everyday market terms far faster than obscure dictionary substitutions.'),
      q('q_btl_03', 'bilingual_translation', 'Intermediate', 'true_false', 'Number & Dosage Verification', 'In bilingual medical or bank notices, verifying every digit, phone number, and unit (ml vs mg, ₹500 vs ₹50) is critical during final proofreading.', ['True', 'False'], 'True', 'Mistranscribed digits or units in medical or financial leaflets create severe safety hazards.'),
      q('q_btl_04', 'bilingual_translation', 'Strong', 'multi_select', 'Glossary & Quality Control', 'When localizing a 15-screen mobile app or school handbook across two students, what keeps terminology consistent? (Select all that apply)', ['Building a shared 20-term bilingual glossary (e.g., how "Submit", "Cart", "Receipt" are always rendered)', 'Checking that translated Hindi/regional strings still fit cleanly inside mobile UI buttons without wrapping off-screen', 'Reading localized audio/captions aloud to catch robotic rhythm', 'Letting each student pick totally different words for the same menu button'], ['Building a shared 20-term bilingual glossary (e.g., how "Submit", "Cart", "Receipt" are always rendered)', 'Checking that translated Hindi/regional strings still fit cleanly inside mobile UI buttons without wrapping off-screen', 'Reading localized audio/captions aloud to catch robotic rhythm'], 'Shared glossaries and UI text-expansion checks keep multi-screen localizations crisp.'),
      q('q_btl_05', 'bilingual_translation', 'Advanced', 'ordering', 'TEP QA Process', 'Order the professional TEP (Translate–Edit–Proofread) workflow for a client booklet:', ['Read full source doc to lock context, audience register, and shared term glossary', 'Draft natural target-language adaptation rather than stiff literal clauses', 'Cross-verify facts, numerals, URLs, and tone consistency sentence-by-sentence', 'Final layout proofread inside actual flyer/app frame before client sign-off'], [0, 1, 2, 3], 'Checking final text inside real layout boxes catches awkward line breaks and clipped scripts.')
    ]
  },

  // 4. Community Building & Moderation
  {
    skillId: 'community_management',
    skillName: 'Community Building & Moderation',
    category: 'Communication',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Leaving a WhatsApp/Discord learning community unmoderated until spam forwards drown out real discussion.',
        guidance: 'Publish 4 clear community rules at join-time and run consistent weekly engagement prompts.'
      },
      {
        mistake: 'Trying to silence polite negative feedback instead of resolving concerns transparently in public view.',
        guidance: 'Acknowledge valid concerns respectfully, move private account details to DM, and post the resolution.'
      }
    ],
    recommendedNextSkills: ['social_media_marketing', 'communication', 'event_emceeing'],
    recommendedProjects: ['Neighborhood Study Club Charter & Rules', '30-Day WhatsApp Community Calendar', 'Calm Conflict De-escalation Playbook'],
    practicalTask: {
      id: 'task_comm_charter',
      skillId: 'community_management',
      title: 'Design a 30-Day Community Charter, Welcome Ritual & Moderation SOP',
      instructions: 'Create a lightweight launch kit for an RWA garden group, school coding guild, or alumni WhatsApp community: 5 Clear Rules, Automated Welcome Pin, Weekly Content Rituals (Mon/Wed/Fri), and a 3-Step Spam/Conflict Response Template.',
      starterTemplate: `# Community Ops Kit: School Makers Guild (Discord/WhatsApp)
- Welcome Pin: Introduce Name + 1 current build + Goal for the month!
- Rules: (1) Constructive critiques only (2) No unrelated spam forwards (3) Credit original creators.
- Weekly Rituals: Mon Share-Your-Goal | Wed Help-Desk Hour | Fri Show-and-Tell Photo.`,
      expectedOutput: 'Warm, structured community framework preventing ghost-town silence and spam.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'file', 'link'],
      rubric: buildCommRubric('cmg', ['Rule Clarity & Safety', 'Engagement Ritual Rhythm', 'Conflict De-Escalation Tact', 'Member Onboarding Warmth'])
    },
    questions: [
      q('q_cmg_01', 'community_management', 'Foundation', 'multiple_choice', 'Onboarding Rituals', 'What single welcome step converts quiet lurking newcomers into active contributors inside a learning group?', ['A warm pinned welcome post prompting a simple 1-line intro ("Name + What you\'re building this week")', 'Sending a 12-page legal terms PDF', 'Tagging everyone every 2 hours', 'Banning questions for the first 30 days'], 'A warm pinned welcome post prompting a simple 1-line intro ("Name + What you\'re building this week")', 'Low-friction welcome rituals break the first-post barrier safely.'),
      q('q_cmg_02', 'community_management', 'Developing', 'scenario', 'Off-Topic Spam Forwards', 'Two members start flooding a neighborhood organic-gardening WhatsApp group with political videos and chain forwards.', 'How should a skilled moderator address this respectfully?', ['Remove/flag the off-topic posts calmly, post a polite reminder of Group Rule #2 in chat, and reinforce via brief private message if repeated', 'Start an angry argument in the group', 'Delete the entire community', 'Mute everyone forever without explanation'], 'Remove/flag the off-topic posts calmly, post a polite reminder of Group Rule #2 in chat, and reinforce via brief private message if repeated', 'Consistent rule enforcement preserves group focus without public hostility.'),
      q('q_cmg_03', 'community_management', 'Intermediate', 'true_false', 'Public Empathy, Private Specifics', 'When a member posts a complaint about a delayed delivery or workshop link, acknowledging publicly with empathy and resolving order specifics via DM preserves group trust.', ['True', 'False'], 'True', 'Bystanders notice respectful responsiveness while sensitive user details remain private.'),
      q('q_cmg_04', 'community_management', 'Strong', 'multi_select', 'Sustaining Active Communities', 'Which practices build lasting engagement across a 200-member school club or parent community? (Select all that apply)', ['Spotlight active member wins every Friday', 'Keep recurring predictable weekly polls/prompts so people know when to check in', 'Co-opt reliable early contributors as volunteer peer mentors', 'Spam 9 promotional offers daily without starting conversations'], ['Spotlight active member wins every Friday', 'Keep recurring predictable weekly polls/prompts so people know when to check in', 'Co-opt reliable early contributors as volunteer peer mentors'], 'Peer recognition and predictable weekly rituals grow community ownership organically.'),
      q('q_cmg_05', 'community_management', 'Advanced', 'ordering', 'Community Launch Sequence', 'Order the phases for launching a thriving local club or product community:', ['Seed 10–15 enthusiastic core members before wide public invites', 'Pin clear Code of Conduct and 1-line intro prompt', 'Establish predictable 2x-weekly discussion/showcase rituals', 'Measure active replies/attendees monthly and elevate engaged peers as co-hosts'], [0, 1, 2, 3], 'Launching into an empty room kills momentum; seeding 10 core voices first guarantees lively energy.')
    ]
  },

  // 5. Event Hosting & Stage Anchor
  {
    skillId: 'event_emceeing',
    skillName: 'Event Hosting & Stage Anchor',
    category: 'Communication',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Reading robotic "Next we call upon..." cue cards verbatim while ignoring audience energy or microphone glitches.',
        guidance: 'Craft engaging 1-sentence guest bridges and prepare 2 spontaneous 60-second recovery bridges for AV delays.'
      },
      {
        mistake: 'Mispronouncing guest names, titles, or local sponsor brand names on stage.',
        guidance: 'Confirm exact phonetic name pronunciation with every speaker backstage 15 minutes before curtains.'
      }
    ],
    recommendedNextSkills: ['public_speaking', 'event_planning', 'spoken_english_voice'],
    recommendedProjects: ['Minute-to-Minute Stage Run Sheet', 'Guest Phonetic Pronunciation Card', 'Live Stage Delay Recovery Script'],
    practicalTask: {
      id: 'task_emcee_runsheet',
      skillId: 'event_emceeing',
      title: 'Build a Stage Anchor Run-Sheet & Buffer Bridge Script for a 2-Hour Showcase',
      instructions: 'Draft a minute-to-minute cue sheet covering High-Energy Hook Opening, Guest Introduction Formula (Achievement -> Relevance -> Warm Welcome), Backstage AV Check, and two 60-second Audience Crowd Fillers in case a laptop HDMI stalls.',
      starterTemplate: `# Stage Cue Sheet: Inter-School Innovation Showcase (10:00–12:00)
- 10:00 [HOOK]: Interactive show-of-hands question + crisp 45s event overview (NO dull welcome reading)
- 10:08 [GUEST INTRO]: Phonetic check ("Dr. Sunita Deshmukh") -> 2 impact facts -> warm applause cue
- [PLAN B BUFFER]: "While our team connects the drone feed, shout out one app on your phone you couldn't live without..."`,
      expectedOutput: 'Poised, time-disciplined emcee cue deck covering smooth transitions and crisis recovery.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'audio_video', 'file'],
      rubric: buildCommRubric('emc', ['Opening Hook & Pacing', 'Speaker Transition Bridges', 'Technical Glitch Recovery', 'Run-Sheet Time Discipline'])
    },
    questions: [
      q('q_emc_01', 'event_emceeing', 'Foundation', 'multiple_choice', 'Mic & Soundcheck Discipline', 'What backstage habit prevents awkward silence or mispronounced chief guest names once on stage?', ['Arriving 30 min early to check wireless mic gain and verify phonetic pronunciation of every guest name in person', 'Improvising guest designations on the spot', 'Standing right in front of the loud PA speaker pointing the mic at it', 'Skipping rehearsal to keep energy fresh'], 'Arriving 30 min early to check wireless mic gain and verify phonetic pronunciation of every guest name in person', 'Preparation backstage frees the anchor to command the room warmly and avoid screeching feedback.'),
      q('q_emc_02', 'event_emceeing', 'Developing', 'scenario', 'Live AV Delay Recovery', 'The keynote speaker\'s presentation laptop freezes on stage, creating an awkward 90-second wait in front of 250 parents and students.', 'How should a prepared anchor bridge the gap effortlessly?', ['Keep warm eye contact, run a quick interactive 2-question audience raise-hands poll or share a 1-sentence thematic story tied to the talk', 'Stand silently staring at the technician', 'Announce loudly "Our tech team messed up again!"', 'End the event early'], 'Keep warm eye contact, run a quick interactive 2-question audience raise-hands poll or share a 1-sentence thematic story tied to the talk', 'Prepared interactive crowd bridges protect event dignity and keep energy warm.'),
      q('q_emc_03', 'event_emceeing', 'Intermediate', 'true_false', 'Speaker Intro Framing', 'A tight 30-second guest introduction sharing why this topic helps TODAY\'S audience beats reading a 4-minute chronological resume.', ['True', 'False'], 'True', 'Short relevance-focused intros build genuine excitement before the speaker steps up.'),
      q('q_emc_04', 'event_emceeing', 'Strong', 'multi_select', 'Keeping Programs On Schedule', 'An annual day is running 15 minutes behind before lunch. Which anchor techniques recover time gracefully? (Select all that apply)', ['Trimming your own transition banter from 60s down to crisp 15s bridges', 'Walking backstage to flash discreet "2 min / Wrap" hand cues coordinated with the organizer', 'Giving audience clear energy resets ("Stand and stretch 15 seconds!") between long panels', 'Reading 10 extra pages of sponsor thank-you addresses spontaneously'], ['Trimming your own transition banter from 60s down to crisp 15s bridges', 'Walking backstage to flash discreet "2 min / Wrap" hand cues coordinated with the organizer', 'Giving audience clear energy resets ("Stand and stretch 15 seconds!") between long panels'], 'Anchors control event tempo by tightening transitions and coordinating discreet speaker time signals.'),
      q('q_emc_05', 'event_emceeing', 'Advanced', 'ordering', 'Showcase Hosting Timeline', 'Order the professional anchor preparation & stage lifecycle:', ['Obtain full run-of-show, sponsor shoutouts, and guest bios 48 hours ahead', 'Write concise punchy transition cards + 2 emergency crowd-poll fillers', 'Conduct onstage mic check, confirm guest phonetic pronunciations, and mark stage exit points', 'Hold room energy cleanly, protect run-sheet clock, and close with memorable call-to-action'], [0, 1, 2, 3], 'Clean cue cards + onstage soundcheck turn good speakers into trusted event hosts.')
    ]
  }
];
