/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * KAUSHAL SETU — EXTENDED PRACTICAL ASSESSMENT QUESTION BANKS & RUBRICS
 * Covers remaining 7 Practical skills:
 * mobile_repair, solar_maintenance, baking_culinary, sewing_textile_upcycling,
 * vehicle_maintenance, mushroom_cultivation, terrazzo_resin_craft
 */

import type { AssessmentProfile, PracticalTask, QuestionItem } from '../../src/data/assessmentTypes.ts';

function buildPracticalRubric(
  prefix: string,
  criteria: [string, string, string, string]
): PracticalTask['rubric'] {
  return [
    {
      id: `${prefix}_c1`,
      name: criteria[0],
      maxPoints: 5,
      description: `Accuracy in ${criteria[0].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Exact measurements, balanced formulations, and sound material selection.',
        3: 'Workable setup with minor ratio/measurement variance.',
        1: 'Imprecise measurements causing rework or waste.'
      }
    },
    {
      id: `${prefix}_c2`,
      name: criteria[1],
      maxPoints: 5,
      description: `Technical execution discipline in ${criteria[1].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Clean craftsman execution following clear step-by-step SOPs.',
        3: 'Adequate build quality with small finish flaws.',
        1: 'Rushed or flawed structural assembly.'
      }
    },
    {
      id: `${prefix}_c3`,
      name: criteria[2],
      maxPoints: 5,
      description: `Operational & environmental safety under ${criteria[2].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Exemplary PPE, electrical/chemical/food-safety controls followed strictly.',
        3: 'Standard precautions documented.',
        1: 'Unsafe shortcut or contamination hazard.'
      }
    },
    {
      id: `${prefix}_c4`,
      name: criteria[3],
      maxPoints: 5,
      description: `Quality inspection & ${criteria[3].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Customer-ready inspection, labeling, and transparent handoff notes.',
        3: 'Basic functional verification.',
        1: 'Delivered untested without buyer instructions.'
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

export const PRACTICAL_ASSESSMENTS_EXTENDED: AssessmentProfile[] = [
  // 1. Smartphone & Device Diagnostics
  {
    skillId: 'mobile_repair',
    skillName: 'Smartphone & Device Diagnostics',
    category: 'Practical',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Poking metal safety pins or paperclips deep inside a USB-C port while plugged in, shorting power pins.',
        guidance: 'Power OFF completely and clean lint gently with non-conductive wooden/plastic flat picks.'
      },
      {
        mistake: 'Trying to puncture or pry a swollen puffy lithium battery using sharp metal blades.',
        guidance: 'Never bend or puncture swollen cells—disconnect gently, store outdoors in sand/fire-safe metal bin, and recycle responsibly.'
      }
    ],
    recommendedNextSkills: ['electronics', 'repair', 'client_handling'],
    recommendedProjects: ['USB Power Meter Charging Audit', 'Senior Smartphone Tune-Up Kit', 'Safe ESD Port Cleaning SOP'],
    practicalTask: {
      id: 'task_mobile_diag',
      skillId: 'mobile_repair',
      title: 'Document a Safe 8-Point Smartphone Diagnostic & Charging Triage Protocol',
      instructions: 'Write a safe non-invasive troubleshooting checklist separating faulty charging brick, damaged cable, packed USB-C port lint, swollen lithium cell red flags, and OS storage overload.',
      starterTemplate: `# Non-Invasive Phone Diagnostic Checklist
1. Visual Battery Safety: Lay phone flat on glass table—does back glass lift or rock? (Swollen Li-ion = STOP, do not press!)
2. USB Power Meter Test: Check known-good cable + PD brick wattage before assuming dead port.
3. Power-Off Safe Lint Sweep: Thin non-metallic pick brushing sideways (avoid central USB-C tongue).`,
      expectedOutput: 'Safety-first diagnostic checklist preventing short circuits and lithium thermal hazards.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'image', 'file'],
      rubric: buildPracticalRubric('mob', ['Root-Cause Fault Isolation', 'Non-Destructive Tool Use', 'Lithium & ESD Safety', 'Customer Care Report'])
    },
    questions: [
      q('q_mob_01', 'mobile_repair', 'Foundation', 'multiple_choice', 'Safe Port Maintenance', 'Why must you NEVER insert a steel sewing needle or pin into an active USB-C charging port to dig out pocket lint?', ['Metal tools can short live VCC/ground pins or permanently snap delicate internal solder traces', 'Lint catches fire on wood', 'Plastic picks carry high voltage', 'Ports are glued shut'], 'Metal tools can short live VCC/ground pins or permanently snap delicate internal solder traces', 'Always power off and sweep laterally with soft non-conductive plastic or bamboo picks.'),
      q('q_mob_02', 'mobile_repair', 'Developing', 'scenario', 'Swollen Battery Red Flag', 'A customer brings a phone whose rear cover is pushed open by 3mm and smells faintly sweet/chemical.', 'What is the safest immediate action?', ['Stop prying immediately, do NOT charge it, move to an open fire-safe tray, and advise authorized battery replacement', 'Tape the cover shut hard and fast-charge at 65W', 'Poke it with a pin to let the air out', 'Run gaming benchmarks to discharge it'], 'Stop prying immediately, do NOT charge it, move to an open fire-safe tray, and advise authorized battery replacement', 'Puncturing or charging puffy lithium pouch cells risks rapid thermal runaway and fire.'),
      q('q_mob_03', 'mobile_repair', 'Intermediate', 'true_false', 'Charging Bottle-Neck Testing', 'Plugging a simple inline USB-C Wattage Meter between wall charger and phone rapidly isolates whether slow charging is caused by a weak cable, dead adapter, or phone port.', ['True', 'False'], 'True', 'Observing 5V 0.4A vs 9V 2A instantly distinguishes cable degradation from phone circuitry faults.'),
      q('q_mob_04', 'mobile_repair', 'Strong', 'multi_select', 'OS Tune-Up Diagnostics', 'A senior resident complains their 4-year-old Android freezes constantly and has "Storage Full". Which steps safely restore speed without deleting personal photos? (Select all that apply)', ['Clearing bloated WhatsApp Video duplicates & app caches after owner confirmation', 'Removing fake "RAM Booster / Cleaner" adware apps', 'Backing up camera folder cleanly to verified Google Photos/Drive first', 'Formatting factory reset without checking WhatsApp backup status'], ['Clearing bloated WhatsApp Video duplicates & app caches after owner confirmation', 'Removing fake "RAM Booster / Cleaner" adware apps', 'Backing up camera folder cleanly to verified Google Photos/Drive first'], 'Always secure explicit consent and verified backup before deleting or resetting any client device.'),
      q('q_mob_05', 'mobile_repair', 'Advanced', 'ordering', 'Systematic No-Charge Triage', 'Order the diagnostic progression from lowest risk/cost to deepest service when a phone shows "Not Charging":', ['Test the phone with a verified high-wattage charger & USB cable + wattage meter', 'Inspect charging port under flashlight & clean dust with soft non-metallic pick', 'Check Moisture/Overheat sensor notifications or safe reboot', 'Refer for internal board/sub-board replacement only if clean hardware signals pass'], [0, 1, 2, 3], 'Checking external accessories and lint resolves ~70% of cases without opening glued casings.')
    ]
  },

  // 2. Solar Energy & Panel Maintenance
  {
    skillId: 'solar_maintenance',
    skillName: 'Solar Energy & Panel Maintenance',
    category: 'Practical',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Spraying cold borewell water onto red-hot 55°C rooftop glass panels at 1:00 PM, causing thermal glass micro-cracks and chalk scaling.',
        guidance: 'Clean exclusively in early morning (before 8:30 AM) or late evening using filtered low-TDS water.'
      },
      {
        mistake: 'Walking on solar tempered glass or using abrasive detergent soap that strips anti-reflective coatings.',
        guidance: 'Stand firmly on roof walkways—never step on panels—and use mild purified water with soft rubber squeegees.'
      }
    ],
    recommendedNextSkills: ['solar_electrical', 'electrical_work', 'agritech_sensors'],
    recommendedProjects: ['3kW Rooftop Split-Panel Dust ROI Test', 'Inverter Error Code Pocket Guide', 'Safe Early-Morning Wash Checklist'],
    practicalTask: {
      id: 'task_solar_maint_sop',
      skillId: 'solar_maintenance',
      title: 'Design a Rooftop Solar Preventative Care & Output Recovery Protocol',
      instructions: 'Draft a complete homeowner service sheet covering Morning Time Window, Hard-Water Scaling Prevention, Shade/Dropping Hot-Spot Check, DC Isolator Safety, and Pre/Post kW Inverter Logging.',
      starterTemplate: `# Rooftop PV Preventative Maintenance Protocol
- Wash Window: 6:00 AM – 8:30 AM (glass < 30°C to avoid thermal shock)
- Water Quality: Low-TDS filtered/RO water + telescoping soft microfiber mop (NO harsh detergent)
- Electrical Check: Visual inspect MC4 connectors, rodent bite on DC conduits, clean inverter air vents
- ROI Log: Snapshot live inverter Wattage before wash vs post-wash under similar sunlight`,
      expectedOutput: 'Panel-safe, high-ROI preventative cleaning and electrical safety inspection workflow.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'image', 'file'],
      rubric: buildPracticalRubric('sol', ['Thermal & Glass Preservation', 'High-Voltage DC Safety', 'Output Loss Measurement', 'Customer Inspection Log'])
    },
    questions: [
      q('q_sol_01', 'solar_maintenance', 'Foundation', 'multiple_choice', 'Thermal Shock Prevention', 'Why must rooftop PV solar arrays NEVER be washed with cold tap water under scorching midday sun?', ['Rapid temperature shock can crack tempered solar glass and bake hard-water mineral scale onto cells', 'Solar panels only accept saltwater', 'Panels turn off permanently at noon', 'Glass melts below 40°C'], 'Rapid temperature shock can crack tempered solar glass and bake hard-water mineral scale onto cells', 'Early-morning cleaning when panels are cool preserves glass integrity and prevents calcium film.'),
      q('q_sol_02', 'solar_maintenance', 'Developing', 'scenario', 'Partial Shading Drop', 'A single tall neem tree branch casts a shadow over just 2 panels of a 10-panel series rooftop string.', 'What happens to total string power if the array lacks micro-inverters?', ['Total string output can drop sharply (even 30–60%) and create risky bypass-diode hotspots', 'Only those 2 cells lose output smoothly while others double', 'The inverter boosts voltage to compensate 100%', 'Water runs out of the panels'], 'Total string output can drop sharply (even 30–60%) and create risky bypass-diode hotspots', 'Even narrow bird-dropping patches or corner shadows severely throttle entire series-wired strings.'),
      q('q_sol_03', 'solar_maintenance', 'Intermediate', 'true_false', 'Physical Stepping Hazard', 'Technicians can walk across framed solar glass panels safely as long as they wear soft rubber sneakers.', ['True', 'False'], 'False', 'Human body weight creates invisible silicon wafer micro-cracks even when top glass does not visibly shatter.'),
      q('q_sol_04', 'solar_maintenance', 'Strong', 'multi_select', 'Safe Maintenance Tooling', 'Which items belong in an eco-safe residential solar care kit? (Select all that apply)', ['Telescopic soft sponge & silicon squeegee pole', 'Filtered/low-TDS water supply', 'Roof edge fall-safety awareness & insulated non-slip footwear', 'Wire steel scour pads + strong acid cleaner'], ['Telescopic soft sponge & silicon squeegee pole', 'Filtered/low-TDS water supply', 'Roof edge fall-safety awareness & insulated non-slip footwear'], 'Metal pads and strong chemicals ruin panel anti-reflective glaze permanently.'),
      q('q_sol_05', 'solar_maintenance', 'Advanced', 'ordering', 'Diagnostic Care Flow', 'Order the standard customer rooftop service visit:', ['Check inverter error log, earthing visual check, and record pre-wash morning kW reading', 'Inspect roof edge hazards, DC conduits for loose MC4 joints, and cool panel temp', 'Pre-rinse grit gently, sponge top-to-bottom without abrasion, squeegee mineral-free rinse', 'Verify dry inverter vent clearance, log improved output reading, share before/after photos'], [0, 1, 2, 3], 'Rinsing loose dust grit first prevents scratching glass like sandpaper.')
    ]
  },

  // 3. Cottage Baking & Pastry Arts
  {
    skillId: 'baking_culinary',
    skillName: 'Cottage Baking & Pastry Arts',
    category: 'Practical',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Measuring flour by Scooping Volume Cups instead of a ₹300 Digital Gram Scale, producing dense dry biscuits.',
        guidance: 'Weigh every ingredient in grams and track exact Baker\'s Percentages.'
      },
      {
        mistake: 'Packing warm fresh-baked cookies straight into sealed zip pouches, causing soggy condensation and rapid mold.',
        guidance: 'Cool baked goods completely to room temperature on wire racks before heat-sealing pouches.'
      }
    ],
    recommendedNextSkills: ['food_processing', 'pricing', 'canva_brand_design'],
    recommendedProjects: ['100g Scaled Ragi-Jaggery Cookie Batch', 'FSSAI Basic Packaging Label Draft', 'Zero-Waste Bakery COGS Cost Sheet'],
    practicalTask: {
      id: 'task_bake_costing',
      skillId: 'baking_culinary',
      title: 'Formulate a Scaled Gram-Weight Recipe, Packaging Plan & Batch Unit Cost',
      instructions: 'Specify exact gram weights, oven preheat/bake schedule, cooling shelf-life rule, and unit cost + selling price (INR) for 10 pouches (200g each) of millet cookies or banana muffins.',
      starterTemplate: `# Batch Spec: Ragi-Jaggery Crisp Cookies (Yield: 10 pouches × 200g = 2,000g)
- Gram Ingredients: 700g Whole-Wheat + 450g Ragi Flour + 450g Powdered Jaggery + 500g Cultured Butter + Spices (Total ~₹520)
- Utilities & Packaging: 10 Kraft Heat-Seal Pouches + Labels + LPG/Electric OTG (~₹160) -> Total Batch COGS: ₹680 (₹68/pack)
- Quality Control: Wire-rack cool 45 min until snap crisp -> heat seal -> FSSAI Basic Reg # printed on back`,
      expectedOutput: 'Standardized gram recipe guaranteeing repeatable crisp quality and >55% gross margin.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 20,
      demonstrationOptions: ['text', 'image', 'file'],
      rubric: buildPracticalRubric('bak', ['Gram Precision & Formulation', 'Cooling & Shelf-Life Hygiene', 'FSSAI Labeling & Safety', 'Batch COGS Margin Math'])
    },
    questions: [
      q('q_bak_01', 'baking_culinary', 'Foundation', 'multiple_choice', 'Consistency Discipline', 'Why do commercial and cottage bakers insist on measuring dry flour, sugar, and butter in grams rather than "cups"?', ['Compactness varies hugely in scoops—a digital gram scale guarantees identical batch texture and unit costing every time', 'Scales bake food faster', 'Cups absorb butter', 'Grams only matter for frosting'], 'Compactness varies hugely in scoops—a digital gram scale guarantees identical batch texture and unit costing every time', 'One packed cup of flour can weigh 30% more than a sifted cup, spoiling both texture and profit margins.'),
      q('q_bak_02', 'baking_culinary', 'Developing', 'scenario', 'Soggy Sealed Pouches', 'A student seals warm freshly baked ragi cookies right out of the oven into airtight pouches; two days later customers report chewy softness and mold spots.', 'What critical post-bake step was skipped?', ['Allowing cookies to cool completely on wire cooling racks until steam stops escaping before sealing', 'Adding double water to dough', 'Opening oven door every 2 minutes', 'Putting pouches in direct noon sunlight'], 'Allowing cookies to cool completely on wire cooling racks until steam stops escaping before sealing', 'Trapped residual steam condenses inside sealed pouches, destroying crispness and feeding mold.'),
      q('q_bak_03', 'baking_culinary', 'Intermediate', 'true_false', 'Oven Temperature Truth', 'Using a ₹400 hanging metal oven thermometer inside a home OTG prevents burnt edges caused by inaccurate external oven dial markings.', ['True', 'False'], 'True', 'Home oven dials frequently drift by 15–25°C; an internal thermometer secures consistent bakes.'),
      q('q_bak_04', 'baking_culinary', 'Strong', 'multi_select', 'Indian Micro-Bakery Compliance', 'Before selling sealed snacks in school societies or WhatsApp groups, which compliance & allergen basics protect customers and founders? (Select all that apply)', ['Applying for a ₹100/year FSSAI Basic Registration', 'Listing clear ingredients, nut/dairy/gluten allergen callouts, and Pack Date / Best Before', 'Enforcing spotless hairnets, clean stainless prep mats, and clean handwashing', 'Hiding expiry dates to look fresh forever'], ['Applying for a ₹100/year FSSAI Basic Registration', 'Listing clear ingredients, nut/dairy/gluten allergen callouts, and Pack Date / Best Before', 'Enforcing spotless hairnets, clean stainless prep mats, and clean handwashing'], 'Transparent ingredients and clean FSSAI Basic Registration unlock society markets and parental trust.'),
      q('q_bak_05', 'baking_culinary', 'Advanced', 'ordering', 'Pre-Order Drop Sequence', 'Order the zero-waste weekend cottage-bakery operating loop:', ['Open WhatsApp pre-order form Mon–Thu capturing exact pouch counts + UPI advance', 'Weigh raw ingredients in grams matching exact confirmed order sheet', 'Bake cooled trays, perform wire-rack cool test, seal kraft pouches, and stamp best-before date', 'Deliver warm fresh batches Saturday evening and request brief taste review'], [0, 1, 2, 3], 'Baking strictly to pre-orders eliminates spoiled leftover inventory completely.')
    ]
  },

  // 4. Apparel Alteration & Textile Upcycling
  {
    skillId: 'sewing_textile_upcycling',
    skillName: 'Apparel Alteration & Textile Upcycling',
    category: 'Practical',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Stitching heavy reclaimed denim with thin size-11 cotton needles, snapping needles near thick pocket seams.',
        guidance: 'Switch to Heavy Denim / Jeans needles (#16/100) and hammer/flatten thick seam intersections gently.'
      },
      {
        mistake: 'Skipping seam pre-washing on donated old textiles, causing uneven shrinkage after the buyer\'s first wash.',
        guidance: 'Pre-wash and steam-press salvaged garments cleanly before pinning patterns.'
      }
    ],
    recommendedNextSkills: ['tailoring', 'e_commerce_operations', 'canva_brand_design'],
    recommendedProjects: ['Double-Stitched Denim Laptop Tote', '24-Hour Uniform Hemming Guide', 'Zero-Scrap Patchwork Pattern Sheet'],
    practicalTask: {
      id: 'task_upcycle_pattern',
      skillId: 'sewing_textile_upcycling',
      title: 'Engineer a Zero-Waste Pattern Spec for an Upcycled Denim Book Tote',
      instructions: 'Create a cutting + reinforcement blueprint showing how to turn 1 pair of adult outgrown jeans into a heavy-duty 5kg school book tote: pre-wash check, needle/thread spec, box-X handle stress stitches, and scrap pocket reuse.',
      starterTemplate: `# Zero-Waste Pattern: Salvaged Denim Tote (Load Rated: 5kg Books)
- Prep: Pre-wash salvaged denim at 40°C, press flat, trim lower trouser legs symmetrically.
- Hardware: Size 16 Denim Needle + Strong Bonded Polyester Thread (stitch length 3.2mm)
- Handle Stress Zones: Fold straps twice (4-ply) and secure with Box-X stitch on reinforced backing patch
- Zero Scrap: Salvage back pockets cleanly for inner phone/pen organizers!`,
      expectedOutput: 'Load-tested upcycling blueprint utilizing full garment anatomy with strong stress seams.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'image', 'file'],
      rubric: buildPracticalRubric('upcy', ['Zero-Waste Pattern Layout', 'Needle & Thread Spec', 'Stress Seam Reinforcement', 'Pre-Wash & Finish Neatness'])
    },
    questions: [
      q('q_upcy_01', 'sewing_textile_upcycling', 'Foundation', 'multiple_choice', 'Heavy Textile Tooling', 'Which sewing needle size prevents bending and snapped tips when stitching through multi-layer salvaged jeans denim?', ['Size 16 / 100 Heavy Denim/Jeans needle', 'Size 9/65 ultrafine silk needle', 'Curved upholstery hand pin only', 'Unthreaded embroidery hook'], 'Size 16 / 100 Heavy Denim/Jeans needle', 'Thicker sharp denim shafts punch cleanly through dense twill seams without flexing.'),
      q('q_upcy_02', 'sewing_textile_upcycling', 'Developing', 'scenario', 'Torn Tote Handles', 'Three buyers report that canvas book-bag straps ripped loose within a week of carrying school textbooks.', 'What structural seam upgrade prevents strap tear-out permanently?', ['Reinforce strap roots with a square-and-X ("Box-X") stitch through a double-folded inner facing strip', 'Glue straps only with hot glue', 'Use thinner decorative embroidery cotton', 'Shorten the bag body'], 'Reinforce strap roots with a square-and-X ("Box-X") stitch through a double-folded inner facing strip', 'Box-X stitching distributes vertical pull load across multiple anchor lines.'),
      q('q_upcy_03', 'sewing_textile_upcycling', 'Intermediate', 'true_false', 'Grainline Direction', 'Cutting main bag panels aligned along the sturdy lengthways warp grain prevents finished totes from stretching lopsided under heavy loads.', ['True', 'False'], 'True', 'Lengthways grain resists stretch far better than diagonal bias cuts.'),
      q('q_upcy_04', 'sewing_textile_upcycling', 'Strong', 'multi_select', 'Circular Craft Quality Habits', 'Which practices transform scrap garments from messy DIY crafts into high-value boutique goods? (Select all that apply)', ['Pre-washing & ironing reclaimed fabric before pattern cutting', 'Finishing raw interior seams with zigzag/overlock or French seams so threads don\'t fray', 'Standardizing sizes and care wash tags cleanly', 'Leaving rusty metal rivets right along sewing needle paths'], ['Pre-washing & ironing reclaimed fabric before pattern cutting', 'Finishing raw interior seams with zigzag/overlock or French seams so threads don\'t fray', 'Standardizing sizes and care wash tags cleanly'], 'Clean interior seam finishes and care labels command fair retail prices.'),
      q('q_upcy_05', 'sewing_textile_upcycling', 'Advanced', 'ordering', 'Upcycling Workshop Flow', 'Order the streamlined batch workflow for producing 10 uniform denim pencil pouches:', ['Inspect, sanitize, wash, and steam-press salvaged denim offcuts', 'Lay nested cardboard templates tight to maximize yield per leg piece', 'Assemble zippers in assembly-line chains before top-stitching seams', 'Trim loose threads, stress-test zipper glide 5x, and attach eco care hangtags'], [0, 1, 2, 3], 'Assembly-line chaining cuts sewing time per unit by 40%.')
    ]
  },

  // 5. Two-Wheeler & EV Basic Maintenance
  {
    skillId: 'vehicle_maintenance',
    skillName: 'Two-Wheeler & EV Basic Maintenance',
    category: 'Practical',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Setting bicycle or scooter tire PSI blindly by hand squeeze instead of the cold PSI rating printed on the tire sidewall.',
        guidance: 'Measure cold tires with an accurate pressure gauge matching manufacturer PSI specs.'
      },
      {
        mistake: 'Washing EV e-scooter hub motors or battery bays directly with high-pressure water hoses.',
        guidance: 'Shut off MCB/ignition, wipe battery compartments with damp microfiber only, and keep vents bone dry.'
      }
    ],
    recommendedNextSkills: ['repair', 'electrical_work', 'solar_maintenance'],
    recommendedProjects: ['Weekend Society E-Cycle Safety Clinic', 'Scooter Pre-Monsoon Tread & Brake Log', 'EV Battery Charging Care Card'],
    practicalTask: {
      id: 'task_veh_tuneup',
      skillId: 'vehicle_maintenance',
      title: 'Build a 12-Point Bicycle & Light EV-Scooter Safety Inspection Scorecard',
      instructions: 'Draft a non-warranty preventative care scorecard for families: Cold Tire PSI check, Brake Lever Free-Play & Pad Wear, Dry Chain Lubrication vs Grease buildup, Horn/Headlight illumination, and E-Scooter Charging Port Safety.',
      starterTemplate: `# Society Cycle & EV Preventative Scorecard
1. Tires: Measure cold PSI vs sidewall rating + inspect cracks/nails (min tread >1.6mm)
2. Brakes: Front/rear cable tension clean (no squeak or sponge pull to grip)
3. Drivetrain: Degrease black grit, dry-wipe chain, apply drop-per-link dry PTFE lube (wipe excess)
4. EV Safety: Never pressure-wash controller box; unplug charger after 100% rather than 14-hr overnight soak`,
      expectedOutput: 'Safe, actionable society bike/scooter clinic checklist avoiding high-voltage tamper hazards.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'image', 'file'],
      rubric: buildPracticalRubric('veh', ['Tire & Brake Safety Spec', 'Chain Hygiene Logic', 'EV Moisture & Battery Care', 'Owner Scorecard Clarity'])
    },
    questions: [
      q('q_veh_01', 'vehicle_maintenance', 'Foundation', 'multiple_choice', 'Tire Pressure Physics', 'Measuring and maintaining proper cold tire PSI directly improves which three two-wheeler outcomes?', ['Safety grip, battery/fuel efficiency range, and even tire rubber lifespan', 'Engine paint gloss', 'Horn loudness', 'Seat stitch color'], 'Safety grip, battery/fuel efficiency range, and even tire rubber lifespan', 'Underinflated tires increase rolling drag (draining EV batteries fast) and cause dangerous sidewall flex.'),
      q('q_veh_02', 'vehicle_maintenance', 'Developing', 'scenario', 'Gritty Over-Oiled Chain', 'A student pours heavy motor oil generously over a dirty dusty bicycle chain without cleaning first.', 'What happens over the next 3 days of riding?', ['Oil glues street dust into a dark grinding paste that wears sprockets out twice as fast', 'Chain turns self-cleaning stainless steel', 'Brakes turn hydraulic', 'Tires inflate automatically'], 'Oil glues street dust into a dark grinding paste that wears sprockets out twice as fast', 'Degrease grit first, lubricate inside roller pins thinly, then wipe exterior plates clean dry.'),
      q('q_veh_03', 'vehicle_maintenance', 'Intermediate', 'true_false', 'EV Battery Washing Hazard', 'Aiming high-pressure car-wash jet sprayers directly under electric scooter battery seals and hub bearings can force water past rubber gaskets and corrode controllers.', ['True', 'False'], 'True', 'Use gentle bucket wipe-downs and keep electrical connectors protected from high-pressure jets.'),
      q('q_veh_04', 'vehicle_maintenance', 'Strong', 'multi_select', 'Pre-Monsoon Safety Priorities', 'Before monsoon rains arrive in India, which two-wheeler checks prevent skidding and breakdowns? (Select all that apply)', ['Measuring tire tread grooves (replacing slick worn treads immediately)', 'Testing front & rear brake engagement smoothness plus tail/brake light bulbs', 'Checking battery terminal tightness & clean waterproof charger port rubber caps', 'Deflating rear tire to 10 PSI permanently'], ['Measuring tire tread grooves (replacing slick worn treads immediately)', 'Testing front & rear brake engagement smoothness plus tail/brake light bulbs', 'Checking battery terminal tightness & clean waterproof charger port rubber caps'], 'Wet roads demand healthy tread channels, responsive brakes, and visible lighting.'),
      q('q_veh_05', 'vehicle_maintenance', 'Advanced', 'ordering', 'Preventative Clinic Intake Flow', 'Order the safe intake flow for a society weekend cycle/EV checkup stall:', ['Obtain parent/owner sign-off clarifying preventative tuning scope (no high-voltage EV pack opening)', 'Measure cold tire PSI, tread wear, and brake lever travel before lifting tools', 'Degrease & lube drivetrain cleanly, tighten loose bolts with proper hex/torque wrench', 'Test-roll slowly checking brake stop response and give 1-page maintenance scorecard'], [0, 1, 2, 3], 'Clear scope and slow braking verification protect riders before handing keys back.')
    ]
  },

  // 6. Indoor Mushroom & Spore Cultivation
  {
    skillId: 'mushroom_cultivation',
    skillName: 'Indoor Mushroom & Spore Cultivation',
    category: 'Practical',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Under-pasteurizing wheat/paddy straw so aggressive green Trichoderma mold colonizes bags within 5 days.',
        guidance: 'Pasteurize clean dry straw thoroughly (~70–80°C steam/hot soak) and sanitize hands/bags with 70% alcohol.'
      },
      {
        mistake: 'Sealing fruiting bags airtight with zero fresh-air exchange during pinhead stage, creating skinny mutated stems.',
        guidance: 'Keep dark clean CO2 during spawn run, then switch to 80–85% humidity + clean fresh air + indirect light at pinning.'
      }
    ],
    recommendedNextSkills: ['agriculture', 'food_processing', 'pricing'],
    recommendedProjects: ['5-Bag Oyster Mushroom Spawn Trial', 'Clean Substrate Pasteurization Log', 'Weekly Grow-Room Humidity Chart'],
    practicalTask: {
      id: 'task_mush_sop',
      skillId: 'mushroom_cultivation',
      title: 'Design a Clean Indoor Oyster Mushroom Cultivation & Contamination Protocol',
      instructions: 'Outline the 4-stage indoor setup for 10 PP oyster bags: substrate hydration/pasteurization, sterile spawning rate (3–5%), dark 14-day incubation temperature/cleanliness, and high-humidity fresh-air fruiting schedule.',
      starterTemplate: `# Small-Room Oyster Mushroom SOP (10 Bags × 2kg Wet Straw)
- Substrate Prep: Chopped dry paddy/wheat straw soaked + hot-water pasteurized (75°C for 60 min) -> drain to "squeeze test" (zero dripping drops!)
- Spawning Hygiene: Wipe table & gloves with 70% isopropyl; layer grain spawn evenly at 3–4% wet weight
- Phase Shift: Dark clean room Days 1–14 (24–28°C) -> Open cuts & mist walls 80–85% RH with indirect light & cross-breeze Days 15–28`,
      expectedOutput: 'Contamination-resistant cultivation workflow separating incubation and pinning environments cleanly.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'image', 'file'],
      rubric: buildPracticalRubric('mush', ['Pasteurization & Moisture Control', 'Aseptic Spawning Hygiene', 'Humidity & Fresh Air Shift', 'Harvest & Fresh Pack Handling'])
    },
    questions: [
      q('q_mush_01', 'mushroom_cultivation', 'Foundation', 'multiple_choice', 'Field-Capacity Moisture Test', 'How do growers confirm pasteurized wet straw has the right moisture level before packing spawn bags?', ['The tight fist-squeeze test: moist damp feel with only 1–2 drops oozing out—never pouring water', 'Dripping steady stream of water', 'Bone-dry crackling straw', 'Soaking inside sealed vinegar'], 'The tight fist-squeeze test: moist damp feel with only 1–2 drops oozing out—never pouring water', 'Overly wet bags pool stagnant water at the bottom, encouraging sour bacterial rot.'),
      q('q_mush_02', 'mushroom_cultivation', 'Developing', 'scenario', 'Green Mold Quarantine', 'One out of 12 incubating white mycelium bags develops a bright fuzzy green patch near its top tie.', 'What immediate grow-room action protects the remaining 11 healthy bags?', ['Seal the contaminated bag WITHOUT opening indoors, move it completely out of the room to compost away from airflow', 'Open the bag indoors to scrape off green spores', 'Turn a high-speed fan onto it', 'Spray sugar water onto the green spot'], 'Seal the contaminated bag WITHOUT opening indoors, move it completely out of the room to compost away from airflow', 'Opening Trichoderma indoors releases millions of microscopic green spores across every healthy shelf.'),
      q('q_mush_03', 'mushroom_cultivation', 'Intermediate', 'true_false', 'CO2 vs Fresh Air Stages', 'Oyster mycelium prefers slightly higher warmth and closed pinhole vents during colonization, then needs fresh oxygen exchange + cool misting once pins appear.', ['True', 'False'], 'True', 'Fresh air triggers healthy broad umbrella caps rather than long stunted trumpets.'),
      q('q_mush_04', 'mushroom_cultivation', 'Strong', 'multi_select', 'Contamination Prevention Hygiene', 'Which simple precautions keep novice mushroom beds clean on a student budget? (Select all that apply)', ['Sourcing fresh, certified lab oyster grain spawn instead of wild spores', 'Wiping work surfaces, blades, and hands with 70% rubbing alcohol before bagging', 'Keeping pet animals and muddy shoes completely outside the grow corner', 'Reusing raw contaminated straw straight from sick bags without sterilization'], ['Sourcing fresh, certified lab oyster grain spawn instead of wild spores', 'Wiping work surfaces, blades, and hands with 70% rubbing alcohol before bagging', 'Keeping pet animals and muddy shoes completely outside the grow corner'], 'Clean spawn + strict room exclusion prevent 90% of common crop losses.'),
      q('q_mush_05', 'mushroom_cultivation', 'Advanced', 'ordering', 'Cycle From Straw to Kitchen Box', 'Order the oyster mushroom production cycle:', ['Chop, hydrate, pasteurize, and drain clean straw to field capacity', 'Aseptically layer 3–4% grain spawn into punctured clean PP bags', 'Incubate in clean shaded space ~14–18 days until solid white mycelium mat forms', 'Slit small holes, maintain 80–85% mist humidity + cross ventilation, and harvest clusters before spore drop'], [0, 1, 2, 3], 'Harvesting right before cap margins curl flat maximizes tenderness and shelf life.')
    ]
  },

  // 7. Resin Art & Terrazzo Crafting
  {
    skillId: 'terrazzo_resin_craft',
    skillName: 'Resin Art & Terrazzo Crafting',
    category: 'Practical',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Pouring two-part epoxy indoors without nitrile gloves, safety ventilation, or a digital scale—causing uncured sticky hazards.',
        guidance: 'Measure resin/hardener strictly per manufacturer weight/volume ratio in a cross-ventilated room wearing nitrile gloves.'
      },
      {
        mistake: 'Using unsafe toxic epoxy for high-heat coffee mug surfaces vs eco-friendly Jesmonite/mineral terrazzo gypsum.',
        guidance: 'Prefer non-toxic water-based eco-terrazzo mineral cement/Jesmonite for school craft fairs and dry coasters.'
      }
    ],
    recommendedNextSkills: ['canva_brand_design', 'photography', 'e_commerce_operations'],
    recommendedProjects: ['Water-Based Terrazzo Coaster Trio', 'Color-Chip Terrazzo Craft BOM', 'Wet-Sanding Polishing SOP'],
    practicalTask: {
      id: 'task_craft_terrazzo_sop',
      skillId: 'terrazzo_resin_craft',
      title: 'Specify an Eco-Mineral Terrazzo Coaster Batch & Workshop Safety Plan',
      instructions: 'Compare water-based mineral terrazzo vs epoxy resin for student workshops, detail the chip casting + mixing ratios, wet-sanding grit progression (120 -> 240 -> 400), cork backing, and PPE ventilation checklist.',
      starterTemplate: `# Studio Craft Spec: Zero-VOC Mineral Terrazzo Coasters (Batch of 6)
- Material: Water-based Mineral Casting Gypsum/White Cement + Pigment Chips (Zero resin fumes!)
- Ratios: Pre-cast colorful thin chips -> break cleanly -> fold into base mix (2.5:1 powder:liquid by weight)
- Finish: Demold cleanly after 60 min -> Wet-sand 120 -> 240 -> 400 grit with respirator mask against dust -> Natural carnauba wax/waterproofer + cork base`,
      expectedOutput: 'VOC-safe craft formulation with clean progressive wet-sanding and buyer care guidelines.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'image', 'file'],
      rubric: buildPracticalRubric('trc', ['Ratio & Bubble Control', 'Grit Sanding Finishing', 'PPE & VOC Safety Rules', 'Gift Packaging Quality'])
    },
    questions: [
      q('q_trc_01', 'terrazzo_resin_craft', 'Foundation', 'multiple_choice', 'Material Ratio Accuracy', 'Why does two-part casting epoxy resin remain permanently sticky and unsafe if eyeballed casually in cups instead of strictly measured?', ['Cross-linking polymer chemistry requires the exact stoichiometric ratio specified by the bottle (by weight OR volume)', 'Hardener evaporates immediately in air', 'Pigment blocks curing automatically', 'Mixing slower makes parts disappear'], 'Cross-linking polymer chemistry requires the exact stoichiometric ratio specified by the bottle (by weight OR volume)', 'Uncured sticky epoxy contains reactive amines that irritate skin—always weigh or measure to the gram.'),
      q('q_trc_02', 'terrazzo_resin_craft', 'Developing', 'scenario', 'Classroom Workshop Material Choice', 'A teacher asks you to lead a 40-student hobby craft stall inside an indoor air-conditioned classroom.', 'Which casting base is much safer for indoor student craft tables than fumes-heavy liquid epoxy?', ['Water-based acrylic gypsum / eco-mineral terrazzo casting powder (paired with dust protection during wet sanding)', 'Industrial solvent polyurethane', 'Lead solder trays', 'Unventilated acetone resin'], 'Water-based acrylic gypsum / eco-mineral terrazzo casting powder (paired with dust protection during wet sanding)', 'Mineral casting powders clean up in water with near-zero volatile fumes and cure in ~45 minutes.'),
      q('q_trc_03', 'terrazzo_resin_craft', 'Intermediate', 'true_false', 'Wet Sanding Hygiene', 'Wet-sanding cured terrazzo trays with water and progressive grits (120 -> 240 -> 400) prevents airborne silica/gypsum dust clouds while exposing vibrant terrazzo chips smoothly.', ['True', 'False'], 'True', 'Water traps fine sanding dust safely and keeps abrasive paper from clogging.'),
      q('q_trc_04', 'terrazzo_resin_craft', 'Strong', 'multi_select', 'Craft PPE & Studio Safety', 'Which safety practices protect resin and terrazzo makers? (Select all that apply)', ['Wearing nitrile gloves (not thin vinyl) when mixing epoxy resin', 'Wet sanding / wearing a dust mask whenever polishing dry cured mineral/resin edges', 'Ensuring strong cross-ventilation away from kitchen eating plates', 'Using kitchen dining spoons to stir curing resin then putting them back in cooking drawers'], ['Wearing nitrile gloves (not thin vinyl) when mixing epoxy resin', 'Wet sanding / wearing a dust mask whenever polishing dry cured mineral/resin edges', 'Ensuring strong cross-ventilation away from kitchen eating plates'], 'Dedicated craft-only disposable/silicone tools prevent chemical contamination of food utensils.'),
      q('q_trc_05', 'terrazzo_resin_craft', 'Advanced', 'ordering', 'Terrazzo Tray Production Flow', 'Order the production cycle from pre-tinted aggregate to retail gift coaster set:', ['Cast thin colored sheets cleanly, cure fully, and crush into crisp speckled chips', 'Weigh base binder + liquid accurately, stir gently folding chips evenly, tap mold to release air bubbles', 'Demold gently once warm cure stabilizes and wet-sand 120->240->400 grit to reveal chips', 'Seal water-resistant matte coat, glue non-slip cork base pads, and attach care card'], [0, 1, 2, 3], 'Careful bubble tapping and cork base finishing lift craft pieces to boutique gift quality.')
    ]
  }
];
