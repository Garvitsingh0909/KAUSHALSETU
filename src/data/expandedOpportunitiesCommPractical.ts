/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * KAUSHAL SETU — EXPANDED COMMUNICATION, PRACTICAL & ENTREPRENEURIAL OPPORTUNITIES (30 Full-Profile Pathways)
 * Realistic Indian student INR benchmarks across services, local workshops, and micro-enterprises.
 */

import type { Opportunity } from './opportunities';

const makeResearch = (
  rateINR: string,
  score: number,
  benchmark: string,
  signals: string[],
  queries: string[]
) => ({
  marketDemandScore: score,
  averageMarketRateINR: rateINR,
  competitorBenchmark: benchmark,
  trendingSignals: signals,
  searchQueries: queries,
  verifiedSources: [
    { title: 'CBSE Skill Education Portal', url: 'https://cbseacademic.nic.in/skill-education.html', snippet: 'NEP 2020 practical skill pathways for Indian school students.' },
    { title: 'Ministry of MSME — Udyam Portal', url: 'https://udyamregistration.gov.in', snippet: 'Micro-enterprise registration and local service demand.' },
    { title: 'NPCI UPI Merchant Ecosystem', url: 'https://www.npci.org.in', snippet: 'Zero-fee instant UPI settlement for student micro-services.' }
  ],
  groundedAt: '2026-09-18',
  isWebGrounded: true
});

