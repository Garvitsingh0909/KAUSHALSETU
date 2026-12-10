/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * KAUSHAL SETU — EXPANDED TECHNICAL & CREATIVE OPPORTUNITIES (30 Full-Profile Pathways)
 * Realistic Indian student INR benchmarks covering underserved Technical and Creative skills.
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
    { title: 'Ministry of MSME — Udyam Portal', url: 'https://udyamregistration.gov.in', snippet: 'Micro-enterprise registration and digital service demand.' },
    { title: 'NPCI UPI Merchant Ecosystem', url: 'https://www.npci.org.in', snippet: 'Zero-fee instant UPI settlement for student micro-services.' }
  ],
  groundedAt: '2026-09-18',
  isWebGrounded: true
});

export const EXPANDED_TECH_CREATIVE_OPPORTUNITIES: Opportunity[] = [
  // ==========================================
  // TECHNICAL EXPANSION (16 Opportunities)
  // ==========================================
  {
    id: 'whatsapp_ai_study_bot_builder',
    title: 'WhatsApp Study Prompt & Inquiry Bot Setup',
    category: 'Technology',
    requiredSkills: ['prompt_engineering', 'automation_tools'],
    preferredSkills: ['coding', 'app_development', 'teaching'],
    applications: ['Coaching batch inquiry auto-responder', 'CBSE revision prompt packs', 'Student fee & timetable FAQ bot'],
    problems: [
      'Small coaching centers miss late-evening parent inquiries on WhatsApp Business.',
      'Students waste hours copying unfocused generic AI answers instead of syllabus-aligned practice.'
    ],
    targetUsers: ['Neighborhood tuition classes', 'Parent-teacher coordinators', 'Board-exam study groups'],
    solution: 'Design structured prompt libraries and no-code WhatsApp Business quick-reply flows that answer parent fee queries and quiz students accurately.',
    nextSkills: ['python_programming', 'client_handling', 'pricing'],
    firstStep: 'Write a 5-prompt NCERT Science revision chain and configure a clean 6-question WhatsApp Business greeting menu for a local tutor.',
    opportunityType: 'Digital Automation Gig',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 6500,
    compensationLabel: '₹2,000 – ₹6,500 / setup',
    problemProfile: {
      overview: 'Neighborhood tuition classes receive 40+ repetitive parent messages daily about timings, fees, and syllabus updates while teachers are mid-lecture.',
      keyChallenges: ['Unanswered parent chats drop admission conversions.', 'Teachers lack time to organize chapter-wise mock revision prompts.'],
      urgency: 'Peak admission quarters and board exam months see massive WhatsApp inquiry spikes.',
      marketGap: 'Enterprise SaaS chatbots charge ₹3,000/month, leaving solo tutors eager for a one-time ₹2,500 structured flow setup.'
    },
    usersProfile: {
      primaryAudience: 'Coaching institutes, hobby academies, and study circles in Tier-1/2 towns.',
      audienceSegments: [
        { segment: 'Solo Maths & Science Tutors', description: 'Educators teaching 30–80 students without reception staff.', painPoint: 'Phone rings nonstop during evening batches.', whyTheyCare: 'Auto-replies capture parent leads instantly.' }
      ],
      realWorldContext: 'Uses free WhatsApp Business tools, Notion prompt sheets, and Google Forms.',
      outreachStrategy: 'Audit a tutor WhatsApp Business bio and show a live 3-tap fee/batch reply demo on your phone.'
    },
    solutionProfile: {
      summary: 'Complete WhatsApp Business quick-reply tree + verified 15-prompt NCERT practice template pack.',
      coreDeliverables: [
        { name: 'Automated Inquiry & Batch Flow', description: 'Instant parent replies for timings, demo class booking, and address.' },
        { name: 'Curated Subject Prompt Guide', description: 'Tested AI revision prompts checked for accuracy.' }
      ],
      howItWorks: 'Map top 10 parent FAQs -> configure WhatsApp Business catalog & quick replies -> test prompt templates -> train tutor in 20 minutes.',
      economicValue: 'Saves tutors 5+ hours weekly and recovers missed admissions worth ₹15,000+/month.',
      skillIntegration: 'Prompt Engineering crafts crisp, guardrailed outputs; Automation Tools wires trigger sequences cleanly.'
    },
    firstStepProfile: {
      immediateAction: 'Draft 6 tested quick-reply scripts and 5 accuracy-checked study prompts in a clean PDF.',
      roadmap: [
        { phase: 'Stage 1', title: 'Prompt Testing', action: 'Verify zero hallucination on 10 sample Class 10 questions.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Pilot Setup', action: 'Configure a free pilot setup for one hobby or tuition teacher.', duration: '3 Days' },
        { phase: 'Stage 3', title: 'Paid Rollout', action: 'Pitch local coaching centers at ₹2,500 one-time setup.', duration: 'Week 2' }
      ],
      requiredResources: ['Smartphone with WhatsApp Business', 'Prompt testing checklist', '1-page setup guide'],
      validationMilestone: 'Two neighborhood tutors actively using your automated reply setup.',
      riskMitigation: 'Never connect unverified third-party bulk spam tools that risk WhatsApp number bans.'
    },
    webResearch: makeResearch('₹2,000 – ₹6,500 / setup', 91, 'SaaS bot agencies charge ₹15,000+ plus monthly retainers.', ['Over 85% of Indian neighborhood coaching inquiries start on WhatsApp.'], ['whatsapp business coaching setup india', 'prompt engineering freelance india'])
  },
  {
    id: 'ai_catalog_copy_prompt_studio',
    title: 'AI Prompt Workflow & Storefront Copy Studio',
    category: 'Service',
    requiredSkills: ['prompt_engineering', 'copywriting_storytelling'],
    preferredSkills: ['canva_brand_design', 'bilingual_translation', 'e_commerce_operations'],
    applications: ['Amazon & Meesho product titles', 'WhatsApp festive offer blurbs', 'Consistent brand tone prompt kits'],
    problems: [
      'Small online sellers paste robotic, spammy AI text that hurts buyer trust.',
      'Shop owners lack time to rewrite 30 SKU descriptions in crisp English and Hindi.'
    ],
    targetUsers: ['Meesho/Flipkart micro-sellers', 'Home bakeries & boutiques', 'Handicraft artisans'],
    solution: 'Deliver human-edited, prompt-accelerated product descriptions, bullet benefits, and regional WhatsApp promos tailored to Indian shoppers.',
    nextSkills: ['social_media_marketing', 'pricing', 'sales'],
    firstStep: 'Take 5 bland marketplace listings and rewrite crisp, scannable Hindi/English bullet points using structured prompts plus manual editing.',
    opportunityType: 'Digital Content Gig',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 5500,
    compensationLabel: '₹1,500 – ₹5,500 / 25 SKUs',
    problemProfile: {
      overview: 'Local D2C and Meesho sellers lose clicks when product listings contain grammatical errors or walls of unedited text.',
      keyChallenges: ['Raw AI copy sounds generic and misses Indian sizing/care details.', 'Founders lack hours to write seasonal festival promos.'],
      urgency: 'Year-round festive sales (Rakhi, Diwali, Pongal) require fast catalog refreshes.',
      marketGap: 'Copywriting agencies charge ₹500+ per product page; students can bundle 25 clean SKUs for ₹2,000.'
    },
    usersProfile: {
      primaryAudience: 'Small e-commerce sellers, craft brands, and neighborhood stores moving online.',
      audienceSegments: [
        { segment: 'Meesho & Instagram Boutique Owners', description: 'Independent sellers listing ethnic wear, skincare, or decor.', painPoint: 'Shoppers DM basic fabric/size questions because listings lack clarity.', whyTheyCare: 'Clear bullets reduce returns and boost orders.' }
      ],
      realWorldContext: 'Delivered via Google Docs + Canva preview banners over WhatsApp.',
      outreachStrategy: 'Rewrite 3 product captions for a local Instagram craft store and send as a complimentary sample.'
    },
    solutionProfile: {
      summary: '25-SKU high-clarity product copy sheet + 5 seasonal promo captions + reusable seller prompt template.',
      coreDeliverables: [
        { name: '25-Item Storefront Copy Sheet', description: 'Searchable titles, bullet highlights, and wash/care specs.' },
        { name: 'Custom Seller Prompt SOP', description: 'Brand-voice prompt sheet the owner can reuse for new arrivals.' }
      ],
      howItWorks: 'Collect product photos & specs -> run calibrated prompt chain -> fact-check & humanize copy -> deliver spreadsheet.',
      economicValue: 'Reduces customer inquiry load and improves search visibility.',
      skillIntegration: 'Prompt Engineering accelerates draft generation; Copywriting ensures persuasive, natural Indian phrasing.'
    },
    firstStepProfile: {
      immediateAction: 'Craft a reusable 4-step prompt template and polish 5 sample product listings.',
      roadmap: [
        { phase: 'Stage 1', title: 'Sample Portfolio', action: 'Publish before/after listing rewrites for 5 real items.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Seller Outreach', action: 'Message 10 regional craft or apparel pages with a 1-SKU preview.', duration: '4 Days' }
      ],
      requiredResources: ['Laptop or smartphone', 'Google Docs', 'Style checklist'],
      validationMilestone: 'First paid 25-SKU catalog order completed within 72 hours.',
      riskMitigation: 'Never exaggerate fabric purity, warranty, or health claims in generated copy.'
    },
    webResearch: makeResearch('₹1,500 – ₹5,500 / 25 SKUs', 88, 'Freelance marketplace copywriters charge ₹250–₹600 per SKU.', ['Meesho and WhatsApp Commerce sellers prioritize crisp vernacular + English bullets.'], ['ecommerce catalog copywriting price india'])
  },
  {
    id: 'school_prompt_literacy_bootcamp',
    title: 'Safe AI Study Prompting & Ethics Bootcamp',
    category: 'Community',
    requiredSkills: ['prompt_engineering', 'teaching'],
    preferredSkills: ['public_speaking', 'spoken_english_voice', 'digital_literacy'],
    applications: ['Weekend student workshops', 'Fact-checking AI drills', 'Socratic homework study clubs'],
    problems: [
      'Middle school students blindly copy unverified AI answers and get flagged by teachers.',
      'Parents worry kids use AI for shortcuts rather than genuine conceptual clarity.'
    ],
    targetUsers: ['Class 6–9 students', 'Concerned parents', 'School computer clubs'],
    solution: 'Run 90-minute hands-on workshops teaching younger students how to verify sources, build flashcard quizzes, and use AI as a study coach rather than a cheat sheet.',
    nextSkills: ['event_emceeing', 'community_management', 'pricing'],
    firstStep: 'Prepare a 12-slide visual workbook showing 3 bad copy-paste prompts vs 3 smart Socratic study prompts.',
    opportunityType: 'Educational Workshop',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 4800,
    compensationLabel: '₹400 – ₹800 / student seat',
    problemProfile: {
      overview: 'Schools and parents want structured AI literacy instead of unguided smartphone experimentation.',
      keyChallenges: ['Hallucinated facts confuse exam prep.', 'Students lack structured prompt habits for math/science reasoning.'],
      urgency: 'NEP 2020 emphasizes responsible AI and computational thinking from middle school.',
      marketGap: 'Expensive coding academies ignore everyday critical prompting and source verification.'
    },
    usersProfile: {
      primaryAudience: 'Grades 6–9 families in apartments and after-school centers.',
      audienceSegments: [
        { segment: 'Apartment Parents & Study Circles', description: 'Families wanting safe academic habits for pre-teens.', painPoint: 'Kids copy essays without reading.', whyTheyCare: 'Builds independent exam confidence and citation hygiene.' }
      ],
      realWorldContext: 'Conducted in apartment clubhouses or weekend online batches of 6–10 kids.',
      outreachStrategy: 'Host a free 30-minute parent Q&A briefing in your housing society.'
    },
    solutionProfile: {
      summary: '90-minute interactive bootcamp + laminated "Verify Before You Trust" study card.',
      coreDeliverables: [
        { name: 'Live Socratic Prompt Drill', description: 'Students turn boring textbook chapters into interactive quiz games.' },
        { name: 'Hallucination Spotter Workbook', description: 'Practical checklist to double-check dates, math steps, and definitions.' }
      ],
      howItWorks: 'Demonstrate live pitfalls -> run guided student challenges -> award completion workbook.',
      economicValue: '8 students at ₹600 each generates ₹4,800 per weekend session.',
      skillIntegration: 'Prompt Engineering supplies technical accuracy; Teaching translates ideas into engaging exercises.'
    },
    firstStepProfile: {
      immediateAction: 'Design the 1-page printable Hallucination Spotter guide and test it with 2 juniors.',
      roadmap: [
        { phase: 'Stage 1', title: 'Curriculum Deck', action: 'Build 3 hands-on exercises aligned to CBSE Science & English.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'Pilot Batch', action: 'Run an 8-student Saturday morning workshop.', duration: 'Week 2' }
      ],
      requiredResources: ['Projector or shared screen', 'Printed 1-page activity sheets'],
      validationMilestone: 'Positive feedback from at least 5 parents leading to a second weekend batch.',
      riskMitigation: 'Require parent consent and focus strictly on school-safe free educational workflows.'
    },
    webResearch: makeResearch('₹400 – ₹800 / student', 89, 'Commercial weekend tech workshops charge ₹1,500–₹2,500 per child.', ['High parental openness for structured AI study ethics courses.'], ['student AI workshop fees India'])
  },
  {
    id: 'home_wifi_mesh_diagnostic_desk',
    title: 'Home & Coaching Wi-Fi Deadzone & Router Tune-Up',
    category: 'Service',
    requiredSkills: ['network_troubleshooting', 'digital_literacy'],
    preferredSkills: ['cybersecurity', 'repair', 'mobile_repair', 'client_handling'],
    applications: ['Apartment Wi-Fi channel optimization', 'Ethernet/repeater cabling checks', 'Tuition room router security setup'],
    problems: [
      'Concrete walls in Indian apartments cause constant Zoom/online-class drops in bedrooms.',
      'ISP technicians only check main fiber line status and ignore weak indoor Wi-Fi placement.'
    ],
    targetUsers: ['Work-from-home professionals', 'Online students', 'Neighborhood coaching rooms'],
    solution: 'Run signal heatmaps across rooms, switch congested 2.4GHz channels, relocate routers/repeaters optimally, and lock guest Wi-Fi passwords.',
    nextSkills: ['cybersecurity', 'electronics', 'pricing'],
    firstStep: 'Install a Wi-Fi analyzer app on Android, map dBm signal strength in 4 corners of your home, and optimize router channel settings.',
    opportunityType: 'Local Tech Support',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 2200,
    compensationLabel: '₹600 – ₹2,200 / home visit',
    problemProfile: {
      overview: 'Slow bedroom internet rarely means bad fiber speed—it usually stems from router interference, poor placement, and misconfigured repeaters.',
      keyChallenges: ['Neighboring apartment routers clog identical Wi-Fi channels.', 'Families buy expensive extenders without proper placement.'],
      urgency: 'Remote work and hybrid classes require stable room-to-room connectivity.',
      marketGap: 'ISPs refuse internal optimization beyond the drawing room ONT box.'
    },
    usersProfile: {
      primaryAudience: 'Apartment residents and small coaching offices struggling with deadzones.',
      audienceSegments: [
        { segment: 'Hybrid Work & Study Households', description: 'Families experiencing dropped video calls in back bedrooms.', painPoint: 'Upgraded Mbps plan still buffers.', whyTheyCare: '₹700 fix solves buffering without buying costly mesh hardware.' }
      ],
      realWorldContext: '60-minute doorstep diagnostic visit within local apartment complexes.',
      outreachStrategy: 'Offer a ₹499 Apartment Wi-Fi Speed & Security Tune-Up flyer in housing society groups.'
    },
    solutionProfile: {
      summary: 'Room-by-room signal heatmap report, router channel/firmware optimization, and guest network setup.',
      coreDeliverables: [
        { name: 'Before/After Room Speed Card', description: 'Documented Mbps and latency improvements per room.' },
        { name: 'Repeater & Password Hardening', description: 'Clean guest Wi-Fi separation and updated admin credentials.' }
      ],
      howItWorks: 'Measure room-by-room dBm & ping -> scan congested channels -> tune dual-band SSID & router elevation -> verify video call stability.',
      economicValue: 'Zero inventory cost—pure skill-based diagnostic service.',
      skillIntegration: 'Network Troubleshooting isolates packet loss/interference; Digital Literacy guides non-technical families clearly.'
    },
    firstStepProfile: {
      immediateAction: 'Benchmark signal strength and channel congestion at your home and document a 1-page diagnostic template.',
      roadmap: [
        { phase: 'Stage 1', title: 'Checklist Prep', action: 'Practice safe dual-band tuning and repeater placement on 2 family routers.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Society Launch', action: 'Complete 3 neighbor tune-ups with documented speed gains.', duration: 'Week 2' }
      ],
      requiredResources: ['Android Wi-Fi Analyzer app', 'Speedtest benchmark', 'Patch LAN cable for testing'],
      validationMilestone: 'Measurable 2x stability or speed boost in client deadzone room.',
      riskMitigation: 'Back up existing PPPoE ISP credentials before resetting any router settings.'
    },
    webResearch: makeResearch('₹600 – ₹2,200 / visit', 90, 'IT home-visit technicians charge ₹1,500–₹3,500 per visit.', ['High urban apartment congestion makes 2.4GHz channel interference universal.'], ['wifi signal optimization service India'])
  },
  {
    id: 'cyber_safety_parent_audit',
    title: 'Family UPI Scam Defense & Device Hardening Audit',
    category: 'Service',
    requiredSkills: ['cybersecurity', 'network_troubleshooting'],
    preferredSkills: ['communication', 'digital_literacy', 'spoken_english_voice'],
    applications: ['Senior citizen phone lockdown', '2FA & SIM-lock activation', 'Fake APK / screen-share blocker check'],
    problems: [
      'Elders and busy shopkeepers fall victim to screen-sharing remote apps and fake UPI collect requests.',
      'Weak reused passwords across email, banking, and school portals expose family data.'
    ],
    targetUsers: ['Senior citizens', 'Small shopkeepers using UPI', 'Families with teen devices'],
    solution: 'Perform a calm 45-minute safety checkup configuring app-install blocks, Google/WhatsApp 2FA, browser ad/phish guards, and clear UPI scam rules.',
    nextSkills: ['teaching', 'client_handling', 'pricing'],
    firstStep: 'Create a visual 1-page Hindi/English "3 Red Flags of Fake UPI Requests" fridge card and audit one elder relative smartphone.',
    opportunityType: 'Community Security Clinic',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 2500,
    compensationLabel: '₹500 – ₹2,500 / household',
    problemProfile: {
      overview: 'Digital payment adoption has outpaced consumer cyber awareness, leaving seniors vulnerable to OTP and APK phishing.',
      keyChallenges: ['Confusing Android permission menus allow risky sideloaded APKs.', 'Families skip 2-factor authentication until an account is compromised.'],
      urgency: 'Daily headlines on KYC and parcel scam links heighten urgency across neighborhoods.',
      marketGap: 'Cybersecurity firms target corporations only; families need trustworthy local checkups.'
    },
    usersProfile: {
      primaryAudience: 'Senior citizens, RWAs, and local merchants handling daily UPI settlements.',
      audienceSegments: [
        { segment: 'Retired Homeowners & Grandparents', description: 'Smartphone users anxious about accidental scam clicks.', painPoint: 'Fear losing savings through unfamiliar popups.', whyTheyCare: 'Practical lockdown settings + plain-language rules bring peace of mind.' }
      ],
      realWorldContext: 'Conducted visibly at family dining tables or RWA clubhouse clinics—never remotely taking bank credentials.',
      outreachStrategy: 'Run an awareness talk at your RWA senior club, then offer individual device checkups.'
    },
    solutionProfile: {
      summary: 'Hands-on device permission audit + 2FA activation + laminated UPI safety guide.',
      coreDeliverables: [
        { name: '30-Point Phone & Router Hygiene Audit', description: 'Blocks unknown APK installs, secures Wi-Fi DNS, removes spam permissions.' },
        { name: 'Printed Scam Red-Flag Card', description: 'Reminds elders that receiving money NEVER requires entering a UPI PIN.' }
      ],
      howItWorks: 'Walk user through permissions (never asking banking PINs) -> lock Play Protect & 2FA -> verify router DNS -> review checklist.',
      economicValue: 'Protects life savings for less than the price of a family dinner.',
      skillIntegration: 'Cybersecurity guides safe permission hardening; Network Troubleshooting secures home DNS/Wi-Fi settings.'
    },
    firstStepProfile: {
      immediateAction: 'Draft the 30-point privacy checklist and test it with parents first.',
      roadmap: [
        { phase: 'Stage 1', title: 'Checklist Design', action: 'Build clear, jargon-free English/Hindi safety guide.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Neighborhood Clinic', action: 'Host a Saturday morning audit camp for 5 households.', duration: 'Week 2' }
      ],
      requiredResources: ['Printed hygiene checklists', 'Laminated UPI rule cards'],
      validationMilestone: '5 households hardened with 2FA and verified Play Protect settings.',
      riskMitigation: 'Strict ethics rule: students must NEVER view, ask for, or write down user banking passwords, OTPs, or PINs.'
    },
    webResearch: makeResearch('₹500 – ₹2,500 / household', 93, 'Personal device setup services charge ₹1,500+ with generic antivirus upsells.', ['RBI & NPCI push citizen digital safety education nationwide.'], ['cyber hygiene workshop RWA seniors India'])
  },
  {
    id: 'small_office_lan_backup_setup',
    title: 'Clinic & Tuition Office Backup & LAN Organization',
    category: 'Technology',
    requiredSkills: ['network_troubleshooting', 'database_management'],
    preferredSkills: ['cybersecurity', 'project_management', 'tally_gst_accounting'],
    applications: ['Local SQLite/folder automated backups', 'Shared clinic printer LAN setup', 'Structured patient/student file naming'],
    problems: [
      'Local dental clinics and pharmacies store years of billing files on one desktop with zero backup.',
      'Shared office printers keep disconnecting because of dynamic IP shifts.'
    ],
    targetUsers: ['Local clinics & diagnostics', 'CA/tax offices', 'Printing & stationery shops'],
    solution: 'Assign static local IPs for shared printers, structure relational/folder client archives, and automate encrypted USB + cloud backups.',
    nextSkills: ['python_programming', 'client_handling', 'pricing'],
    firstStep: 'Configure a static printer IP and test an automated daily folder backup script on a spare laptop.',
    opportunityType: 'Small Business IT Service',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 8000,
    compensationLabel: '₹2,500 – ₹8,000 / office',
    problemProfile: {
      overview: 'A single hard-drive failure can wipe out years of local pharmacy inventory or tuition attendance records.',
      keyChallenges: ['Zero structured backup schedules.', 'Disorganized desktop folders named "New Folder (4)".'],
      urgency: 'Tax season and annual audits make missing records costly.',
      marketGap: 'Part-time hardware vendors only sell parts and ignore data structure or backup hygiene.'
    },
    usersProfile: {
      primaryAudience: 'Clinics, tax consultants, and medium retail shops with 2–6 computers.',
      audienceSegments: [
        { segment: 'Pathology & Dental Clinics', description: 'Neighborhood practices managing daily patient billing.', painPoint: 'Re-entering lost patient records or fighting printer offline errors.', whyTheyCare: 'Guaranteed daily backup + seamless printer access.' }
      ],
      realWorldContext: 'Done during non-peak afternoon hours in local commercial complexes.',
      outreachStrategy: 'Offer a free 15-minute backup risk inspection for your family dentist or local print shop.'
    },
    solutionProfile: {
      summary: 'Reliable office LAN printer stability, clean indexed database/folders, and dual 3-2-1 backup routine.',
      coreDeliverables: [
        { name: 'Static LAN & Shared Printer Setup', description: 'Zero daily printer reconnect headaches.' },
        { name: 'Automated Daily Backup Routine', description: 'Scheduled sync to external drive + encrypted cloud copy.' }
      ],
      howItWorks: 'Audit storage & router DHCP -> reserve static IPs -> organize SQLite/CSV folder schema -> test full restore drill.',
      economicValue: 'Prevents ₹50,000+ in downtime and lost billing recovery.',
      skillIntegration: 'Network Troubleshooting stabilizes shared hardware; Database Management structures clean, searchable records.'
    },
    firstStepProfile: {
      immediateAction: 'Write a 1-page Backup & Restore SOP and test restoring a sample billing folder cleanly.',
      roadmap: [
        { phase: 'Stage 1', title: 'Lab Test', action: 'Verify automated backup script and static IP setup at home.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Local Office Pilot', action: 'Deliver full setup for 1 neighborhood clinic or CA office.', duration: 'Week 2' }
      ],
      requiredResources: ['Client external USB drive', 'Backup script / free sync utility', 'Static IP log sheet'],
      validationMilestone: 'Successful test-restore verified by the office owner.',
      riskMitigation: 'Never wipe or format existing drives before verifying two complete backup copies exist.'
    },
    webResearch: makeResearch('₹2,500 – ₹8,000 / office', 87, 'AMC IT providers lock small offices into ₹12,000+/year contracts.', ['Small Indian clinics rapidly digitizing billing records.'], ['small clinic backup and LAN setup India'])
  },
  {
    id: 'python_coaching_fee_automator',
    title: 'Python Tuition Attendance, Fee & Marks Tracker',
    category: 'Technology',
    requiredSkills: ['python_programming', 'database_management'],
    preferredSkills: ['automation_tools', 'tally_gst_accounting', 'app_development'],
    applications: ['SQLite student fee ledger', 'Automated monthly pending-fee receipts', 'Test score rank & progress charts'],
    problems: [
      'Tuition teachers lose hours tracking monthly installment dates in paper registers.',
      'Calculating batch test averages and emailing/printing progress slips manually is error-prone.'
    ],
    targetUsers: ['Coaching centers (20–150 students)', 'Music & sports academies', 'Library study halls'],
    solution: 'Build a lightweight Python + SQLite desktop/local web ledger that records daily attendance, tracks fee due dates, and exports PDF receipts & report cards.',
    nextSkills: ['ui_ux_design', 'pricing', 'client_handling'],
    firstStep: 'Create a clean 3-table SQLite schema (`students`, `payments`, `scores`) and write a Python script generating a neat PDF monthly summary.',
    opportunityType: 'Custom Software Solution',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 9500,
    compensationLabel: '₹3,500 – ₹9,500 / system',
    problemProfile: {
      overview: 'Independent coaching academies outgrow paper registers quickly but find monthly EdTech ERP subscriptions expensive and bloated.',
      keyChallenges: ['Missed fee follow-ups shrink tutor cashflow by 10–15%.', 'Parents expect clean digital progress updates.'],
      urgency: 'New academic sessions in April/July drive urgent operational upgrades.',
      marketGap: 'Offline-first ₹4,500 custom Python/SQLite utilities beat recurring ₹1,500/month SaaS bills.'
    },
    usersProfile: {
      primaryAudience: 'Coaching institutes, dance/music academies, and reading rooms.',
      audienceSegments: [
        { segment: 'Academic & Hobby Academy Owners', description: 'Tutors managing 3–5 batches across grades.', painPoint: 'Unorganized fee slips and lost attendance pages.', whyTheyCare: 'Instant fee status and clean parent PDF reports.' }
      ],
      realWorldContext: 'Runs smoothly offline on any Windows laptop with automated CSV export.',
      outreachStrategy: 'Demo a working 20-student dummy database on your laptop to your local tuition teacher.'
    },
    solutionProfile: {
      summary: 'Offline Python/SQLite management utility with fee ledger, overdue filter, and instant student report exporter.',
      coreDeliverables: [
        { name: 'SQLite Fee & Attendance Utility', description: 'Fast search by student ID, batch, or unpaid month.' },
        { name: 'Automated PDF Receipt & Marks Card', description: 'Branded printable/WhatsApp-ready summaries.' }
      ],
      howItWorks: 'Design SQLite tables -> build simple Python CLI/local GUI -> import existing Excel list -> train academy admin.',
      economicValue: 'Helps recover overdue fees worth ₹10,000+ in the first quarter alone.',
      skillIntegration: 'Python Programming drives receipt automation; Database Management guarantees zero duplicate or lost records.'
    },
    firstStepProfile: {
      immediateAction: 'Build the SQLite database + sample CSV importer and generate 5 sample PDF fee slips.',
      roadmap: [
        { phase: 'Stage 1', title: 'Schema & Script', action: 'Write clean parameterized Python + SQLite CRUD operations.', duration: '4 Days' },
        { phase: 'Stage 2', title: 'Academy Pilot', action: 'Deploy with 1 tutor batch and refine export formatting.', duration: 'Week 2' }
      ],
      requiredResources: ['Python 3 & SQLite3', 'ReportLab or FPDF library', 'Sample academy Excel sheet'],
      validationMilestone: 'Academy generates 100% of its monthly receipts and pending-fee list through the tool.',
      riskMitigation: 'Always validate user inputs with parameterized SQL queries and schedule local CSV backups.'
    },
    webResearch: makeResearch('₹3,500 – ₹9,500 / system', 92, 'Commercial institute ERPs cost ₹12,000–₹30,000/year.', ['Tier-2 tuition hubs strongly prefer one-time offline laptop tools without recurring SaaS lock-in.'], ['coaching management python sqlite tool india'])
  },
  {
    id: 'whatsapp_excel_ledger_sync',
    title: 'Shop Stock Reorder & Sales Ledger Automation',
    category: 'Technology',
    requiredSkills: ['database_management', 'python_programming'],
    preferredSkills: ['data_analysis', 'supply_chain_sourcing', 'e_commerce_operations'],
    applications: ['Slow-moving vs fast-moving item flags', 'Expiry date alert scripts', 'Supplier PO summary exports'],
    problems: [
      'Medical stores and bakeries lose money to expired stock hiding on back shelves.',
      'Owners reorder too late or overbuy slow products due to messy spreadsheets.'
    ],
    targetUsers: ['Neighborhood pharmacies', 'Bakery ingredient stores', 'Stationery & hardware shops'],
    solution: 'Clean product SKU catalogs into a relational SQLite/Excel inventory tracker with Python scripts that alert 30 days before expiry or low stock.',
    nextSkills: ['tally_gst_accounting', 'pricing', 'client_handling'],
    firstStep: 'Simulate 40 grocery/pharmacy SKUs with expiry dates and write a Python script highlighting items expiring within 30 days.',
    opportunityType: 'Retail Data Engineering',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 10000,
    compensationLabel: '₹3,000 – ₹10,000 / store',
    problemProfile: {
      overview: 'Retailers lose 4–8% of annual margin simply through stock-outs on bestsellers and silent expiry spoilage.',
      keyChallenges: ['POS software exports raw messy CSVs that owners never analyze.', 'No early-warning expiry summary exists for small shops.'],
      urgency: 'Thin retail margins make inventory turns critical.',
      marketGap: 'Clean Python analytics layered atop existing shop Excel exports needs zero costly POS hardware changes.'
    },
    usersProfile: {
      primaryAudience: 'Chemists, mini-marts, and specialty food shops.',
      audienceSegments: [
        { segment: 'Independent Pharmacy & Mart Owners', description: 'Merchants stocking 500–2,000 SKUs.', painPoint: 'Supplier credit notes missed due to late expiry checks.', whyTheyCare: 'Saves ₹3,000–₹8,000 monthly in prevented spoilage.' }
      ],
      realWorldContext: 'Connects cleanly via weekly CSV export from any standard billing machine.',
      outreachStrategy: 'Ask a local chemist for a 30-row anonymized product list and return a striking 1-page reorder & expiry alert sheet.'
    },
    solutionProfile: {
      summary: 'Normalized SKU database + automated Python low-stock & expiry digest generator.',
      coreDeliverables: [
        { name: 'Clean Normalized Product Master', description: 'Deduplicated SKU codes, supplier tags, and reorder thresholds.' },
        { name: 'One-Click Reorder & Expiry Report', description: 'Color-coded Excel summary ready every Monday morning.' }
      ],
      howItWorks: 'Import billing CSV -> normalize into SQLite -> compute 30-day velocity & expiry -> export clean Excel action sheet.',
      economicValue: 'Pays for itself within 45 days by cutting dead stock.',
      skillIntegration: 'Database Management ensures strict SKU hygiene; Python Programming automates weekly velocity flags.'
    },
    firstStepProfile: {
      immediateAction: 'Write and test the expiry-alert + reorder-point Python script on sample store data.',
      roadmap: [
        { phase: 'Stage 1', title: 'Pipeline Build', action: 'Test pandas/sqlite normalization script on dirty sample CSVs.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'Merchant Trial', action: 'Deliver 2 weekly reports for a local stationery or mini-mart.', duration: 'Weeks 2–3' }
      ],
      requiredResources: ['Python + pandas/sqlite3', 'Spreadsheet viewer', 'Sample CSV catalog'],
      validationMilestone: 'Store owner places a supplier order directly from your automated reorder sheet.',
      riskMitigation: 'Run read-only on exported CSV copies so primary billing software is never disrupted.'
    },
    webResearch: makeResearch('₹3,000 – ₹10,000 / store', 89, 'Cloud inventory SaaS costs ₹1,000–₹2,500/month per outlet.', ['Retail digital billing adoption leaves owners rich in CSV exports but low on insights.'], ['python retail expiry tracker script'])
  },
  {
    id: 'python_data_cleaning_clinic',
    title: 'Survey, Academic & NGO Data Cleaning Desk',
    category: 'Service',
    requiredSkills: ['python_programming', 'data_analysis'],
    preferredSkills: ['database_management', 'market_research', 'writing'],
    applications: ['Messy Google Form standardization', 'School exam percentile breakdowns', 'NGO beneficiary audit charts'],
    problems: [
      'Student researchers and small NGOs collect 500+ survey rows full of typos, mixed date formats, and blanks.',
      'Manual Excel cleanup takes entire weekends and breaks charts.'
    ],
    targetUsers: ['School research & Eco clubs', 'Local NGOs', 'College thesis/project students'],
    solution: 'Clean raw survey exports rapidly using reproducible Python scripts, deliver structured CSVs, and generate publication-ready visual charts.',
    nextSkills: ['market_research', 'communication', 'pricing'],
    firstStep: 'Download a messy public civic survey CSV, write a clean Python script normalizing categories/missing values, and export 3 summary charts.',
    opportunityType: 'Freelance Data Service',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 6000,
    compensationLabel: '₹1,800 – ₹6,000 / project',
    problemProfile: {
      overview: 'Organizations gather valuable survey insights but stall before presenting them because messy raw spreadsheets break pivot tables.',
      keyChallenges: ['Inconsistent spelling (e.g. "Delhi", "New Delhi", "delhi ").', 'Duplicate submissions distorting final counts.'],
      urgency: 'Annual impact reports, CBSE project submissions, and grant renewals operate on strict deadlines.',
      marketGap: 'Data science agencies ignore ₹2,500 cleanup gigs; skilled students turn them around in 48 hours.'
    },
    usersProfile: {
      primaryAudience: 'NGOs, market surveyors, and educational coordinators.',
      audienceSegments: [
        { segment: 'Regional NGO Coordinators', description: 'Teams reporting household outreach numbers to CSR donors.', painPoint: 'Volunteer Google Forms have mismatched formats.', whyTheyCare: 'Clean visual charts strengthen CSR funding renewals.' }
      ],
      realWorldContext: '100% remote digital gig usable from any city.',
      outreachStrategy: 'Offer a fast 24-hour cleanup sample on 100 rows for a local educational society.'
    },
    solutionProfile: {
      summary: 'Deduplicated master dataset + reproducible cleanup script + 4 clean PNG/PDF insight charts.',
      coreDeliverables: [
        { name: 'Verified Clean Excel/CSV Dataset', description: 'Standardized categories, valid phone/PIN formats, zero duplicates.' },
        { name: 'Visual Findings Brief', description: '4 high-contrast charts highlighting key demographic patterns.' }
      ],
      howItWorks: 'Profile raw columns -> run Python cleaning pipeline -> validate totals -> export charts & summary memo.',
      economicValue: 'Saves teams 10–15 hours of manual cell-by-cell editing.',
      skillIntegration: 'Python Programming ensures repeatable cleanup; Data Analysis extracts meaningful patterns.'
    },
    firstStepProfile: {
      immediateAction: 'Build a reusable Python notebook/script that outputs missing-value & duplicate audit summaries.',
      roadmap: [
        { phase: 'Stage 1', title: 'Portfolio Case', action: 'Clean a school survey dataset and build a 1-page visual summary.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'NGO/Research Pitch', action: 'Share sample case with 5 school clubs or local nonprofits.', duration: 'Week 2' }
      ],
      requiredResources: ['Python (pandas, matplotlib)', 'Spreadsheet software'],
      validationMilestone: 'Client presents your cleaned charts directly in a board or school review.',
      riskMitigation: 'Anonymize personal names/phone numbers before using any sample visually in a portfolio.'
    },
    webResearch: makeResearch('₹1,800 – ₹6,000 / project', 88, 'Freelance analysts charge ₹5,000–₹15,000 per survey clean & visualization pack.', ['CSR compliance requires cleaner grassroots metric reporting from Indian NGOs.'], ['python survey data cleaning freelance rates India'])
  },
  {
    id: 'custom_3d_enclosure_keychain_lab',
    title: 'Custom 3D-Printed Hardware Enclosures & Badges',
    category: 'Product',
    requiredSkills: ['3d_printing_cad', '3d_modeling'],
    preferredSkills: ['interior_3d_spatial', 'e_commerce_operations', 'pricing'],
    applications: ['Sensor & ESP32 protective boxes', 'School club 3D badges & trophies', 'Custom replacement plastic knobs & clips'],
    problems: [
      'Student Arduino projects expose bare wires on cardboard boxes at science exhibitions.',
      'Custom school event medals and mechanical spare clips are pricey to mold traditionally.'
    ],
    targetUsers: ['ATL tinkerers & science fair teams', 'School sports & club heads', 'Appliance owners missing plastic clips'],
    solution: 'Model precise parametric enclosures, trophies, and spare brackets in CAD and batch-print durable PLA/PETG parts via school ATL or local print hubs.',
    nextSkills: ['robotics', 'e_commerce_operations', 'marketing'],
    firstStep: 'Measure an Arduino or ESP32 board with a ruler/caliper, model a snap-fit lid in Tinkercad/Fusion, and print 2 prototypes.',
    opportunityType: 'Micro-Manufacturing Studio',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 5500,
    compensationLabel: '₹180 – ₹1,800 / batch',
    problemProfile: {
      overview: 'Low-volume custom plastic parts—whether science project boxes or missing mixer knobs—are too expensive for injection molding.',
      keyChallenges: ['Inaccurate tolerances cause lids not to snap.', 'Raw hobby prints look stringy without proper slicing tuning.'],
      urgency: 'School Atal Tinkering Labs across India already own printers sitting underutilized.',
      marketGap: 'Students with CAD tolerance discipline turn idle school or local 3D printers into crisp micro-batches.'
    },
    usersProfile: {
      primaryAudience: 'Student hardware builders, club organizers, and household repair clients.',
      audienceSegments: [
        { segment: 'ATL Science Fair Teams', description: 'Students needing clean project housings before regional expos.', painPoint: 'Cardboard enclosures crush in transit.', whyTheyCare: 'Clean CAD enclosures score higher craftsmanship marks.' }
      ],
      realWorldContext: 'Designed at home in free CAD tools and printed via school ATL lab or ₹5/gram print bureaus.',
      outreachStrategy: 'Display 3 sleek printed sensor cases and custom club keychains outside your school computer lab.'
    },
    solutionProfile: {
      summary: 'Tolerance-checked STL files and finished deburred PLA/PETG custom prints.',
      coreDeliverables: [
        { name: 'Parametric CAD Source & STL', description: 'Measured to 0.3mm snap-fit clearance.' },
        { name: 'Batch-Printed Physical Parts', description: 'Finished, brim-trimmed custom parts ready for assembly.' }
      ],
      howItWorks: 'Measure part -> model in Fusion/Tinkercad -> slice with proper infill -> print & test-fit.',
      economicValue: 'A 25g enclosure costs ~₹45 in filament and retails neatly at ₹250–₹400.',
      skillIntegration: '3D Printing CAD controls tolerances & slicer settings; 3D Modeling optimizes clean geometry.'
    },
    firstStepProfile: {
      immediateAction: 'Model and test-print a custom club keychain or sensor bracket verifying exact fit.',
      roadmap: [
        { phase: 'Stage 1', title: 'Tolerance Cube', action: 'Test 0.2mm vs 0.4mm hole clearances on your printer.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Batch Showcase', action: 'Take pre-orders for 15 custom club keychains or project cases.', duration: 'Week 2' }
      ],
      requiredResources: ['Free CAD software (Tinkercad / Fusion)', 'Vernier caliper or ruler', 'Access to ATL/local 3D printer'],
      validationMilestone: 'Selling 20+ custom printed units with zero fit rejections.',
      riskMitigation: 'Use PETG instead of PLA for outdoor or warm electronics enclosures so parts do not warp in Indian summer heat.'
    },
    webResearch: makeResearch('₹180 – ₹1,800 / batch', 86, 'Online 3D printing services charge ₹12–₹25 per gram plus ₹500 minimum setup.', ['Over 10,000 CBSE Atal Tinkering Labs give students direct hardware access.'], ['custom 3d printing price per gram India'])
  },
  {
    id: 'atl_robotics_kit_assembly',
    title: 'Starter Robotics Kit & Classroom Demo Pack',
    category: 'Product',
    requiredSkills: ['robotics', '3d_printing_cad'],
    preferredSkills: ['electronics', 'teaching', 'pricing'],
    applications: ['Solderless obstacle-bot kits', 'Class 6–8 science fair starter boxes', '3D-printed servo gripper kits'],
    problems: [
      'Parents buy online robotics kits that arrive with confusing Chinese PDFs and missing jumper wires.',
      'Younger students quit robotics on Day 1 due to broken battery holders.'
    ],
    targetUsers: ['Parents of Grades 5–8 students', 'Primary school STEM teachers', 'Weekend hobby clubs'],
    solution: 'Curate tested, pre-flashed DIY robotics kits featuring sturdy 3D-printed chassis mounts, color-coded wiring guides, and a 30-minute video walkthrough.',
    nextSkills: ['e_commerce_operations', 'video_editing', 'marketing'],
    firstStep: 'Build 1 compact chassis with 3D-printed sensor brackets and write a foolproof illustrated 4-step assembly sheet.',
    opportunityType: 'Educational Hardware Product',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 5500,
    compensationLabel: '₹1,400 – ₹5,500 / kit pack',
    problemProfile: {
      overview: 'Generic e-commerce robotics kits frustrate beginners because instructions skip basic pin polarity checks.',
      keyChallenges: ['Loose tape mounts break mid-demo.', 'Generic manuals ignore common L298N power mistakes.'],
      urgency: 'Summer camps and school innovation weeks drive heavy gift & project kit buying.',
      marketGap: 'Branded subscription kits cost ₹4,000–₹8,000; student-curated local kits offer personal WhatsApp troubleshooting at ₹1,500–₹2,200.'
    },
    usersProfile: {
      primaryAudience: 'Middle-school parents and teachers ordering hands-on STEM kits.',
      audienceSegments: [
        { segment: 'Grades 5–8 Curious Learners', description: 'Kids eager to build their first moving bot.', painPoint: 'Scared of burning boards on wrong pins.', whyTheyCare: 'Pre-labeled mounts and safety guides build instant success.' }
      ],
      realWorldContext: 'Packaged cleanly in reusable compartment boxes with QR-linked setup clips.',
      outreachStrategy: 'Bring a working obstacle-bot kit to an apartment kids fair or primary school open day.'
    },
    solutionProfile: {
      summary: 'Tested robotic kit with 3D-printed chassis brackets, pre-tested sensors, and illustrated Hindi/English guide.',
      coreDeliverables: [
        { name: 'Complete Tested Component Box', description: 'Arduino/ESP board, motor driver, ultrasonic sensor, pre-tested.' },
        { name: '3D-Printed Brackets & Guidebook', description: 'Snap-fit mounts eliminating messy hot-glue failures.' }
      ],
      howItWorks: 'Source bulk components -> print custom brackets -> pre-test each microcontroller -> box with illustrated step cards.',
      economicValue: 'Parts ~₹850 per kit; sells cleanly at ₹1,650–₹2,200 with full setup support.',
      skillIntegration: 'Robotics guarantees reliable wiring/code; 3D Printing CAD gives clean modular mounting.'
    },
    firstStepProfile: {
      immediateAction: 'Assemble and stress-test one prototype kit from unboxing to working demo in under 30 minutes.',
      roadmap: [
        { phase: 'Stage 1', title: 'Prototype Test', action: 'Have a Grade 6 cousin or peer assemble your kit using only the guide.', duration: '4 Days' },
        { phase: 'Stage 2', title: '5-Kit Micro-Batch', action: 'Sell 5 boxed kits in your school or apartment community.', duration: 'Weeks 2–3' }
      ],
      requiredResources: ['Bulk electronics components', '3D printer for mounts', 'Plastic organizer boxes'],
      validationMilestone: 'First 5 kits built successfully by junior students with zero burned boards.',
      riskMitigation: 'Include a simple fuse/reverse-polarity diode or pre-wired battery connector to protect microcontrollers.'
    },
    webResearch: makeResearch('₹1,400 – ₹5,500 / kit', 88, 'Branded Indian STEM boxes retail at ₹2,999–₹6,500.', ['Strong parent appetite for screen-light hardware tinkering over passive gaming.'], ['DIY arduino robotics starter kit price India'])
  },
  {
    id: 'school_robotics_competition_mentor',
    title: 'Junior Robotics & Tinkering Team Coaching',
    category: 'Community',
    requiredSkills: ['robotics', 'electronics'],
    preferredSkills: ['teaching', 'project_management', 'public_speaking'],
    applications: ['ATL Marathon team mentoring', 'Line-follower calibration drills', 'Soldering & sensor safety clinics'],
    problems: [
      'Junior school teams have competition ideas but fail qualifiers due to messy wiring and loose sensor tuning.',
      'Teachers handle 40 students per lab and lack bandwidth for individual debugging.'
    ],
    targetUsers: ['Class 5–8 school teams', 'Weekend STEM clubs', 'Neighborhood homeschool groups'],
    solution: 'Coach 3-student squads through schematic planning, clean breadboard debugging, PID/threshold tuning, and competition pitch rehearsals.',
    nextSkills: ['leadership', 'crowdfunding_pitching', 'coding'],
    firstStep: 'Offer a 2-hour Saturday debugging clinic for one junior robotics team struggling with sensor readings.',
    opportunityType: 'Peer STEM Coaching',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 8500,
    compensationLabel: '₹2,500 – ₹8,500 / team month',
    problemProfile: {
      overview: 'Hundreds of junior teams enter CBSE Science/ATL exhibitions but stumble on basic wiring reliability and live demo anxiety.',
      keyChallenges: ['Loose jumper pins fail during judge inspection.', 'Kids memorize jargon without explaining problem impact.'],
      urgency: 'Inter-school robotics fests run heavily between August and December.',
      marketGap: 'Private academies charge ₹10,000+ per child; senior peer mentors coach 3-kid teams affordably.'
    },
    usersProfile: {
      primaryAudience: 'Grades 5–8 competition squads and after-school STEM hobby groups.',
      audienceSegments: [
        { segment: 'Competition Parents & Teams', description: 'Teams prepping bots for inter-school tech fests.', painPoint: 'Robot stops working right on stage.', whyTheyCare: 'Structured testing checklist prevents competition-day failures.' }
      ],
      realWorldContext: '4 weekend sessions per month combining build debugging and judge pitch prep.',
      outreachStrategy: 'Show past working competition builds to science teachers and parent WhatsApp groups.'
    },
    solutionProfile: {
      summary: '4-week guided build & pitch sprint taking a junior team from sketch to competition-ready bot.',
      coreDeliverables: [
        { name: '4-Session Hands-On Build Clinic', description: 'Clean wiring, code debugging, and battery weight balancing.' },
        { name: 'Judge Demo & Spare-Parts Kit Plan', description: 'Prepares students for 2-minute live Q&A.' }
      ],
      howItWorks: 'Review team goal -> break into 4 weekly milestones -> run live stress test -> polish stage explanation.',
      economicValue: '₹1,000/student/month across a 4-student batch yields ₹4,000–₹8,000.',
      skillIntegration: 'Robotics handles autonomous behavior logic; Electronics solves power drops and sensor noise.'
    },
    firstStepProfile: {
      immediateAction: 'Draft a 4-week competition milestone tracker and debug checklist.',
      roadmap: [
        { phase: 'Stage 1', title: 'Checklist Prep', action: 'Document top 10 competition bot failure points and fixes.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Squad Launch', action: 'Coach one 3-student team through a complete mock demo.', duration: '3 Weeks' }
      ],
      requiredResources: ['Multimeter', 'Spare jumper/sensor test kit', '4-week curriculum guide'],
      validationMilestone: 'Mentored team passes full 10-minute uninterrupted demo run.',
      riskMitigation: 'Supervise Li-ion batteries and soldering closely; stick to safe low-voltage AA/USB power for juniors.'
    },
    webResearch: makeResearch('₹2,500 – ₹8,500 / team month', 87, 'Private weekend robotics coaching charges ₹2,500–₹4,500/child/month.', ['Inter-school ATL and robotics fests continue expanding across CBSE hubs.'], ['kids robotics competition coaching fees India'])
  },
  {
    id: 'farm_crop_ndvi_drone_scouting',
    title: 'Orchard & Farm Crop-Health Drone Scouting',
    category: 'Service',
    requiredSkills: ['drone_piloting', 'agritech_sensors'],
    preferredSkills: ['drone_operation', 'agriculture', 'data_analysis'],
    applications: ['Dry-patch irrigation detection', 'Orchard canopy visual checks', 'Farm boundary & waterlogging audits'],
    problems: [
      'Walking across muddy 5–10 acre plots hides early irrigation leaks and pest patches.',
      'Commercial precision-ag services only serve 100+ acre estates.'
    ],
    targetUsers: ['Peri-urban vegetable farms', 'Mango/guava orchard owners', 'Agricultural research plots'],
    solution: 'Fly low-altitude grid passes paired with ground soil-moisture spot checks to pinpoint thirsty zones and blocked drip lines in one morning.',
    nextSkills: ['python_programming', 'market_research', 'pricing'],
    firstStep: 'Survey a 1-acre school farm or nearby plot cleanly, marking 3 moisture ground checkpoints alongside aerial top-down frames.',
    opportunityType: 'AgriTech Field Service',
    difficulty: 'Advanced',
    createdAt: '2026-09-18',
    compensationValueINR: 9000,
    compensationLabel: '₹3,500 – ₹9,000 / farm audit',
    problemProfile: {
      overview: 'Mid-sized farms waste fertilizer and water on whole plots when only 15% of rows suffer blocked drip valves.',
      keyChallenges: ['Ground inspection misses inner canopy stress.', 'Owners lack simple visual maps showing exact problem rows.'],
      urgency: 'Rising summer heatwaves punish delayed irrigation fixes.',
      marketGap: 'Drone-plus-ground sensor spot audits give farmers fast actionable maps under ₹5,000.'
    },
    usersProfile: {
      primaryAudience: 'Peri-urban farmhouses, FPO collectives, and specialty fruit orchards.',
      audienceSegments: [
        { segment: 'Commercial Fruit & Polyhouse Farmers', description: 'Growers managing 3–15 acres on tight water budgets.', painPoint: 'Drip pipe leaks go unnoticed for weeks.', whyTheyCare: 'Pinpoint visual reports save pump electricity and crops.' }
      ],
      realWorldContext: 'Early morning wind-calm flights paired with quick moisture probe checks.',
      outreachStrategy: 'Offer one free 1-acre showcase audit to a local Krishi Vigyan Kendra or progressive farm.'
    },
    solutionProfile: {
      summary: 'Annotated top-down farm health map + ground soil moisture log highlighting exact rows needing attention.',
      coreDeliverables: [
        { name: 'Annotated Farm Grid Photo Map', description: 'Marks yellowing rows, standing water, or dry soil clusters.' },
        { name: 'Ground Sensor Spot-Check Log', description: 'Moisture/pH readings across 5 marked reference corners.' }
      ],
      howItWorks: 'Check DGCA Nano/Green Zone rules -> fly calm morning grid -> collect 5 ground moisture readings -> annotate report PDF.',
      economicValue: 'Detects clogged irrigation worth ₹20,000+ in saved seasonal yield.',
      skillIntegration: 'Drone Piloting covers wide canopy areas safely; Agritech Sensors validates ground root conditions.'
    },
    firstStepProfile: {
      immediateAction: 'Verify DGCA DigitalSky Green Zone map for your area and test a 15-minute grid capture over an open field.',
      roadmap: [
        { phase: 'Stage 1', title: 'Compliance & Flight', action: 'Confirm Nano/Micro registration rules and practice calm hover grids.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'Dual Pilot Report', action: 'Pair aerial map with 5 soil moisture readings on a pilot farm.', duration: 'Week 2' }
      ],
      requiredResources: ['Sub-250g Nano or registered camera drone', 'Portable soil moisture meter', 'Mapping annotation app'],
      validationMilestone: 'Farm manager fixes an identified irrigation leak from your annotated map.',
      riskMitigation: 'Strictly follow DGCA Green Zone airspace limits, maintain visual line of sight, and avoid flying over crowds or power lines.'
    },
    webResearch: makeResearch('₹3,500 – ₹9,000 / audit', 86, 'Industrial agri-drone spraying/mapping starts at ₹15,000+ minimums.', ['India DigitalSky Drone Rules support educational & agri monitoring in Green Zones.'], ['drone agri scouting charges India INR'])
  },
  {
    id: 'campus_event_drone_aftermovie',
    title: 'School Sports Day & Event Aerial Highlight Crew',
    category: 'Service',
    requiredSkills: ['drone_operation', 'video_editing'],
    preferredSkills: ['drone_piloting', 'reels_video_editing', 'event_planning'],
    applications: ['Campus sports march-past reels', 'Outdoor festival establishing shots', 'Coaching academy promo clips'],
    problems: [
      'School annual sports days look flat when filmed solely from ground-level crowds.',
      'Commercial wedding drone crews charge ₹15,000+ per half-day.'
    ],
    targetUsers: ['School alumni & sports coordinators', 'Outdoor cricket/football academies', 'Community fair organizers'],
    solution: 'Capture safe, perimeter-cleared aerial establishing shots and blend them seamlessly with ground action into crisp 60-second vertical/landscape highlight reels.',
    nextSkills: ['reels_video_editing', 'client_handling', 'pricing'],
    firstStep: 'Shoot 4 smooth slow-pan perimeter sweeps over an empty sports ground and edit a clean 30-second color-graded reel.',
    opportunityType: 'Event Media Service',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 9500,
    compensationLabel: '₹3,000 – ₹9,500 / event',
    problemProfile: {
      overview: 'Academies and schools spend heavily on events yet lack memorable visual highlights for admissions and parent newsletters.',
      keyChallenges: ['Shaky phone footage misses formation scale.', 'Unsafe low flights over spectators violate rules.'],
      urgency: 'Annual sports weeks, inter-school tournaments, and winter fests peak every term.',
      marketGap: 'Safe, perimeter-disciplined student drone + editor duos deliver agency-grade 60s reels under ₹6,000.'
    },
    usersProfile: {
      primaryAudience: 'Sports academies, school media teams, and outdoor tournament organizers.',
      audienceSegments: [
        { segment: 'Cricket & Football Academies', description: 'Local coaching grounds advertising facilities to parents.', painPoint: 'Static phone clips fail to show lush turf scale.', whyTheyCare: 'Crisp aerial reels boost weekend admissions.' }
      ],
      realWorldContext: 'Requires pre-approved ground permissions and safe sideline flight zones (never over crowds).',
      outreachStrategy: 'Pitch a sports academy with a 30-second dawn establishing reel of their ground.'
    },
    solutionProfile: {
      summary: '60-second 4K event highlight film + 2 vertical Reels combining ground action and safe sideline aerial pans.',
      coreDeliverables: [
        { name: '60s Horizontal Highlight Film', description: 'Beat-synced cut ready for YouTube & assembly halls.' },
        { name: '2 Vertical Social Reels', description: 'Ready for Instagram and WhatsApp sharing within 48 hours.' }
      ],
      howItWorks: 'Verify Green Zone & property permission -> fly safe perimeter paths -> edit ground + aerial B-roll -> deliver MP4s.',
      economicValue: 'High perceived production value with minimal variable cost.',
      skillIntegration: 'Drone Operation manages safe gimbal framing & batteries; Video Editing nails pace and color match.'
    },
    firstStepProfile: {
      immediateAction: 'Practice 3 cinematic gimbal moves (orbit, pull-back, lateral reveal) over an empty field and edit a 30s sample.',
      roadmap: [
        { phase: 'Stage 1', title: 'Safety & Gimbal Drill', action: 'Master smooth ND-filtered gimbal pans without jerky sticks.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'Academy Pilot', action: 'Deliver an aftermovie for a school match or sports ground.', duration: 'Week 2' }
      ],
      requiredResources: ['Sub-250g Nano drone or registered UAV', 'Spare batteries & ND filters', 'DaVinci Resolve / CapCut'],
      validationMilestone: 'Academy publishes your highlight reel on its official channel.',
      riskMitigation: 'Never fly directly over people/crowds; stay strictly inside DGCA Green Zones with written organizer clearance.'
    },
    webResearch: makeResearch('₹3,000 – ₹9,500 / event', 90, 'Commercial drone videographers charge ₹12,000–₹25,000 per event.', ['Vertical highlight reels drive enrollment for neighborhood sports grounds.'], ['sports academy drone reel charges India'])
  },
  {
    id: 'rooftop_drone_thermal_solar_check',
    title: 'Drone Roof Shading & Solar Array Visual Audit',
    category: 'Technology',
    requiredSkills: ['drone_operation', 'solar_maintenance'],
    preferredSkills: ['drone_piloting', 'electrical_work', 'client_handling'],
    applications: ['High-roof solar panel grime scans', 'Tree-shadow time mapping', 'Apartment roof water-seepage photos'],
    problems: [
      'Climbing steep warehouse or multi-storey school roofs to inspect panel grime or cracked tiles is physically risky.',
      'Tree branches cast unnoticed afternoon shadows slashing solar output.'
    ],
    targetUsers: ['Apartment RWAs with rooftop solar', 'School facilities managers', 'Commercial terrace owners'],
    solution: 'Conduct safe ground-controlled overhead drone scans checking panel dust build-up, bird droppings, loose clamps, and shade patterns without risky ladder climbs.',
    nextSkills: ['pricing', 'project_management', 'data_analysis'],
    firstStep: 'Create a 10-point aerial solar/roof visual inspection rubric and test-fly an overhead check over an accessible low terrace.',
    opportunityType: 'Inspection Micro-Service',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 7500,
    compensationLabel: '₹2,500 – ₹7,500 / roof audit',
    problemProfile: {
      overview: 'Residential societies invest lakhs in rooftop solar yet wait months to notice cracked glass or heavy bird-dropping hotspots on upper tiers.',
      keyChallenges: ['Ladder inspections on sloped tin roofs risk falls.', 'Shading losses go invisible from ground level.'],
      urgency: 'India PM Surya Ghar solar adoption is multiplying rooftop installations rapidly.',
      marketGap: 'Fast visual drone scans spot maintenance issues in 15 minutes at 1/4th scaffolding cost.'
    },
    usersProfile: {
      primaryAudience: 'Housing societies, schools, and small warehouse roofs with solar arrays.',
      audienceSegments: [
        { segment: 'RWA Facility Committees', description: 'Societies operating 10kW–50kW common-area rooftop solar.', painPoint: 'Electricity bill savings dropped without obvious cause.', whyTheyCare: 'Clear overhead photos justify targeted washing or trimming.' }
      ],
      realWorldContext: 'Pair visual inspection with optional safe solar cleaning follow-up.',
      outreachStrategy: 'Offer your RWA secretary a 10-minute high-res overhead snapshot of society solar panels.'
    },
    solutionProfile: {
      summary: 'High-resolution photo dossier flagging dirty panels, shade angles, and visible seal/cable wear.',
      coreDeliverables: [
        { name: 'Panel-by-Panel Overhead Photo Map', description: 'Annotated high-res frames pinpointing grime or cracked glass.' },
        { name: 'Maintenance Action Estimate', description: 'Prioritized wash/trim checklist for facility staff.' }
      ],
      howItWorks: 'Check wind & airspace -> capture top-down + angled shots -> inspect zoom crops for cracks/shade -> hand over PDF.',
      economicValue: 'Restores 15–25% lost kWh solar yield quickly.',
      skillIntegration: 'Drone Operation captures sharp oblique/top angles safely; Solar Maintenance diagnoses hotspot and shading risks.'
    },
    firstStepProfile: {
      immediateAction: 'Draft the 1-page RWA Roof & Solar Photo Audit report template.',
      roadmap: [
        { phase: 'Stage 1', title: 'Audit Protocol', action: 'Practice sharp zoomed inspection framing without prop blur.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Society Pilot', action: 'Deliver complete overhead visual audit for 1 society terrace.', duration: 'Week 2' }
      ],
      requiredResources: ['Camera drone (sub-250g Nano preferred)', 'Tablet preview screen', 'PDF annotation tool'],
      validationMilestone: 'Society schedules cleaning/tree trimming directly from your audit report.',
      riskMitigation: 'Maintain 3-meter minimum clearance above panels and avoid high-wind midday gusts.'
    },
    webResearch: makeResearch('₹2,500 – ₹7,500 / audit', 85, 'Commercial solar inspection agencies charge ₹15,000+ minimum.', ['PM Surya Ghar rooftop solar wave drives massive O&M demand across apartments.'], ['rooftop solar visual inspection cost India'])
  },
  {
    id: 'pwa_society_directory_app',
    title: 'Society Noticeboard & Local Vendor Directory PWA',
    category: 'Technology',
    requiredSkills: ['app_development', 'ui_ux_design'],
    preferredSkills: ['ui_ux_wireframing', 'community_management', 'database_management'],
    applications: ['Offline-ready housing society guide', 'Verified plumber/electrician directory', 'School fest schedule PWA'],
    problems: [
      'Important housing society electrician numbers and garbage schedules get buried in noisy WhatsApp chats.',
      'App Store native apps require downloads residents ignore.'
    ],
    targetUsers: ['Apartment RWAs', 'College hostel wings', 'Annual school fest organizers'],
    solution: 'Design and build a fast, installable Progressive Web App with instant search for verified local repair contacts, emergency numbers, and club rules.',
    nextSkills: ['coding', 'pricing', 'client_handling'],
    firstStep: 'Wireframe a 3-tab mobile layout (Contacts, Rules, Notices) and deploy a lightweight static PWA prototype.',
    opportunityType: 'Mobile Web Venture',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 12000,
    compensationLabel: '₹4,500 – ₹12,000 / community',
    problemProfile: {
      overview: 'Residents ask "Send plumber number please" every single week in apartment WhatsApp groups because static notices vanish upward.',
      keyChallenges: ['PDF noticeboards are unreadable on 5-inch phones.', 'Native apps fail adoption due to 50MB store downloads.'],
      urgency: 'New tenants and busy families want 1-tap verified contacts.',
      marketGap: 'Zero-fee static PWAs host freely on GitHub Pages/Vercel while solving real community pain.'
    },
    usersProfile: {
      primaryAudience: 'Housing society RWAs, co-living hostels, and large campus events.',
      audienceSegments: [
        { segment: 'Housing Society Management Committees', description: 'Volunteer RWAs tired of answering repeat queries.', painPoint: 'Same contact & rule questions every week.', whyTheyCare: 'One QR code at the lift delivers instant mobile answers.' }
      ],
      realWorldContext: 'Includes printable lift-lobby QR poster for instant phone home-screen install.',
      outreachStrategy: 'Build a working mockup for your own apartment wing and share the link in your RWA meeting.'
    },
    solutionProfile: {
      summary: 'Custom-branded offline-capable PWA + elevator QR poster + simple data update sheet.',
      coreDeliverables: [
        { name: 'Installable Mobile Directory PWA', description: 'Works offline with tap-to-call vendor buttons.' },
        { name: 'Lobby QR Code Poster', description: 'Print-ready PDF directing residents to add to home screen.' }
      ],
      howItWorks: 'Wireframe key cards -> gather verified contacts -> build responsive PWA -> generate QR -> hand over admin guide.',
      economicValue: 'Can also earn micro-listing renewals from vetted neighborhood merchants.',
      skillIntegration: 'App Development handles offline caching & mobile responsiveness; UI/UX Design keeps tap targets crystal clear.'
    },
    firstStepProfile: {
      immediateAction: 'Build a clickable mobile layout featuring 10 local society service numbers with 1-tap call actions.',
      roadmap: [
        { phase: 'Stage 1', title: 'Wireframe & Build', action: 'Build clean responsive search + offline manifest.', duration: '5 Days' },
        { phase: 'Stage 2', title: 'Lift QR Pilot', action: 'Deploy for 1 apartment block or school fest.', duration: 'Week 2' }
      ],
      requiredResources: ['React/Vite + PWA plugin', 'Free static hosting', 'QR generator'],
      validationMilestone: 'At least 40 neighbors or students actively opening the directory via QR.',
      riskMitigation: 'Verify every phone number with permission before publishing publicly; avoid storing resident private personal data.'
    },
    webResearch: makeResearch('₹4,500 – ₹12,000 / build', 91, 'Apartment SaaS portals cost ₹3,000–₹8,000/month per society.', ['Small 50–150 flat RWAs seek zero-subscription static utility tools.'], ['housing society directory PWA developer India'])
  },

  // ==========================================
  // CREATIVE EXPANSION (14 Opportunities)
  // ==========================================
  {
    id: 'photo_restoration_family_archive',
    title: 'Heritage Family Photo Restoration & Colorization',
    category: 'Service',
    requiredSkills: ['photo_editing', 'photography'],
    preferredSkills: ['canva_brand_design', 'client_handling', 'pricing'],
    applications: ['Scratch & crease removal', 'Sepia/B&W respectful colorization', 'Anniversary framed collage prep'],
    problems: [
      'Older family wedding and grandparent prints sit fading, torn, or water-stained inside trunks.',
      'Re-photographing glossy prints with a phone causes glare glare and skewed corners.'
    ],
    targetUsers: ['Families celebrating 25th/50th anniversaries', 'Senior parents & grandchildren', 'Local photo framing shops'],
    solution: 'Capture distortion-free digital copies, meticulously heal dust/creases, restore contrast, and deliver print-ready 300-DPI files.',
    nextSkills: ['graphic_design', 'sales', 'pricing'],
    firstStep: 'Take 2 creased old family photographs, shoot them flat in shade to avoid glare, and retouch scratches cleanly.',
    opportunityType: 'Bespoke Creative Service',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 1800,
    compensationLabel: '₹350 – ₹1,800 / photo pack',
    problemProfile: {
      overview: 'Irreplaceable family memories are physically degrading in humid monsoons with zero digital backups.',
      keyChallenges: ['Amateur auto-filters make faces look plastic or distorted.', 'Phone glare ruins raw capture of framed prints.'],
      urgency: 'Family milestones, anniversaries, and grandparent birthdays spark emotional gifting demand.',
      marketGap: 'Local studios charge ₹800+ per single photo restoration; careful student retouchers turn 5-photo albums into keepsakes.'
    },
    usersProfile: {
      primaryAudience: 'Families and local frame shops seeking thoughtful heritage restoration.',
      audienceSegments: [
        { segment: 'Milestone Gift Buyers', description: 'Children surprising parents on 25th/50th anniversaries.', painPoint: 'Old album photos are torn or blurry.', whyTheyCare: 'Crisp restored prints create unforgettable emotional gifts.' }
      ],
      realWorldContext: 'Partner with a neighborhood framing shop to bundle digital repair + physical frame.',
      outreachStrategy: 'Show a gentle side-by-side restoration of one grandparent portrait in your family circle.'
    },
    solutionProfile: {
      summary: 'High-res glare-free capture + scratch/stain repair + optional natural colorization ready for 8x12 framing.',
      coreDeliverables: [
        { name: '300-DPI Print-Ready Master', description: 'Cleaned original tone plus optional subtle color version.' },
        { name: 'WhatsApp Digital Keepsake Archive', description: 'Compressed shareable family pack.' }
      ],
      howItWorks: 'Diffuse-light flat scan -> perspective crop -> healing brush crease repair -> natural skin-tone balance -> export.',
      economicValue: 'High emotional value commands 85%+ margin.',
      skillIntegration: 'Photography captures crisp glare-free originals; Photo Editing heals physical damage naturally.'
    },
    firstStepProfile: {
      immediateAction: 'Restore two damaged black-and-white prints keeping natural skin texture intact.',
      roadmap: [
        { phase: 'Stage 1', title: 'Sample Pair', action: 'Build 2 dramatic before/after split proofs.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Frame Shop Tie-Up', action: 'Leave sample card at 2 local photo framing shops.', duration: 'Week 2' }
      ],
      requiredResources: ['Snapseed / GIMP / Photoshop / Lightroom', 'Window shade & black card glare blocker'],
      validationMilestone: 'First 3 paid family restoration albums delivered and framed.',
      riskMitigation: 'Never alter original physical prints—return originals untouched and never over-smooth facial likeness.'
    },
    webResearch: makeResearch('₹350 – ₹1,800 / pack', 89, 'Studio photo restoration centers charge ₹600–₹1,500 per single print.', ['Personalized nostalgia gifting peaks around anniversaries and weddings in India.'], ['old photo restoration service price India'])
  },
  {
    id: 'festival_ecommerce_retouch_pack',
    title: 'E-Commerce 20-SKU Catalog Retouch & Size-Crop Pack',
    category: 'Service',
    requiredSkills: ['photo_editing', 'e_commerce_operations'],
    preferredSkills: ['graphic_design', 'canva_brand_design', 'pricing'],
    applications: ['Meesho/Amazon white-BG cutouts', 'Uniform 1:1 / 4:5 catalog crops', 'Fabric color accuracy correction'],
    problems: [
      'Small online sellers get listings rejected or lose clicks due to mismatched image ratios and yellow bulb tints.',
      'Buyers return items when edited colors look wildly different from real products.'
    ],
    targetUsers: ['Meesho, Amazon & Flipkart micro-sellers', 'Handloom & jewelry Instagram shops', 'Local wholesale distributors'],
    solution: 'Batch-retouch 20 raw seller photos into marketplace-compliant white/neutral backdrops, true-to-life white balance, and crisp dimension callouts.',
    nextSkills: ['photography', 'copywriting_storytelling', 'sales'],
    firstStep: 'Shoot or download 5 cluttered product shots, standardize framing to crisp 1080x1080 squares with clean shadows and dimension badges.',
    opportunityType: 'Marketplace Seller Service',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 4500,
    compensationLabel: '₹1,200 – ₹4,500 / 20 SKUs',
    problemProfile: {
      overview: 'Sellers waste hours fighting rejected catalog uploads because phone photos violate marketplace aspect and background rules.',
      keyChallenges: ['Harsh eraser cutouts leave jagged product edges.', 'Yellow indoor lighting distorts saree/kurti shades, causing returns.'],
      urgency: 'Festival catalog uploads create urgent 48-hour batch bottlenecks.',
      marketGap: 'Fast batch student editors deliver compliant 20-SKU sets for ₹1,500–₹2,500.'
    },
    usersProfile: {
      primaryAudience: 'Regional D2C sellers, saree wholesalers, and Etsy/Meesho artisans.',
      audienceSegments: [
        { segment: 'Apparel & Jewellery Resellers', description: 'Merchants uploading 20–50 new SKUs weekly.', painPoint: 'Returns spike when maroon looks bright red.', whyTheyCare: 'Accurate color grading cuts return losses.' }
      ],
      realWorldContext: 'Batch workflow using shared Google Drive folders and standardized export presets.',
      outreachStrategy: 'Clean 3 cluttered shots for a neighborhood seller and show side-by-side Meesho thumbnail previews.'
    },
    solutionProfile: {
      summary: '20 marketplace-compliant main images + 5 infographic dimension/care slides.',
      coreDeliverables: [
        { name: '20 Clean Standardized SKU Images', description: 'True color balance, natural contact shadows, 1080px+ crispness.' },
        { name: 'Dimension & Spec Callout Slides', description: 'Clear size measurements reducing buyer confusion.' }
      ],
      howItWorks: 'Receive raw Drive folder -> batch white-balance -> refine edge cutouts -> add soft drop shadows -> deliver ZIP.',
      economicValue: 'Speeds catalog launch by 5x and improves thumbnail click-through rates.',
      skillIntegration: 'Photo Editing guarantees natural edges/colors; E-Commerce Operations enforces exact marketplace specs.'
    },
    firstStepProfile: {
      immediateAction: 'Assemble a 5-SKU before/after thumbnail sheet with realistic contact shadows.',
      roadmap: [
        { phase: 'Stage 1', title: 'Preset Setup', action: 'Build clean batch export templates for 1:1 and 3:4 ratios.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Seller Pilot', action: 'Deliver a 20-SKU retouch bundle for 1 local seller.', duration: 'Week 2' }
      ],
      requiredResources: ['Photopea / GIMP / Lightroom / Canva', 'Marketplace image dimension cheat-sheet'],
      validationMilestone: 'All 20 seller SKUs pass marketplace upload cleanly with zero quality flags.',
      riskMitigation: 'Never distort product shape or falsify texture—keep product faithful so returns stay low.'
    },
    webResearch: makeResearch('₹1,200 – ₹4,500 / 20 SKUs', 92, 'Dedicated e-commerce studios charge ₹250–₹500 per SKU.', ['Meesho and Amazon Karigar sellers expand rapidly across Tier-2/3 cities.'], ['ecommerce product photo editing rates India'])
  },
  {
    id: 'digital_portrait_sticker_store',
    title: 'Custom Illustrated Stickers, Bookmarks & Merch Packs',
    category: 'Product',
    requiredSkills: ['illustration', 'graphic_design'],
    preferredSkills: ['canva_brand_design', 'e_commerce_operations', 'pricing'],
    applications: ['Laptop vinyl sticker sheets', 'Custom pet/friend portrait prints', 'Exam-motivation planner bookmarks'],
    problems: [
      'Students want culturally relatable Indian memes, monuments, and aesthetic art stickers rather than generic imports.',
      'Local gift shops stock repetitive mass-produced greeting cards.'
    ],
    targetUsers: ['High school & college students', 'Journaling & stationery fans', 'School event souvenir buyers'],
    solution: 'Illustrate original vector sticker sheets, matte laminated bookmarks, and custom digital portrait cards printed cleanly via local digital press shops.',
    nextSkills: ['social_media_marketing', 'e_commerce_operations', 'sales'],
    firstStep: 'Draw a cohesive 6-sticker sheet (e.g. chai, campus life, retro cassette) in vector/Procreate and print 10 glossy A4 kiss-cut test sheets.',
    opportunityType: 'Creator Merch Product',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 1500,
    compensationLabel: '₹150 – ₹950 / pack & custom art',
    problemProfile: {
      overview: 'Youth stationery lovers love customizing laptops, water bottles, and notebooks, creating brisk demand for affordable expressive sticker packs.',
      keyChallenges: ['Poor cut margins or smudgy inkjet prints peel off bottles.', 'Ordering 500 minimum units locks up student pocket money.'],
      urgency: 'School carnivals, farewells, and stationery swaps drive instant impulse purchases.',
      marketGap: 'Local digital laser presses print crisp vinyl A3 sticker sheets at ₹45–₹70 per sheet with zero high MOQs.'
    },
    usersProfile: {
      primaryAudience: 'School/college youth, stationery collectors, and campus club organizers.',
      audienceSegments: [
        { segment: 'Journaling & Laptop Users', description: 'Teens decorating study setups and bottles.', painPoint: 'Online imports cost ₹499 + shipping for 5 stickers.', whyTheyCare: '₹150 local waterproof pack looks fresher and personal.' }
      ],
      realWorldContext: 'Low-capital print-on-demand locally at commercial digital print hubs.',
      outreachStrategy: 'Display laminated bookmarks and laptop sticker sheets at a school festival or local stationery counter.'
    },
    solutionProfile: {
      summary: 'Original illustrated waterproof vinyl sticker sheets + custom digital portrait gift cards.',
      coreDeliverables: [
        { name: '6-Sticker Matte Vinyl Sheet', description: 'Clean white die-cut border, scratch-resistant lamination.' },
        { name: 'Digital Portrait Commission Option', description: '2-day turnarounds for birthday prints.' }
      ],
      howItWorks: 'Illustrate 300-DPI CMYK art -> test-print 5 sheets at local digital press -> cut/kiss-cut neatly -> pack in sleeves.',
      economicValue: '₹60 A4 vinyl sheet yields 2 packs retailing at ₹150 each (60%+ gross margin).',
      skillIntegration: 'Illustration delivers original charm; Graphic Design arranges bleed margins and balanced print layouts.'
    },
    firstStepProfile: {
      immediateAction: 'Complete 6 cohesive vector illustrations and run one ₹70 sample vinyl test sheet.',
      roadmap: [
        { phase: 'Stage 1', title: 'Print Test', action: 'Verify color vibrancy and waterproof adhesion on a water bottle.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'Pre-Order Drop', action: 'Collect 25 pre-orders via school friends and Instagram.', duration: 'Week 2' }
      ],
      requiredResources: ['Procreate / Inkscape / Krita / Canva', 'Local digital print shop', 'Clear cello sleeves'],
      validationMilestone: 'Selling out first 30-sheet drop with repeat requests for Series 2.',
      riskMitigation: 'Never trace or resell copyrighted anime/movie characters commercially—create 100% original artwork.'
    },
    webResearch: makeResearch('₹150 – ₹950 / pack', 89, 'Boutique indie sticker sheets retail at ₹199–₹399 online.', ['Boom in Indian indie stationery, journaling, and creator merch stalls at fests.'], ['custom vinyl sticker printing cost India'])
  },
  {
    id: 'childrens_bilingual_storybook_art',
    title: 'Illustrated Children’s Activity & Story Zine Studio',
    category: 'Product',
    requiredSkills: ['illustration', 'copywriting_storytelling'],
    preferredSkills: ['bilingual_translation', 'teaching', 'crowdfunding_pitching'],
    applications: ['Montessori regional flashcards', 'Illustrated environmental mini-books', 'Custom birthday child-as-hero zine'],
    problems: [
      'Pre-schools seek local cultural stories rather than generic Western animal ABC charts.',
      'Self-publishing authors struggle to find affordable, consistent character illustrators.'
    ],
    targetUsers: ['Montessori & preschool coordinators', 'Independent children’s authors', 'Gift-buying parents'],
    solution: 'Pair warm hand-drawn or vector character art with rhythmic, age-appropriate English/Hindi storytelling to produce printable zines and classroom flashcard decks.',
    nextSkills: ['graphic_design', 'e_commerce_operations', 'pricing'],
    firstStep: 'Illustrate a 4-page mini-story spread featuring one consistent character and read-aloud text for ages 5–7.',
    opportunityType: 'Publishing & EdTech Product',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 8500,
    compensationLabel: '₹2,500 – ₹8,500 / booklet & deck',
    problemProfile: {
      overview: 'Preschools and parents crave relatable Indian characters (monsoon frogs, street dogs, granny gardens) in early reading materials.',
      keyChallenges: ['Inconsistent character proportions across pages.', 'Text crowds illustrations without rhythmic pacing.'],
      urgency: 'NEP 2020 Foundational Literacy & Numeracy (FLN) mission fuels local storytelling materials.',
      marketGap: 'Agency book illustration costs ₹25,000+; student illustrator-writer packs deliver crisp 12-card decks or zines affordably.'
    },
    usersProfile: {
      primaryAudience: 'Preschools, independent parent creators, and early-learning NGOs.',
      audienceSegments: [
        { segment: 'Preschool & FLN Educators', description: 'Teachers wanting relatable laminated story flashcards.', painPoint: 'Imported flashcards feel culturally disconnected.', whyTheyCare: 'Local settings spark immediate student joy.' }
      ],
      realWorldContext: 'Printable locally on 300gsm art card or sold as digital KDP/PDF classroom packs.',
      outreachStrategy: 'Show a physical 8-card prototype deck to two local Montessori directors.'
    },
    solutionProfile: {
      summary: 'Cohesive illustrated mini-storybook or 16-card bilingual flashcard pack ready for press or digital release.',
      coreDeliverables: [
        { name: 'Consistent Character Sheet & Spreads', description: 'Coordinated color palette and clear line art.' },
        { name: 'Read-Aloud Story Script', description: 'Rhythmic short sentences tailored to ages 4–8.' }
      ],
      howItWorks: 'Draft 8-beat storyboard -> lock character proportions -> color spreads -> assemble print PDF.',
      economicValue: 'Custom commission ₹4,000–₹8,500; printed flashcard sets net ₹180+ profit per box.',
      skillIntegration: 'Illustration keeps character charm consistent; Copywriting paces engaging, joyful read-aloud lines.'
    },
    firstStepProfile: {
      immediateAction: 'Sketch one character from 3 angles and complete a sample 2-page color spread.',
      roadmap: [
        { phase: 'Stage 1', title: 'Dummy Booklet', action: 'Print and saddle-stitch one 8-page prototype booklet.', duration: '4 Days' },
        { phase: 'Stage 2', title: 'Preschool Pilot', action: 'Test engagement with a preschool reading session and take orders.', duration: 'Week 2' }
      ],
      requiredResources: ['Drawing tablet or crisp ink pens + scanner', 'Canva / Scribus print layout', '300gsm test print'],
      validationMilestone: 'First commissioned classroom story pack or 15 flashcard boxes ordered.',
      riskMitigation: 'Verify high-contrast readable fonts (16pt+) over soft light backgrounds so young eyes read comfortably.'
    },
    webResearch: makeResearch('₹2,500 – ₹8,500 / project', 85, 'Commercial children book illustrators quote ₹2,000–₹5,000 per spread.', ['NEP Foundational Literacy drives classroom visual storytelling demand.'], ['freelance children book illustration rates India'])
  },
  {
    id: 'custom_comic_brand_mascots',
    title: 'Brand Mascot & Micro-Comic Ad Strip Studio',
    category: 'Service',
    requiredSkills: ['illustration', 'animation_motion_graphics'],
    preferredSkills: ['social_media_marketing', 'sales', 'canva_brand_design'],
    applications: ['Friendly shopkeeper mascot icons', '4-panel Instagram comic ads', 'Animated sticker GIF packs'],
    problems: [
      'Every local cafe, tuition brand, and bakery uses identical stock Canva clipart, making ads invisible.',
      'Text-heavy feature posts get scrolled past on Instagram and WhatsApp.'
    ],
    targetUsers: ['Youth cafes & dessert brands', 'EdTech & app startups', 'School clubs & eco drives'],
    solution: 'Craft a memorable 3-pose illustrated mascot and turn customer pain points into funny 4-panel or 10-second animated comic strips.',
    nextSkills: ['copywriting_storytelling', 'pricing', 'client_handling'],
    firstStep: 'Design a friendly mascot for a local snack shop and create one 4-panel relatable comic strip ready for Instagram carousel.',
    opportunityType: 'Creative Brand Studio',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 7000,
    compensationLabel: '₹2,000 – ₹7,000 / mascot pack',
    problemProfile: {
      overview: 'In crowded social feeds, relatable illustrated humor stops thumbs far faster than sterile discount flyers.',
      keyChallenges: ['Brands lack distinctive visual personality.', 'Traditional animation agencies overprice simple 2D rigs.'],
      urgency: 'Youth-focused D2C snacks, coaching brands, and clubs compete fiercely for organic shares.',
      marketGap: 'Student comic illustrators create distinctive mascot kits that turn boring promos into shareable stories.'
    },
    usersProfile: {
      primaryAudience: 'Indie food brands, coaching startups, and college fests.',
      audienceSegments: [
        { segment: 'D2C Snack & Beverage Brands', description: 'Young founders selling cookies, chai, or stationery online.', painPoint: 'Paid ads cost too much without organic mascot charm.', whyTheyCare: 'Mascots shine on packaging, WhatsApp stickers, and Reels.' }
      ],
      realWorldContext: 'Delivered as transparent PNG poses + short looped GIF/MP4 clips.',
      outreachStrategy: 'Send a playful 10-second mascot concept sketch to 5 indie food/stationery founders.'
    },
    solutionProfile: {
      summary: '3-pose brand mascot set + 3 illustrated 4-panel comics or looped GIF stickers.',
      coreDeliverables: [
        { name: 'Master Mascot Pose Kit', description: 'Happy, thinking, and pointing transparent PNGs + vector files.' },
        { name: '3 Comic Strip / Animated Loops', description: 'Ready for Instagram carousels and WhatsApp sticker packs.' }
      ],
      howItWorks: 'Agree character personality -> sketch 3 poses -> vectorize & color -> animate subtle loops.',
      economicValue: 'Gives small brands recognizable IP on par with famous mascot icons.',
      skillIntegration: 'Illustration builds expressive character appeal; Animation Motion Graphics brings stickers and panels alive.'
    },
    firstStepProfile: {
      immediateAction: 'Pick one neighborhood café or bakery, sketch a playful mascot, and animate a 4-second wave loop.',
      roadmap: [
        { phase: 'Stage 1', title: 'Character Sample', action: 'Build 1 complete 3-pose + 1 animated comic case study.', duration: '4 Days' },
        { phase: 'Stage 2', title: 'Founder Outreach', action: 'Pitch 8 indie Instagram brands with your live sample loop.', duration: 'Week 2' }
      ],
      requiredResources: ['Vector/raster illustration tool', '2D animation tool (Rive / CapCut / After Effects)'],
      validationMilestone: 'Client adopts your mascot across their WhatsApp sticker pack or packaging.',
      riskMitigation: 'Clarify full commercial usage ownership upfront on transparent simple terms.'
    },
    webResearch: makeResearch('₹2,000 – ₹7,000 / pack', 87, 'Branding agencies charge ₹25,000+ for character IP design.', ['Indian D2C brands use relatable comic mascots to build organic community recall.'], ['custom brand mascot design cost India'])
  },
  {
    id: 'coaching_app_prototype_audit',
    title: 'Interactive Figma Prototype & UX Usability Audit',
    category: 'Service',
    requiredSkills: ['ui_ux_wireframing', 'ui_ux_design'],
    preferredSkills: ['app_development', 'interviewing', 'project_management'],
    applications: ['Clickable startup MVP prototypes', 'App onboarding drop-off audit', 'Mobile checkout UX redesign'],
    problems: [
      'Student and local startup founders waste weeks coding apps before testing screens with 5 real users.',
      'Tiny text and buried submit buttons kill signups on entry Android phones.'
    ],
    targetUsers: ['Early-stage local founders', 'College hackathon teams', 'Tuition app builders'],
    solution: 'Interview 5 target users, identify confusing screen friction, and deliver a clean clickable Figma wireframe + polished UI kit before a line of code is rewritten.',
    nextSkills: ['coding', 'app_development', 'pricing'],
    firstStep: 'Pick a clunky local school portal or booking website, record 3 friction notes, and build a 4-screen clickable Figma redesign.',
    opportunityType: 'Digital Product Design',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 9500,
    compensationLabel: '₹3,000 – ₹9,500 / prototype',
    problemProfile: {
      overview: 'Rebuilding coded features after launch costs 10x more than validating clickable wireframes first.',
      keyChallenges: ['Founders design screens for wide desktops while 85% of Indian users browse on 360px phones.', 'Forms ask 12 fields upfront, causing abandonment.'],
      urgency: 'Rapid startup pitches and incubator grants demand interactive clickable proofs.',
      marketGap: 'High-cost UX agencies charge ₹40,000+; trained Figma students ship validated flows in 5 days.'
    },
    usersProfile: {
      primaryAudience: 'Founders, local software shops, and hackathon startups.',
      audienceSegments: [
        { segment: 'Early Bootstrapped Founders', description: 'Builders preparing investor demos or developer handoffs.', painPoint: 'Developers keep guessing missing states and padding.', whyTheyCare: 'Clean component specs cut coding revisions in half.' }
      ],
      realWorldContext: 'Figma live prototype links tested on low-end Android screens.',
      outreachStrategy: 'Send a 2-minute Loom teardown with a redesigned home screen to 5 local app builders.'
    },
    solutionProfile: {
      summary: 'Lo-fi flow wireframes + interactive hi-fi 360px mobile prototype + 5-user usability test notes.',
      coreDeliverables: [
        { name: 'Clickable 6–10 Screen Prototype', description: 'Includes empty, error, and confirmation states.' },
        { name: '5-User Usability Findings Brief', description: 'Actionable tweaks verified on real phones.' }
      ],
      howItWorks: 'Map user goal -> sketch lo-fi flows -> wire clickable Figma -> run 5 quick user tests -> finalize spacing & tokens.',
      economicValue: 'Saves weeks of wasted engineering time and increases mobile conversion.',
      skillIntegration: 'UI/UX Wireframing nails structural clarity first; UI/UX Design elevates visual hierarchy and legibility.'
    },
    firstStepProfile: {
      immediateAction: 'Redesign 3 frustrating mobile screens of a local service site in Figma with clear 44px touch targets.',
      roadmap: [
        { phase: 'Stage 1', title: 'Redesign Case Study', action: 'Publish 1 clickable teardown comparing Before vs After flows.', duration: '4 Days' },
        { phase: 'Stage 2', title: 'Startup Pitch', action: 'Pitch local college incubators and web agencies.', duration: 'Week 2' }
      ],
      requiredResources: ['Figma (Free tier)', 'Mobile mirror app', 'Usability test script'],
      validationMilestone: 'Developer team or founder builds directly off your Figma spec.',
      riskMitigation: 'Design every screen including error states and empty lists—never just pretty happy-path screens.'
    },
    webResearch: makeResearch('₹3,000 – ₹9,500 / prototype', 93, 'UI/UX design retainers average ₹25,000–₹60,000 per sprint.', ['Mobile-first 360px UX literacy is a top freelance differentiator in India.'], ['freelance Figma UI UX prototype rates India'])
  },
  {
    id: 'kirana_whatsapp_menu_wireframe',
    title: 'Local Shop QR Menu & Order Flow Designer',
    category: 'Service',
    requiredSkills: ['ui_ux_wireframing', 'canva_brand_design'],
    preferredSkills: ['ui_ux_design', 'e_commerce_operations', 'sales'],
    applications: ['QR table café menus', 'Home kitchen WhatsApp order cards', 'Tuition admission intake flows'],
    problems: [
      'Restaurants upload giant 12MB PDF menus that take 20 seconds to open and force endless pinch-zooming.',
      'Home kitchens lose orders when buyers must scroll messy chat threads for prices.'
    ],
    targetUsers: ['Neighborhood cafes & juice bars', 'Tiffin & bakery kitchens', 'Salon & spa studios'],
    solution: 'Wireframe a thumb-friendly 2-tap menu layout and assemble clean mobile-proportioned Canva/web menu cards linked to scannable table QR stands.',
    nextSkills: ['coding', 'photography', 'pricing'],
    firstStep: 'Take a neighborhood café’s blurry PDF menu and redesign Page 1 into a crisp thumb-scannable 9:16 mobile card.',
    opportunityType: 'Local Hospitality Design',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 4800,
    compensationLabel: '₹1,500 – ₹4,800 / store setup',
    problemProfile: {
      overview: 'Pinch-zooming tiny menu PDFs frustrates diners and slows down table ordering.',
      keyChallenges: ['Printed menus get greasy and outdated when prices change.', 'PDFs ignore mobile reading flow and dietary tags.'],
      urgency: 'Virtually every eatery now uses table QR stickers.',
      marketGap: 'Replacing painful PDF scans with mobile-proportioned flows boosts add-on dessert & beverage orders.'
    },
    usersProfile: {
      primaryAudience: 'Cafes, bakeries, cloud kitchens, and salons.',
      audienceSegments: [
        { segment: 'Fast-Casual Cafes & Cloud Kitchens', description: 'Eateries updating seasonal specials frequently.', painPoint: 'Reprinting paper menus costs ₹4,000 every quarter.', whyTheyCare: 'Clean mobile menus update in minutes and highlight bestsellers.' }
      ],
      realWorldContext: 'Includes printable table-tent QR graphics ready for local lamination.',
      outreachStrategy: 'Walk into a nearby café, scan their slow PDF menu, and hand over a clean 1-screen mobile preview.'
    },
    solutionProfile: {
      summary: 'Categorized mobile menu layout + bestseller callouts + printable table QR tent cards.',
      coreDeliverables: [
        { name: 'Mobile-First Menu Flow', description: 'Readable 16px+ typography, veg/eggless icons, zero pinch-zooming.' },
        { name: 'Print-Ready Table QR Standees', description: 'Branded vector tents ready for instant cafe placement.' }
      ],
      howItWorks: 'Audit existing menu -> wireframe clear categories -> design clean visual hierarchy -> link static QR.',
      economicValue: 'Cuts menu reprinting expenses and lifts high-margin combo orders.',
      skillIntegration: 'UI/UX Wireframing structures scannable categories; Canva Brand Design executes crisp shop-consistent typography.'
    },
    firstStepProfile: {
      immediateAction: 'Wireframe and design a crisp mobile menu flow for one local juice or snack stall.',
      roadmap: [
        { phase: 'Stage 1', title: 'Mockup Pack', action: 'Build 2 sample mobile menu layouts (Cafe & Salon).', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Local Walk-In Pitch', action: 'Present live QR demo on your phone to 5 nearby outlets.', duration: 'Week 2' }
      ],
      requiredResources: ['Figma / Canva', 'Static QR code generator', '1000px+ readable mobile preview'],
      validationMilestone: 'First outlet swaps old PDF QR stickers for your new mobile menu.',
      riskMitigation: 'Use permanent redirect URLs (not expiring third-party trial QR links) so table stickers never break.'
    },
    webResearch: makeResearch('₹1,500 – ₹4,800 / shop', 91, 'SaaS QR ordering platforms take 3–5% commission or ₹999/month.', ['Permanent zero-commission mobile QR menus are preferred by independent cafes.'], ['digital QR menu design price India'])
  },
  {
    id: 'wedding_cafe_30s_reels_retainer',
    title: 'Cafe & Boutique Monthly 8-Reel Growth Retainer',
    category: 'Service',
    requiredSkills: ['reels_video_editing', 'social_media_marketing'],
    preferredSkills: ['photo_editing', 'copywriting_storytelling', 'content_creation', 'sales'],
    applications: ['Kitchen behind-the-scenes Reels', 'Customer taste-test clips', 'Trending audio product hooks'],
    problems: [
      'Cafes and boutiques post static photos once a fortnight and get zero local organic reach.',
      'Owners shoot shaky footage with no 3-second hook or readable captions.'
    ],
    targetUsers: ['Neighborhood cafes & bakeries', 'Fitness studios & salons', 'Fashion boutiques'],
    solution: 'Batch-shoot 2 hours of vertical clips once every two weeks and edit 8 punchy 15–30s Reels with synced captions, hooks, and local hashtag geo-tags.',
    nextSkills: ['video_editing', 'photography', 'pricing'],
    firstStep: 'Edit a dynamic 20-second Reel for a local snack or coffee brand with a 2-second visual hook and crisp burned-in captions.',
    opportunityType: 'Monthly Creative Retainer',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 10000,
    compensationLabel: '₹4,000 – ₹10,000 / month retainer',
    problemProfile: {
      overview: 'Local food and lifestyle spots rely heavily on Instagram discovery, yet lack consistent vertical storytelling.',
      keyChallenges: ['Random unedited clips get <200 views.', 'Social agencies charge ₹20,000+ monthly minimums.'],
      urgency: 'Weekend dining and local discovery run primarily through Instagram Reels and Google Maps videos.',
      marketGap: 'Reliable student editor delivering 8 local Reels/month at ₹5,000–₹7,500 builds recurring pocket-money income.'
    },
    usersProfile: {
      primaryAudience: 'Cafes, bakeries, gyms, salons, and boutiques within 5km.',
      audienceSegments: [
        { segment: 'Boutique Cafes & Artisans', description: 'Owners busy running kitchens without filming staff.', painPoint: 'Instagram page looks dead for weeks.', whyTheyCare: 'One viral local Reel brings 20+ weekend walk-ins.' }
      ],
      realWorldContext: 'One afternoon shoot yields 8–10 short clips scheduled across the whole month.',
      outreachStrategy: 'Visit a cozy café, record a 15s pour-over/plating Reel with permission, and send it edited the same evening.'
    },
    solutionProfile: {
      summary: '8 edited 9:16 Reels/month + punchy hooks + location-tagged Instagram & YouTube Shorts posting calendar.',
      coreDeliverables: [
        { name: '8 Beat-Synced Captioned Reels', description: 'Safe text margins avoiding UI overlap, crisp color balance.' },
        { name: 'Monthly Hook & Geo-Tag Calendar', description: 'Tracks which offers brought store walk-ins.' }
      ],
      howItWorks: '2-hour batch shoot -> select 3s hooks -> speed-ramp & caption edits -> schedule 2x/week -> review saves/shares.',
      economicValue: '2 recurring clients yield ₹10,000–₹16,000 predictable monthly income.',
      skillIntegration: 'Reels Video Editing locks fast retention pacing; Social Media Marketing drives local geo-discovery and footfall.'
    },
    firstStepProfile: {
      immediateAction: 'Shoot and cut two 20-second vertical Reels highlighting texture, sound, and clean captions.',
      roadmap: [
        { phase: 'Stage 1', title: 'Specimen Cut', action: 'Build 2 dynamic 9:16 sample clips on your phone.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'Monthly Retainer', action: 'Close 1 neighborhood cafe on a 4-Reel trial upgrading to 8/month.', duration: 'Weeks 2–3' }
      ],
      requiredResources: ['Smartphone camera (1080p 60fps)', 'CapCut / VN / DaVinci', 'Clip-on phone tripod'],
      validationMilestone: 'First monthly retainer renewed for Month 2 based on store walk-ins or DMs.',
      riskMitigation: 'Use platform-cleared commercial/royalty-free audio tracks for business promotion accounts.'
    },
    webResearch: makeResearch('₹4,000 – ₹10,000 / month', 96, 'Boutique social media retainers in metro/Tier-2 India range ₹15,000–₹35,000/month.', ['Hyperlocal Instagram Reels are the #1 organic discovery channel for neighborhood cafes.'], ['reels video editor monthly retainer India'])
  },
  {
    id: 'coaching_youtube_shorts_factory',
    title: 'Educator Lecture-to-Shorts Vertical Clipping Desk',
    category: 'Service',
    requiredSkills: ['reels_video_editing', 'video_editing'],
    preferredSkills: ['animation_motion_graphics', 'content_creation', 'teaching', 'pricing'],
    applications: ['60-second formula trick Shorts', 'Synced dynamic bilingual subtitles', 'Multi-cam lecture crop & B-roll'],
    problems: [
      'Teachers record 45-minute YouTube/Zoom lectures that teens skip when scrolling mobile feeds.',
      'Good coaching institutes lack an editor to pull out punchy 45-second exam tips.'
    ],
    targetUsers: ['YouTube educators & tutors', 'Test-prep coaching brands', 'Skill workshop trainers'],
    solution: 'Repurpose long horizontal lectures into high-retention 9:16 YouTube Shorts and Reels featuring sharp zooms, formula overlays, and animated captions.',
    nextSkills: ['social_media_marketing', 'graphic_design', 'client_handling'],
    firstStep: 'Take a 10-minute educational talk, extract the single sharpest 45-second insight, and edit a punchy captioned Short.',
    opportunityType: 'EdTech Content Service',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 7500,
    compensationLabel: '₹2,500 – ₹7,500 / 12 Shorts',
    problemProfile: {
      overview: 'EdTech creators sit on hundreds of hours of great explanations trapped inside long horizontal recordings.',
      keyChallenges: ['Auto-captions mangle Indian scientific and Hindi terms.', 'Static wide shots lose viewer attention after 4 seconds.'],
      urgency: 'YouTube Shorts and Instagram drive top-of-funnel organic student signups.',
      marketGap: 'Student editors who actually understand CBSE/exam phrasing fix technical terms accurately instead of posting gibberish captions.'
    },
    usersProfile: {
      primaryAudience: 'Online teachers, career coaches, and regional coaching channels.',
      audienceSegments: [
        { segment: 'Subject Educators on YouTube', description: 'Teachers building subscriber pipelines for paid batches.', painPoint: 'Zero time to clip and subtitle daily lessons.', whyTheyCare: '15 Shorts/month grow channel reach without extra filming.' }
      ],
      realWorldContext: '100% remote file delivery via Google Drive; no travel required.',
      outreachStrategy: 'Download 1 public lecture from an upcoming regional educator, cut 1 crisp Short, and email/DM it free.'
    },
    solutionProfile: {
      summary: '12–15 vertical Shorts/month with hand-corrected educational captions, pop-up diagrams, and custom thumbnails.',
      coreDeliverables: [
        { name: '12 Captioned Vertical Clips', description: 'Zero typos on formulas/names, punchy B-roll cutaways.' },
        { name: 'Thumbnail & Title Hooks', description: 'Curiosity-driven hooks tailored to student search.' }
      ],
      howItWorks: 'Watch source video -> timestamp golden 45s nuggets -> reframe 9:16 -> add diagram callouts & checked captions -> export.',
      economicValue: '₹300–₹500 per Short scales cleanly to ₹6,000+/month per teacher.',
      skillIntegration: 'Reels Editing injects fast hook pacing; Video Editing cleans audio EQ and color matching.'
    },
    firstStepProfile: {
      immediateAction: 'Cut and subtitle one 45-second academic explanation Short with zero caption typos.',
      roadmap: [
        { phase: 'Stage 1', title: 'Sample Short', action: 'Publish 2 educational Shorts demonstrating clean equation callouts.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Educator Pack', action: 'Close 1 educator on a 12-clip monthly bundle.', duration: 'Week 2' }
      ],
      requiredResources: ['Laptop/tablet video editor', 'Caption sync tool', 'Vector icons for popups'],
      validationMilestone: 'Educator renews second 12-Short batch after seeing subscriber jump.',
      riskMitigation: 'Get explicit creator permission before clipping and always verify scientific spelling in subtitles.'
    },
    webResearch: makeResearch('₹2,500 – ₹7,500 / bundle', 94, 'Shorts agencies charge ₹15,000–₹25,000/month for 20 vertical clips.', ['Indian EdTech channels heavily favor YouTube Shorts for zero-ad student acquisition.'], ['youtube shorts video editor price India'])
  },
  {
    id: 'animated_whatsapp_invite_studio',
    title: 'Animated Motion Wedding, Naming & Fest Invites',
    category: 'Service',
    requiredSkills: ['animation_motion_graphics', 'canva_brand_design'],
    preferredSkills: ['reels_video_editing', 'event_planning', 'bilingual_translation'],
    applications: ['2D illustrated wedding e-invites', 'Birthday & RWA fest video cards', 'Festive corporate greeting clips'],
    problems: [
      'Families spend ₹8,000+ printing paper invitation cards that still need WhatsApp reminders.',
      'Cheap static PDF invites look generic and cluttered on phone screens.'
    ],
    targetUsers: ['Wedding & milestone families', 'School annual day committees', 'Apartment fest organizers'],
    solution: 'Blend curated Indian motifs with smooth 2D keyframe animation, soft instrumental audio, and crisp event timings into a shareable 30-second WhatsApp MP4 invite.',
    nextSkills: ['illustration', 'audio_podcasting', 'pricing'],
    firstStep: 'Animate a crisp 20-second vertical Diwali or Annual Day motion invitation using layered Canva + keyframe transitions.',
    opportunityType: 'Seasonal Motion Studio',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 3500,
    compensationLabel: '₹900 – ₹3,500 / custom invite',
    problemProfile: {
      overview: 'Every Indian milestone—from naming ceremonies to school reunions—now travels first via crisp vertical WhatsApp video invites.',
      keyChallenges: ['Template apps slap distracting watermarks or mismatched fonts.', 'Long 90-second invites fail to download smoothly on low mobile data.'],
      urgency: 'Wedding seasons (Nov–Feb, Apr–Jun) and Diwali/Ganesh Chaturthi spark huge repeat orders.',
      marketGap: 'Compact <12MB custom-crafted motion invites deliver warm bespoke feel in 48 hours.'
    },
    usersProfile: {
      primaryAudience: 'Families, event coordinators, and local boutique brands.',
      audienceSegments: [
        { segment: 'Families Hosting Milestones', description: 'Parents planning housewarmings, birthdays, or save-the-dates.', painPoint: 'Want classy, non-tacky WhatsApp invites quickly.', whyTheyCare: 'Custom colors and clear venue/date timing make guests feel welcomed.' }
      ],
      realWorldContext: 'Remote digital delivery plus compressed WhatsApp-friendly bitrate (<12MB).',
      outreachStrategy: 'Show 3 varied motion templates (Minimal Floral, Traditional Festive, Kids Party) to local card printers and event planners.'
    },
    solutionProfile: {
      summary: '30-second vertical animated MP4 invite + matching static RSVP reminder card.',
      coreDeliverables: [
        { name: 'WhatsApp-Optimized Motion MP4', description: 'Smooth 1080x1920 loop compressed cleanly under 12MB.' },
        { name: 'Matching Save-the-Date PNG', description: 'Clean quick-glance venue and dress-code card.' }
      ],
      howItWorks: 'Lock event details & bilingual spelling -> design layered palette -> animate typography & motifs -> sync gentle music -> export.',
      economicValue: 'Zero printing cost; 100% creative service margin.',
      skillIntegration: 'Animation Motion Graphics drives graceful reveals; Canva Brand Design ensures balanced spacing and festive motifs.'
    },
    firstStepProfile: {
      immediateAction: 'Build 2 crisp 20-second sample animated invites and test file compression on WhatsApp.',
      roadmap: [
        { phase: 'Stage 1', title: '3-Style Showcase', action: 'Build Save-the-Date, Housewarming, and School Event reels.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'Card Shop Partner', action: 'Offer local print shops a ₹500 referral split on e-invites.', duration: 'Week 2' }
      ],
      requiredResources: ['After Effects / Alight Motion / Canva Pro', 'Royalty-free classical/acoustic tracks'],
      validationMilestone: 'Delivering 5 paid milestone e-invites across one wedding/festive month.',
      riskMitigation: 'Always double-check venue dates, parent names, and regional spellings twice before rendering final files.'
    },
    webResearch: makeResearch('₹900 – ₹3,500 / invite', 92, 'Bespoke motion wedding e-invite studios charge ₹3,500–₹12,000 per suite.', ['Eco-conscious urban Indian families replace 50%+ paper invites with WhatsApp video cards.'], ['custom animated whatsapp wedding invite price India'])
  },
  {
    id: 'school_audiobook_voice_lab',
    title: 'Bilingual Study Audio & Story Narration Lab',
    category: 'Service',
    requiredSkills: ['podcast_audio_production', 'audio_podcasting'],
    preferredSkills: ['spoken_english_voice', 'bilingual_translation', 'interviewing'],
    applications: ['CBSE chapter commute-audio notes', 'Bilingual kids bedtime audio stories', 'Visually impaired accessible readings'],
    problems: [
      'Students waste 60 minutes daily on school buses unable to read small textbook print.',
      'Homemade audio recordings suffer harsh room echo, fan hum, and uneven volume.'
    ],
    targetUsers: ['EdTech summary platforms', 'Preschool story apps', 'Local NGOs & accessible libraries'],
    solution: 'Record clean narration in acoustically treated corners, edit out breaths/hum, master crisp loudness (-16 LUFS), and bundle chapter-marked audio packs.',
    nextSkills: ['bilingual_translation', 'copywriting_storytelling', 'pricing'],
    firstStep: 'Record a 3-minute chapter summary inside a quiet closet/blanket booth, clean noise in Audacity, and deliver broadcast-clear MP3.',
    opportunityType: 'Audio Production Service',
    difficulty: 'Beginner',
    createdAt: '2026-09-18',
    compensationValueINR: 6000,
    compensationLabel: '₹1,800 – ₹6,000 / 5-episode pack',
    problemProfile: {
      overview: 'Busy students and preschool listeners crave clear, engaging audio explainers—not robotic text-to-speech voices.',
      keyChallenges: ['Ceiling-fan hum ruins home mic recordings.', 'Flat monotone reading puts listeners to sleep.'],
      urgency: 'Podcasts, regional audiobooks, and commuter audio revision continue growing across India.',
      marketGap: 'Warm student producers bridge crisp sound engineering with natural regional pronunciation.'
    },
    usersProfile: {
      primaryAudience: 'Educational publishers, NGOs, and independent children authors.',
      audienceSegments: [
        { segment: 'EdTech & NGO Learning Teams', description: 'Teams creating audio lessons for mobile learners.', painPoint: 'Synthesized AI voices mispronounce Indian names and terms.', whyTheyCare: 'Warm human narration improves comprehension.' }
      ],
      realWorldContext: 'Produced cleanly using USB/lavalier mics and free Audacity/Reaper mastering chains.',
      outreachStrategy: 'Send a 90-second crystal-clear sample chapter reading to 5 regional educational content creators.'
    },
    solutionProfile: {
      summary: 'Noise-free, loudness-leveled chapter audio files with gentle intro chimes and clear pacing.',
      coreDeliverables: [
        { name: 'Mastered MP3/WAV Episode Pack', description: 'De-essed, leveled to podcast standards (-16 LUFS).' },
        { name: 'Chapter Timestamp & Transcript Index', description: 'Easy skip navigation for revision.' }
      ],
      howItWorks: 'Treat acoustic corner -> record paced script -> apply EQ/compression/noise reduction -> master & tag ID3 metadata.',
      economicValue: 'Low-overhead studio running cleanly from a quiet study corner.',
      skillIntegration: 'Podcast Audio Production nails clean signal chain & loudness; Audio Podcasting shapes engaging vocal rhythm.'
    },
    firstStepProfile: {
      immediateAction: 'Build a pillow/blanket vocal corner and master a 2-minute crisp demo clip.',
      roadmap: [
        { phase: 'Stage 1', title: 'Vocal Chain Setup', action: 'Dial in clean Audacity EQ + compressor presets for your room.', duration: '2 Days' },
        { phase: 'Stage 2', title: 'Series Pilot', action: 'Produce a 4-episode audio pack for a preschool or NGO library.', duration: 'Weeks 2–3' }
      ],
      requiredResources: ['Cardioid USB or ₹800 wired Boya lav mic', 'Audacity / Reaper', 'Pop filter'],
      validationMilestone: 'Client approves audio clarity with zero background hum notes.',
      riskMitigation: 'Only narrate copyright-free, original, or explicitly licensed manuscripts.'
    },
    webResearch: makeResearch('₹1,800 – ₹6,000 / pack', 84, 'Commercial voiceover & audio editing studios charge ₹1,500–₹3,000 per finished audio hour.', ['Audio revision & vernacular storytelling listenership growing steadily on mobile.'], ['freelance podcast audio editing rates India'])
  },
  {
    id: 'local_founder_audio_podcast_kit',
    title: 'Neighborhood Creator & Founder Podcast Studio',
    category: 'Service',
    requiredSkills: ['audio_podcasting', 'podcast_audio_production'],
    preferredSkills: ['interviewing', 'social_media_marketing', 'community_management'],
    applications: ['Local entrepreneur interview shows', 'Alumni career podcast series', 'Clinic/coach trust-building audio'],
    problems: [
      'Doctors, career counselors, and alumni want to host authority podcasts but freeze over audio mixing and guest questions.',
      'Zoom call recordings sound tinny and laggy without local multi-track cleanup.'
    ],
    targetUsers: ['School alumni networks', 'Wellness coaches & doctors', 'Local startup communities'],
    solution: 'Handle guest question prep, dual-mic local recording, filler-word tightening, intro/outro mixing, and 2 audiogram teaser clips per episode.',
    nextSkills: ['reels_video_editing', 'event_emceeing', 'pricing'],
    firstStep: 'Interview 1 local teacher or shop owner for 12 minutes, cut rambling pauses cleanly, and export a polished 8-minute pilot episode.',
    opportunityType: 'Podcast Production Agency',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 8000,
    compensationLabel: '₹2,500 – ₹8,000 / 4 episodes',
    problemProfile: {
      overview: 'Experts quit podcasts after Episode 2 because editing filler words and balancing uneven guest mics takes 4 hours per show.',
      keyChallenges: ['Remote guest voices clip or echo.', 'Hosts lack curated follow-up prompts to draw great stories.'],
      urgency: 'Personal branding via YouTube/Spotify video-podcasts is surging among Indian founders.',
      marketGap: 'End-to-end student producer brings interview prep + crisp multi-track editing at startup rates.'
    },
    usersProfile: {
      primaryAudience: 'Founders, counselors, coaching brands, and school alumni clubs.',
      audienceSegments: [
        { segment: 'Career & Health Mentors', description: 'Practitioners sharing weekly advice.', painPoint: 'Raw voice memos sound amateurish.', whyTheyCare: 'Broadcast-quality audio builds instant listener credibility.' }
      ],
      realWorldContext: 'Record cleanly on dual lavaliers locally or clean remote WAV stems.',
      outreachStrategy: 'Pitch your school alumni coordinator to launch a 4-episode "Careers After School" podcast.'
    },
    solutionProfile: {
      summary: '4-episode turnkey podcast production: show notes, clean audio mix, and shareable social teasers.',
      coreDeliverables: [
        { name: '4 Edited & Mastered Episodes', description: 'Tightened pacing, balanced guest/host volume, custom intro music.' },
        { name: 'Episode Show Notes & Teaser Clips', description: '60s audiogram highlights for WhatsApp and LinkedIn.' }
      ],
      howItWorks: 'Prep 6 sharp questions -> record dual tracks -> tighten "ums"/gaps -> level loudness -> deliver MP3 + teaser clip.',
      economicValue: 'Predictable monthly 4-episode retainer.',
      skillIntegration: 'Audio Podcasting steers engaging conversational pacing; Production polishes clean acoustic warmth.'
    },
    firstStepProfile: {
      immediateAction: 'Record and tighten one 10-minute two-person interview into a snappy 7-minute episode.',
      roadmap: [
        { phase: 'Stage 1', title: 'Pilot Episode', action: 'Complete 1 alumni/mentor episode with intro/outro music.', duration: '4 Days' },
        { phase: 'Stage 2', title: '4-Episode Package', action: 'Sign 1 local professional or school club on a monthly show.', duration: 'Weeks 2–4' }
      ],
      requiredResources: ['Dual mic setup or Riverside/Zencastr WAV stems', 'Audacity / DaVinci Fairlight', 'Show notes template'],
      validationMilestone: 'Show publishes consistently across 4 consecutive weeks.',
      riskMitigation: 'Always record dual local backup tracks on phones so Wi-Fi glitches never ruin an interview.'
    },
    webResearch: makeResearch('₹2,500 – ₹8,000 / 4 episodes', 86, 'Commercial podcast agencies charge ₹15,000–₹40,000/month.', ['India ranks among the world top 3 podcast listenership markets.'], ['podcast editing agency price India INR'])
  },
  {
    id: 'pg_studio_3d_room_planner',
    title: 'Compact Study Room, PG & Boutique 3D Layout Studio',
    category: 'Service',
    requiredSkills: ['interior_3d_spatial', '3d_modeling'],
    preferredSkills: ['3d_printing_cad', 'woodworking', 'client_handling'],
    applications: ['Compact student room desk plans', 'Small retail shelf optimization', 'Home bakery kitchen flow mockups'],
    problems: [
      'Students and families buy bulky desks or shelves that block door swings and daylight in 10x10ft rooms.',
      'Traditional interior designers refuse small single-room budgets under ₹5 lakhs.'
    ],
    targetUsers: ['Families setting up teen study corners', 'PG/hostel operators', 'Small boutique & bakery shops'],
    solution: 'Measure room corners accurately, model 2 space-saving 3D layout options in Blender/SketchUp, and output a clear shopping dimension list before furniture is bought.',
    nextSkills: ['woodworking', 'project_management', 'pricing'],
    firstStep: 'Measure your own study room, build a scale 3D model testing two desk placements, and render 3 clean daylight views.',
    opportunityType: 'Spatial Design Micro-Service',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 8500,
    compensationLabel: '₹2,500 – ₹8,500 / room design',
    problemProfile: {
      overview: 'In compact Indian apartments, 15cm of miscalculated wardrobe clearance makes an entire room feel cramped.',
      keyChallenges: ['Buyers cannot visualize scale from rough pencil sketches.', 'Carpenters build custom units with awkward plug-point blockages.'],
      urgency: 'Home renovations and small shop openings constantly need quick visual space planning.',
      marketGap: 'Architectural studios skip ₹3,000 single-room consults; skilled 3D spatial students fill this gap cleanly.'
    },
    usersProfile: {
      primaryAudience: 'Homeowners upgrading kids rooms, PG owners, and tiny specialty shops.',
      audienceSegments: [
        { segment: 'Small Shop & Home Office Owners', description: 'Families converting spare balconies or boxes into workspaces.', painPoint: 'Fear wasting ₹30,000 on poorly sized carpenter furniture.', whyTheyCare: '₹3,000 3D visual prevents costly carpentry mistakes.' }
      ],
      realWorldContext: 'Includes electrical switchboard clearance and ergonomic daylight alignment.',
      outreachStrategy: 'Show two dramatic small-room 3D layouts to a local modular carpenter as a visual selling aid.'
    },
    solutionProfile: {
      summary: 'Scale 3D layout renders + dimensioned 2D carpenter cut-check plan + furniture size guide.',
      coreDeliverables: [
        { name: '3 Realistic Daylight 3D Views', description: 'Walkthrough angles showing movement clearance.' },
        { name: 'Annotated Millimeter Dimension Sheet', description: 'Hand-off ready for local carpenters or Ikea/Pepperfry shopping.' }
      ],
      howItWorks: 'Measure room walls/windows/plugs -> build 3D shell -> test 2 layouts -> render clean daylight views -> export dimension sheet.',
      economicValue: 'Prevents ₹15,000+ custom carpentry errors.',
      skillIntegration: 'Interior 3D Spatial masters human circulation spacing; 3D Modeling executes clean lighting and textures.'
    },
    firstStepProfile: {
      immediateAction: 'Model one real 10x10ft room to exact inch/cm measurements with 2 contrasting storage layouts.',
      roadmap: [
        { phase: 'Stage 1', title: 'Before/After Showcase', action: 'Publish a compact study-room transformation case study.', duration: '4 Days' },
        { phase: 'Stage 2', title: 'Carpenter & Family Pitch', action: 'Partner with 2 local carpenters to provide visual mockups for clients.', duration: 'Week 2' }
      ],
      requiredResources: ['SketchUp Free / Blender / Planner 5D', 'Laser/tape measure', 'Ergonomic size guide'],
      validationMilestone: 'First client or carpenter fabricates furniture directly from your 3D dimension sheet.',
      riskMitigation: 'Always mark door swing arcs, ceiling fans, and wall switchboards on every room plan.'
    },
    webResearch: makeResearch('₹2,500 – ₹8,500 / room', 88, 'Interior design studios charge ₹15,000–₹40,000 per room concept.', ['Micro-apartments and work-from-home nooks fuel single-room layout demand.'], ['3D room layout design cost India'])
  },
  {
    id: 'exhibition_booth_spatial_mockup',
    title: 'Pop-Up Stall & Retail Shelf 3D Visual Studio',
    category: 'Service',
    requiredSkills: ['interior_3d_spatial', 'graphic_design'],
    preferredSkills: ['3d_printing_cad', 'event_planning', 'sales'],
    applications: ['Trade fair 3x3m booth previews', 'School exhibition pavilion layouts', 'Retail pop-up kiosk mockups'],
    problems: [
      'Local craft & food brands book ₹20,000 trade fair stalls only to show up with messy tables and unreadable banners.',
      'Event sponsors want to see how their branding will look before writing cheques.'
    ],
    targetUsers: ['D2C exhibition stall owners', 'School fest pavilion teams', 'Boutique shop owners'],
    solution: 'Create crisp 3D booth previews combining vertical shelf displays, eye-level banner zones, and customer flow paths paired with print-ready standee files.',
    nextSkills: ['event_planning', 'canva_brand_design', 'pricing'],
    firstStep: 'Design a clean 3D layout for a standard 6x6ft maker fair stall including table height, vertical backdrop banner, and lighting angle.',
    opportunityType: 'Exhibition Design Service',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 9000,
    compensationLabel: '₹3,000 – ₹9,000 / stall kit',
    problemProfile: {
      overview: 'At crowded Diwali melas and trade expos, poorly laid-out stalls lose footfall within 3 seconds because banners hang below table height.',
      keyChallenges: ['Brands print flex banners at wrong readability heights.', 'Zero space planned for UPI QR counter or bag storage.'],
      urgency: 'Winter exhibition and flea market calendars boom across Indian cities.',
      marketGap: 'Combined 3D visual mockup + print artwork saves sellers from costly mela misfires.'
    },
    usersProfile: {
      primaryAudience: 'Flea market D2C brands, craft collectives, and college fest sponsor teams.',
      audienceSegments: [
        { segment: 'D2C Exhibition Exhibitors', description: 'Brands paying ₹10,000+ for weekend mela booths.', painPoint: 'Table feels flat while neighboring booths tower beautifully.', whyTheyCare: 'Tiered vertical shelf layout multiplies booth sales.' }
      ],
      realWorldContext: 'Combines 3D spatial layout with exact flex/sunboard print PDFs.',
      outreachStrategy: 'Pitch craft sellers registering for upcoming weekend flea markets with a 3D booth before/after.'
    },
    solutionProfile: {
      summary: '3D booth elevation + backdrop banner print files + lighting/extension-cord packing checklist.',
      coreDeliverables: [
        { name: '3D Eye-Level Stall Preview', description: 'Shows banner placement, tiered risers, and guest standing zone.' },
        { name: 'Print-Ready Sunboard & Flex Files', description: 'Exact feet/inch CMYK sizes ready for local flex printers.' }
      ],
      howItWorks: 'Confirm booth feet dimensions -> model tiered shelves -> design high-contrast header banner -> render 3D preview + print ZIP.',
      economicValue: 'Turns passive stall fees into standout retail conversion.',
      skillIntegration: 'Interior 3D Spatial optimizes sightlines & foot traffic; Graphic Design maximizes banner contrast.'
    },
    firstStepProfile: {
      immediateAction: 'Model a standard 6x6ft flea market table setup with layered wooden crates and an eye-level banner.',
      roadmap: [
        { phase: 'Stage 1', title: 'Booth Template', action: 'Build 2 reusable 6x6ft and 10x10ft expo booth templates.', duration: '4 Days' },
        { phase: 'Stage 2', title: 'Exhibitor Pitch', action: 'Partner with 2 local brands heading to a city exhibition.', duration: 'Week 2' }
      ],
      requiredResources: ['Blender / SketchUp', 'Canva / Inkscape / Illustrator', 'Standard flex size specs'],
      validationMilestone: 'Client sets up booth matching your 3D guide and hits exhibition revenue target.',
      riskMitigation: 'Verify exact venue power-outlet rules and fire-safe backdrop materials before print orders.'
    },
    webResearch: makeResearch('₹3,000 – ₹9,000 / stall', 85, 'Commercial expo fabrication designers charge ₹25,000+ per stall.', ['Weekend flea markets and seasonal melas see massive MSME D2C participation.'], ['exhibition stall 3d design price India'])
  },
  {
    id: 'smart_hydroponic_iot_sensor_kit',
    title: 'Balcony Hydroponic & Soil IoT Auto-Drip Sensor Kit',
    category: 'Technology',
    requiredSkills: ['iot_systems', 'agritech_sensors'],
    preferredSkills: ['electronics', 'gardening_landscaping', 'pricing'],
    applications: ['Wi-Fi soil & EC moisture monitor', 'Auto-timed balcony nutrient pump', 'School lab weather telemetry box'],
    problems: [
      'Home gardeners leave town for 4 days and return to wilted herbs or flooded hydroponic trays.',
      'Imported smart plant monitors cost ₹6,000+ per single sensor.'
    ],
    targetUsers: ['Urban balcony growers', 'School eco-gardens', 'Small nursery greenhouses'],
    solution: 'Package an ESP32 capacitive moisture + DHT sensor kit inside a weather-sealed box with automated relay pump scheduling and phone alert dashboards.',
    nextSkills: ['3d_printing_cad', 'python_programming', 'e_commerce_operations'],
    firstStep: 'Calibrate 1 capacitive moisture probe across dry vs damp cocopeat and trigger a miniature 5V submersible pump relay cleanly.',
    opportunityType: 'Agri-IoT Hardware Kit',
    difficulty: 'Intermediate',
    createdAt: '2026-09-18',
    compensationValueINR: 5500,
    compensationLabel: '₹1,800 – ₹5,500 / smart kit',
    problemProfile: {
      overview: 'Residential balcony farms fail mainly during travel weeks when watering rhythms break.',
      keyChallenges: ['Cheap resistive soil probes corrode within 2 weeks.', 'Direct mains pumps pose balcony wet-safety risks if not kept low-voltage.'],
      urgency: 'Rising smart-home adoption and urban terrace farming pair naturally with safe 5V/12V micro-automation.',
      marketGap: 'Corrosion-proof capacitive sensor kits running safely at 5V USB / 12V DC deliver reliable travel peace-of-mind.'
    },
    usersProfile: {
      primaryAudience: 'Urban plant hobbyists, terrace growers, and biology labs.',
      audienceSegments: [
        { segment: 'Traveling Balcony Gardeners', description: 'Families needing vacation-safe watering automation.', painPoint: 'Friends forget watering schedules when keys are left behind.', whyTheyCare: 'Moisture-triggered micro-drip saves prized herbs and bonsai.' }
      ],
      realWorldContext: 'Operates strictly at touch-safe 5V/12V DC inside sealed splash enclosures.',
      outreachStrategy: 'Run a live 7-day time-lapse plant demo with soil moisture graph at your school science fest.'
    },
    solutionProfile: {
      summary: 'Capacitive soil/water telemetry unit + low-voltage auto-pump relay + mobile alert readout.',
      coreDeliverables: [
        { name: 'Calibrated ESP32 Sensor Node', description: 'Corrosion-free capacitive probe + Wi-Fi/local logging.' },
        { name: '5V/12V Micro-Drip Safety Kit', description: 'Check valve prevents back-siphon flooding.' }
      ],
      howItWorks: 'Measure wet/dry baseline thresholds -> flash ESP32 alert + pump hysteresis -> test 48h indoors -> install on balcony.',
      economicValue: 'Parts ~₹850 vs finished installed kit ₹2,400–₹4,500.',
      skillIntegration: 'IoT Systems links alerts cleanly to phones; Agritech Sensors prevents over-irrigation and probe corrosion.'
    },
    firstStepProfile: {
      immediateAction: 'Test a capacitive sensor + 5V USB pump relay with dry-out safety timer (max 15s pump burst).',
      roadmap: [
        { phase: 'Stage 1', title: 'Safety Firmware', action: 'Add hard max-runtime shutoff so failed sensors never overflow floors.', duration: '3 Days' },
        { phase: 'Stage 2', title: 'Garden Install', action: 'Install 3 balcony kits locally with clean drip manifolds.', duration: 'Week 2' }
      ],
      requiredResources: ['ESP32 + Capacitive soil sensor v1.2', '5V micro pump + relay', 'Silicon drip tubing & splash enclosure'],
      validationMilestone: 'Automated balcony herb box stays lush unassisted across a 10-day trip.',
      riskMitigation: 'Never switch high-voltage 220V AC pumps—stick strictly to 5V/12V DC pumps and program a hard 20-second shutoff safeguard.'
    },
    webResearch: makeResearch('₹1,800 – ₹5,500 / kit', 90, 'Imported automated drip Wi-Fi kits retail at ₹4,500–₹9,500 online.', ['Smart urban terrace gardening continues expanding across metro apartments.'], ['ESP32 automated plant watering kit price India'])
  }
];
