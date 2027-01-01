/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * KAUSHAL SETU — EXTENDED ENTREPRENEURIAL ASSESSMENT QUESTION BANKS & RUBRICS
 * Covers remaining 6 Entrepreneurial skills:
 * tally_gst_accounting, social_media_marketing, e_commerce_operations,
 * event_planning, supply_chain_sourcing, crowdfunding_pitching
 */

import type { AssessmentProfile, PracticalTask, QuestionItem } from '../../src/data/assessmentTypes.ts';

function buildEntRubric(
  prefix: string,
  criteria: [string, string, string, string]
): PracticalTask['rubric'] {
  return [
    {
      id: `${prefix}_c1`,
      name: criteria[0],
      maxPoints: 5,
      description: `Commercial rigor and accuracy in ${criteria[0].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Zero-error arithmetic, compliance awareness, and sound commercial judgment.',
        3: 'Solid direction with small calculation/detail gaps.',
        1: 'Unsustainable numbers or major compliance blind spots.'
      }
    },
    {
      id: `${prefix}_c2`,
      name: criteria[1],
      maxPoints: 5,
      description: `Operational planning and ${criteria[1].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Well-sequenced SOP ready for immediate small-team execution.',
        3: 'Logical steps needing minor buffers.',
        1: 'Ad-hoc planning with broken bottlenecks.'
      }
    },
    {
      id: `${prefix}_c3`,
      name: criteria[2],
      maxPoints: 5,
      description: `Customer trust and risk protection under ${criteria[2].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Proactive contingency safeguards protecting buyer cash & brand reputation.',
        3: 'Basic risk awareness included.',
        1: 'Blind to stockouts, returns, or cash leakage.'
      }
    },
    {
      id: `${prefix}_c4`,
      name: criteria[3],
      maxPoints: 5,
      description: `Measurable ROI tracking and ${criteria[3].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Tracks concrete KPIs cleanly in INR and conversion percentages.',
        3: 'Includes basic tracking goals.',
        1: 'No verifiable numbers.'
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

export const ENTREPRENEURIAL_ASSESSMENTS_EXTENDED: AssessmentProfile[] = [
  // 1. Tally & GST Bookkeeping
  {
    skillId: 'tally_gst_accounting',
    skillName: 'Tally & GST Bookkeeping',
    category: 'Entrepreneurial',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Confusing total cash collected in a bank account with net profit before separating GST liability and pending supplier bills.',
        guidance: 'Separate Input/Output GST ledgers cleanly and reconcile weekly bank/UPI statements against issued vouchers.'
      },
      {
        mistake: 'Claiming personal family petrol or grocery bills inside business Input Tax Credit (ITC).',
        guidance: 'Verify only valid B2B GSTIN tax invoices used for business appear in purchase ITC tracking.'
      }
    ],
    recommendedNextSkills: ['financial_literacy', 'data_analysis', 'pricing'],
    recommendedProjects: ['Weekly Kirana UPI vs Register Reconciliation Sheet', 'Sample GST Invoice Audit Log', 'Customer Udhaar Aging Tracker'],
    practicalTask: {
      id: 'task_tally_recon',
      skillId: 'tally_gst_accounting',
      title: 'Build a Weekly Merchant UPI & GST Voucher Reconciliation Template',
      instructions: 'Design an error-proof 5-column pre-CA bookkeeping ledger matching cash register receipts, Paytm/GPay UPI settlement totals, supplier GST bills, and net Output vs Input GST position in INR.',
      starterTemplate: `# Weekly Store Reconciliation Desk (Stationery Mart)
1. Sales Ledger: Cash Register (₹18,400) + UPI Bank Credits (₹41,600) = ₹60,000 Gross Sales
2. Output Tax vs Input Credit: Output GST ₹7,200 - Eligible B2B Supplier ITC ₹4,900 = ₹2,300 Net Tax Set Aside
3. Exception Flags: Check 2 missing supplier tax invoices before monthly CA handover`,
      expectedOutput: 'Clean audit-ready weekly ledger protecting shopkeepers from tax penalties and cash leakage.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'file', 'link'],
      rubric: buildEntRubric('tga', ['Voucher & GST Math', 'Bank-to-UPI Matching', 'Scope & CA Compliance', 'Udhaar Cashflow Tracking'])
    },
    questions: [
      q('q_tga_01', 'tally_gst_accounting', 'Foundation', 'multiple_choice', 'Double-Entry & GST Mechanics', 'Under Indian GST rules, what is Input Tax Credit (ITC)?', ['Tax already paid by a business on valid B2B purchases that reduces its GST payable on final sales', 'An automatic 50% bank discount on rent', 'Cashback from consumer UPI apps', 'Personal household shopping refunds'], 'Tax already paid by a business on valid B2B purchases that reduces its GST payable on final sales', 'Valid supplier GST invoices let registered merchants offset purchase GST against collected output GST.'),
      q('q_tga_02', 'tally_gst_accounting', 'Developing', 'scenario', 'Cash vs Bank Mismatch', 'At week\'s end, a stationery shop\'s POS register records ₹25,000 in UPI sales, yet bank statement settlements show only ₹23,800.', 'What are the two cleanest audit checks before assuming theft?', ['Check for 1–2 failed/pending customer QR screenshots not actually settled + delayed evening settlement batch timing', 'Delete ₹1,200 from sales to match', 'Stop accepting UPI altogether', 'Fire the cashier immediately without verification'], 'Check for 1–2 failed/pending customer QR screenshots not actually settled + delayed evening settlement batch timing', 'Checking settlement batch cutoffs and unverified screenshots resolves discrepancies accurately.'),
      q('q_tga_03', 'tally_gst_accounting', 'Intermediate', 'true_false', 'Scope Boundary With Chartered Accountants', 'A student bookkeeper maintaining weekly Tally/Excel voucher ledgers and handing clean reconciled summaries to the client\'s appointed Chartered Accountant saves the merchant penalties while staying within safe practice.', ['True', 'False'], 'True', 'Clean daily/weekly voucher hygiene makes monthly CA filing effortless and error-free.'),
      q('q_tga_04', 'tally_gst_accounting', 'Strong', 'multi_select', 'Pre-Filing Audit Hygiene', 'Which monthly checks prevent GST mismatches and cash surprises for a neighborhood retailer? (Select all that apply)', ['Confirming supplier GSTIN & invoice numbers match actual hardcopy/PDF bills', 'Checking HSN/SAC rates match item categories cleanly', 'Separating owner personal drawings from shop operating expenses', 'Shredding purchase bills right after typing totals once'], ['Confirming supplier GSTIN & invoice numbers match actual hardcopy/PDF bills', 'Checking HSN/SAC rates match item categories cleanly', 'Separating owner personal drawings from shop operating expenses'], 'Retaining organized digital & physical invoice archives is mandatory for statutory compliance.'),
      q('q_tga_05', 'tally_gst_accounting', 'Advanced', 'ordering', 'Monthly Close Sequence', 'Order the cleanest weekly-to-monthly bookkeeping cycle for a retail shop:', ['Collect & scan daily sales receipts and supplier GST bills into dated folders', 'Match bank/UPI statement rows cleanly against recorded voucher entries', 'Flag unpaid customer credit (udhaar) aging >14 days for polite WhatsApp follow-up', 'Export clean trial summary & purchase/sales registers for final CA filing'], [0, 1, 2, 3], 'Consistent weekly sorting eliminates stressful last-day deadline panics.')
    ]
  },

  // 2. Social Media Growth & Marketing
  {
    skillId: 'social_media_marketing',
    skillName: 'Social Media Growth & Marketing',
    category: 'Entrepreneurial',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Tracking vanity follower counts or generic views instead of real local inquiries, store visits, and WhatsApp DMs.',
        guidance: 'Link every local campaign to measurable actions like WhatsApp order clicks, Google Maps taps, or coupon codes.'
      },
      {
        mistake: 'Posting 10 direct "BUY NOW" flyers in a row without educational tips, customer stories, or behind-the-scenes authenticity.',
        guidance: 'Follow a balanced 70/30 mix of value/process storytelling and clear direct offers.'
      }
    ],
    recommendedNextSkills: ['reels_video_editing', 'copywriting_storytelling', 'market_research'],
    recommendedProjects: ['4-Week Hyperlocal Bakery Content Grid', 'DM-to-Sale WhatsApp Funnel Map', 'Local Geotag Engagement Audit'],
    practicalTask: {
      id: 'task_smm_calendar',
      skillId: 'social_media_marketing',
      title: 'Build a 2-Week Hyperlocal Content & Inquiry Conversion Calendar',
      instructions: 'Design a 6-post (Mon/Wed/Fri × 2 weeks) Instagram + WhatsApp Status plan for a local dental clinic or craft store, mapping content pillars (Process/Education/Social Proof/Offer), neighborhood geotags, and tracked WhatsApp inquiry keywords.',
      starterTemplate: `# 2-Week Content Grid: SmileCare Neighborhood Dental Clinic
- Mon W1 [Education Reel]: "Why kids' molar sealing takes 10 painless minutes" + Geotag -> Soft CTA: Save post
- Wed W1 [Behind-the-Scenes]: Meet the sterilization autoclave room (builds parent hygiene trust)
- Fri W1 [Direct Offer Story]: Weekend Family Checkup Camp -> Tracked Keyword: DM "SMILE199" on WhatsApp`,
      expectedOutput: 'Balanced local trust-building calendar focused on tracked local inquiries rather than empty vanity metrics.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'link', 'file'],
      rubric: buildEntRubric('smm', ['Local Funnel Strategy', 'Content Pillar Variety', 'Attribution & Keyword Tracking', 'Consistent Cadence Feasibility'])
    },
    questions: [
      q('q_smm_01', 'social_media_marketing', 'Foundation', 'multiple_choice', 'Actionable Metrics vs Vanity Metrics', 'For a local bakery selling ₹200 cake jars in one neighborhood, which metric matters MOST from an Instagram Reel?', ['Save rate + DMs/WhatsApp order inquiries from nearby city residents', 'Random bots commenting from another country', 'Total follower number alone', 'Posting at 3:00 AM with 40 unrelated hashtags'], 'Save rate + DMs/WhatsApp order inquiries from nearby city residents', 'Local merchants pay bills with real local customers, not global vanity numbers.'),
      q('q_smm_02', 'social_media_marketing', 'Developing', 'scenario', 'Zero Inquiries Despite Good Views', 'A tutoring studio gets 8,000 views on math trick reels, yet zero parents book trial classes.', 'What missing link in their funnel fixes conversions?', ['Update Instagram bio with a clear 1-tap WhatsApp Demo Class link + end reels with a specific pinpointed CTA ("Comment TRIAL or WhatsApp...")', 'Buy 5,000 fake followers', 'Turn off comments completely', 'Use smaller fonts'], 'Update Instagram bio with a clear 1-tap WhatsApp Demo Class link + end reels with a specific pinpointed CTA ("Comment TRIAL or WhatsApp...")', 'Without a frictionless bio link and clear CTA, warm viewers scroll away instead of contacting you.'),
      q('q_smm_03', 'social_media_marketing', 'Intermediate', 'true_false', 'Algorithm Signals: Saves & Shares', 'Educational carousels and local food/craft reels that viewers bookmark ("Save") or send to friends ("Share") receive stronger organic distribution than passive likes alone.', ['True', 'False'], 'True', 'Shares and saves indicate deep utility to modern recommendation algorithms.'),
      q('q_smm_04', 'social_media_marketing', 'Strong', 'multi_select', 'Hyperlocal Discovery Levers', 'Which free features help a local café get discovered specifically by residents within 5 km? (Select all that apply)', ['Tagging exact neighborhood location pins and local city food keywords in captions', 'Collaborating on a joint giveaway/reel with an adjacent non-competing local bookstore or gym', 'Cross-posting top-performing reels cleanly onto WhatsApp Business Status for repeat regulars', 'Spamming 100 identical unsolicited DMs per hour'], ['Tagging exact neighborhood location pins and local city food keywords in captions', 'Collaborating on a joint giveaway/reel with an adjacent non-competing local bookstore or gym', 'Cross-posting top-performing reels cleanly onto WhatsApp Business Status for repeat regulars'], 'Local partnerships and neighborhood location signals drive targeted footfall.'),
      q('q_smm_05', 'social_media_marketing', 'Advanced', 'ordering', 'Campaign Optimization Loop', 'Order the monthly social growth iteration cycle:', ['Audit top-3 competitor accounts & define buyer persona pain points', 'Publish 2-week test batch balancing Education, Proof, Behind-the-Scenes, and Offer', 'Track link taps, coupon redemptions, and retention drop-off timestamps', 'Double down on winning hooks/formats and drop low-response topics'], [0, 1, 2, 3], 'Iterative data-backed pruning lifts ROI while lowering creative burnout.')
    ]
  },

  // 3. E-Commerce & Digital Storefronts
  {
    skillId: 'e_commerce_operations',
    skillName: 'E-Commerce & Digital Storefronts',
    category: 'Entrepreneurial',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Forgetting shipping weight slab buffers, packaging boxes, and Cash-on-Delivery (COD) return penalties in item pricing.',
        guidance: 'Include box/bubble-wrap cost, payment gateway 2%, and ~10–15% RTO return risk buffer in margins.'
      },
      {
        mistake: 'Paying ₹2,500/month for heavy custom website platforms before proving 10 paid orders via WhatsApp Catalog + UPI.',
        guidance: 'Start lean on WhatsApp Business Catalog or single-link checkout before scaling to full storefronts.'
      }
    ],
    recommendedNextSkills: ['pricing', 'supply_chain_sourcing', 'photography'],
    recommendedProjects: ['Kirana WhatsApp Direct-Order Storefront', 'D2C Unit Margin & COD/RTO Calculator', 'Zero-Damage Shipping Pack Test'],
    practicalTask: {
      id: 'task_ecom_unit_sheet',
      skillId: 'e_commerce_operations',
      title: 'Calculate Full D2C Unit Economics & Build a WhatsApp Catalog Checkout SOP',
      instructions: 'Model true net profit per shipped order for a ₹499 craft/snack kit (COGS, corrugated box + tape, courier 500g slab, 2% UPI/Razorpay fee, and RTO allowance) plus write clean 3-step catalog ordering & shipping confirmation messages.',
      starterTemplate: `# E-Com Order Unit Economics (Item Selling Price: ₹499 + Free Shipping)
- Product Cost: ₹195
- Packaging (3-ply box + tape + sticker): ₹28
- Pan-India Surface Courier (<500g): ₹72
- Gateway + Avg 10% COD Return/RTO Buffer: ₹35
-> Net Margin Before Ads: ₹169 (33.8% clean buffer)`,
      expectedOutput: 'Realistic shipping-aware pricing sheet and frictionless buyer confirmation templates.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'file', 'link'],
      rubric: buildEntRubric('eco', ['Hidden Shipping & RTO Math', 'Catalog & Photo Clarity', 'Order Confirmation Hygiene', 'Damage-Proof Packaging'])
    },
    questions: [
      q('q_eco_01', 'e_commerce_operations', 'Foundation', 'multiple_choice', 'True Landed Order Cost', 'A student sells homemade pickles at ₹250 (cost ₹140) with "Free Pan-India Delivery", forgetting courier charges (₹75) and jar breakage/packaging (₹30). What actually happens per order?', ['True profit shrinks to only ₹5 leaving zero room for returns or marketing', 'Profit automatically doubles with volume', 'Couriers waive fees after 5 boxes', 'Glass jars never break in transit'], 'True profit shrinks to only ₹5 leaving zero room for returns or marketing', 'Shipping, protective packaging, and return allowances must be baked into pricing before launching.'),
      q('q_eco_02', 'e_commerce_operations', 'Developing', 'scenario', 'Cash-on-Delivery (COD) Return Losses', 'A student online boutique faces 35% undelivered Return-to-Origin (RTO) losses on Cash-on-Delivery orders, paying courier fees both ways.', 'Which simple operational workflow cuts fake/accidental COD orders immediately?', ['Send an automated WhatsApp Order Confirmation message + incentivize Prepaid UPI with ₹30 off or priority dispatch', 'Ship even unconfirmed prank addresses blindly', 'Delete the product page', 'Increase prices by 300%'], 'Send an automated WhatsApp Order Confirmation message + incentivize Prepaid UPI with ₹30 off or priority dispatch', 'Prepaid UPI nudges and 1-tap WhatsApp confirmation slash RTO losses dramatically.'),
      q('q_eco_03', 'e_commerce_operations', 'Intermediate', 'true_false', 'Dead-Weight vs Volumetric Weight', 'Shipping light fluffy items like handmade pillows inside oversized cartons costs extra because couriers bill whichever is higher: actual scale weight OR box volumetric weight (L×B×H / 5000).', ['True', 'False'], 'True', 'Compact tightly sized packaging saves significant volumetric freight fees.'),
      q('q_eco_04', 'e_commerce_operations', 'Strong', 'multi_select', 'Trust Signals That Convert Storefront Visitors', 'What visual & text details give first-time online buyers confidence to pay via UPI? (Select all that apply)', ['Sharp natural-light photos showing exact scale next to a coin/hand', 'Clear dispatch turnaround ("Ships within 24 hrs") and simple transparent damage-replacement policy', 'Itemized total showing zero hidden checkout surprises', 'Blurry watermarked stock images copied from another store'], ['Sharp natural-light photos showing exact scale next to a coin/hand', 'Clear dispatch turnaround ("Ships within 24 hrs") and simple transparent damage-replacement policy', 'Itemized total showing zero hidden checkout surprises'], 'Authentic photos and clear dispatch promises erase first-buyer hesitation.'),
      q('q_eco_05', 'e_commerce_operations', 'Advanced', 'ordering', 'Lean E-Commerce Launch Progression', 'Order the lowest-risk validation path for a local retail or craft storefront:', ['Photograph 10 core SKUs cleanly and upload to free WhatsApp Business Catalog', 'Fulfill first 15 local deliveries manually confirming unit packaging strength', 'Lock automated courier aggregator weights + prepaid UPI incentives', 'Scale to full hosted D2C web store only after proving repeat organic orders'], [0, 1, 2, 3], 'Proving product demand via WhatsApp first eliminates premature web hosting burn.')
    ]
  },

  // 4. Event Planning & Logistics Management
  {
    skillId: 'event_planning',
    skillName: 'Event Planning & Logistics Management',
    category: 'Entrepreneurial',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Skipping a 10%–15% emergency cash & power backup buffer in event budgets.',
        guidance: 'Maintain a contingency fund, spare extension cords/adapters, and rain/heat Plan B.'
      },
      {
        mistake: 'Leaving registration queue lines unstaffed so 100 arriving guests jam the entrance 10 minutes before kickoff.',
        guidance: 'Split check-in alphabetically/QR scan lines and open doors 30 minutes ahead.'
      }
    ],
    recommendedNextSkills: ['event_emceeing', 'project_management', 'supply_chain_sourcing'],
    recommendedProjects: ['Inter-School Hackathon Master Checklist', 'Vendor Backup & Run-of-Show Sheet', 'Zero-Bottleneck Check-In Layout'],
    practicalTask: {
      id: 'task_event_logistics',
      skillId: 'event_planning',
      title: 'Architect a Master Logistics Blueprint & 15% Contingency Budget for a School Fair',
      instructions: 'Draft a complete operational sheet for a 200-guest local craft fair or coding competition: Zone Map (Registration, Stage, Stalls, First-Aid), Vendor Arrival Buffers, ₹25,000 Itemized Budget + 12% Contingency, and Weather/Power Fallback Plan.',
      starterTemplate: `# Event Ops Sheet: Weekend Craft & Maker Bazaar (200 Guests)
- Check-In Flow: Two alphabetical QR tables (A-M, N-Z) + Wristband stamp (opens 30m early)
- Setup Buffer: Stall vendors arrive T-90 min; AV soundcheck finishes T-45 min (Zero overlap!)
- Contingency Kit: Dual HDMI cables, gaffer tape, ₹3,000 reserve, portable battery speaker`,
      expectedOutput: 'Calm, bottleneck-free operational plan separating vendor setup, crowd flow, and safety.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'file', 'link'],
      rubric: buildEntRubric('evp', ['Budget & Contingency Buffer', 'Vendor & AV Time Buffers', 'Crowd & Check-In Flow', 'Safety & Plan-B Readiness'])
    },
    questions: [
      q('q_evp_01', 'event_planning', 'Foundation', 'multiple_choice', 'Soundcheck & Vendor Buffers', 'When an inter-school competition opens doors for parents at 9:30 AM, when should audio/projector testing and stall setup finish?', ['By 8:45 AM—leaving a clean 45-minute calm buffer before doors open', 'At 9:35 AM while audience seats are filling', 'Exactly 2 minutes before the chief guest speaks', 'Never test projector adapters ahead of time'], 'By 8:45 AM—leaving a clean 45-minute calm buffer before doors open', 'Finishing technical setup 45 minutes early eliminates frantic cable scrambling under guest gaze.'),
      q('q_evp_02', 'event_planning', 'Developing', 'scenario', 'Registration Door Jam', 'At an exhibition with 180 visitors, all families line up behind a single volunteer typing names into one slow spreadsheet.', 'What two 5-minute adjustments clear the bottleneck immediately?', ['Split check-in into 2–3 lanes (e.g., QR pre-registered vs Walk-ins / A–M vs N–Z) and scan QR confirmation codes offline', 'Cancel visitor registration completely', 'Lock the front door for 20 minutes', 'Make every family fill a 3-page paper essay at the gate'], 'Split check-in into 2–3 lanes (e.g., QR pre-registered vs Walk-ins / A–M vs N–Z) and scan QR confirmation codes offline', 'Parallel check-in lanes double throughput instantly without waiting for slow typing.'),
      q('q_evp_03', 'event_planning', 'Intermediate', 'true_false', 'Budget Contingency Discipline', 'Allocating a 10%–15% contingency reserve in an event budget covers surprise courier, extension cord, or rain-tent expenses without forcing team members to pay out of pocket.', ['True', 'False'], 'True', 'Events always encounter small unexpected costs; planned contingency protects team budgets.'),
      q('q_evp_04', 'event_planning', 'Strong', 'multi_select', 'Vendor & Venue Risk Management', 'Which confirmations should an organizer lock in writing 7 days prior to an event? (Select all that apply)', ['Exact load-in gate timings, power outlet wattage limits, and extension strip allocation', 'Backup rain shelter plan for outdoor stalls', 'Written vendor pricing + cancellation/refund terms for catering or sound rental', 'Relying purely on verbal "we\'ll see on that morning" promises'], ['Exact load-in gate timings, power outlet wattage limits, and extension strip allocation', 'Backup rain shelter plan for outdoor stalls', 'Written vendor pricing + cancellation/refund terms for catering or sound rental'], 'Clear written specs prevent day-of power trips and surprise price hikes.'),
      q('q_evp_05', 'event_planning', 'Advanced', 'ordering', 'Event Execution Phases', 'Order the comprehensive event planning lifecycle:', ['Lock clear goal, guest capacity, itemized budget (+15% buffer), and venue rules', 'Secure vendors/sponsors in writing and launch split-lane RSVP registration', 'Distribute minute-to-minute Run Sheet, complete vendor load-in + AV check T-60 min', 'Host smoothly, settle vendor receipts, run cleanup check, and capture post-event feedback'], [0, 1, 2, 3], 'Clean post-event wrap-up and venue inspection safeguard future venue bookings.')
    ]
  },

  // 5. Vendor Sourcing & Supply Logistics
  {
    skillId: 'supply_chain_sourcing',
    skillName: 'Vendor Sourcing & Supply Logistics',
    category: 'Entrepreneurial',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Ordering 500 units from the cheapest unverified supplier without ordering a paid physical sample first.',
        guidance: 'Inspect physical sample tolerances, print alignment, and weight before releasing bulk advance.'
      },
      {
        mistake: 'Relying on one sole vendor during festive rush without a pre-vetted backup supplier.',
        guidance: 'Qualify at least 2 backup wholesalers on price, MOQ, and lead-time reliability.'
      }
    ],
    recommendedNextSkills: ['negotiation', 'pricing', 'e_commerce_operations'],
    recommendedProjects: ['3-Vendor Quote & Lead-Time Matrix', 'Incoming Batch QC Defect Checklist', 'Zero-Stockout Reorder Buffer Formula'],
    practicalTask: {
      id: 'task_sourcing_matrix',
      skillId: 'supply_chain_sourcing',
      title: 'Compile a 3-Vendor Comparison Matrix & Incoming Sample QC Checklist',
      instructions: 'Compare 3 packaging or raw-material quotes (Kraft Pouches, Cotton Totes, or Arduino Kits) across Unit Price at MOQ, Freight Cost, Lead Time Days, Payment Terms, and pass/fail Sample Quality Criteria.',
      starterTemplate: `# Sourcing Matrix: 200g Stand-Up Heat-Seal Kraft Pouches
- Vendor A (Wholesale Hub): ₹4.80/unit @ MOQ 500 + ₹250 courier, 4-day lead -> Sample Check: tear-notch alignment & heat-seal strength
- Vendor B (Local Print Market): ₹5.40/unit @ MOQ 100 (same-day pickup, zero freight) -> Ideal Pilot Winner!
- Reorder Trigger Point: Order fresh pack when shelf stock drops to 10 days of sales buffer.`,
      expectedOutput: 'Landed-cost comparison protecting quality and working capital via smart MOQ tradeoffs.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'file', 'link'],
      rubric: buildEntRubric('scs', ['Total Landed Cost Math', 'MOQ & Cashflow Tradeoff', 'Sample QC Criteria', 'Single-Vendor Risk Mitigation'])
    },
    questions: [
      q('q_scs_01', 'supply_chain_sourcing', 'Foundation', 'multiple_choice', 'Smart Pilot MOQ Decisions', 'Vendor A offers pouches at ₹4.00 with Minimum Order Quantity (MOQ) 2,000 units (₹8,000 tied up). Vendor B charges ₹5.50 at MOQ 100 units (₹550). For an untested new student snack, which choice protects cashflow?', ['Vendor B (MOQ 100)—slightly higher unit cost protects against getting stuck with 1,900 unsellable pouches if design changes', 'Vendor A immediately so unit cost looks low', 'Print 10,000 units on day one', 'Buy zero pouches'], 'Vendor B (MOQ 100)—slightly higher unit cost protects against getting stuck with 1,900 unsellable pouches if design changes', 'Lower cash commitment during pilot validation preserves agility and prevents dead stock.'),
      q('q_scs_02', 'supply_chain_sourcing', 'Developing', 'scenario', 'Skipped Sample Inspection', 'A student team wires ₹12,000 advance for 300 printed event T-shirts based on a WhatsApp mockup; boxes arrive 2 days before the fest with bleeding ink and wrong collar sizes.', 'What sourcing rule prevents this disaster?', ['Pay small sample fee upfront, physically inspect stitch/wash quality + sizing chart, and tie final bulk payout to inspected delivery', 'Never talk to vendors before fest morning', 'Accept damaged goods without checking', 'Transfer 100% blind cash advance to unverified numbers'], 'Pay small sample fee upfront, physically inspect stitch/wash quality + sizing chart, and tie final bulk payout to inspected delivery', 'Physical pre-production samples catch sizing, GSM, and print errors before bulk runs.'),
      q('q_scs_03', 'supply_chain_sourcing', 'Intermediate', 'true_false', 'Landed Cost Calculation', 'Comparing two vendors accurately requires adding freight, GST, custom setup plates, and expected defect/shrinkage allowance onto raw unit price ("Total Landed Cost").', ['True', 'False'], 'True', 'Cheap outstation per-unit quotes often become pricier once heavy freight and transport damage are added.'),
      q('q_scs_04', 'supply_chain_sourcing', 'Strong', 'multi_select', 'Supply Chain Resilience Checks', 'Which practices prevent missed customer deadlines before Diwali or school annual fairs? (Select all that apply)', ['Ordering critical packaging 2–3 weeks early accounting for festival courier congestion', 'Keeping 1 vetted secondary local wholesaler saved in contacts in case primary runs dry', 'Setting a numeric Reorder Point (Lead Time Days × Daily Sales + Safety Stock)', 'Waiting until the very last pouch sells before ordering restock'], ['Ordering critical packaging 2–3 weeks early accounting for festival courier congestion', 'Keeping 1 vetted secondary local wholesaler saved in contacts in case primary runs dry', 'Setting a numeric Reorder Point (Lead Time Days × Daily Sales + Safety Stock)'], 'Lead-time buffers and secondary suppliers keep orders moving cleanly during peak rushes.'),
      q('q_scs_05', 'supply_chain_sourcing', 'Advanced', 'ordering', 'Procurement Lifecycle', 'Order the professional B2B sourcing sequence:', ['Define exact spec sheet (material GSM, dimensions, acceptable defect tolerances)', 'Collect 3+ quotes comparing Total Landed Cost, MOQ, and lead times', 'Order & stress-test physical pre-production sample before confirming bulk run', 'Inspect incoming bulk batch on arrival, log supplier reliability, and set Reorder Trigger'], [0, 1, 2, 3], 'Spec clarity -> comparative quotes -> sample test -> arrival QC protects margin and brand trust.')
    ]
  },

  // 6. Crowdfunding & Startup Pitching
  {
    skillId: 'crowdfunding_pitching',
    skillName: 'Crowdfunding & Startup Pitching',
    category: 'Entrepreneurial',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Filling 10 pitch slides with tiny paragraphs instead of a sharp Problem -> Proof -> Traction -> Specific Ask narrative.',
        guidance: 'Keep each slide focused on 1 visual takeaway and ≤25 readable words while speaking the story calmly.'
      },
      {
        mistake: 'Promising donors/backers physical crowdfunding perks without budgeting shipping & fabrication costs inside the reward tier.',
        guidance: 'Price supporter tiers so reward fulfillment + postage stays under 30% of tier revenue.'
      }
    ],
    recommendedNextSkills: ['public_speaking', 'grant_proposal_writing', 'financial_literacy'],
    recommendedProjects: ['3-Minute School Demo-Day Pitch Deck', 'Micro-Crowdfunding Reward Tier Budget', 'Judge Q&A Rebuttal Sheet'],
    practicalTask: {
      id: 'task_pitch_deck',
      skillId: 'crowdfunding_pitching',
      title: 'Structure an 8-Slide Demo-Day / Community Crowdfunding Pitch & Tier Math',
      instructions: 'Write headline + bullet core + spoken 20-second bridge for all 8 slides (Hook, Real Problem, Working Prototype, Market Size, Unit Economics, Early Proof/Traction, Team, Exact ₹ Ask & Fund Use), plus 3 sustainable backer reward tiers.',
      starterTemplate: `# 3-Minute Venture Pitch: Balcony Drip-Kit Venture
- Slide 1 [Hook]: "73% of apartment herbs die during summer travel."
- Slide 3 [Demo]: Live ₹950 Arduino capacitive sensor + mini pump working on stage
- Slide 6 [Traction]: "Tested in 6 neighbor balconies over 3 weeks; ₹5,400 net surplus earned"
- Slide 8 [Ask]: "Seeking ₹20,000 community backing for 20 batch kits -> Reward Tiers ₹500 / ₹1,500 / ₹3,200 (Fulfillment < 28%)"`,
      expectedOutput: 'Crisp, numbers-backed student pitch demonstrating working prototype proof and realistic fulfillment math.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 20,
      demonstrationOptions: ['text', 'audio_video', 'link'],
      rubric: buildEntRubric('cfp', ['Narrative Hook & Flow', 'Prototype & Pilot Traction', 'Fund Allocation & Fulfillment Math', 'Slide Minimalism & Q&A'])
    },
    questions: [
      q('q_cfp_01', 'crowdfunding_pitching', 'Foundation', 'multiple_choice', 'Strongest Pitch Credibility', 'When pitching to school judges, mentors, or community backers, what single proof point outweighs grand 5-year revenue projections?', ['Real early pilot validation (e.g., "We built a working prototype and 8 neighbors already paid ₹350 for it")', 'Claiming "We have zero competitors globally"', 'Assuming you will capture 10% of all of India overnight', 'Adding 40 animations per slide'], 'Real early pilot validation (e.g., "We built a working prototype and 8 neighbors already paid ₹350 for it")', 'Tangible real-world sales or prototype proof shows execution grit over speculative spreadsheets.'),
      q('q_cfp_02', 'crowdfunding_pitching', 'Developing', 'scenario', 'Reward Tier Bankruptcy Trap', 'A craft team raises ₹30,000 crowdfunding via ₹500 tote rewards—then discovers printing, packaging, and courier shipping costs ₹480 per bag.', 'How do experienced creators design healthy reward tiers?', ['Model all COGS + courier + platform fees first so perk fulfillment never exceeds ~25–35% of the pledge amount, offering digital/early-access tiers too', 'Forget to mail rewards out', 'Promise wooden cars for ₹100', 'Guess postage at ₹0'], 'Model all COGS + courier + platform fees first so perk fulfillment never exceeds ~25–35% of the pledge amount, offering digital/early-access tiers too', 'Healthy reward margin leaves the actual raised net surplus needed to build the venture.'),
      q('q_cfp_03', 'crowdfunding_pitching', 'Intermediate', 'true_false', '10-20-30 Slide Principle', 'Minimal slides holding one crisp headline, big clean prototype photo, and short scannable numbers make audiences listen to YOU instead of squinting at small wall-of-text paragraphs.', ['True', 'False'], 'True', 'Slides are visual anchors supporting your spoken voice—not a printed essay.'),
      q('q_cfp_04', 'crowdfunding_pitching', 'Strong', 'multi_select', 'Handling Tough Q&A Objections', 'A judge asks: "What stops a big established shop from copying your idea tomorrow?" Which responses show mature founder thinking? (Select all that apply)', ['Citing your direct community relationships, speed, and zero-overhead niche attention that big chains ignore', 'Honest transparency ("We validated X and are testing Y next") instead of bluffing numbers', 'Pointing to early unit-cost discipline and loyal repeat buyers', 'Arguing angrily with the judge'], ['Citing your direct community relationships, speed, and zero-overhead niche attention that big chains ignore', 'Honest transparency ("We validated X and are testing Y next") instead of bluffing numbers', 'Pointing to early unit-cost discipline and loyal repeat buyers'], 'Calm honesty paired with real niche moat awareness impresses every panel.'),
      q('q_cfp_05', 'crowdfunding_pitching', 'Advanced', 'ordering', '3-Minute Demo Pitch Sequence', 'Order the cleanest flow for a 3-minute student venture pitch:', ['Relatable local problem hook grounded in one vivid observation', 'Live or visual demonstration of your solution & why it works simply', 'Real pilot traction, ₹ unit economics, and customer validation proof', 'Exact ₹ ask breakdown, fund milestones, and clear next-step call'], [0, 1, 2, 3], 'Problem -> working proof -> unit economics -> clear ask lands persuasively every time.')
    ]
  }
];