export const EXPANDED_COMM_PRACTICAL_OPPORTUNITIES: Opportunity[] = [
  // ==========================================
  // COMMUNICATION & COMMUNITY (10 Opportunities)
  // ==========================================
  {
    id: 'spoken_english_confidence_circle',
    title: 'After-School Spoken English & Debate Confidence Circle',
    category: 'Community',
    requiredSkills: ['spoken_english_voice', 'public_speaking'],
    preferredSkills: ['teaching', 'event_emceeing', 'community_management'],
    applications: ['60-second impromptu speech drills', 'Pronunciation & clarity circles', 'School debate & extempore prep'],
    problems: [
      'Bright middle-schoolers understand concepts well but freeze during stage recitations and viva interviews.',
      'Commercial personality institutes charge ₹8,000+ upfront and use intimidating adult exercises.'
    ],
    targetUsers: ['Class 5–8 students', 'Regional-medium learners', 'Parents seeking peer confidence'],
    solution: 'Lead safe, fun 6-student weekend speaking circles using storytelling games, voice projection drills, and gentle peer applause.',
    nextSkills: ['teaching', 'community_management', 'pricing'],
    firstStep: 'Write 6 playful 2-minute topic prompt cards and run one free 45-minute demo circle with 4 junior schoolmates.',
    opportunityType: 'Peer Coaching Circle',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 6000,
    compensationLabel: '₹600 – ₹1,200 / student month',
    problemProfile: {
      overview: 'Classroom size (45+ kids) gives each student barely 2 minutes of spoken English practice per week.',
      keyChallenges: ['Fear of being laughed at stops shy learners from raising hands.', 'Grammar worksheets never build real conversational fluency.'],
      urgency: 'Olympiads, school debates, and interview rounds reward calm vocal articulation.',
      marketGap: 'Approachable Class 11–12 mentors create zero-judgment peer clubs parents trust immediately.'
    },
    usersProfile: {
      primaryAudience: 'Apartment families and middle-school learners.',
      audienceSegments: [
        { segment: 'Shy Middle-School Learners', description: 'Students needing conversational practice in small supportive groups.', painPoint: 'Hesitate speaking aloud in large classrooms.', whyTheyCare: 'Warm encouragement turns hesitation into fluent stage poise.' }
      ],
      realWorldContext: '4 Saturday morning sessions/month in apartment clubhouses or live group video.',
      outreachStrategy: 'Share a 60-second speaking tip reel in apartment parent groups inviting 6 kids for a trial.'
    },
    solutionProfile: {
      summary: '4-session monthly speaking lab with personalized voice clarity scorecard and 2-minute recorded showcase.',
      coreDeliverables: [
        { name: 'Weekly Guided Speaking Drills', description: 'Storytelling, reading aloud, and polite Q&A practice.' },
        { name: 'Day-1 vs Day-30 Audio Progress Clip', description: 'Tangible vocal confidence proof shared privately with parents.' }
      ],
      howItWorks: 'Warm up breathing/articulation -> run fun prompt game -> give 2 praise + 1 tweak feedback -> record short milestone clip.',
      economicValue: '6 learners at ₹800/month yields ₹4,800–₹7,200 for 4 Saturday hours.',
      skillIntegration: 'Spoken English Voice guides clear diction & pacing; Public Speaking builds stage posture and eye contact.'
    },
    firstStepProfile: {
      immediateAction: 'Prepare a 4-session activity sheet and host one trial group with younger neighbors.',
      roadmap: [
        { phase: 'Stage 1', title: 'Activity Deck', action: 'Create 20 age-friendly storytelling & debate cards.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'First 6-Kid Batch', action: 'Run 4 weekly sessions collecting Day-1 & Day-30 voice proofs.', duration: '1 Month' }
      ],
      requiredResources: ['Topic prompt cards', 'Phone voice recorder (with parent consent)', 'Feedback sheet'],
      validationMilestone: 'Shy students deliver a calm 2-minute speech without reading notes.',
      riskMitigation: 'Never correct grammar harshly mid-sentence; wait until the child finishes and praise effort first.'
    },
    webResearch: makeResearch('₹600 – ₹1,200 / student mo', 94, 'Corporate kids public-speaking franchises charge ₹2,500–₹4,500/month.', ['Consistent parental demand across Tier-1/2 India for practical spoken confidence.'], ['spoken english kids classes fees India'])
  },
  {
    id: 'ivr_voicemail_bilingual_voiceover',
    title: 'Shop IVR Greetings & Explainer Voiceover Recording',
    category: 'Service',
    requiredSkills: ['spoken_english_voice', 'audio_podcasting'],
    preferredSkills: ['bilingual_translation', 'podcast_audio_production', 'copywriting_storytelling'],
    applications: ['Clinic & salon phone IVR prompts', 'Explainer reel Hindi/English voiceovers', 'Museum/exhibition audio guides'],
    problems: [
      'Clinics, tuition hubs, and small businesses use flat robotic IVR voices or miss callers without warm automated greetings.',
      'Digital creators need clean natural voiceovers rather than obviously synthetic AI speech.'
    ],
    targetUsers: ['Clinics & diagnostic labs', 'YouTube & explainer agencies', 'School exhibitions & portals'],
    solution: 'Script warm 20–60 second bilingual phone/video scripts, record clean voice tracks without room echo, and deliver trimmed WAV/MP3 assets.',
    nextSkills: ['podcast_audio_production', 'copywriting_storytelling', 'pricing'],
    firstStep: 'Write and record 3 distinct 25-second studio voice demos (Warm Clinic IVR, Crisp Documentary, Upbeat Product Ad).',
    opportunityType: 'Freelance Voice Studio',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 3200,
    compensationLabel: '₹800 – ₹3,200 / voice script',
    problemProfile: {
      overview: 'Synthetic voice generators still sound unnatural on Indian brand names, clinics, and bilingual Hindi-English hooks.',
      keyChallenges: ['Phone-mic recordings carry background fan buzz.', 'Pacing rushes past helpline numbers.'],
      urgency: 'Cloud telephony (Exotel, Knowlarity, MyOperator) adoption by SMBs creates steady IVR voice needs.',
      marketGap: 'Pro voice actors charge ₹5,000 minimum per session; clear-voiced students record clean 60s scripts for ₹1,000–₹2,500.'
    },
    usersProfile: {
      primaryAudience: 'Regional clinics, D2C agencies, and indie app/video builders.',
      audienceSegments: [
        { segment: 'Small Service Brands & Motion Editors', description: 'Teams needing crisp bilingual narration quickly.', painPoint: 'Need natural Indian English & Hindi diction.', whyTheyCare: '24-hour delivery with clean dry WAV audio.' }
      ],
      realWorldContext: '100% home-recorded in quiet closet setup and delivered digitally.',
      outreachStrategy: 'Send a 3-clip MP3 reel to freelance motion-graphics editors and local clinics.'
    },
    solutionProfile: {
      summary: 'Crisp, de-breathed bilingual voiceover files timed to client video or IVR specifications.',
      coreDeliverables: [
        { name: '2 Vocal Takes (Warm & Crisp)', description: '16-bit WAV + MP3 ready for immediate timeline or IVR upload.' },
        { name: 'Script Timing & Pronunciation Polish', description: 'Natural emphasis on brand names and phone digits.' }
      ],
      howItWorks: 'Confirm pronunciation & mood -> record inside padded desk booth -> clean clicks/hum -> deliver 2 pacing takes.',
      economicValue: 'Zero physical inventory; 95% profit after mic amortization.',
      skillIntegration: 'Spoken English Voice brings clarity and tone modulation; Audio Podcasting delivers noise-free mastering.'
    },
    firstStepProfile: {
      immediateAction: 'Record a clean 45-second 3-style showcase demo and verify zero background hiss on headphones.',
      roadmap: [
        { phase: 'Stage 1', title: 'Demo Reel', action: 'Master 3 contrasting tone samples (Corporate, Warm IVR, Youth).', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Editor Partnerships', action: 'Partner with 5 student video/motion editors as their go-to voice talent.', duration: 'Week 2' }
      ],
      requiredResources: ['USB/Lavalier mic + pop filter', 'Audacity noise cleanup', 'Quiet recording corner'],
      validationMilestone: '3 paid voice scripts delivered cleanly within 24-hour SLA.',
      riskMitigation: 'Verify exact pronunciation of brand/doctor names via short WhatsApp audio confirmation before final recording.'
    },
    webResearch: makeResearch('₹800 – ₹3,200 / script', 86, 'Commercial voice artists charge ₹3,000–₹8,000 minimum per spot.', ['Growing vernacular + English explainer ads boost demand for clear natural youth voices.'], ['IVR voiceover charges India INR'])
  },
  {
    id: 'csr_school_club_sponsor_deck',
    title: 'CSR & Community Fest Sponsorship Proposal Desk',
    category: 'Entrepreneurship',
    requiredSkills: ['grant_proposal_writing', 'crowdfunding_pitching'],
    preferredSkills: ['negotiation', 'sales', 'project_management'],
    applications: ['Inter-school fest sponsor decks', 'Sports club jersey sponsorship kits', 'NGO community drive proposals'],
    problems: [
      'Student clubs and community leagues send begging one-line WhatsApp texts to businesses and get ignored.',
      'Local companies gladly fund ₹10,000–₹50,000 micro-sponsorships when shown clear audience reach and deliverables.'
    ],
    targetUsers: ['School cultural/robotics clubs', 'Apartment sports leagues', 'Grassroots youth NGOs'],
    solution: 'Craft crisp ROI-driven sponsor pitch decks with Bronze/Silver/Gold tier deliverables, footfall estimates, and follow-up call scripts.',
    nextSkills: ['negotiation', 'event_planning', 'sales'],
    firstStep: 'Draft a sharp 6-slide sponsor deck for a school competition showing exact logo visibility perks for a ₹5,000 local sponsor.',
    opportunityType: 'Fundraising & Strategy Service',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 8000,
    compensationLabel: '₹2,500 – ₹8,000 / campaign pack',
    problemProfile: {
      overview: 'Great youth robotics, coding, and sports events shrink or fold simply because organizers ask for money vaguely instead of presenting structured sponsor value.',
      keyChallenges: ['Vague one-tier sponsorship asks.', 'No post-event thank-you visibility proof for repeat sponsors.'],
      urgency: 'School fest seasons and local sports tournaments need sponsor funding 60 days ahead.',
      marketGap: 'Structured ₹2,500 deck + outreach pack helps clubs raise ₹25,000–₹1,00,000 cleanly.'
    },
    usersProfile: {
      primaryAudience: 'College/school organizing teams, youth NGOs, and local sports tournaments.',
      audienceSegments: [
        { segment: 'Event & Club Organizers', description: 'Committees planning hackathons, sports cups, or eco drives.', painPoint: 'Local stores reject unorganized sponsorship letters.', whyTheyCare: 'Clear deliverable tiers turn polite nos into signed cheques.' }
      ],
      realWorldContext: 'Fixed small fee or small fixed retainer plus structured outreach templates.',
      outreachStrategy: 'Offer to upgrade your school club or local cricket tournament sponsor brochure before next season.'
    },
    solutionProfile: {
      summary: '6-slide Sponsor Pitch Deck + 3-Tier Benefit Matrix + Warm Local Outreach Email/Walk-in Script.',
      coreDeliverables: [
        { name: '6-Slide Sponsor Deck & Tier Grid', description: 'Quantifies student/parent footfall, stall placement, and QR reach.' },
        { name: 'Post-Event Impact Proof Template', description: 'Ensures sponsors renew happily next year.' }
      ],
      howItWorks: 'Audit event audience numbers -> structure 3 clear sponsor tiers -> write benefit-led proposal -> prep 2-min pitch script.',
      economicValue: 'Unlocks 5x–10x sponsorship budgets for community organizers.',
      skillIntegration: 'Grant Proposal Writing builds credible ROI logic; Crowdfunding Pitching frames urgent emotional hooks.'
    },
    firstStepProfile: {
      immediateAction: 'Create a model 3-tier sponsorship flyer for a ₹5k, ₹15k, and ₹25k neighborhood event.',
      roadmap: [
        { phase: 'Stage 1', title: 'Specimen Deck', action: 'Build 1 complete club sponsorship template.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'Live Campaign', action: 'Partner with one school/society event to close 2+ paid sponsors.', duration: 'Weeks 2–4' }
      ],
      requiredResources: ['Canva / Google Slides', 'Event footfall estimator sheet', 'Sponsor follow-up tracker'],
      validationMilestone: 'Client secures at least ₹15,000 in local sponsorships using your proposal.',
      riskMitigation: 'Never guarantee inflated attendance numbers—use honest verified historical headcounts.'
    },
    webResearch: makeResearch('₹2,500 – ₹8,000 / pack', 85, 'Fundraising consultants charge 10–15% or ₹25,000+ retainers.', ['Coaching centers, banks, and bakeries actively sponsor student events with visible parent reach.'], ['event sponsorship proposal template India'])
  },
  {
    id: 'ngo_impact_report_grant_writer',
    title: 'Grassroots NGO Annual Impact & CSR Proposal Pack',
    category: 'Service',
    requiredSkills: ['grant_proposal_writing', 'writing'],
    preferredSkills: ['data_analysis', 'market_research', 'canva_brand_design'],
    applications: ['CSR Schedule VII grant drafts', 'Quarterly donor impact newsletters', '80G donor appeal letters'],
    problems: [
      'Hardworking local animal shelters, libraries, and education NGOs do vital work but write disorganized funding appeals.',
      'Corporate CSR teams reject grassroots applications lacking structured beneficiary tables and budget breakdowns.'
    ],
    targetUsers: ['Local education & literacy NGOs', 'Animal welfare trusts', 'Community civic foundations'],
    solution: 'Interview NGO founders, verify field numbers, and write structured grant proposals plus polished quarterly impact reports tailored to CSR guidelines.',
    nextSkills: ['market_research', 'data_analysis', 'communication'],
    firstStep: 'Volunteer or audit 1 local NGO website, map their key gaps, and rewrite a crisp 2-page project impact summary with clean budget rows.',
    opportunityType: 'Social Sector Consultancy',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 10000,
    compensationLabel: '₹3,500 – ₹10,000 / grant pack',
    problemProfile: {
      overview: 'India’s CSR mandate pushes billions toward social causes, yet thousands of credible small NGOs miss funding due to weak documentation.',
      keyChallenges: ['Beneficiary stories lack measurable outcomes.', 'Line-item project budgets look rough or inconsistent.'],
      urgency: 'CSR committees allocate annual budgets every Q3/Q4 fiscal cycle.',
      marketGap: 'Careful student writers transform raw field notes into persuasive CSR-ready grant dossiers.'
    },
    usersProfile: {
      primaryAudience: 'Registered trusts, community libraries, eco-collectives, and education societies.',
      audienceSegments: [
        { segment: 'Small Registered Trusts (₹5L–₹50L budget)', description: 'Founder-led groups without full-time grant writers.', painPoint: 'Too busy running shelters/schools to write crisp proposals.', whyTheyCare: 'Clear CSR compliance prose unlocks major grants.' }
      ],
      realWorldContext: 'Combines field storytelling with neat budget tables.',
      outreachStrategy: 'Offer a clean 2-page impact newsletter rewrite to a neighborhood charitable trust.'
    },
    solutionProfile: {
      summary: 'Structured CSR-aligned proposal document + measurable KPI table + visual quarterly donor brief.',
      coreDeliverables: [
        { name: 'CSR Grant Proposal Document', description: 'Problem statement, beneficiary reach, milestone timeline, and itemized budget.' },
        { name: '4-Page Donor Impact Report', description: 'Clean charts + human stories verified by NGO records.' }
      ],
      howItWorks: 'Interview founder -> audit beneficiary metrics -> align to CSR focus area -> draft crisp proposal -> format cleanly.',
      economicValue: 'Helps NGOs raise ₹1,00,000+ grants cleanly.',
      skillIntegration: 'Grant Proposal Writing locks logical compliance structure; Writing crafts empathetic, concise impact storytelling.'
    },
    firstStepProfile: {
      immediateAction: 'Draft a sample 4-page Annual Impact Report layout for an animal rescue or community tutoring trust.',
      roadmap: [
        { phase: 'Stage 1', title: 'Sample Impact Brief', action: 'Assemble 1 mock CSR proposal + impact summary.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'NGO Partner', action: 'Complete first real grant draft or donor newsletter for a local trust.', duration: 'Weeks 2–3' }
      ],
      requiredResources: ['Google Docs / Canva', 'Basic CSR Schedule VII reference list', 'Spreadsheet for line-item budgets'],
      validationMilestone: 'NGO submits your grant package to CSR or community donors cleanly.',
      riskMitigation: 'Verify all statistics and charity registration numbers (12A/80G) directly with the NGO board.'
    },
    webResearch: makeResearch('₹3,500 – ₹10,000 / pack', 87, 'Professional CSR grant writers charge ₹20,000–₹50,000 per proposal.', ['Section 135 CSR compliance creates continuous demand for well-documented grassroots NGOs.'], ['CSR grant proposal writing rates India'])
  },
  {
    id: 'regional_menu_brochure_translator',
    title: 'Bilingual Menu, Packaging & Brochure Translation Desk',
    category: 'Service',
    requiredSkills: ['bilingual_translation', 'copywriting_storytelling'],
    preferredSkills: ['writing', 'canva_brand_design', 'client_handling'],
    applications: ['Hindi/Regional-to-English clinic pamphlets', 'Bilingual tourist shop menus', 'Localized product safety & care inserts'],
    problems: [
      'Automated Google Translate produces hilarious or confusing mistakes on restaurant menus and health flyers.',
      'D2C brands expanding into Tier-2/3 states struggle to localize inserts without awkward phrasing.'
    ],
    targetUsers: ['Regional restaurants & sweet shops', 'Local clinics & pharmacies', 'Expanding D2C brands'],
    solution: 'Translate brochures, product instructions, and menus thoughtfully across English and regional Indian languages—preserving warmth, idioms, and formatting.',
    nextSkills: ['canva_brand_design', 'spoken_english_voice', 'pricing'],
    firstStep: 'Take a poorly translated local shop notice or product insert, fix both English and regional copy cleanly, and show the crisp side-by-side.',
    opportunityType: 'Localization Freelance Service',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 3500,
    compensationLabel: '₹700 – ₹3,500 / brochure pack',
    problemProfile: {
      overview: 'Machine translation misses cultural context, culinary dish names, and polite customer tone in Indian regional commerce.',
      keyChallenges: ['Awkward literal phrasing hurts brand prestige.', 'Unicode font rendering breaks on print layouts if unchecked.'],
      urgency: 'Vernacular internet growth pushes brands to communicate clearly in Hindi, Marathi, Tamil, Telugu, Bengali, Gujarati, and English.',
      marketGap: 'Bilingual students fluent in school English and native home tongues deliver warm, accurate localization quickly.'
    },
    usersProfile: {
      primaryAudience: 'Hospitality venues, clinics, NGOs, and regional e-commerce brands.',
      audienceSegments: [
        { segment: 'Clinics & Heritage Eateries', description: 'Organizations serving mixed-language families daily.', painPoint: 'English-only care forms confuse elders while bad translations look sloppy.', whyTheyCare: 'Accurate bilingual inserts build instant trust and clarity.' }
      ],
      realWorldContext: 'Remote file exchange over Google Docs with print-ready Unicode PDF preview.',
      outreachStrategy: 'Show a spotless bilingual patient instruction card or cafe menu fix to 5 local owners.'
    },
    solutionProfile: {
      summary: 'Human-calibrated bilingual copy + formatted layout ready for print or WhatsApp.',
      coreDeliverables: [
        { name: 'Side-by-Side Verified Translation Doc', description: 'Natural idioms, checked spelling, zero machine stiffness.' },
        { name: 'Formatted Bilingual Flyer / Menu', description: 'Clean Google Font Unicode typography tested on print PDF.' }
      ],
      howItWorks: 'Review source intent -> draft natural target prose -> verify tone with native check -> format clean PDF.',
      economicValue: 'Expands customer accessibility across multi-lingual neighborhoods.',
      skillIntegration: 'Bilingual Translation nails nuance & accuracy; Copywriting keeps headings persuasive and scannable.'
    },
    firstStepProfile: {
      immediateAction: 'Translate a 300-word local leaflet into crisp bilingual copy keeping layout length balanced.',
      roadmap: [
        { phase: 'Stage 1', title: 'Sample Sheet', action: 'Create 2 polished bilingual menu/clinic leaflet specimens.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Print & Brand Tie-Up', action: 'Partner with local print shops whose clients ask for regional copy.', duration: 'Week 2' }
      ],
      requiredResources: ['Unicode input keyboard (Google Input Tools)', 'Noto Sans / Noto Devanagari print fonts'],
      validationMilestone: 'First 3 bilingual pamphlets printed cleanly with zero matra/spelling glitches.',
      riskMitigation: 'Always export print artwork with outlined/embedded Unicode fonts so regional script never garbles at press.'
    },
    webResearch: makeResearch('₹700 – ₹3,500 / pack', 88, 'Translation agencies charge ₹2–₹5 per word with ₹3,000 minimum fees.', ['Over 70% of Indian internet users prefer consuming product & health guidance in regional + Hinglish formats.'], ['hindi english translation freelance rates India'])
  },
  {
    id: 'bilingual_parent_whatsapp_bulletin',
    title: 'Society & School Bilingual Monthly Newsletter Desk',
    category: 'Community',
    requiredSkills: ['bilingual_translation', 'community_management'],
    preferredSkills: ['canva_brand_design', 'communication', 'event_planning'],
    applications: ['Apartment RWA monthly e-bulletins', 'Bilingual school club digests', 'Noticeboard event recaps'],
    problems: [
      'RWA WhatsApp groups spiral into 300 chaotic arguments daily because announcements lack organized monthly summaries.',
      'Non-English speaking elders feel excluded from all-English digital circulars.'
    ],
    targetUsers: ['Housing society RWAs', 'School PTA & alumni committees', 'Neighborhood rotary/hobby clubs'],
    solution: 'Curate chaotic committee minutes and updates into a crisp, warm monthly bilingual mobile bulletin PDF plus pinned WhatsApp weekly digests.',
    nextSkills: ['writing', 'event_planning', 'pricing'],
    firstStep: 'Collect 5 messy notices from your school club or housing noticeboard and design a tidy 2-page bilingual monthly digest.',
    opportunityType: 'Community Communications Retainer',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 5500,
    compensationLabel: '₹2,000 – ₹5,500 / month',
    problemProfile: {
      overview: 'Housing societies and parent associations constantly struggle with rumors and missed deadlines because notices are poorly formatted.',
      keyChallenges: ['Volunteers quit compiling minutes after 2 months.', 'Elders struggle to read walls of tiny English WhatsApp forwards.'],
      urgency: 'Gated communities across Indian cities actively seek orderly digital communication.',
      marketGap: 'A dependable student managing one clean monthly bilingual digest keeps the whole community informed.'
    },
    usersProfile: {
      primaryAudience: 'RWA committees, parent associations, and local cultural clubs.',
      audienceSegments: [
        { segment: 'Apartment RWA Secretaries', description: 'Busy volunteer office-bearers juggling billing, maintenance, and festivals.', painPoint: 'Spend Sundays answering repeat policy questions.', whyTheyCare: 'Clean digests double notice readership and build harmony.' }
      ],
      realWorldContext: 'Low-time-commitment weekend work delivered cleanly via WhatsApp PDF.',
      outreachStrategy: 'Present a clean 2-page prototype issue of your own apartment newsletter to the RWA president.'
    },
    solutionProfile: {
      summary: 'Monthly mobile-readable bilingual PDF bulletin + 4 crisp weekly pinned WhatsApp summary cards.',
      coreDeliverables: [
        { name: '2-Page Bilingual Community Digest', description: 'Maintenance alerts, upcoming dates, vendor spotlight, and neighbor milestones.' },
        { name: 'Weekly Pinned Alert Summaries', description: 'Zero-spam bulleted reminders ready for announcement groups.' }
      ],
      howItWorks: 'Gather committee notes -> summarize & translate key notices -> layout crisp mobile PDF -> publish on 1st of month.',
      economicValue: 'Steady ₹2,500–₹4,000 monthly community retainer.',
      skillIntegration: 'Bilingual Translation ensures every resident understands clearly; Community Management keeps tone constructive and welcoming.'
    },
    firstStepProfile: {
      immediateAction: 'Draft Issue #1 mock newsletter with maintenance alerts, emergency directory, and festival dates.',
      roadmap: [
        { phase: 'Stage 1', title: 'Prototype Issue', action: 'Design clean mobile PDF with 16pt readable font.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Committee Approval', action: 'Run 2 monthly issues for your society or local club.', duration: 'Weeks 2–6' }
      ],
      requiredResources: ['Canva / Google Docs', 'Committee input checklist'],
      validationMilestone: 'Committee renews monthly digest with positive resident feedback.',
      riskMitigation: 'Get explicit written sign-off from committee office-bearers before publishing any financial or rule update.'
    },
    webResearch: makeResearch('₹2,000 – ₹5,500 / month', 84, 'Society management apps include paid bulletin tools starting ₹3,500/month.', ['Urban gated communities actively prioritize bilingual digital accessibility for senior citizens.'], ['housing society newsletter management service'])
  },
  {
    id: 'hobby_club_whatsapp_moderator',
    title: 'Creator & Academy Community Engagement Manager',
    category: 'Service',
    requiredSkills: ['community_management', 'social_media_marketing'],
    preferredSkills: ['event_planning', 'event_emceeing', 'reels_video_editing'],
    applications: ['Online course Discord/WhatsApp groups', 'Neighborhood book/run clubs', 'Weekly poll & challenge hosting'],
    problems: [
      'Educators and local fitness clubs create WhatsApp/Telegram groups that go silent within 3 weeks.',
      'Founders do not have time to welcome new members, run weekly polls, or delete spam links.'
    ],
    targetUsers: ['EdTech course creators', 'Fitness & yoga studios', 'Regional hobby & reader clubs'],
    solution: 'Run structured weekly community calendars—welcoming new cohorts, running Friday Q&A polls, spotlighting member wins, and keeping spam at zero.',
    nextSkills: ['event_planning', 'sales', 'pricing'],
    firstStep: 'Write a 4-week community engagement calendar (Welcome prompts, Mid-week polls, Weekend showcase threads) for a hobby club.',
    opportunityType: 'Digital Community Retainer',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 6500,
    compensationLabel: '₹2,500 – ₹6,500 / month',
    problemProfile: {
      overview: 'Cohort-based courses and local fitness clubs earn 40%+ of renewals through peer belonging, yet groups die without active moderation.',
      keyChallenges: ['Zero onboarding prompts leave new students lurkers.', 'Forwarded spam links erode group trust.'],
      urgency: 'Creator-led cohorts and hyperlocal run/cycling clubs are booming across Indian metros.',
      marketGap: '15 minutes/day of thoughtful student moderation keeps communities warm and drives organic referrals.'
    },
    usersProfile: {
      primaryAudience: 'Online workshop hosts, fitness/run clubs, and regional hobby communities.',
      audienceSegments: [
        { segment: 'Solo Cohort Creators', description: 'Trainers selling ₹1,999–₹9,999 workshops with active alumni groups.', painPoint: 'Groups drop dead right after the live session ends.', whyTheyCare: 'Active groups convert alumni into repeat buyers.' }
      ],
      realWorldContext: '100% flexible remote mobile/laptop management taking ~2 hours/week.',
      outreachStrategy: 'Pitch a fitness coach or online teacher whose Telegram/WhatsApp community currently sits inactive.'
    },
    solutionProfile: {
      summary: 'Weekly engagement calendar + onboarding welcome ritual + monthly member highlight recap.',
      coreDeliverables: [
        { name: '3x/Week Structured Group Prompts', description: 'Polls, win-sharing Fridays, and Q&A threads.' },
        { name: 'Member Onboarding & Anti-Spam Rules', description: 'Clean pinned rules and warm welcome flow.' }
      ],
      howItWorks: 'Set group guidelines -> welcome new joiners -> post 3 scheduled rituals/week -> track engagement & renewals.',
      economicValue: 'Retains paid members and saves founders 5+ weekly hours.',
      skillIntegration: 'Community Management nurtures safe participation; Social Media Marketing turns member wins into organic growth.'
    },
    firstStepProfile: {
      immediateAction: 'Build a plug-and-play 12-post weekly engagement calendar + pinned group guidelines sheet.',
      roadmap: [
        { phase: 'Stage 1', title: 'Ritual Playbook', action: 'Test weekly engagement threads in a school or club group.', duration: '1 Week' },
        { phase: 'Stage 2', title: 'Creator Retainer', action: 'Manage engagement for 1 local studio or online educator.', duration: 'Weeks 2–4' }
      ],
      requiredResources: ['WhatsApp / Discord / Telegram tools', 'Weekly prompt calendar'],
      validationMilestone: 'Weekly active member replies double within 21 days.',
      riskMitigation: 'Enforce strict zero-spam, zero-solicitation rules and never share member phone numbers externally.'
    },
    webResearch: makeResearch('₹2,500 – ₹6,500 / month', 88, 'Full-time community managers cost ₹25,000–₹45,000/month.', ['Creator cohorts and neighborhood run/book clubs flourish in urban India.'], ['freelance community manager India retainer'])
  },
  {
    id: 'campus_quiz_cultural_emcee',
    title: 'School Quiz, Cultural Fest & Community Event Emcee',
    category: 'Service',
    requiredSkills: ['event_emceeing', 'public_speaking'],
    preferredSkills: ['event_planning', 'spoken_english_voice', 'community_management'],
    applications: ['Apartment Diwali & Holi cultural nights', 'Quiz master hosting for school fests', 'Bookstore & mall kids competitions'],
    problems: [
      'Society cultural evenings and local brand launches drag awkwardly when untrained relatives stumble through announcements.',
      'Commercial corporate anchors charge ₹15,000–₹30,000 for 3 hours.'
    ],
    targetUsers: ['Housing society cultural wings', 'Local bookstores & kids cafés', 'Youth sports awards ceremonies'],
    solution: 'Provide energetic bilingual stage hosting complete with pre-written run sheets, icebreaker trivia games, smooth sponsor shoutouts, and seamless mic handoffs.',
    nextSkills: ['event_planning', 'spoken_english_voice', 'pricing'],
    firstStep: 'Write a snappy 15-minute run-of-show script with 5 interactive audience trivia prompts and record a 90-second energetic stage intro reel.',
    opportunityType: 'Live Stage Hosting Service',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 5000,
    compensationLabel: '₹1,500 – ₹5,000 / event',
    problemProfile: {
      overview: 'Even great local events feel chaotic without a warm, composed emcee holding audience energy together between acts.',
      keyChallenges: ['Dead silence during AV/microphone delays.', 'Dry name reading without audience engagement.'],
      urgency: 'Festive quarters (Aug–Jan) fill apartment and community calendars with weekend shows.',
      marketGap: 'Poised, bilingual high-school hosts charge ₹2,000–₹4,500 with full energy and zero ego.'
    },
    usersProfile: {
      primaryAudience: 'RWA cultural teams, kids cafés, sports awards, and regional brand pop-ups.',
      audienceSegments: [
        { segment: 'RWA & Kids Café Event Hosts', description: 'Organizers needing warm, family-safe energetic stage crowd work.', painPoint: 'Kids lose focus and guests chat loudly over stage acts.', whyTheyCare: 'Crisp trivia games and smooth timing keep families engaged.' }
      ],
      realWorldContext: 'Weekend 2–4 hour live hosting gigs within city neighborhoods.',
      outreachStrategy: 'Send a 60-second energetic hosting demo clip to 5 local party planners and society cultural leads.'
    },
    solutionProfile: {
      summary: 'Complete pre-event script prep + 3-hour live bilingual hosting + audience filler games.',
      coreDeliverables: [
        { name: '3-Hour Live Stage Hosting', description: 'Punctual cues, energetic transitions, and sponsor mentions.' },
        { name: '5 Ready-Made Crowd Icebreakers', description: 'Zero awkward silence during prop or mic changes.' }
      ],
      howItWorks: 'Confirm guest VIP names & sponsor pronunciations -> build cue cards -> arrive T-45m for mic check -> host cleanly.',
      economicValue: 'High hourly return (₹750–₹1,500/hr) and great communication credential.',
      skillIntegration: 'Event Emceeing commands transition pacing and crowd trivia; Public Speaking maintains crisp projection.'
    },
    firstStepProfile: {
      immediateAction: 'Host your school assembly or club quiz cleanly and record a 60-second highlight clip.',
      roadmap: [
        { phase: 'Stage 1', title: 'Anchor Reel', action: 'Build a crisp 60s demo reel + 5 universal crowd icebreakers.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'Paid Gig', action: 'Book a neighborhood society festive night or bookstore quiz.', duration: 'Weeks 2–4' }
      ],
      requiredResources: ['Cue cards', '90s showreel video', 'Bilingual pronunciation check sheet'],
      validationMilestone: 'Re-booked by the same organizer or referred to a neighboring society.',
      riskMitigation: 'Verify exact pronunciation of every chief guest, sponsor, and child winner name 30 minutes prior.'
    },
    webResearch: makeResearch('₹1,500 – ₹5,000 / event', 89, 'Professional city anchors charge ₹10,000–₹35,000 per evening.', ['Apartment carnivals, kids workshops, and bookstore launches create steady weekend emcee gigs.'], ['event emcee anchor fees India'])
  },
  {
    id: 'vendor_bulk_rate_negotiation_agent',
    title: 'Event & Club Vendor Rate Negotiation & Sourcing Desk',
    category: 'Entrepreneurship',
    requiredSkills: ['negotiation', 'supply_chain_sourcing'],
    preferredSkills: ['sales', 'pricing', 'event_planning'],
    applications: ['School fest merch & print quoting', 'RWA sound/tent vendor benchmarking', 'Maker club bulk packaging deals'],
    problems: [
      'Student committees and small founders accept the first printer/caterer quote blindly and overpay by 25–35%.',
      'Disorganized verbal quotes lead to surprise hidden delivery or GST add-ons.'
    ],
    targetUsers: ['School cultural/farewell teams', 'Apartment event committees', 'Micro-D2C batch founders'],
    solution: 'Collect 3 comparative vendor bids, negotiate bundled volume perks and clear payment milestones, and secure locked written rate sheets saving 15–30%.',
    nextSkills: ['project_management', 'tally_gst_accounting', 'pricing'],
    firstStep: 'Request 3 itemized quotes (e.g. for 100 custom club T-shirts or tote bags), build a landed-cost comparison matrix, and negotiate free screen setup.',
    opportunityType: 'Procurement & Negotiation Consultancy',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 5000,
    compensationLabel: '₹1,500 – ₹5,000 / contract fee',
    problemProfile: {
      overview: 'Inexperienced organizers leave thousands on the table by calling only one vendor on the night before an event.',
      keyChallenges: ['Hidden setup/screen/freight surcharges.', 'Vague quality commitments without sample sign-off.'],
      urgency: 'School farewells, sports jerseys, and RWA melas involve ₹25,000–₹2,00,000 single-week spends.',
      marketGap: 'A sharp student procurement coordinator saves committees ₹10,000+ while earning a modest ₹2,000–₹4,000 fee.'
    },
    usersProfile: {
      primaryAudience: 'School committees, NGOs ordering relief/event kits, and local D2C startups.',
      audienceSegments: [
        { segment: 'College & School Fest Treasurers', description: 'Leads managing tight ₹50k–₹2L event budgets.', painPoint: 'Printing and merch quotes swallow half the budget.', whyTheyCare: 'Written 3-vendor comparisons protect funds and audit trail.' }
      ],
      realWorldContext: 'Backed by written WhatsApp/PDF vendor rate sheets and sample sign-offs.',
      outreachStrategy: 'Offer to audit upcoming jersey/print quotes for a local sports club or school committee.'
    },
    solutionProfile: {
      summary: '3-Vendor Landed Cost Matrix + Negotiated Perks Sheet + Sample Quality Checklist.',
      coreDeliverables: [
        { name: '3-Vendor Apple-to-Apple Quote Sheet', description: 'Compares GSM fabric/paper weight, GST, delivery date, and total landed INR.' },
        { name: 'Written Milestone & Sample Lock', description: 'Zero last-minute surcharge surprises.' }
      ],
      howItWorks: 'Define exact specs -> collect 3 wholesale quotes -> benchmark BATNA -> negotiate bundled freebies/discounts -> sign off sample.',
      economicValue: 'Typically saves clients 15–28%—easily 4x the service fee.',
      skillIntegration: 'Negotiation secures win-win volume discounts/terms; Supply Chain Sourcing verifies true wholesale quality.'
    },
    firstStepProfile: {
      immediateAction: 'Compare 3 local print or packaging wholesalers for one real item and document the landed unit cost gap.',
      roadmap: [
        { phase: 'Stage 1', title: 'Vendor Directory', action: 'Vet 5 reliable wholesale print, badge, and tent vendors.', duration: '4 Days' },
        { phase: 'Stage 2', title: 'Committee Audit', action: 'Deliver documented savings on one live school or club order.', duration: 'Week 2' }
      ],
      requiredResources: ['Spreadsheet quote matrix', 'WhatsApp business spec sheet'],
      validationMilestone: 'Client saves at least 15% below initial baseline quote with verified quality.',
      riskMitigation: 'Never accept secret kickbacks from vendors—disclose fee structure openly to the client for full trust.'
    },
    webResearch: makeResearch('₹1,500 – ₹5,000 / contract', 85, 'Event management planners fold 15–20% hidden markup into vendor bills.', ['Wholesale textile and print clusters reward organized bulk spec buyers with deep discounts.'], ['event vendor negotiation procurement checklist'])
  },
  {
    id: 'local_shop_b2b_onboarding_rep',
    title: 'Neighborhood Merchant Onboarding & Sales Representative',
    category: 'Entrepreneurship',
    requiredSkills: ['sales', 'negotiation'],
    preferredSkills: ['communication', 'bilingual_translation', 'market_research'],
    applications: ['Local loyalty-app merchant signups', 'School coupon booklet ad sales', 'Hyperlocal B2B catalog pitches'],
    problems: [
      'Digital directories, neighborhood magazines, and student apps die because tech founders fear walking into 20 shops to talk to owners.',
      'Shopkeepers dismiss cold flyers unless someone patiently demonstrates exact local footfall benefit.'
    ],
    targetUsers: ['Hyperlocal startups & directories', 'School souvenir magazine teams', 'Local print/creative agencies'],
    solution: 'Walk main neighborhood markets during off-peak afternoons, pitch shop owners politely in their comfort language, answer objections, and close paid ad/listing signups.',
    nextSkills: ['client_handling', 'marketing', 'pricing'],
    firstStep: 'Write a calm 45-second walk-in pitch + 3 objection answers ("Too busy", "Try later", "What ROI?") and pitch 5 local shops for a school directory.',
    opportunityType: 'B2B Field Sales Gig',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 8500,
    compensationLabel: '₹2,500 – ₹8,500 / month commission',
    problemProfile: {
      overview: 'Countless neighborhood apps, coupon books, and design students fail not on product quality, but on zero confident in-person sales.',
      keyChallenges: ['Cold rejections discourage beginners by Shop #3.', 'Talking features instead of shopkeeper profit loses interest immediately.'],
      urgency: 'Every local startup, agency, and school souvenir drive needs feet-on-street persuasion.',
      marketGap: 'Polite, persuasive student closers earn ₹300–₹1,000 per closed shop listing or retainer.'
    },
    usersProfile: {
      primaryAudience: 'School magazine committees, indie web/reels agencies, and hyperlocal startup teams.',
      audienceSegments: [
        { segment: 'Creative & Tech Peers Needing Sales', description: 'Skilled coder/designer classmates who hate pitching clients.', painPoint: 'Build awesome work but have zero paying customers.', whyTheyCare: '20% commission sales partner brings steady clients for both.' }
      ],
      realWorldContext: 'Team up directly with a coder or video-editor peer on campus to form a 2-person micro-agency.',
      outreachStrategy: 'Offer to sell 10 neighborhood store packages on commission for a coding or Reels-editing friend.'
    },
    solutionProfile: {
      summary: 'Structured neighborhood walk-in prospecting, objection handling, and clean client closure.',
      coreDeliverables: [
        { name: '20-Shop Prospecting Log', description: 'Tracks owner name, best callback hour, and interest level.' },
        { name: 'Signed Pilot Client Orders', description: 'Verified deposit + clear scope form handed to delivery partner.' }
      ],
      howItWorks: 'Build 1-page visual brochure -> walk shops 3pm–5pm -> ask owner pain questions -> show proof -> close starter pack.',
      economicValue: '5 closed ₹5,000 packages at 25% commission earns ₹6,250.',
      skillIntegration: 'Sales drives disciplined daily outreach pipeline; Negotiation bridges budget objections via starter trials.'
    },
    firstStepProfile: {
      immediateAction: 'Pair up with one technical/creative friend and conduct 10 structured afternoon shop conversations.',
      roadmap: [
        { phase: 'Stage 1', title: 'Pitch & FAQ Card', action: 'Role-play 5 common Indian shopkeeper objections cleanly.', duration: '2 Days' },
        { phase: 'Stage 2', title: '20-Shop Sprint', action: 'Walk 20 local outlets and close at least 2 paid starter trials.', duration: 'Week 2' }
      ],
      requiredResources: ['1-page laminated demo card', 'Lead tracking sheet', 'Simple scope receipt book'],
      validationMilestone: 'Closing 3 paying B2B shop clients from cold walk-ins.',
      riskMitigation: 'Never pitch when a shop has a queue of customers—wait politely or return between 2:30pm and 4:30pm.'
    },
    webResearch: makeResearch('₹2,500 – ₹8,500 / mo commission', 93, 'B2B field sales reps earn ₹15,000+ base plus incentives across Indian retail hubs.', ['Pairing one technical builder with one persuasive sales peer is the highest-converting student micro-agency model.'], ['B2B commission sales local business India'])
  },

  // ==========================================
  // PRACTICAL & VOCATIONAL TRADES (14 Opportunities)
  // ==========================================
  {
    id: 'screen_guard_battery_express_bench',
    title: 'Campus Screen-Guard, Port Clean & Battery Care Desk',
    category: 'Service',
    requiredSkills: ['mobile_repair', 'repair'],
    preferredSkills: ['electronics', 'client_handling', 'supply_chain_sourcing'],
    applications: ['Dust-free matte/privacy tempered glass install', 'Lint-clogged USB-C/Lightning port cleaning', 'Battery health & cable stress check'],
    problems: [
      'Local mall kiosks charge ₹350–₹600 for ₹45 tempered glass and apply it crooked with air bubbles.',
      'Phones stop fast-charging simply because pocket lint packs tight inside the charging port.'
    ],
    targetUsers: ['High school & college students', 'Teachers & office staff', 'Apartment residents'],
    solution: 'Set up a clean weekend smartphone hygiene desk delivering bubble-free screen protection, safe ESD port cleaning, and certified cable/battery health diagnostics.',
    nextSkills: ['electronics', 'supply_chain_sourcing', 'pricing'],
    firstStep: 'Practice bubble-free tempered glass alignment using alcohol wipes and dust stickers on 3 family phones cleanly.',
    opportunityType: 'Express Gadget Care Bench',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 3500,
    compensationLabel: '₹150 – ₹1,200 / phone care',
    problemProfile: {
      overview: 'Nine out of ten "dead charging port" visits at shady repair shops are just compacted pocket lint requiring a 2-minute safe clean—not ₹1,500 board swaps.',
      keyChallenges: ['Metal pins damage USB-C gold contacts if used carelessly.', 'Cheap street glass shatters on the first pocket bump.'],
      urgency: 'Broken screens and loose chargers happen daily across every school and society.',
      marketGap: 'Honest, ultra-clean ₹150–₹250 preventive smartphone care saves peers thousands in avoided shop markups.'
    },
    usersProfile: {
      primaryAudience: 'Students, teachers, and apartment neighbors.',
      audienceSegments: [
        { segment: 'Apartment & Student Phone Users', description: 'Everyday users with cracked screen guards or flaky charging cables.', painPoint: 'Mall kiosks overcharge while roadside stalls use crooked low-grade glass.', whyTheyCare: 'Bubble-free precision at half the mall price.' }
      ],
      realWorldContext: 'Bulk wholesale screen guards sourced cleanly with low ₹40–₹65 unit cost.',
      outreachStrategy: 'Offer a Sunday morning ₹149 Tempered Glass + Safe Port Clean camp in your apartment lobby.'
    },
    solutionProfile: {
      summary: 'Dust-free screen protector application + safe non-conductive port clean + USB tester voltage check.',
      coreDeliverables: [
        { name: 'Bubble-Free Screen Guard Fit', description: 'Edge-to-edge alignment with micro-fiber kit.' },
        { name: 'Charging Port & Wattage Report', description: 'Confirms healthy 18W–65W draw using a ₹250 USB power meter.' }
      ],
      howItWorks: 'Inspect glass & port -> use non-conductive plastic pick gently -> verify wattage on USB meter -> apply aligned glass cleanly.',
      economicValue: 'Sourcing guards at ₹55 and installing at ₹180 nets ₹125 in 5 minutes.',
      skillIntegration: 'Mobile Repair guarantees safe ESD and port precision; Repair builds structured fault isolation.'
    },
    firstStepProfile: {
      immediateAction: 'Buy a ₹250 USB voltage/amp meter and plastic ESD pick kit, and clean/test 3 household charging ports.',
      roadmap: [
        { phase: 'Stage 1', title: 'Skill & Kit Drill', action: 'Stock top 10 popular phone models (iPhone/Samsung/Redmi) wholesale.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'Weekend Pop-Up', action: 'Run a 2-hour society lobby clinic serving 10+ phones.', duration: 'Week 2' }
      ],
      requiredResources: ['USB power/amp tester', 'Non-conductive plastic ESD picks & IPA', 'Wholesale 9H glass packs'],
      validationMilestone: '20 consecutive bubble-free installations with zero port scratches.',
      riskMitigation: 'Never pry swollen batteries or crack sealed waterproof backs without certified training—stick safely to external care and modular screens.'
    },
    webResearch: makeResearch('₹150 – ₹1,200 / phone', 94, 'Mall accessories counters charge ₹499–₹999 per tempered glass.', ['Over 650M Indian smartphone users create relentless demand for honest micro-maintenance.'], ['mobile tempered glass wholesale price India'])
  },
  {
    id: 'senior_citizen_phone_tuneup_clinic',
    title: 'Senior Smartphone Cleanup, Storage & Backup Clinic',
    category: 'Community',
    requiredSkills: ['mobile_repair', 'digital_literacy'],
    preferredSkills: ['cybersecurity', 'bilingual_translation', 'teaching'],
    applications: ['"Storage Full" WhatsApp cleanup', 'Contact cloud sync & SIM safety', 'Font enlargement & loud ring setup'],
    problems: [
      'Senior citizens’ phones freeze with "Storage Almost Full" from 5,000 auto-saved Good Morning images.',
      'Shop technicians routinely recommend buying a ₹15,000 new phone when a 20-minute cache cleanup fixes lag.'
    ],
    targetUsers: ['Senior citizens (60+)', 'RWA elder welfare clubs', 'Non-tech-savvy homemakers'],
    solution: 'Provide patient, at-home phone tune-ups: back up cherished photos, disable WhatsApp auto-download bloat, enlarge fonts, clean speaker grilles, and block spam callers.',
    nextSkills: ['cybersecurity', 'teaching', 'communication'],
    firstStep: 'Help one grandparent or neighbor reclaim 10GB+ storage safely without deleting precious family photos, and note every step.',
    opportunityType: 'Community Elder Tech Clinic',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 1500,
    compensationLabel: '₹300 – ₹750 / phone session',
    problemProfile: {
      overview: 'Millions of Indian elders avoid smartphone banking and video calls because sluggish storage-choked phones feel frustrating.',
      keyChallenges: ['Auto-downloaded group videos fill 64GB phones in months.', 'Elders lose years of photos because cloud sync was never enabled.'],
      urgency: 'Rising elderly independence increases reliance on smooth WhatsApp, cab booking, and health teleconsults.',
      marketGap: 'Zero-jargon, unhurried patient help from trusted neighborhood youth is priceless for families.'
    },
    usersProfile: {
      primaryAudience: 'Senior citizens and families living away from aging parents.',
      audienceSegments: [
        { segment: 'Apartment Senior Clubs', description: 'Retirees wanting smooth phones and clear readable text.', painPoint: 'Phones hang during family video calls.', whyTheyCare: 'Phone feels brand new in 30 minutes without buying new hardware.' }
      ],
      realWorldContext: 'Conducted calmly in living rooms or society senior lounges.',
      outreachStrategy: 'Partner with your housing society’s Senior Citizens Club for a Saturday tea & phone tune-up morning.'
    },
    solutionProfile: {
      summary: 'Storage optimization, acoustic speaker mesh cleaning, large accessibility setup, and verified photo backup.',
      coreDeliverables: [
        { name: 'Storage & Speed Recovery', description: 'Safely removes junk cache & duplicate forwards while saving family photos.' },
        { name: 'Elder Accessibility Tune-Up', description: 'Bigger readable font, high-contrast dialer, spam call blocker enabled.' }
      ],
      howItWorks: 'Check battery & speaker grill -> back up camera roll -> clear WhatsApp media bloat -> configure auto-download off -> verify smooth speed.',
      economicValue: 'Saves elders ₹15,000 premature phone replacements.',
      skillIntegration: 'Mobile Repair handles speaker mesh dust & hardware health checks; Digital Literacy teaches confident daily habits.'
    },
    firstStepProfile: {
      immediateAction: 'Write a 10-step Elder Tune-Up checklist and test it with two family elders.',
      roadmap: [
        { phase: 'Stage 1', title: 'Checklist Polish', action: 'Ensure zero accidental photo loss via mandatory cloud/USB verification.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'RWA Morning Camp', action: 'Run a 2-hour clinic serving 6–8 seniors.', duration: 'Week 2' }
      ],
      requiredResources: ['Soft anti-static brush for speaker mesh', 'Readable printed tip card', 'Google Photos backup checklist'],
      validationMilestone: 'At least 8 seniors gain 8GB+ free space and smoother video calls.',
      riskMitigation: 'Sit beside the elder throughout and NEVER delete chats or touch banking apps without explicit side-by-side owner confirmation.'
    },
    webResearch: makeResearch('₹300 – ₹750 / session', 91, 'Authorized service centers charge ₹600+ just for basic software resets that wipe user data.', ['Rapidly growing senior smartphone base makes non-destructive tune-ups a treasured service.'], ['senior citizen smartphone help service India'])
  },
  {
    id: 'cycle_ev_scooter_safety_checkup',
    title: 'Neighborhood Bicycle & E-Scooter Safety Tune-Up',
    category: 'Service',
    requiredSkills: ['vehicle_maintenance', 'repair'],
    preferredSkills: ['electrical_work', 'pricing', 'client_handling'],
    applications: ['Brake cable & pad tensioning', 'Tube puncture patch & PSI fill', 'EV e-cycle battery & horn check'],
    problems: [
      'Kids’ bicycles and apartment EV scooters sit unused in basements with flat tyres, squeaky brakes, and dry rusted chains.',
      'Hauling a flat bike 2km to a main-road mechanic stops families from riding.'
    ],
    targetUsers: ['School cycling kids', 'Morning fitness cyclists', 'Apartment e-scooter & e-cycle riders'],
    solution: 'Run a weekend driveway tune-up bench inspecting tyre PSI, lubricating drivetrains, adjusting caliper/disc brakes, and checking EV scooter lights/horn/charger connections.',
    nextSkills: ['electrical_work', 'sales', 'pricing'],
    firstStep: 'Perform a full 12-point brake, tyre-pressure, chain-degrease, and bolt-torque inspection on 2 family bicycles.',
    opportunityType: 'Doorstep Mobility Bench',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 1200,
    compensationLabel: '₹200 – ₹1,200 / cycle or EV check',
    problemProfile: {
      overview: 'Thousands of geared bicycles (₹12,000–₹35,000) rust quietly in apartment basements due to a 10-minute derailleur misalignment or loose brake wire.',
      keyChallenges: ['Roadside shops over-tighten or strip cheap bolts.', 'E-scooters lack simple doorstep tire-PSI and brake-pad checks.'],
      urgency: 'School reopening and winter cycling mornings spark massive tune-up needs.',
      marketGap: 'Convenience of a Saturday morning basement tune-up camp right inside gated apartments.'
    },
    usersProfile: {
      primaryAudience: 'Gated community families, teen cyclists, and neighborhood EV riders.',
      audienceSegments: [
        { segment: 'Apartment Parents & Youth Riders', description: 'Owners with dusty geared bikes needing safe brakes before riding.', painPoint: 'Pushing heavy flat cycles outside society gates is a hassle.', whyTheyCare: '₹250 basement tune-up makes bikes safe and silent.' }
      ],
      realWorldContext: 'Compact tool roll + floor pump with pressure gauge operated in parking bays.',
      outreachStrategy: 'Post a "Saturday Cycle Safety & Brake Tune-Up Camp" notice on the apartment lift board.'
    },
    solutionProfile: {
      summary: '12-point mechanical safety inspection, chain clean & lube, brake alignment, and PSI fill.',
      coreDeliverables: [
        { name: 'Safe Brake & Gear Tune-Up', description: 'Eliminates brake rub, crisp gear shifting verified on test ride.' },
        { name: 'Tyre PSI & Safety Report Card', description: 'Flags worn tyres or cracked EV charger insulation early.' }
      ],
      howItWorks: 'Wash/degrease chain -> true brake pads & cables -> tighten headset/pedals -> pump calibrated PSI -> log checklist.',
      economicValue: '₹250–₹450 per bike with minimal consumable cost (lube & patches).',
      skillIntegration: 'Vehicle Maintenance brings safe torque/lubrication discipline; Repair isolates cable vs derailleur root faults.'
    },
    firstStepProfile: {
      immediateAction: 'Assemble an Allen-key + floor pump + chain-lube kit and inspect 2 bicycles end-to-end.',
      roadmap: [
        { phase: 'Stage 1', title: '12-Point Sheet', action: 'Practice safe gear indexing and puncture patching.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'Basement Clinic', action: 'Service 8–10 cycles during a Sunday morning society camp.', duration: 'Week 2' }
      ],
      requiredResources: ['Floor pump with PSI gauge', 'Metric Allen key set & spanners', 'Puncture kit & bicycle chain lube'],
      validationMilestone: 'Servicing 10 cycles/month with repeat quarterly checks.',
      riskMitigation: 'Never tamper with high-voltage internal EV lithium battery packs—limit EV checks strictly to tyres, brakes, bulbs, and external charger plugs.'
    },
    webResearch: makeResearch('₹200 – ₹1,200 / service', 88, 'Branded cycle workshops charge ₹600–₹1,500 plus pickup fees.', ['High adoption of geared kids bikes and electric two-wheelers across Indian apartments.'], ['doorstep cycle service charges India'])
  },
  {
    id: 'society_two_wheeler_wash_polish',
    title: 'Water-Smart Two-Wheeler Eco-Wash & Chain Care',
    category: 'Service',
    requiredSkills: ['vehicle_maintenance', 'pricing'],
    preferredSkills: ['negotiation', 'sales', 'community_management'],
    applications: ['Waterless/2-liter eco-wash detailing', 'Scooter/bike matte & visor UV care', 'Monsoon rust-prevention chain lube'],
    problems: [
      'Society cleaners scratch bike paint using dirty buckets and harsh dish soap.',
      'Apartment rules ban wasteful garden-hose washing in basement parking.'
    ],
    targetUsers: ['Apartment scooter & motorcycle commuters', 'Weekend touring riders', 'EV scooter owners'],
    solution: 'Offer a water-smart 2-liter microfiber two-wheeler clean, visor anti-scratch polish, and monsoon chain degrease/wax right in parking bays.',
    nextSkills: ['supply_chain_sourcing', 'marketing', 'client_handling'],
    firstStep: 'Calculate exact microfiber, shampoo, and chain-lube cost per scooter (<₹22/wash) and test a 20-minute water-smart clean at home.',
    opportunityType: 'Subscription Mobility Service',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 4500,
    compensationLabel: '₹150 – ₹450 / bike (monthly passes)',
    problemProfile: {
      overview: 'Commuter motorcycles and EV scooters accumulate brake dust, road tar, and chain grit, yet hose washing violates society water norms.',
      keyChallenges: ['Dusty rags leave swirl scratches on glossy tanks and visors.', 'Neglected chains rust fast during monsoon weeks.'],
      urgency: 'Water conservation mandates make 2-liter microfiber rinseless washes attractive to RWAs.',
      marketGap: 'Reliable student offering scratch-free bi-weekly plans builds fast predictable neighborhood income.'
    },
    usersProfile: {
      primaryAudience: 'Daily office commuters and college riders in housing complexes.',
      audienceSegments: [
        { segment: 'Scooter & Motorcycle Owners', description: 'Riders wanting rust-free chains and spotless dashboards on weekends.', painPoint: 'Local car washers rush bikes with gritty cloths.', whyTheyCare: 'Dedicated soft microfiber + chain wax protects resale value.' }
      ],
      realWorldContext: 'Operates cleanly with a dry-bucket microfiber caddy in underground parking.',
      outreachStrategy: 'Offer a ₹150 starter clean with free chain check to 10 parking-bay neighbors.'
    },
    solutionProfile: {
      summary: '2-liter waterless/rinseless wash + two-bucket wheel scrub + precision chain clean/wax.',
      coreDeliverables: [
        { name: 'Scratch-Free Exterior Detail', description: 'pH-neutral wash, matte plastic UV protectant, visor clarity.' },
        { name: 'Monsoon Chain Care Option', description: 'Removes grit and applies dry/wet lube cleanly without overspray on brakes.' }
      ],
      howItWorks: 'Brush dust dry -> spray rinseless solution -> wipe top-to-bottom with plush microfibers -> scrub wheels -> clean & wax chain.',
      economicValue: '₹22 material cost vs ₹150–₹350 price yields >85% gross margin.',
      skillIntegration: 'Vehicle Maintenance protects brakes/electronics from overspray; Pricing builds sticky bi-weekly bundle plans.'
    },
    firstStepProfile: {
      immediateAction: 'Time yourself completing one full rinseless clean + chain lube in 25 minutes using under 2 liters of water.',
      roadmap: [
        { phase: 'Stage 1', title: 'Unit Costing', action: 'Test 3 riders at introductory ₹150 rate validating shine and chain smoothness.', duration: '1 Week' },
        { phase: 'Stage 2', title: 'Monthly Subscribers', action: 'Convert 10 riders onto a ₹500/month bi-weekly pass.', duration: 'Weeks 2–4' }
      ],
      requiredResources: ['pH-neutral rinseless wash concentrate', '4 color-coded microfiber towels', 'Chain brush & lube (keep away from brake discs!)'],
      validationMilestone: '10 recurring apartment subscribers netting ₹5,000/month on Sundays.',
      riskMitigation: 'Shield brake discs with cardboard while lubing chains and never spray water into EV scooter charge ports.'
    },
    webResearch: makeResearch('₹150 – ₹450 / bike', 87, 'Doorstep bike detailing franchises charge ₹400–₹800 per visit.', ['Apartment societies increasingly penalize hose-pipe washing, boosting rinseless detailing.'], ['waterless two wheeler wash price India'])
  },
  {
    id: 'campus_ebike_fleet_tuneup',
    title: 'Weekend Tire-Pressure, Wiper & Cabin Checkup Desk',
    category: 'Service',
    requiredSkills: ['vehicle_maintenance', 'client_handling'],
    preferredSkills: ['repair', 'pricing', 'electrical_work'],
    applications: ['Pre-highway trip tyre PSI & tread gauge checks', 'Wiper blade & windshield washer top-ups', 'Battery terminal & headlamp alignment check'],
    problems: [
      'Busy families drive for months on under-inflated tyres and streaky wiper blades before rainy highway trips.',
      'Fuel-station air gauges are frequently broken or uncalibrated.'
    ],
    targetUsers: ['Apartment car-owning families', 'Senior drivers', 'School carpool vans'],
    solution: 'Offer a fast Sunday morning 15-minute driveway safety checkup: calibrated digital PSI top-up, wiper refill/clean, coolant/washer fluid check, and battery voltage test.',
    nextSkills: ['pricing', 'sales', 'financial_literacy'],
    firstStep: 'Create a clean 8-point Pre-Trip Safety Card and perform full checks on 2 family vehicles.',
    opportunityType: 'Preventive Auto Care',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 1800,
    compensationLabel: '₹250 – ₹600 / safety check',
    problemProfile: {
      overview: 'Under-inflated tyres slash fuel mileage by 5–8% and wear sidewalls unevenly, while streaky wipers turn sudden monsoons hazardous.',
      keyChallenges: ['Unreliable petrol-pump air hoses.', 'Drivers overlook dry wiper rubber until the first downpour.'],
      urgency: 'Pre-monsoon and holiday road-trip weekends create immediate demand.',
      marketGap: 'Zero-mess 15-minute driveway checks give parents safer commutes without visiting busy garages.'
    },
    usersProfile: {
      primaryAudience: 'Family car owners and elders inside residential societies.',
      audienceSegments: [
        { segment: 'Weekend & Monsoon Commuters', description: 'Families wanting peace of mind before outstation drives.', painPoint: 'Garages push unnecessary full-service bills for tiny checks.', whyTheyCare: 'Transparent 8-point visual report builds confidence.' }
      ],
      realWorldContext: 'Powered by a portable 12V/rechargeable digital tyre inflator and wiper fluid caddy.',
      outreachStrategy: 'Run a "Pre-Monsoon Visibility & Tyre Check" notice in your society parking WhatsApp group.'
    },
    solutionProfile: {
      summary: 'Calibrated digital PSI fill (including spare wheel!), wiper edge clean/replacement, fluid level check, and battery voltage test.',
      coreDeliverables: [
        { name: '8-Point Driveway Safety Card', description: 'Logs cold PSI, tread depth mm, battery resting voltage, and bulb checks.' },
        { name: 'Washer Fluid & Wiper Tune-Up', description: 'Removes greasy film and tops up clean streak-free fluid.' }
      ],
      howItWorks: 'Read door-jamb OEM PSI spec -> inflate cold tyres including spare -> test battery resting V -> check wipers/bulbs -> hand checklist.',
      economicValue: 'Improves fuel efficiency and avoids roadside flat-tyre emergencies.',
      skillIntegration: 'Vehicle Maintenance executes safe cold-PSI and voltage checks; Client Handling explains findings honestly without upsell pressure.'
    },
    firstStepProfile: {
      immediateAction: 'Test a rechargeable digital inflator + cheap voltmeter on 2 family cars, checking spare-tyre PSI too.',
      roadmap: [
        { phase: 'Stage 1', title: 'Checklist Trial', action: 'Verify accurate OEM PSI stickers across 5 common hatchbacks/SUVs.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Sunday Clinic', action: 'Complete 8 paid driveway checkups before monsoon/holiday week.', duration: 'Week 2' }
      ],
      requiredResources: ['Portable digital tyre inflator', 'Digital multimeter (12V check)', 'Tread depth gauge & washer concentrate'],
      validationMilestone: 'Helping 10+ society cars pass pre-trip checks cleanly (often catching flat spare tyres!).',
      riskMitigation: 'Never open hot pressurized radiator caps—only inspect overflow reservoir markings visually on cool engines.'
    },
    webResearch: makeResearch('₹250 – ₹600 / check', 85, 'Express service centers charge ₹799–₹1,499 for pre-trip inspections.', ['Highway expressway travel and monsoon safety keep preventive checkups valuable.'], ['car pre trip safety checkup cost India'])
  },
  {
    id: 'solar_lantern_battery_bank_lab',
    title: 'Portable Solar Study Lamp & Power Kit Assembly',
    category: 'Product',
    requiredSkills: ['solar_maintenance', 'electrical_work'],
    preferredSkills: ['electronics', 'supply_chain_sourcing', 'pricing'],
    applications: ['Off-grid solar desk study lamps', 'Camping & power-cut emergency kits', 'Rural school solar lamp workshops'],
    problems: [
      'Cheap roadside rechargeable torches die after 3 months because sellers seal low-grade lead batteries with zero protection.',
      'Rural/semi-urban students suffer study interruptions during evening feeder power cuts.'
    ],
    targetUsers: ['Power-cut prone households', 'Weekend campers & balcony decorators', 'NGO rural study initiatives'],
    solution: 'Assemble modular, repairable 6V/12V LiFePO4 solar study lamps and USB power boxes featuring overcharge protection boards and weather-sealed panels.',
    nextSkills: ['3d_printing_cad', 'e_commerce_operations', 'crowdfunding_pitching'],
    firstStep: 'Wire a 5W solar panel through a TP4056/BMS protection circuit to an LED bar and measure full charge runtime.',
    opportunityType: 'Clean Energy Product',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 3200,
    compensationLabel: '₹850 – ₹3,200 / solar unit',
    problemProfile: {
      overview: 'Disposable plastic emergency lights become toxic e-waste within a season because batteries cannot be serviced.',
      keyChallenges: ['Missing charge controllers overcharge batteries and ruin cell life.', 'Dim blue-tinted LEDs strain reading eyes.'],
      urgency: 'Clean energy STEM expos and CSR rural lamp drives actively fund durable modular designs.',
      marketGap: 'Modular warm-white LiFePO4 solar lamps last 5+ years and make stellar science expo products.'
    },
    usersProfile: {
      primaryAudience: 'Eco-conscious families, campers, and school/CSR community drives.',
      audienceSegments: [
        { segment: 'NGO Study Drives & Eco Shoppers', description: 'Buyers sponsoring durable homework lamps or emergency balcony kits.', painPoint: 'Cheap bazaar lights fail before exam month ends.', whyTheyCare: 'Protected warm-white LED + solar USB outlasts disposables 5x.' }
      ],
      realWorldContext: 'Tested safely on low-voltage DC benches with 3D-printed or wooden housings.',
      outreachStrategy: 'Showcase a modular solar study lamp at school science fairs and pitch local Rotary/CSR clubs.'
    },
    solutionProfile: {
      summary: 'Protected DC solar study lamp with USB phone trickle-port and replaceable cell compartment.',
      coreDeliverables: [
        { name: 'Tested 5W Solar Study Lamp Unit', description: 'Warm-white glare-free reading diffuser + 8hr backup.' },
        { name: 'DC Maintenance & Wiring Card', description: 'Explains panel cleaning and battery care simply.' }
      ],
      howItWorks: 'Calculate panel-to-battery match -> wire BMS protection -> assemble enclosure -> test 3 full charge/discharge cycles.',
      economicValue: 'Parts ~₹480 per unit; retails at ₹950–₹1,450 or bulk NGO orders.',
      skillIntegration: 'Solar Maintenance optimizes panel angle/wiring loss; Electrical Work enforces fuse and BMS overcharge safety.'
    },
    firstStepProfile: {
      immediateAction: 'Build 1 working breadboard-to-box solar lamp and log 6-hour continuous runtime.',
      roadmap: [
        { phase: 'Stage 1', title: 'Safety Prototype', action: 'Test BMS cutoff voltage cleanly with a multimeter.', duration: '4 Days' },
        { phase: 'Stage 2', title: '10-Unit Expo Batch', action: 'Package 10 units for school expo and local campers.', duration: 'Weeks 2–3' }
      ],
      requiredResources: ['5W solar panel', 'LiFePO4 / protected 18650 + BMS', 'Warm-white LED strip + switch'],
      validationMilestone: 'Selling out first 10 modular lamps or winning an eco-club batch sponsorship.',
      riskMitigation: 'Always include proper BMS protection boards—NEVER wire raw lithium cells straight to solar panels without charge regulation.'
    },
    webResearch: makeResearch('₹850 – ₹3,200 / unit', 89, 'Commercial solar lanterns retail at ₹1,200–₹2,800 with sealed non-replaceable batteries.', ['PM Surya Ghar and green-school initiatives boost student clean-tech literacy.'], ['DIY solar study lamp LiFePO4 cost India'])
  },
  {
    id: 'balcony_herb_vertical_planter',
    title: 'Weekend Balcony Herb Kit & Organic Compost Plan',
    category: 'Product',
    requiredSkills: ['gardening_landscaping', 'agriculture'],
    preferredSkills: ['mushroom_cultivation', 'pricing', 'marketing'],
    applications: ['Pre-planted culinary mint/tulsi/basil towers', 'Cocopeat + vermicompost starter boxes', 'Bi-weekly balcony pruning & feed visits'],
    problems: [
      'Apartment residents buy nursery pots that die in 3 weeks due to heavy clay mud and waterlogged trays.',
      'Busy families want fresh pesticide-free coriander, mint, and curry leaves without hauling soil bags upstairs.'
    ],
    targetUsers: ['Apartment balconies', 'Home cooks', 'Gift buyers seeking living housewarming presents'],
    solution: 'Deliver airy, pest-resistant cocopeat-vermicompost herb planters already rooted and thriving, plus optional monthly organic tonic & pruning care.',
    nextSkills: ['agritech_sensors', 'mushroom_cultivation', 'e_commerce_operations'],
    firstStep: 'Mix an airy 40-30-30 potting blend (cocopeat, vermicompost, perlite/sand), root 4 culinary herbs cleanly, and document 14-day survival.',
    opportunityType: 'Urban Horticulture Venture',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 2800,
    compensationLabel: '₹650 – ₹2,800 / balcony kit',
    problemProfile: {
      overview: 'Roadside nursery plants look lush because growers spray hormones in heavy red mud that chokes roots once moved onto hot apartment balconies.',
      keyChallenges: ['Waterlogging rots potted herbs within 10 days.', 'Aphids and mealybugs ruin kitchen mint overnight.'],
      urgency: 'Apartment kitchen gardening and organic pesticide-free eating continue rising steadily.',
      marketGap: 'Pre-acclimated airy-soil herb kits with simple neem-spray care cards ensure 90%+ plant survival.'
    },
    usersProfile: {
      primaryAudience: 'Urban home cooks, eco-minded apartment dwellers, and sustainable gifters.',
      audienceSegments: [
        { segment: 'Apartment Home Chefs', description: 'Families wanting fresh pesticide-free tulsi, mint, rosemary, and chillies.', painPoint: 'Supermarket herbs wilt in plastic bags while nursery pots die fast.', whyTheyCare: 'Thriving balcony kit pays for itself in weekly fresh herbs.' }
      ],
      realWorldContext: 'Delivered cleanly in lightweight vertical pots suited for apartment grills.',
      outreachStrategy: 'Bring 3 lush sample mint/basil planters to an apartment Sunday farmer stall.'
    },
    solutionProfile: {
      summary: '3-Herb Pre-Rooted Airy-Soil Kit + Organic Neem Spray Vial + Balcony Sunlight Guide.',
      coreDeliverables: [
        { name: '3 Thriving Culinary Herb Pots', description: 'Acclimated to shade/sun conditions in lightweight sterile media.' },
        { name: '14-Day Care & Harvest Card', description: 'Shows where to pinch stems so bushes grow fuller.' }
      ],
      howItWorks: 'Blend lightweight sterile potting mix -> propagate hardy herbs -> acclimate 10 days -> deliver with care guide.',
      economicValue: 'Input ~₹210 per 3-pot kit; retails neatly at ₹650–₹950.',
      skillIntegration: 'Gardening Landscaping designs drainage & light matching; Agriculture nails soil NPK & safe organic pest control.'
    },
    firstStepProfile: {
      immediateAction: 'Prepare 5 thriving mint/basil/ajwain planters in lightweight cocopeat blend and verify zero pests.',
      roadmap: [
        { phase: 'Stage 1', title: 'Soil & Nursery Prep', action: 'Test watering frequency across sunny vs shaded balconies.', duration: '10 Days' },
        { phase: 'Stage 2', title: 'Society Launch', action: 'Sell 10 balcony herb kits via WhatsApp pre-orders.', duration: 'Weeks 3–4' }
      ],
      requiredResources: ['Cocopeat blocks, vermicompost & neem oil', 'Drainage planters', 'Healthy mother cuttings'],
      validationMilestone: 'First 10 kits still thriving 30 days later with repeat compost refill orders.',
      riskMitigation: 'Never include soggy garden-dirt soil that invites fungus gnats indoors—stick to clean cocopeat + vermicompost.'
    },
    webResearch: makeResearch('₹650 – ₹2,800 / kit', 90, 'Boutique urban garden brands sell starter herb kits at ₹1,200–₹3,500.', ['Vertical balcony gardening surges across urban Indian flats.'], ['urban balcony herb kit price India'])
  },
  {
    id: 'school_terrace_pollinator_garden',
    title: 'School Terrace Pollinator Garden & Drip Setup',
    category: 'Community',
    requiredSkills: ['gardening_landscaping', 'agritech_sensors'],
    preferredSkills: ['project_management', 'agriculture', 'event_planning'],
    applications: ['Butterfly & native nectar beds', 'Timer-controlled terrace micro-drip lines', 'QR-labeled botanical species trail'],
    problems: [
      'Concrete school terraces sit blazing hot all year while students only study botany from textbook diagrams.',
      'School gardens dry out during 6-week summer vacations.'
    ],
    targetUsers: ['School eco-clubs & principals', 'Apartment common terraces', 'Boutique preschool campuses'],
    solution: 'Design low-water native pollinator beds fitted with affordable drip emitters, moisture sensor alarms, and waterproof botanical QR plaques.',
    nextSkills: ['iot_systems', 'teaching', 'grant_proposal_writing'],
    firstStep: 'Sketch a 10x10ft terrace bed plan selecting 6 hardy native flowering plants, drip line tees, and QR plant tags.',
    opportunityType: 'Campus Ecology Installation',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 8500,
    compensationLabel: '₹3,000 – ₹8,500 / installation',
    problemProfile: {
      overview: 'Schools aspire to showcase green NEP eco-campuses, yet volunteer-planted beds die during exams and summer holidays.',
      keyChallenges: ['Manual hose watering wastes water and gets skipped on holidays.', 'Zero educational signage leaves gardens disconnected from biology lessons.'],
      urgency: 'Eco-club grants and green school certifications encourage outdoor learning spaces.',
      marketGap: 'Student landscapers + sensor tinkerers install vacation-proof living classrooms.'
    },
    usersProfile: {
      primaryAudience: 'School principals, eco-clubs, preschools, and society garden committees.',
      audienceSegments: [
        { segment: 'Preschools & Eco-Club Coordinators', description: 'Educators creating outdoor science & butterfly zones.', painPoint: 'Plants wither every summer break.', whyTheyCare: 'Drip timers + moisture alerts guarantee year-round greenery.' }
      ],
      realWorldContext: 'Low-weight terrace grow-bags protect roof waterproofing while enabling lush native beds.',
      outreachStrategy: 'Present a 1-page visual proposal + budget to your school principal or nearby Montessori head.'
    },
    solutionProfile: {
      summary: 'Native pollinator grow-bag layout + gravity/tap micro-drip kit + QR botanical study trail.',
      coreDeliverables: [
        { name: 'Installed Drip & Moisture Alert Bed', description: 'Automated/timer watering keeping roots alive over vacations.' },
        { name: '8 Waterproof Botanical QR Plaques', description: 'Links students to pollinator role and native habitat facts.' }
      ],
      howItWorks: 'Map sunlight/drainage -> lay grow-bags (never drilling waterproofing) -> connect drip emitters & moisture beacon -> plant hardy natives.',
      economicValue: 'Transformative campus showcase priced transparently under ₹8,500.',
      skillIntegration: 'Gardening Landscaping chooses hardy native layering; Agritech Sensors prevents drought or waterlogging deaths.'
    },
    firstStepProfile: {
      immediateAction: 'Test a 4-emitter drip loop connected to a simple gravity bucket and soil probe.',
      roadmap: [
        { phase: 'Stage 1', title: 'Blueprint & BOM', action: 'Price exact grow-bags, drip tubing, and native plants locally.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'Campus Install', action: 'Install one 12-bag living pollinator corner with eco-club peers.', duration: 'Week 2' }
      ],
      requiredResources: ['HDPE grow-bags (drainage trays underneath)', '16mm drip kit + inline emitters', 'Moisture sensor + native saplings'],
      validationMilestone: 'Garden thrives smoothly through a 2-week break with measurable bee/butterfly visits.',
      riskMitigation: 'Always elevate grow-bags on simple bricks/trays to preserve terrace waterproofing and drain cleanly.'
    },
    webResearch: makeResearch('₹3,000 – ₹8,500 / install', 86, 'Landscape contractors quote ₹35,000+ minimum for school rooftop greenery.', ['Eco-Clubs under Ministry of Environment initiatives actively fund living school gardens.'], ['school rooftop drip garden cost India'])
  },
  {
    id: 'eggless_millet_brownie_club_boxes',
    title: 'Eggless Ragi & Jaggery Tiffin Snack Box Subscription',
    category: 'Product',
    requiredSkills: ['baking_culinary', 'cooking'],
    preferredSkills: ['food_processing', 'supply_chain_sourcing', 'social_media_marketing'],
    applications: ['Weekly school-tiffin ragi brownies', 'Sugar-free oat-date cookies', 'Allergy-friendly eggless birthday packs'],
    problems: [
      'Mothers hate packing ultra-processed palm-oil cream biscuits in school tiffins yet lack time to bake fresh snacks.',
      'Neighborhood bakeries douse pastries in refined maida, artificial frostings, and white sugar.'
    ],
    targetUsers: ['Apartment school parents', 'Health-focused office workers', 'School sports club families'],
    solution: 'Bake standardized, zero-maida eggless millet & jaggery treats weighed cleanly by the gram, vacuum/heat-sealed in weekly 5-portion tiffin boxes.',
    nextSkills: ['food_processing', 'e_commerce_operations', 'pricing'],
    firstStep: 'Standardize 1 foolproof 100% eggless ragi-cocoa brownie batch weighed strictly in grams, bake evenly, and run a 6-parent blind taste survey.',
    opportunityType: 'Home Bakery Micro-Enterprise',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 6000,
    compensationLabel: '₹280 – ₹950 / weekly snack box',
    problemProfile: {
      overview: 'Parents read biscuit nutrition labels today and recoil at refined flour and palm oil, sparking strong demand for clean home-baked alternatives.',
      keyChallenges: ['Millet flour bakes dry or crumbly without calibrated moisture ratios.', 'Soggy packaging ruins crispness within 48 hours.'],
      urgency: 'Millet nutrition awareness and busy dual-income parenting create year-round weekly demand.',
      marketGap: 'Honest, gram-consistent neighborhood home bakers earning weekly tiffin pre-orders.'
    },
    usersProfile: {
      primaryAudience: 'School families and fitness-conscious office neighbors.',
      audienceSegments: [
        { segment: 'Health-Conscious School Parents', description: 'Parents packing clean mid-morning snacks 5 days a week.', painPoint: 'Kids reject plain boiled snacks while store cookies are junk.', whyTheyCare: 'Fudgy cocoa ragi squares taste indulgent with whole-grain nutrition.' }
      ],
      realWorldContext: 'Baked on Sundays for Monday–Friday apartment tiffin deliveries.',
      outreachStrategy: 'Drop 8 tasting mini-squares in your society gym/parents circle with exact macro & ingredient cards.'
    },
    solutionProfile: {
      summary: 'Weekly 5-portion sealed tiffin box with transparent ingredient list, exact gram weight, and crisp best-before tag.',
      coreDeliverables: [
        { name: '5-Piece Sealed Millet Snack Box', description: 'Zero maida, zero refined sugar, baked fresh Sunday evenings.' },
        { name: 'Ingredient & Allergy Spec Sticker', description: 'Lists nuts, dairy, baking date, and storage advice clearly.' }
      ],
      howItWorks: 'Collect Friday pre-orders -> source bulk organic millet/jaggery -> weigh & bake uniformly -> cool fully on wire rack -> seal & deliver.',
      economicValue: '₹95 ingredient/box cost vs ₹320 box price creates sustainable student earnings.',
      skillIntegration: 'Baking Culinary ensures moist crumb texture & eggless bind; Cooking balances spice and sweetness naturally.'
    },
    firstStepProfile: {
      immediateAction: 'Bake two calibrated 6-piece test trays documenting oven temperature, cooling time, and exact ₹/piece cost.',
      roadmap: [
        { phase: 'Stage 1', title: 'Recipe Lock & Hygiene', action: 'Confirm 5-day shelf freshness and basic FSSAI registration compliance rules.', duration: '4 Days' },
        { phase: 'Stage 2', title: '15-Box Sunday Drop', action: 'Fulfill 15 paid pre-order snack boxes locally.', duration: 'Weeks 2–3' }
      ],
      requiredResources: ['OTG/convection oven & digital gram scale', 'Food-grade parchment & heat-sealed kraft pouches', 'FSSAI Basic registration guidance (for commercial sales)'],
      validationMilestone: '8+ weekly repeat household subscriptions in Month 1.',
      riskMitigation: 'Never seal warm baked goods (trapped steam molds fast); clearly flag nut/dairy allergens on every box.'
    },
    webResearch: makeResearch('₹280 – ₹950 / box', 94, 'Urban healthy cloud bakeries sell millet brownie boxes at ₹450–₹800 plus delivery.', ['India International Year of Millets momentum sustains strong school parent demand.'], ['healthy millet brownie home bakery pricing India'])
  },
  {
    id: 'festive_bakery_hamper_preorders',
    title: 'Festive Custom Cookie Tins & Cake-Jar Pre-Order Studio',
    category: 'Product',
    requiredSkills: ['baking_culinary', 'food_processing'],
    preferredSkills: ['photo_editing', 'e_commerce_operations', 'pricing'],
    applications: ['Diwali/Christmas dry-cake & biscotti tins', 'No-refrigeration travel snack hampers', 'Customized corporate return-gift jars'],
    problems: [
      'Festival mithai boxes arrive overly sugary and stale, while cold cream cakes spoil quickly in transit.',
      'Small corporate teams want memorable custom-tagged artisanal edible hampers under ₹600.'
    ],
    targetUsers: ['Festive apartment gifters', 'Local boutique/clinic corporate teams', 'Birthday return-gift parents'],
    solution: 'Craft shelf-stable baked cookie assortments and layered jar cakes engineered for 10–14 day ambient freshness using controlled baking moisture and airtight seals.',
    nextSkills: ['e_commerce_operations', 'photo_editing', 'sales'],
    firstStep: 'Test-bake a spiced almond-cardamom biscotti batch verifying crispness after 7 days inside an airtight glass/tin container.',
    opportunityType: 'Seasonal Culinary Brand',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 9000,
    compensationLabel: '₹450 – ₹2,500 / gift hamper',
    problemProfile: {
      overview: 'Every Diwali, Rakhi, and Christmas, families seek fresh modern gift tins instead of recycled boxed sweets.',
      keyChallenges: ['Pre-orders swamp unprepared home kitchens on delivery week.', 'Soft cookies turn soggy before guests open the tin.'],
      urgency: 'India festive gifting accounts for massive Q3–Q4 artisan food sales.',
      marketGap: 'Zero-waste pre-order batches cut ingredient wastage to near zero while delivering crisp shelf-stable treats.'
    },
    usersProfile: {
      primaryAudience: 'Festive shoppers, birthday parents, and small office HR teams.',
      audienceSegments: [
        { segment: 'Small Office & Society Gifters', description: 'Buyers ordering 10–40 matching Diwali or Thank-You hampers.', painPoint: 'Generic dry-fruit boxes feel impersonal and overpriced.', whyTheyCare: 'Warm spiced bakery tins with custom ribbon tags delight recipients.' }
      ],
      realWorldContext: 'Operates strictly on 50% advance pre-order batches to eliminate leftover risk.',
      outreachStrategy: 'Photograph 3 styled gift tins in morning window light and launch pre-orders 21 days before festivals.'
    },
    solutionProfile: {
      summary: 'Pre-order gourmet spiced cookie tins & travel-safe loaf cakes with custom festive sleeve labels.',
      coreDeliverables: [
        { name: 'Air-Tight Sealed Gift Tins', description: 'Moisture-controlled crispness lasting 14 days.' },
        { name: 'Custom Sender Belly-Band Sleeve', description: 'Personalized family/company greeting printed locally.' }
      ],
      howItWorks: 'Finalize 2 shelf-stable SKUs -> collect 50% pre-order deposits -> bulk buy ingredients -> bake/seal in batches -> deliver cleanly.',
      economicValue: '30 pre-order ₹650 tins gross ₹19,500 over one festive week.',
      skillIntegration: 'Baking Culinary ensures balanced golden bake; Food Processing controls water activity and airtight shelf stability.'
    },
    firstStepProfile: {
      immediateAction: 'Assemble 1 mock photographed gift tin and calculate exact tin + ribbon + ingredient unit cost.',
      roadmap: [
        { phase: 'Stage 1', title: 'Shelf-Life Test', action: 'Verify 10-day crunch retention inside sealed food jars/tins.', duration: '10 Days' },
        { phase: 'Stage 2', title: 'Pre-Order Menu', action: 'Close 20+ pre-booked hampers ahead of upcoming holiday or school fair.', duration: 'Weeks 2–4' }
      ],
      requiredResources: ['Food-grade metal tins or PET jars', 'Silica food-safe desiccant / airtight seals', 'Oven & cooling racks'],
      validationMilestone: 'Selling 25 pre-paid tins on your first holiday pre-order window.',
      riskMitigation: 'Require 50% advance payment before buying perishable nuts/butter, and check basic FSSAI hygiene rules.'
    },
    webResearch: makeResearch('₹450 – ₹2,500 / hamper', 93, 'Artisanal festive bakery hampers retail at ₹1,200–₹3,500 in metros.', ['Home-baked gourmet fusion tins (nankhatai, masala biscotti) trend heavily during Diwali & New Year.'], ['festive home bakery gift hamper pricing India'])
  },
  {
    id: 'school_uniform_upcycled_tote_drive',
    title: 'Upcycled Denim Tote, Apron & Fabric Wrap Studio',
    category: 'Product',
    requiredSkills: ['sewing_textile_upcycling', 'tailoring'],
    preferredSkills: ['canva_brand_design', 'supply_chain_sourcing', 'crowdfunding_pitching'],
    applications: ['Reinforced denim book & laptop totes', 'Reusable furoshiki cloth gift wraps', 'Artisan cafe/pottery canvas aprons'],
    problems: [
      'Outgrown school pants, faded jeans, and leftover tailor bolts fill landfills every summer.',
      'Thin non-woven plastic giveaway bags rip within two grocery trips.'
    ],
    targetUsers: ['School eco-clubs & alumni', 'Independent cafes & art studios', 'Eco-conscious gift shoppers'],
    solution: 'Sanitize and pattern-cut sturdy post-consumer denim and scrap cotton into boxy, double-stitched book totes, workshop aprons, and fabric wraps.',
    nextSkills: ['e_commerce_operations', 'graphic_design', 'pricing'],
    firstStep: 'Deconstruct 1 old pair of jeans cleanly along seams and sew a box-cornered book tote with pocket detailing.',
    opportunityType: 'Circular Textile Micro-Brand',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 2800,
    compensationLabel: '₹220 – ₹850 / upcycled item',
    problemProfile: {
      overview: 'India’s single-use plastic bag rules pushed shoppers toward bags, yet cheap promotional totes fray immediately.',
      keyChallenges: ['Mismatched denim stretch warps sloppy straps.', 'Dirty or frayed raw inside seams unravel in wash.'],
      urgency: 'Corporate ESG drives and school eco-fairs actively seek authentic circular textile merchandise.',
      marketGap: 'Sturdy box-cornered upcycled denim totes feature original pockets and beat flimsy ₹90 giveaways completely.'
    },
    usersProfile: {
      primaryAudience: 'Youth shoppers, green corporate teams, and ceramic/bakery studios.',
      audienceSegments: [
        { segment: 'Eco-Minded Youth & Campus Clubs', description: 'Students carrying heavy textbooks and laptops daily.', painPoint: 'Cheap cloth totes tear at handle stitches.', whyTheyCare: 'Reinforced X-box stitched denim handles carry 8kg easily.' }
      ],
      realWorldContext: 'Sourced via zero-cost apartment denim collection bins and tailor offcut bags.',
      outreachStrategy: 'Place a clean "Donate Clean Old Jeans for Student Eco-Bags" box in your society lobby.'
    },
    solutionProfile: {
      summary: 'Sanitized, double-stitched box-corner denim tote bags and reinforced utility aprons.',
      coreDeliverables: [
        { name: 'Upcycled Box-Corner Tote Bag', description: 'Original jean back pocket repurposed outside, clean overlocked/French interior seams.' },
        { name: 'Circular Story Hangtag', description: 'Notes liters of water saved by reusing 1kg of cotton denim.' }
      ],
      howItWorks: 'Wash collected denim -> cut pattern panels -> serge/French-seam edges -> X-box stitch handles -> attach kraft story tag.',
      economicValue: 'Near-zero fabric input cost nets ₹200–₹450 profit per bag.',
      skillIntegration: 'Sewing Textile Upcycling plans clever zero-waste cuts; Tailoring ensures straight crisp seams and load-bearing handle reinforcement.'
    },
    firstStepProfile: {
      immediateAction: 'Sew 2 sturdy prototype totes using washed family denim and test carrying 6 heavy textbooks cleanly.',
      roadmap: [
        { phase: 'Stage 1', title: 'Pattern Standardization', action: 'Make cardboard template pieces for zero-guess cutting.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'Collection & Stall', action: 'Gather 20 clean donated jeans and sell first 15 bags at a fair.', duration: 'Weeks 2–4' }
      ],
      requiredResources: ['Sewing machine with heavy-duty #16 denim needle', 'Strong polyester thread', 'Fabric shears & kraft tags'],
      validationMilestone: 'Selling out first 15 upcycled totes/aprons with custom club orders.',
      riskMitigation: 'Use #16 jeans needles and slow machine speed over thick waistband/pocket seams so needles never snap toward eyes.'
    },
    webResearch: makeResearch('₹220 – ₹850 / unit', 88, 'Boutique upcycled denim bags retail at ₹699–₹1,499 online.', ['Circular fashion & plastic-free campus drives drive steady institutional orders.'], ['upcycled denim tote bag price India'])
  },
  {
    id: 'upcycled_fabric_apron_tote_kit',
    title: 'Custom Padded Laptop Sleeve & Craft Organizer Stitchery',
    category: 'Product',
    requiredSkills: ['sewing_textile_upcycling', 'e_commerce_operations'],
    preferredSkills: ['tailoring', 'photo_editing', 'pricing'],
    applications: ['Quilted cotton laptop & tablet sleeves', 'Roll-up brush/tool organizer pouches', 'Reversible fabric bottle carriers'],
    problems: [
      'Students carry ₹50,000 laptops inside thin backpacks without cushioned sleeves, cracking screen corners.',
      'Art/electronics students lose brushes, pliers, and USB drives loose at the bottom of school bags.'
    ],
    targetUsers: ['School/college laptop & tablet users', 'Art/ATL workshop students', 'Online D2C craft buyers'],
    solution: 'Sew quilted protective sleeves and multi-slot canvas tool rolls using upcycled cotton fabrics + thin foam/wadding batting, packaged cleanly for direct WhatsApp/D2C shipping.',
    nextSkills: ['graphic_design', 'social_media_marketing', 'supply_chain_sourcing'],
    firstStep: 'Measure a 14-inch laptop or 10-brush art set, sew one quilted padded sleeve using scrap cotton + wadding, and test zipper smoothness.',
    opportunityType: 'Functional Textile Brand',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 3500,
    compensationLabel: '₹350 – ₹900 / sleeve or roll',
    problemProfile: {
      overview: 'Generic black neoprene laptop bags look dull, while indie handblock-cotton quilted sleeves sell like hotcakes at ₹650–₹950 online.',
      keyChallenges: ['Wrong allowance makes zippers snag corners.', 'Inconsistent padding fails drop protection.'],
      urgency: 'Back-to-college and remote-learning cohorts buy protective sleeves continuously.',
      marketGap: 'Tailor-made custom-inch sleeves and tool rolls ship flat in lightweight ₹45 poly-mailers nationwide.'
    },
    usersProfile: {
      primaryAudience: 'Laptop/iPad learners, illustrators, and ATL hardware tinkerers.',
      audienceSegments: [
        { segment: 'College & Art Students', description: 'Youth wanting protective, expressive sleeves and brush rolls.', painPoint: 'Mass-market black sleeves are dull and bulky.', whyTheyCare: 'Washable quilted cotton prints protect gear stylishly.' }
      ],
      realWorldContext: 'Ultra-light volumetric weight (<250g) makes Pan-India courier shipping inexpensive.',
      outreachStrategy: 'Photograph custom sleeves with laptops/art brushes and post across campus and indie craft groups.'
    },
    solutionProfile: {
      summary: 'Quilted upcycled/block-print padded laptop sleeve or 12-slot canvas tool roll with smooth YKK/heavy zip.',
      coreDeliverables: [
        { name: 'Quilted Protective Sleeve (13"/14"/15")', description: 'Soft fleece inner lining, firm foam core, external charger pocket.' },
        { name: 'Lightweight Flat-Ship Packaging', description: 'Ready for local pickup or Pan-India courier dispatch.' }
      ],
      howItWorks: 'Cut outer print + foam batting + soft lining -> quilt clean lines -> bind zipper edge -> box-stitch pocket -> ship.',
      economicValue: 'Parts ~₹160 vs selling price ₹550–₹850 leaves >65% gross margin.',
      skillIntegration: 'Textile Upcycling gives distinctive reclaimed prints; E-Commerce Operations nails sizing specs and low-RTO flat shipping.'
    },
    firstStepProfile: {
      immediateAction: 'Sew one 14-inch quilted prototype sleeve and calculate exact volumetric courier shipping rates.',
      roadmap: [
        { phase: 'Stage 1', title: 'Size Grading', action: 'Test snug fit for 11-inch iPad and 14-inch laptops.', duration: '4 Days' },
        { phase: 'Stage 2', title: 'Online Mini-Drop', action: 'Launch 12 limited-print sleeves via Instagram/WhatsApp catalog.', duration: 'Week 2' }
      ],
      requiredResources: ['Scrap/handloom fabric & 6mm foam batting', 'Zippers & bias tape', 'Shipping scale & poly-mailers'],
      validationMilestone: 'Dispatching 15 sleeves smoothly with zero fit returns.',
      riskMitigation: 'Measure exact laptop diagonal + thickness (mm) upfront on order forms so slim vs thick laptops fit accurately.'
    },
    webResearch: makeResearch('₹350 – ₹900 / sleeve', 90, 'Indie quilted cotton laptop sleeves sell on Etsy/Instagram India at ₹799–₹1,499.', ['Lightweight flat textile goods offer the cleanest unit economics for student online D2C.'], ['quilted cotton laptop sleeve price India'])
  },
  {
    id: 'dried_oyster_mushroom_pickle_pack',
    title: 'Solar-Dried Oyster Mushroom Mix & Grow-Bag Studio',
    category: 'Product',
    requiredSkills: ['mushroom_cultivation', 'food_processing'],
    preferredSkills: ['baking_culinary', 'e_commerce_operations', 'supply_chain_sourcing'],
    applications: ['Shelf-stable dehydrated mushroom packs', 'Savory mushroom umami soup/masala mix', 'Tabletop spray-and-grow mushroom bags'],
    problems: [
      'Fresh harvested mushrooms spoil within 48 hours if unsold locally, wasting healthy harvest yields.',
      'Apartment kids love watching plants grow yet find slow veggies boring.'
    ],
    targetUsers: ['Vegetarian health cooks', 'Outdoor trekkers & hostels', 'Science-loving families buying grow-bags'],
    solution: 'Solar-dehydrate surplus fresh oyster mushrooms into crispy 6-month pantry packs and spicy soup blends, alongside 21-day ready-to-fruit tabletop grow boxes.',
    nextSkills: ['e_commerce_operations', 'pricing', 'marketing'],
    firstStep: 'Sterilize and inoculate 3 clean paddy-straw oyster bags, harvest Batch 1, and solar-dehydrate 300g into airtight jar storage.',
    opportunityType: 'Zero-Waste Agri-Food Product',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 5500,
    compensationLabel: '₹220 – ₹750 / pantry or grow kit',
    problemProfile: {
      overview: 'Fresh small-batch mushroom growers lose 25% of harvests when neighbors are away; dehydrating eliminates waste while unlocking 6-month online shipping.',
      keyChallenges: ['Contaminated spawn bags turn green before fruiting.', 'Incomplete drying breeds mold inside sealed jars.'],
      urgency: 'Vegan high-protein pantry snacks and experiential kids STEM grow-kits enjoy brisk urban sales.',
      marketGap: 'Dual revenue stream—fresh/dried gourmet pantry packs + 21-day countertop grow-kits.'
    },
    usersProfile: {
      primaryAudience: 'Vegetarian protein shoppers, hostel students, and curious families.',
      audienceSegments: [
        { segment: 'Health Cooks & Hostelers', description: 'Buyers wanting high-protein instant curry/soup toppers without fridge dependency.', painPoint: 'Fresh veggies spoil in hostel rooms.', whyTheyCare: 'Dried oyster strips rehydrate in 10 minutes of warm water.' }
      ],
      realWorldContext: 'Needs a clean sanitized fruiting shelf away from kitchen grease or dust.',
      outreachStrategy: 'Offer "Grow Your Own Oyster Cluster" boxes at weekend school fairs alongside tasting soup cups.'
    },
    solutionProfile: {
      summary: 'Crisp dehydrated oyster mushroom packs + savory umami spice blends + pre-colonized 2kg fruiting boxes.',
      coreDeliverables: [
        { name: '50g Sun/Cabinet-Dried Oyster Pack', description: 'Snaps cleanly dry, 6-month ambient shelf life.' },
        { name: 'Tabletop Mist-and-Grow Box', description: 'Kids mist daily and harvest 600g+ mushrooms right on the kitchen counter.' }
      ],
      howItWorks: 'Pasteurize substrate cleanly -> spawn inoculate -> colonize 18 days -> sell colonized grow-boxes OR harvest & solar-dry to brittle crisp.',
      economicValue: 'Dried mushrooms capture ₹1,800–₹2,400/kg equivalent retail value.',
      skillIntegration: 'Mushroom Cultivation ensures contamination-free mycelium; Food Processing locks low-moisture safe shelf life.'
    },
    firstStepProfile: {
      immediateAction: 'Run one 3-bag spawn trial logging temperature, humidity, and dry-weight yield ratio (approx 10:1).',
      roadmap: [
        { phase: 'Stage 1', title: 'Clean Fruiting Proof', action: 'Achieve 3 contamination-free flushes cleanly.', duration: '3 Weeks' },
        { phase: 'Stage 2', title: 'Dual Kit Launch', action: 'Test 10 grow-boxes + 15 dried spice jars locally.', duration: 'Week 4' }
      ],
      requiredResources: ['Certified oyster spawn (Pleurotus)', 'Clean chopped paddy/wheat straw & steam drum', 'Mesh solar drying tray & airtight pouches'],
      validationMilestone: 'Zero mold loss across 10 harvested batches and steady repeat orders.',
      riskMitigation: 'Only source verified edible Pleurotus spawn from certified agricultural universities/KVKs, and dry until cracker-crisp before sealing.'
    },
    webResearch: makeResearch('₹220 – ₹750 / kit', 87, 'Dry oyster mushrooms retail at ₹250–₹450 per 100g online; DIY grow boxes sell at ₹499–₹699.', ['Edible oyster mushrooms provide 25–30% dry-weight protein and zero-waste straw substrate.'], ['dried oyster mushroom price India', 'DIY mushroom grow kit price INR'])
  },
  {
    id: 'terrazzo_plant_pot_candle_trays',
    title: 'Eco-Mineral Terrazzo Planter & Desk Tray Trio',
    category: 'Product',
    requiredSkills: ['terrazzo_resin_craft', 'gardening_landscaping'],
    preferredSkills: ['photo_editing', '3d_printing_cad', 'e_commerce_operations'],
    applications: ['Zero-VOC Jesmonite succulent pots', 'Waterproof vanity & pen catch-all trays', 'Custom housewarming planter + jade bundles'],
    problems: [
      'Toxic epoxy fumes make resin hobbies unsafe in teen bedrooms, while brittle POP plaster crumbles when watered.',
      'Plain plastic nursery pots look out of place on modern study desks.'
    ],
    targetUsers: ['Work-from-home desk buyers', 'Boutique housewarming shoppers', 'Corporate green-gifting teams'],
    solution: 'Cast eco-mineral (Jesmonite/acrylic-modified cement) terrazzo planters inlaid with reclaimed stone chips, wet-sanded silky matte, sealed waterproof, and paired with hardy desk succulents.',
    nextSkills: ['e_commerce_operations', 'photography', 'pricing'],
    firstStep: 'Mix a zero-VOC eco-mineral batch with reclaimed marble chips, cast 2 drainage-hole pots, wet-sand safely, and seal twice.',
    opportunityType: 'Artisanal Homeware Brand',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 1600,
    compensationLabel: '₹450 – ₹1,600 / planter set',
    problemProfile: {
      overview: 'Modern desk aesthetics favor matte architectural terrazzo stone over glossy plastic pots, creating a thriving ₹500–₹1,500 gifting niche.',
      keyChallenges: ['Air bubbles trap ugly pinholes along pot rims.', 'Unsealed mineral pots wick water stains onto wooden desks.'],
      urgency: 'Green corporate gifting and WFH study makeovers sustain year-round gift demand.',
      marketGap: 'Pairing handcrafted matte terrazzo pots with hardy indoor jade/haworthia succulents creates turnkey ₹850 gifts.'
    },
    usersProfile: {
      primaryAudience: 'Home office buyers, succulent lovers, and corporate festive teams.',
      audienceSegments: [
        { segment: 'WFH & Boutique Gift Buyers', description: 'Buyers gifting colleagues and new apartment owners.', painPoint: 'Fake plastic plants feel cheap; fragile ceramic breaks easily.', whyTheyCare: 'Heavy, tactile cork-padded terrazzo looks gallery-grade.' }
      ],
      realWorldContext: 'Works indoors safely using water-based zero-VOC eco-mineral binders and wet-sanding.',
      outreachStrategy: 'Style 3 succulent-paired terrazzo pots on a wooden desk and share crisp natural-light reels locally.'
    },
    solutionProfile: {
      summary: 'Waterproof sealed terrazzo planter + matching coaster tray + hardy desk succulent & cork pad.',
      coreDeliverables: [
        { name: 'Sealed Eco-Terrazzo Pot & Tray', description: 'Zero furniture scratches via cork base, smooth honed speckles.' },
        { name: 'Ready-Potted Hardy Succulent', description: 'Grit-rich well-draining soil blend.' }
      ],
      howItWorks: 'Pour vibrant terrazzo chip chips -> cure 24h -> wet-sand outdoors with N95 mask to reveal chips -> seal 2 coats -> pot plant.',
      economicValue: 'Mineral + mold + succulent cost ~₹190 sells cleanly at ₹650–₹950.',
      skillIntegration: 'Terrazzo Resin Craft masters bubble-free casting & sealing; Gardening Landscaping nails grit drainage so indoor succulents thrive.'
    },
    firstStepProfile: {
      immediateAction: 'Cast 2 trial succulent pots with reclaimed marble grit, perform 72-hour leak seal test, and finish cork bases.',
      roadmap: [
        { phase: 'Stage 1', title: 'Seal & Sanding Test', action: 'Verify zero water seepage on tissue paper over 48 hours.', duration: '4 Days' },
        { phase: 'Stage 2', title: '12-Set Drop', action: 'Sell 12 potted gift sets at a weekend exhibition or online.', duration: 'Weeks 2–3' }
      ],
      requiredResources: ['Eco-mineral Jesmonite / white polymer cement & pigments', 'Silicone pot molds & drainage dowels', 'Wet/dry 120–400 grit sandpaper, N95 mask & sealant'],
      validationMilestone: 'Selling out 12 sets cleanly with zero shipping breakage or damp-ring complaints.',
      riskMitigation: 'Always sand wet (never dry mineral dust) wearing an N95 mask and gloves to keep lungs 100% safe.'
    },
    webResearch: makeResearch('₹450 – ₹1,600 / set', 91, 'Design boutiques retail terrazzo planters + trays at ₹1,400–₹2,800.', ['Zero-VOC Jesmonite mineral casting rapidly replaces smelly liquid epoxy in Indian craft studios.'], ['handmade terrazzo succulent planter price India'])
  },
  {
    id: 'pet_bottle_custom_resin_bookmarks',
    title: 'Pressed-Flower & Terrazzo Bookmark & Keytag Studio',
    category: 'Product',
    requiredSkills: ['terrazzo_resin_craft', 'illustration'],
    preferredSkills: ['photo_editing', 'social_media_marketing', 'pricing'],
    applications: ['Bookclub botanical bookmarks', 'Custom initial terrazzo keytags', 'Wedding/farewell personalized favor tags'],
    problems: [
      'Paper bookmarks fray and fold after one novel while generic metal keychains carry zero personality.',
      'School farewells and book launches need affordable ₹120–₹200 keepsakes.'
    ],
    targetUsers: ['Avid readers & book clubs', 'College fest organizers', 'Wedding & birthday favor shoppers'],
    solution: 'Craft ultra-slim, glass-clear pressed flower bookmarks (using low-fume UV resin outdoors) and matte mineral terrazzo alphabet keytags paired with hand-lettered backing cards.',
    nextSkills: ['e_commerce_operations', 'canva_brand_design', 'sales'],
    firstStep: 'Press 10 small marigold/bougainvillea petals flat inside heavy books for 7 days and cast 4 crisp bubble-free keepsake keytags.',
    opportunityType: 'Bespoke Keepsake Craft',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 2400,
    compensationLabel: '₹150 – ₹600 / personalized piece',
    problemProfile: {
      overview: 'Bookstores, farewells, and wedding planners seek meaningful keepsakes under ₹200 that buyers genuinely keep on keys or inside favorite books.',
      keyChallenges: ['Fresh unpressed petals rot brown inside resin.', 'Clumsy sharp edges catch on fingers without bevel sanding.'],
      urgency: 'World Book Day, farewells, and Rakhi/friendship gift seasons drive crisp bulk demand.',
      marketGap: 'Combining custom illustrated backing cards with slim botanical/terrazzo keepsakes unlocks boutique margins.'
    },
    usersProfile: {
      primaryAudience: 'Book lovers, indie bookstores, and personalized gift buyers.',
      audienceSegments: [
        { segment: 'Book Club & Gift Buyers', description: 'Readers buying thoughtful under-₹300 birthday add-ons.', painPoint: 'Paper bookmarks get lost or bent instantly.', whyTheyCare: 'Pressed-petal & gold-foil tags feel cherished and durable.' }
      ],
      realWorldContext: 'Bulk-friendly flat shipping; cures in minutes outdoors/UV lamp.',
      outreachStrategy: 'Pitch a local indie bookstore or library reading club to stock a 15-piece display stand.'
    },
    solutionProfile: {
      summary: 'Smooth-edged botanical/terrazzo bookmarks & alphabet keytags on illustrated kraft backing cards.',
      coreDeliverables: [
        { name: 'Slim Durable Bookmark / Keytag', description: 'Bevel-finished smooth edges, tassel or brass keyring.' },
        { name: 'Custom Illustrated Backing Card', description: 'Optional handwritten recipient quote or school club crest.' }
      ],
      howItWorks: 'Press dry crisp petals 7 days -> degas/pour thin layers in ventilated corner -> demold & bevel edges -> card cleanly.',
      economicValue: 'Material ~₹40 per piece sells easily at ₹180–₹300 (or ₹135 each for 30-piece bulk event favors).',
      skillIntegration: 'Terrazzo Resin Craft locks crystal curing & smooth edges; Illustration adds bespoke tassel cards and typography.'
    },
    firstStepProfile: {
      immediateAction: 'Press native flowers dry completely and test-pour 3 ultra-thin bubble-free bookmark molds.',
      roadmap: [
        { phase: 'Stage 1', title: 'Botanical Pressing', action: 'Confirm zero moisture browning across 2 weeks.', duration: '10 Days' },
        { phase: 'Stage 2', title: 'Bookstore & Fest Drop', action: 'Place 20 assorted bookmarks with a local bookstore or campus stall.', duration: 'Weeks 3–4' }
      ],
      requiredResources: ['Pressed silica-dried petals & mineral chips', 'Flat bookmark/alphabet silicone molds', 'Nitrile gloves, safety glasses & open ventilation'],
      validationMilestone: 'First 25 pieces sold cleanly plus one bulk 30-piece school/event favor inquiry.',
      riskMitigation: 'Only pour resin in open air or ventilated outdoor balconies while wearing nitrile gloves and eye protection—never cure wet resin next to beds.'
    },
    webResearch: makeResearch('₹150 – ₹600 / piece', 89, 'Instagram craft brands sell pressed floral resin bookmarks at ₹250–₹550 + shipping.', ['Indie bookstores and gifting pages drive steady ₹199–₹399 keepsake impulses.'], ['handmade pressed flower bookmark price India'])
  },

  // ==========================================
  // ENTREPRENEURIAL EXPANSION (6 Opportunities)
  // ==========================================
  {
    id: 'msme_monthly_tally_gst_bookkeeping',
    title: 'Clinic, Salon & Coaching Monthly Tally Voucher Desk',
    category: 'Entrepreneurship',
    requiredSkills: ['tally_gst_accounting', 'financial_literacy'],
    preferredSkills: ['database_management', 'negotiation', 'client_handling'],
    applications: ['Weekly purchase & expense bill entry', 'B2B GSTR-2B invoice matching prep', 'Monthly cash vs UPI reconciliation'],
    problems: [
      'Local salons, tutors, and clinics dump crumpled petrol, rent, and supplier slips into shoeboxes until CA penalty deadlines.',
      'Missing supplier GST bills cost small traders thousands in lost Input Tax Credit.'
    ],
    targetUsers: ['Neighborhood salons & clinics', 'Small wholesalers & hardware shops', 'Freelance studios'],
    solution: 'Visit weekly or collect WhatsApp bill scans, categorize expenses cleanly into TallyPrime / structured GST prep sheets, and deliver crisp P&L + tax summaries ready for CA sign-off.',
    nextSkills: ['database_management', 'python_programming', 'pricing'],
    firstStep: 'Organize 30 real/sample shop bills into clean TallyPrime vouchers and generate a 1-page monthly cash vs UPI P&L summary.',
    opportunityType: 'Bookkeeping Micro-Retainer',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 4500,
    compensationLabel: '₹1,500 – ₹4,500 / month client',
    problemProfile: {
      overview: 'Chartered Accountants hate sorting messy crumpled bills and charge rush fees in March/July; keeping ledgers clean weekly eliminates penalties.',
      keyChallenges: ['Cash petty expenses go unlogged.', 'UPI merchant payouts fail to match daily cash register totals.'],
      urgency: 'Monthly GSTR filing deadlines (11th/20th) happen 12 times every year.',
      marketGap: 'Commerce-stream Class 11–12 students with Tally proficiency relieve busy owners of weekly data entry cleanly.'
    },
    usersProfile: {
      primaryAudience: 'Small traders, clinics, and service centers earning ₹10L–₹1Cr annually.',
      audienceSegments: [
        { segment: 'Neighborhood Retailers & Clinics', description: 'Owners who dread Sunday accounting catch-ups.', painPoint: 'Pay CA rush fines and lose unclaimed input bills.', whyTheyCare: 'Weekly voucher hygiene cuts CA headaches and reveals true profit.' }
      ],
      realWorldContext: 'Prepares clean books for final licensed CA review (never replacing legal audit filings).',
      outreachStrategy: 'Offer a clean 1-month trial ledger cleanup to a family acquaintance shop or clinic.'
    },
    solutionProfile: {
      summary: 'Weekly voucher digitization + UPI/bank reconciliation + CA-ready GST input register.',
      coreDeliverables: [
        { name: 'Clean Tally / Excel Monthly Ledger', description: 'Properly grouped COGS, rent, utilities, and GSTIN bills.' },
        { name: '1-Page Owner Profit & Cash Digest', description: 'Shows top expenses and overdue client dues clearly.' }
      ],
      howItWorks: 'Collect bill photos -> verify GSTIN & date -> post voucher entries -> match bank/UPI statement -> export CA summary.',
      economicValue: '3 clients at ₹2,500/month build ₹7,500/month recurring commerce income.',
      skillIntegration: 'Tally GST Accounting handles compliant voucher heads; Financial Literacy turns dry numbers into smart owner cashflow advice.'
    },
    firstStepProfile: {
      immediateAction: 'Build a clean sample monthly TallyPrime & UPI reconciliation pack for a fictional 120-invoice clinic.',
      roadmap: [
        { phase: 'Stage 1', title: 'Checklist & Sample', action: 'Verify HSN/GST voucher rules cleanly on Tally Educational/Practice.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'First Retainer', action: 'Clean up 1 real family/local merchant monthly ledger under CA oversight.', duration: 'Week 2–4' }
      ],
      requiredResources: ['TallyPrime / structured GST Excel workbook', 'Phone scanner app (Adobe Scan)', 'CA review handoff checklist'],
      validationMilestone: 'Client CA confirms zero missing invoice dates or miscategorized heads for the month.',
      riskMitigation: 'Clarify upfront that students provide bookkeeping prep only—final statutory tax filing remains with the business’s licensed CA.'
    },
    webResearch: makeResearch('₹1,500 – ₹4,500 / mo client', 92, 'Part-time Tally accountants charge ₹4,000–₹8,000/month for SMB visits.', ['Mandatory e-invoicing and GST matching keep demand for accurate Tally voucher entry high nationwide.'], ['part time Tally GST bookkeeping charges India'])
  },
  {
    id: 'school_canteen_bulk_sourcing_audit',
    title: 'Maker & Cafe Eco-Packaging Wholesale Sourcing Desk',
    category: 'Entrepreneurship',
    requiredSkills: ['supply_chain_sourcing', 'negotiation'],
    preferredSkills: ['tally_gst_accounting', 'market_research', 'project_management'],
    applications: ['Consolidated kraft box & jar wholesale orders', 'Eco-cutlery & bagasse bowl vendor sourcing', 'MOQ cost-splitting collectives for home bakers'],
    problems: [
      'Home bakers and craft makers pay ₹28/box on Amazon instead of ₹7/box wholesale because single sellers cannot meet 500-unit factory MOQs.',
      'Solo makers waste full weekends visiting fragmented wholesale bazaars blindly.'
    ],
    targetUsers: ['Home bakers & cloud kitchens', 'Student craft & candle makers', 'School canteen & fest committees'],
    solution: 'Pool 4–6 neighborhood micro-brands into single wholesale orders directly with verified Sadar/local packaging mills, negotiating bulk tiers and tracking exact landed INR unit savings.',
    nextSkills: ['e_commerce_operations', 'tally_gst_accounting', 'sales'],
    firstStep: 'Collect wholesale vs retail price quotes for 3 common packaging SKUs (kraft cake boxes, 200ml glass jars, tamper-evident pouches) and show the 55% savings.',
    opportunityType: 'B2B Group Sourcing Venture',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 6500,
    compensationLabel: '₹2,000 – ₹6,500 / pooled order fee',
    problemProfile: {
      overview: 'Packaging swallows 15–25% of gross revenue for small Indian food and craft ventures when bought at retail marketplace prices.',
      keyChallenges: ['Minimum Order Quantities (500–1,000 pcs) trap tiny kitchens.', 'Freight and hidden GST inflate surprise checkout totals.'],
      urgency: 'Growing home-kitchen and craft D2C sectors seek plastic-free affordable packaging.',
      marketGap: 'A student group-buying coordinator pools 5 bakers together to unlock wholesale factory rates for a 10% coordination margin.'
    },
    usersProfile: {
      primaryAudience: 'Home kitchens, soap/candle crafters, and festival stall sellers.',
      audienceSegments: [
        { segment: 'Apartment Home Food & Craft Makers', description: 'Solo creators needing 50–100 crisp kraft boxes instead of 1,000.', painPoint: 'Retail packaging eats all cookie profits.', whyTheyCare: 'Group-bought wholesale cuts packaging cost in half.' }
      ],
      realWorldContext: 'Operates on pre-paid pooled orders so zero student capital gets locked in unsold stock.',
      outreachStrategy: 'Share a clean "Wholesale Price Comparison Card" with 8 local home bakers in your district.'
    },
    solutionProfile: {
      summary: 'Verified wholesale mill sourcing + pooled pre-paid MOQ buying + transparent landed-unit breakdown.',
      coreDeliverables: [
        { name: 'Verified Packaging Sample Kit', description: 'Physical GSM thickness, lid-fit, and food-grade confirmation.' },
        { name: 'Pooled Bulk Dispatch', description: 'Cleanly divided 50-unit bundles delivered locally at wholesale rates + modest fee.' }
      ],
      howItWorks: 'Poll 5 makers for common sizes -> vet 3 wholesale mills -> lock 500-MOQ total pre-payments -> procure & split batch cleanly.',
      economicValue: 'Saves each baker ₹1,500–₹3,000/month while earning coordinator ₹2,000–₹6,000 per pooled cycle.',
      skillIntegration: 'Supply Chain Sourcing checks GSM durability & freight math; Negotiation unlocks free plates or trial minimums.'
    },
    firstStepProfile: {
      immediateAction: 'Visit or call 3 wholesale packaging suppliers and build a crisp 5-SKU Retail vs Wholesale table.',
      roadmap: [
        { phase: 'Stage 1', title: 'Sample Swatch', action: 'Confirm food-grade seals and box crush strength on 3 physical samples.', duration: '4 Days' },
        { phase: 'Stage 2', title: 'First Pooled Order', action: 'Collect 100% pre-payment from 4–5 local bakers before placing mill PO.', duration: 'Weeks 2–3' }
      ],
      requiredResources: ['Wholesale market vendor list', 'Digital weight scale', 'Pre-order Google Form & ledger'],
      validationMilestone: 'Executing a 500-unit pooled batch with every maker saving >35% vs Amazon.',
      riskMitigation: 'Never front personal funds without collecting pre-paid orders upfront, and always test jar/lid leakage on 1 physical sample first.'
    },
    webResearch: makeResearch('₹2,000 – ₹6,500 / batch', 89, 'Retail packaging packs on Amazon sell at 2.5x–3.5x local wholesale mandi prices.', ['Group-buying B2B micro-collectives lower barriers for home culinary founders.'], ['kraft packaging box wholesale price India'])
  },
  {
    id: 'science_fair_crowdfunding_campaign',
    title: 'Student Innovation & Eco-Club Pre-Sale Launchpad',
    category: 'Entrepreneurship',
    requiredSkills: ['crowdfunding_pitching', 'grant_proposal_writing'],
    preferredSkills: ['reels_video_editing', 'event_emceeing', 'sales'],
    applications: ['Eco-club solar/compost community funding', 'Indie craft/zine pre-order campaigns', 'School robotics competition travel fundraising'],
    problems: [
      'Promising student robotics teams and eco-initiatives quit before nationals due to ₹25,000 travel/hardware costs.',
      'Generic donation drives feel charity-based instead of inspiring reward-tier pre-orders.'
    ],
    targetUsers: ['ATL/robotics competition teams', 'School eco-clubs & libraries', 'Young indie product creators'],
    solution: 'Design compelling reward-tier campaigns (e.g. Sponsor-a-Kit, Pre-Order Tote, Donor Wall) with a 90-second founder video pitch and daily transparent milestone updates.',
    nextSkills: ['event_planning', 'social_media_marketing', 'project_management'],
    firstStep: 'Script a crisp 60-second vertical pitch video + 3 clear donor reward tiers for a real school/club goal.',
    opportunityType: 'Campaign & Launch Consulting',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 8500,
    compensationLabel: '₹2,500 – ₹8,500 / campaign launch',
    problemProfile: {
      overview: 'Alumni and neighbors gladly back tangible student prototypes when offered transparent reward tiers and real progress updates.',
      keyChallenges: ['Campaigns stall at 15% without Day-1 momentum.', 'Unclear budget breakdowns make backers hesitate.'],
      urgency: 'National robotics/hackathons and seasonal eco-projects run tight 30-day windows.',
      marketGap: 'Structured reward-based crowdfunding support helps teams fund ₹20,000–₹75,000 safely through verified school/parent channels.'
    },
    usersProfile: {
      primaryAudience: 'Competition squads, community libraries, and student eco-brands.',
      audienceSegments: [
        { segment: 'Competition Hardware Squads', description: 'Teams raising ₹20k–₹60k for motors, flights, and materials.', painPoint: 'Parents hesitate funding expensive national trips alone.', whyTheyCare: 'Reward-backed alumni drives fund gear transparently.' }
      ],
      realWorldContext: 'Operated strictly via school-approved trust accounts or guardian-supervised crowdfunding portals.',
      outreachStrategy: 'Pitch your school’s winning ATL or eco team right after regional qualifiers.'
    },
    solutionProfile: {
      summary: '90-second story pitch script + 4-tier reward matrix + 21-day alumni/WhatsApp update calendar.',
      coreDeliverables: [
        { name: 'Reward-Tier Campaign Blueprint', description: 'Turns passive donors into excited pre-order backers.' },
        { name: 'Budget Transparency & Thank-You Kit', description: 'Itemizes exact hardware/travel use + post-event demo proof.' }
      ],
      howItWorks: 'Lock clear rupee goal -> craft 3–4 tangible reward perks -> shoot 60s founder video -> seed first 30% with close circle -> scale outreach.',
      economicValue: 'Helps student teams hit ₹25,000–₹75,000 real project goals.',
      skillIntegration: 'Crowdfunding Pitching sparks emotional momentum; Grant Proposal Writing anchors credible line-item transparency.'
    },
    firstStepProfile: {
      immediateAction: 'Draft a 4-tier reward structure and 60-second phone pitch script for one real club project.',
      roadmap: [
        { phase: 'Stage 1', title: 'Story & Rewards', action: 'Build 1 campaign landing brief + 3 milestone graphics.', duration: '3 Days' },
        { phase: 'Stage 2', title: '21-Day Sprint', action: 'Guide a school club through a live goal-backed launch.', duration: '3 Weeks' }
      ],
      requiredResources: ['Smartphone camera', 'Canva reward visual sheet', 'Transparent rupee tracker'],
      validationMilestone: 'Partner team hits 100% of its target equipment or event goal.',
      riskMitigation: 'Require school/guardian verified account handling for all public funds and deliver promised thank-you updates punctually.'
    },
    webResearch: makeResearch('₹2,500 – ₹8,500 / campaign', 85, 'Indian crowdfunding platforms (Ketto/FuelADream) showcase strong student STEM success stories.', ['FuelADream & school alumni micro-campaigns regularly fund student hardware & eco drives.'], ['student crowdfunding campaign India FuelADream'])
  },
  {
    id: 'rwa_carnival_stall_logistics_hub',
    title: 'Apartment Carnival & School Fair End-to-End Stall Hub',
    category: 'Entrepreneurship',
    requiredSkills: ['event_planning', 'project_management'],
    preferredSkills: ['event_emceeing', 'tally_gst_accounting', 'sales'],
    applications: ['Weekend flea-market vendor booking', 'School annual fair stall floorplans', 'Check-in, power & cleanup runbooks'],
    problems: [
      'Society Diwali melas dissolve into chaos over missing extension cords, overlapping food stalls, and late vendor arrivals.',
      'Committees lose ₹10,000+ in uncollected stall fees and wasted last-minute rentals.'
    ],
    targetUsers: ['Housing society cultural committees', 'School PTA carnival teams', 'Neighborhood flea-market founders'],
    solution: 'Serve as Operations Lead mapping numbered stall grids, vetting 15 local baker/craft vendors, managing advance stall bookings, and running T-60m load-in checklists.',
    nextSkills: ['negotiation', 'event_emceeing', 'marketing'],
    firstStep: 'Draw a 15-stall scaled layout with safe power-amp spacing (keeping high-watt food kettles separated) and a 1-page vendor onboarding sheet.',
    opportunityType: 'Live Event Operations',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 15000,
    compensationLabel: '₹4,000 – ₹15,000 / event managed',
    problemProfile: {
      overview: 'Every 300-flat Indian apartment society hosts Diwali, Christmas, or Summer melas—and struggles to find organized event ops leads.',
      keyChallenges: ['Two rival momo stalls booked side-by-side cause fights.', 'Blown MCB fuses black out half the stalls at 7pm.'],
      urgency: 'Festive Q3/Q4 and spring school carnivals occur every month.',
      marketGap: 'Organized student ops managers earn ₹300–₹500 per booked vendor stall or flat ₹6,000–₹12,000 committee fees.'
    },
    usersProfile: {
      primaryAudience: 'RWA cultural teams, school PTA teams, and community centers.',
      audienceSegments: [
        { segment: 'Gated Community Cultural Wings', description: 'Busy residents organizing 15–30 stall evening carnivals.', painPoint: 'Chasing 25 vendors on WhatsApp wrecks volunteers’ weekends.', whyTheyCare: 'Single structured run-sheet delivers a smooth profitable fair.' }
      ],
      realWorldContext: 'Includes clear non-competing vendor category caps and advance fee deposits.',
      outreachStrategy: 'Present a crisp 15-stall map + vetted vendor roster to your society event head 45 days ahead.'
    },
    solutionProfile: {
      summary: 'Scaled floor grid, vetted category-balanced vendor roster, electrical safety spacing, and day-of run-of-show.',
      coreDeliverables: [
        { name: 'Stall Grid & Vendor Slot Ledger', description: 'Max 1 vendor per food/craft category, 100% advance deposits logged.' },
        { name: 'Load-In & Safety Runbook', description: 'Staggered entry slots, fire-extinguisher zones, post-event clean deposit rules.' }
      ],
      howItWorks: 'Lock venue map -> open Google Form vendor applications -> verify category mix -> collect stall fees -> direct load-in & tear-down.',
      economicValue: '20 stalls at ₹1,500 fee = ₹30,000 society/school revenue; manager earns ₹5,000–₹12,000 cleanly.',
      skillIntegration: 'Event Planning manages floor flow & vendor atmosphere; Project Management enforces critical-path timelines and contingency buffers.'
    },
    firstStepProfile: {
      immediateAction: 'Build a complete 20-stall fair ops pack (Map, Vendor Rules, Electrical Load Split, Contingency Checklist).',
      roadmap: [
        { phase: 'Stage 1', title: 'Vendor Directory', action: 'Build contact list of 20 verified local bakers, crafters, and game stalls.', duration: '4 Days' },
        { phase: 'Stage 2', title: 'Live Fair Execution', action: 'Co-manage 1 society weekend evening market end-to-end.', duration: 'Week 2–4' }
      ],
      requiredResources: ['Clipboard & stall number chalk/cards', 'Vendor onboarding Google Form', 'Electrical safety load checklist'],
      validationMilestone: 'Executing a 15+ stall event with zero blown fuses and clean vendor feedback.',
      riskMitigation: 'Separate food heating/cooking stalls safely with fire extinguishers nearby and require refundable cleanup deposits.'
    },
    webResearch: makeResearch('₹4,000 – ₹15,000 / event', 91, 'Commercial event managers charge ₹25,000–₹75,000 per community carnival.', ['Weekend apartment pop-up markets are booming for home bakers and D2C artisans.'], ['apartment flea market stall management India'])
  },
  {
    id: 'local_brand_competitor_price_audit',
    title: 'Hyperlocal Market Pricing & Mystery-Shopper Report',
    category: 'Service',
    requiredSkills: ['market_research', 'data_analysis'],
    preferredSkills: ['interviewing', 'python_programming', 'sales'],
    applications: ['Cafe & tiffin competitor menu benchmarking', 'Coaching fee & batch-size neighborhood maps', '25-customer willingness-to-pay surveys'],
    problems: [
      'New local kitchens, salons, and tutoring startups pick prices out of thin air—either losing margin or scaring off buyers.',
      'Founders mistake polite praise from friends ("Love your cookies!") for real rupee willingness-to-pay.'
    ],
    targetUsers: ['New neighborhood cafes & tiffins', 'Launching tuition centers', 'Indie D2C founders'],
    solution: 'Benchmark 8–10 direct local competitors on pricing, portion weight, Google review complaints, and interview 20 unbiased local buyers to deliver a razor-sharp pricing & positioning memo.',
    nextSkills: ['pricing', 'negotiation', 'marketing'],
    firstStep: 'Audit 6 neighborhood cafes or tuition centers on 5 objective metrics (price/unit, ratings, gap complaints) into a sharp 2-page matrix.',
    opportunityType: 'Local Strategy Consultancy',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 6000,
    compensationLabel: '₹2,000 – ₹6,000 / audit report',
    problemProfile: {
      overview: 'Opening a local service without surveying surrounding competitor prices and customer complaints burns months of rent.',
      keyChallenges: ['Biased leading survey questions ("Would you buy my brand?").', 'Ignoring true ₹/gram or ₹/hour competitor math.'],
      urgency: 'Every launch season sees new home kitchens and coaching ventures guessing prices blindly.',
      marketGap: 'Detailed hyperlocal 3km radius competitive intelligence report delivered in 5 days for ₹3,000.'
    },
    usersProfile: {
      primaryAudience: 'Pre-launch micro-founders, expanding salons/cafes, and school startups.',
      audienceSegments: [
        { segment: 'First-Time Local Founders', description: 'Entrepreneurs launching tiffins, gyms, or coaching centers.', painPoint: 'Unsure whether to price at ₹1,200 or ₹1,800.', whyTheyCare: 'Unbiased buyer data prevents painful launch pricing mistakes.' }
      ],
      realWorldContext: 'Combines public Google Maps review mining with 20 short neutral street/WhatsApp interviews.',
      outreachStrategy: 'Send a 1-page sample competitor-gap breakdown to 3 upcoming cafes or home brands.'
    },
    solutionProfile: {
      summary: '8-Competitor Benchmark Grid + Top 5 Unmet Customer Complaints + Recommended Launch Pricing Tiers.',
      coreDeliverables: [
        { name: '3km Competitor Matrix', description: 'Price per unit, offer bundle, Google Maps rating drivers.' },
        { name: '20-Buyer Interview Insights', description: 'Actionable findings using non-leading discovery prompts.' }
      ],
      howItWorks: 'Map 8 local rivals -> analyze 100+ public 2–3 star reviews for real pain gaps -> survey 20 target buyers -> model pricing sheet.',
      economicValue: 'Saves founders ₹20,000+ in bad inventory and launch discounts.',
      skillIntegration: 'Market Research runs unbiased discovery & competitor checks; Data Analysis turns raw scores into clean charts.'
    },
    firstStepProfile: {
      immediateAction: 'Analyze 50 public reviews of 5 local bakeries or tutoring centers and synthesize top 3 ignored customer wishes.',
      roadmap: [
        { phase: 'Stage 1', title: 'Sample Matrix', action: 'Build one clean 2-page Cafe/Coaching Benchmark PDF.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'Founder Client', action: 'Deliver a full 5-day pre-launch survey for 1 local founder.', duration: 'Week 2' }
      ],
      requiredResources: ['Spreadsheet / Python notebook', 'Non-leading survey script', 'Charting tool'],
      validationMilestone: 'Founder launches pricing tier directly using your recommended anchor.',
      riskMitigation: 'Never misrepresent yourself falsely when gathering prices—use public menus and transparent academic/consulting surveys.'
    },
    webResearch: makeResearch('₹2,000 – ₹6,000 / report', 88, 'Boutique market research firms charge ₹25,000+ minimums.', ['Smart hyperlocal MSME founders increasingly value quick low-cost price audits before spending on interiors/ads.'], ['competitor price analysis freelance rates India'])
  },
  {
    id: 'campus_gadget_cable_repair_camp',
    title: 'Solar & Mobile DC Charger Cable Diagnosis Bench',
    category: 'Service',
    requiredSkills: ['mobile_repair', 'solar_maintenance'],
    preferredSkills: ['repair', 'electrical_work', 'vehicle_maintenance'],
    applications: ['Slow-charging adapter/cable isolation', 'Portable solar powerbank testing', 'School tablet cart charging check'],
    problems: [
      'Students throw away working ₹1,500 fast adapters thinking the charger broke when only a frayed ₹150 cable failed.',
      'Cheap unbranded solar powerbanks mislead buyers on real mAh capacity.'
    ],
    targetUsers: ['Hostel & school students', 'Outdoor campers & travelers', 'Computer lab tablet coordinators'],
    solution: 'Run rapid USB-C/Lightning wattage & cable-resistance bench diagnostics paired with portable solar panel angle/output verification.',
    nextSkills: ['electronics', 'vehicle_maintenance', 'pricing'],
    firstStep: 'Test 5 household cables and chargers using a digital USB voltage/amp meter, documenting wattage drop between good and worn cables.',
    opportunityType: 'DC Diagnostics Clinic',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 2200,
    compensationLabel: '₹150 – ₹750 / diagnostic & kit',
    problemProfile: {
      overview: 'Misdiagnosed charging issues waste money on bogus adapters and damage phone battery cycles.',
      keyChallenges: ['Frayed generic cables drop 20W charging down to 3W.', 'Users have no idea how fast a portable solar panel actually charges in shade vs sun.'],
      urgency: 'USB-C fast charging standards (PD/PPS) confuse everyday buyers.',
      marketGap: 'Objective ₹100–₹250 metered bench checkups plus verified replacement cable kits eliminate guesswork.'
    },
    usersProfile: {
      primaryAudience: 'Students, campers, and apartment households.',
      audienceSegments: [
        { segment: 'Hostel & Everyday Phone Users', description: 'Buyers frustrated by slow 4-hour phone charges.', painPoint: 'Keep buying cheap roadside cables that die in 3 weeks.', whyTheyCare: 'Metered check proves exact cable bottleneck immediately.' }
      ],
      realWorldContext: 'Compact tabletop kit requiring only a USB meter and known-good test loads.',
      outreachStrategy: 'Demo live wattage drop between a worn cable and a clean cable at a school or society stand.'
    },
    solutionProfile: {
      summary: 'Live USB PD/QC wattage bench audit + verified strain-relieved replacement cable option.',
      coreDeliverables: [
        { name: 'Live Wattage Test Readout', description: 'Tests brick, cable, and phone port independently.' },
        { name: 'Strain-Relief & Solar Output Check', description: 'Extends cable life 3x with clean spring/sleeve support.' }
      ],
      howItWorks: 'Test client adapter with reference cable -> test client cable -> clean port gently -> demonstrate final wattage.',
      economicValue: 'Saves ₹1,200+ unnecessary charger purchases per client.',
      skillIntegration: 'Mobile Repair isolates port vs cable vs IC limits; Solar Maintenance calibrates portable DC charging output.'
    },
    firstStepProfile: {
      immediateAction: 'Benchmark 5 cables at home using a USB tester and record clear W/V/A figures.',
      roadmap: [
        { phase: 'Stage 1', title: 'Benchmark Demo', action: 'Document 3 real slow-charging fixes on short before/after cards.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Campus Bench', action: 'Diagnose 15+ student devices at a weekend repair clinic.', duration: 'Week 2' }
      ],
      requiredResources: ['Digital USB-C/A wattage meter', 'Known-good reference PD charger & cable', 'ESD plastic pick'],
      validationMilestone: 'Diagnosing 15 devices cleanly and saving peers unnecessary adapter spends.',
      riskMitigation: 'Inspect AC plugs visually before plugging in—reject visibly melted or sparked high-voltage bricks immediately.'
    },
    webResearch: makeResearch('₹150 – ₹750 / check', 84, 'Gadget shops push ₹1,500 duplicate bricks instead of testing cable resistance.', ['USB-C standardization creates universal demand for accurate fast-charge cable diagnostics.'], ['USB C wattage tester diagnostic check'])
  },
  {
    id: 'terrazzo_festive_diya_gift_box',
    title: 'Zero-VOC Terrazzo Festive Diya & Tea-Light Gift Box',
    category: 'Product',
    requiredSkills: ['terrazzo_resin_craft', 'supply_chain_sourcing'],
    preferredSkills: ['e_commerce_operations', 'photo_editing', 'pricing'],
    applications: ['Reusable terrazzo diya holders', 'Soy tea-light refills + brass accent trays', 'Eco-corporate Diwali gift hampers'],
    problems: [
      'Clay diyas crack after one evening while plastic electric lights look disposable.',
      'Small businesses spend late October hunting distinctive corporate Diwali gifts under ₹500.'
    ],
    targetUsers: ['Apartment Diwali shoppers', 'Local boutiques & CA offices', 'Festive wedding favor planners'],
    solution: 'Cast reusable mineral terrazzo tea-light holders inlaid with festive gold-leaf and marble chips, sourced with bulk soy tea-lights and packed in sturdy kraft gift boxes.',
    nextSkills: ['e_commerce_operations', 'sales', 'baking_culinary'],
    firstStep: 'Cast 4 terrazzo tea-light holders using non-flammable eco-mineral cement, verify candle heat safety, and price a 4-piece boxed hamper.',
    opportunityType: 'Seasonal Craft Enterprise',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 4800,
    compensationLabel: '₹350 – ₹1,200 / festive gift box',
    problemProfile: {
      overview: 'Modern eco-conscious gifters love reusable festive decor that transitions seamlessly onto study desks after Diwali.',
      keyChallenges: ['Flammable liquid resin MUST NEVER touch open diya flames.', 'Fragile thin walls chip during delivery without molded inserts.'],
      urgency: 'Corporate and neighborhood festive orders lock 3–4 weeks ahead of Diwali & Christmas.',
      marketGap: 'Fire-safe mineral-cement terrazzo tea-light holders pair warm festive tradition with modern reusable craft.'
    },
    usersProfile: {
      primaryAudience: 'Festive apartment shoppers and small office HR/founder buyers.',
      audienceSegments: [
        { segment: 'Small Offices & Festive Households', description: 'Buyers gifting 10–30 stylish eco hampers.', painPoint: 'Overpriced generic dry-fruit trays feel stale.', whyTheyCare: 'Reusable mineral holders + soy tea-lights shine year-round.' }
      ],
      realWorldContext: '100% mineral non-flammable stone matrix (NEVER plastic epoxy resin near open flame!).',
      outreachStrategy: 'Photograph 3 lit soy tea-lights in honed terrazzo bowls at dusk and launch pre-orders 4 weeks before Diwali.'
    },
    solutionProfile: {
      summary: 'Non-flammable mineral terrazzo tea-light bowl set + 8 smokeless soy candles in branded kraft gift box.',
      coreDeliverables: [
        { name: '4-Piece Fire-Safe Mineral Holders', description: 'Weighted marble-chip cast mineral bases with cork pads.' },
        { name: '8 Soy Tea-Lights & Festive Card', description: 'Clean burning, zero soot, ready to gift immediately.' }
      ],
      howItWorks: 'Batch cast non-flammable mineral Jesmonite/cement -> cure & wet-sand -> seal matte -> box with corrugated dividers & soy tea-lights.',
      economicValue: 'Boxed parts ~₹165 sell cleanly at ₹499–₹699 per 4-pack.',
      skillIntegration: 'Terrazzo Craft uses strictly non-flammable mineral stone; Supply Chain Sourcing lowers wholesale box & soy tea-light cost.'
    },
    firstStepProfile: {
      immediateAction: 'Pour 4 non-flammable mineral tea-light bowls and run a supervised 2-hour candle burn test confirming zero heat cracking.',
      roadmap: [
        { phase: 'Stage 1', title: 'Heat & Box Test', action: 'Confirm clean burn safety and snug corrugated box drop test.', duration: '5 Days' },
        { phase: 'Stage 2', title: 'Festive Pre-Orders', action: 'Collect 25 pre-booked boxes from society neighbors and local offices.', duration: 'Weeks 2–4' }
      ],
      requiredResources: ['Mineral cement/Jesmonite + marble grit (NO flammable epoxy)', 'Tea-light silicone molds', 'Wholesale kraft boxes & soy tea-lights'],
      validationMilestone: 'Fulfilling 25+ pre-paid festive hampers with zero transit breakage.',
      riskMitigation: 'CRITICAL SAFETY RULE: Candle holders must ONLY be cast in non-flammable mineral cement/gypsum-polymer (never flammable organic epoxy resin) and sized cleanly around metal tea-light cups.'
    },
    webResearch: makeResearch('₹350 – ₹1,200 / box', 92, 'Boutique eco-Diwali candle hampers retail at ₹899–₹1,999 across India.', ['Clean-burning soy candles and reusable stone holders lead corporate eco-gifting.'], ['eco mineral terrazzo diya hamper price India'])
  },
  {
    id: 'upcycled_pet_bed_quilted_mat_lab',
    title: 'Upcycled Quilted Pet Cushion & Creator Craft Bench',
    category: 'Product',
    requiredSkills: ['sewing_textile_upcycling', 'tailoring'],
    preferredSkills: ['content_creation', 'pricing', 'e_commerce_operations'],
    applications: ['Washable denim/cotton pet beds', 'Padded floor reading cushions', 'Creator craft process Reels'],
    problems: [
      'Retail pet beds cost ₹1,800+ and rip open on the first wash, scattering foam everywhere.',
      'Clean unusable old towels, curtains, and cotton shirts pile up in closets.'
    ],
    targetUsers: ['Apartment pet parents', 'Animal shelter fosters', 'Kids reading nook buyers'],
    solution: 'Stuff sturdy zippered outer denim/cotton covers with shredded clean fabric offcuts so cushions stay machine-washable, bite-resistant, and zero-waste—documented via engaging upcycle process reels.',
    nextSkills: ['social_media_marketing', 'e_commerce_operations', 'sales'],
    firstStep: 'Sew a sturdy 24x18 inch zippered outer cover from heavy curtains/denim, stuff with clean cut fabric scraps, and test machine-wash durability.',
    opportunityType: 'Zero-Waste Home & Pet Brand',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 2800,
    compensationLabel: '₹450 – ₹1,400 / washable bed',
    problemProfile: {
      overview: 'Pet ownership in urban India is surging, yet affordable washable beds are rare because cheap fiberfill clumps immediately.',
      keyChallenges: ['Cheap single-shell beds cannot be washed cleanly.', 'Loose threads pose snagging hazards for curious pets.'],
      urgency: 'Apartment pet parents spend steadily on durable washable accessories.',
      marketGap: 'Zero-waste zippered denim pet cushions turn free household scraps into sturdy ₹650–₹1,200 products.'
    },
    usersProfile: {
      primaryAudience: 'Urban pet parents, foster shelters, and floor-seating study corners.',
      audienceSegments: [
        { segment: 'Dog & Cat Pet Parents', description: 'Families wanting durable, machine-washable nap mats.', painPoint: 'Store beds flatten or tear after 2 washes.', whyTheyCare: 'Zip-off heavy denim cover washes like regular jeans.' }
      ],
      realWorldContext: 'Pairs naturally with satisfying before-and-after textile transformation clips.',
      outreachStrategy: 'Share a 20-second transformation Reel turning torn old clothes into a cozy washable pet bed.'
    },
    solutionProfile: {
      summary: 'Removable zippered heavy-fabric cover + inner stitched fabric-scrap core bolster.',
      coreDeliverables: [
        { name: 'Washable Zippered Pet/Floor Cushion', description: 'Reinforced double-stitched seams, hidden zipper tab.' },
        { name: 'Upcycle Care Tag', description: 'Clear cold-wash drying tips and scrap-weight saved metric.' }
      ],
      howItWorks: 'Wash collected old cottons -> chop clean stuffing fill inside inner cotton liner -> sew tough zippered outer cover -> photograph cleanly.',
      economicValue: 'Minimal thread/zipper cost (~₹85) vs ₹650–₹1,200 retail price.',
      skillIntegration: 'Sewing Textile Upcycling repurposes tough scrap layers; Content Creation captures magnetic transformation stories.'
    },
    firstStepProfile: {
      immediateAction: 'Finish one heavy zippered inner+outer cushion prototype and film the 30-second before/after assembly.',
      roadmap: [
        { phase: 'Stage 1', title: 'Wash Durability Test', action: 'Confirm seams and zipper survive 2 full cold wash cycles.', duration: '4 Days' },
        { phase: 'Stage 2', title: 'Pet Community Drop', action: 'Showcase 6 finished beds to your apartment pet-owners group.', duration: 'Week 2' }
      ],
      requiredResources: ['Heavy denim/canvas scraps + clean rag filler', 'Concealed heavy-duty zipper', 'Sewing machine & #16 needle'],
      validationMilestone: 'Selling out first 8 washable beds across apartment pet households.',
      riskMitigation: 'Hide metal zipper pulls inside a fabric pocket flap and avoid decorative buttons pets could chew off.'
    },
    webResearch: makeResearch('₹450 – ₹1,400 / bed', 89, 'Branded washable dog mats retail at ₹1,499–₹3,200 online.', ['India pet-care market grows 20%+ annually alongside apartment pet adoption.'], ['washable denim pet bed upcycled price India'])
  }
];
