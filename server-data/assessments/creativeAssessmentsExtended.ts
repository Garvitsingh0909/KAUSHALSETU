/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * KAUSHAL SETU — EXTENDED CREATIVE ASSESSMENT QUESTION BANKS & RUBRICS
 * Covers remaining 8 Creative skills:
 * reels_video_editing, canva_brand_design, podcast_audio_production, ui_ux_wireframing,
 * animation_motion_graphics, audio_podcasting, interior_3d_spatial, copywriting_storytelling
 */

import type { AssessmentProfile, PracticalTask, QuestionItem } from '../../src/data/assessmentTypes.ts';

function buildCreativeRubric(
  prefix: string,
  criteria: [string, string, string, string]
): PracticalTask['rubric'] {
  return [
    {
      id: `${prefix}_c1`,
      name: criteria[0],
      maxPoints: 5,
      description: `Strong command of ${criteria[0].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Sharp creative hierarchy and unmistakable audience clarity.',
        3: 'Solid direction with minor visual/tonal inconsistency.',
        1: 'Cluttered or unclear creative focus.'
      }
    },
    {
      id: `${prefix}_c2`,
      name: criteria[1],
      maxPoints: 5,
      description: `Technical execution quality in ${criteria[1].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Clean export specs, balanced pacing/alignment, and polished details.',
        3: 'Acceptable production quality with slight rough edges.',
        1: 'Sloppy alignment, clipping, or broken formatting.'
      }
    },
    {
      id: `${prefix}_c3`,
      name: criteria[2],
      maxPoints: 5,
      description: `Commercial fit and usability under ${criteria[2].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Immediately usable by a paying neighborhood brand or creator.',
        3: 'Good concept requiring slight client tailoring.',
        1: 'Ignores client constraints or brand voice.'
      }
    },
    {
      id: `${prefix}_c4`,
      name: criteria[3],
      maxPoints: 5,
      description: `Reusable template hygiene and ${criteria[3].toLowerCase()}.`,
      levelDescriptors: {
        5: 'Organized layers/files with clear client usage notes.',
        3: 'Readable deliverables.',
        1: 'Messy uneditable handover.'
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

export const CREATIVE_ASSESSMENTS_EXTENDED: AssessmentProfile[] = [
  // 1. Short-Form Video & Reels Studio
  {
    skillId: 'reels_video_editing',
    skillName: 'Short-Form Video & Reels Studio',
    category: 'Creative',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Placing burned-in captions inside the bottom 20% or far-right zone covered by Instagram UI buttons.',
        guidance: 'Keep all kinetic text and logos cleanly inside the central safe-zone grid.'
      },
      {
        mistake: 'Opening a cafe or tutor reel with a slow 4-second fading logo instead of a visual action hook.',
        guidance: 'Deliver movement, sound texture, or a curiosity question inside the first 1.8 seconds.'
      }
    ],
    recommendedNextSkills: ['video_editing', 'social_media_marketing', 'copywriting_storytelling'],
    recommendedProjects: ['15-Second Neighborhood Cafe Hook Reel', 'Tutor Exam-Tip Captioned Short', '9:16 Safe-Zone Guide Template'],
    practicalTask: {
      id: 'task_reels_storyboard',
      skillId: 'reels_video_editing',
      title: 'Script & Pace a 22-Second High-Retention Reel for a Local Bakery or Tutor',
      instructions: 'Write a 4-beat timecoded shot list (0–2s Hook, 2–9s Value/Process, 9–17s Proof/Transform, 17–22s CTA) including on-screen safe-zone captions, sound cues, and B-roll framing.',
      starterTemplate: `# 22-Second Reel Blueprint: Neighborhood Ragi Cookie Drop
- 0.0–2.0s [HOOK]: Macro slow-mo snap of warm cookie + bold top-center caption: "Zero maida, baked at 7 AM!"
- 2.0–9.0s [PROOF]: 3 crisp 1.5s beat-cuts: weighing ragi, oven tray slide, heat-seal pack.
- 9.0–17.0s [SOCIAL]: Quick customer bite reaction + price overlay "₹180 / 200g".
- 17.0–22.0s [CTA]: Clean shop counter shot + "DM COOKIE to reserve Saturday tray".`,
      expectedOutput: 'Tightly paced shot list obeying vertical safe margins and beat-synced retention hooks.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'link', 'file'],
      rubric: buildCreativeRubric('rv', ['3-Second Hook Strength', 'Cut Pacing & Beat Sync', 'Safe-Zone Caption Placement', 'Clear Actionable CTA'])
    },
    questions: [
      q('q_rv_01', 'reels_video_editing', 'Foundation', 'multiple_choice', 'Vertical Format & UI Safe Zones', 'Which aspect ratio fills mobile Reels/Shorts screens natively without black bars?', ['9:16 (1080 × 1920 px)', '16:9 (1920 × 1080 px)', '4:3 standard TV', '21:9 ultrawide'], '9:16 (1080 × 1920 px)', 'Vertical 9:16 maximizes mobile screen real estate for Reels and YouTube Shorts.'),
      q('q_rv_02', 'reels_video_editing', 'Developing', 'scenario', 'Retention Drop Fix', 'Viewer retention analytics on a coaching reel drop from 100% to 22% before Second 3.', 'What opening edit almost always lifts first-3-second hold rate?', ['Cut the slow intro logo and open immediately on motion, close-up intrigue, or a bold readable problem hook', 'Lower export resolution to 480p', 'Turn volume to 0dB for 5 seconds', 'Add 12 hashtags in the title text'], 'Cut the slow intro logo and open immediately on motion, close-up intrigue, or a bold readable problem hook', 'Viewers scroll within 2 seconds if greeted by static brand splash cards.'),
      q('q_rv_03', 'reels_video_editing', 'Intermediate', 'true_false', 'Captions & Silent Watching', 'Clear high-contrast captions improve watch time significantly because many mobile viewers browse public spaces on mute.', ['True', 'False'], 'True', 'Readable subtitles unlock comprehension in sound-off commuter and classroom environments.'),
      q('q_rv_04', 'reels_video_editing', 'Strong', 'multi_select', 'Batch Production Habits', 'Which practices let a student film and edit 8 client reels in under 5 hours/month? (Select all that apply)', ['Shooting 25 short 3-second B-roll clips in one 90-minute on-site session', 'Saving a reusable project preset for brand colors and subtitle styles', 'Exporting at clean 1080p 30/60fps bitrate without redundant re-encodes', 'Filming each 15-second reel on 8 separate travel days across the city'], ['Shooting 25 short 3-second B-roll clips in one 90-minute on-site session', 'Saving a reusable project preset for brand colors and subtitle styles', 'Exporting at clean 1080p 30/60fps bitrate without redundant re-encodes'], 'Batch shooting + reusable style templates protect hourly earnings.'),
      q('q_rv_05', 'reels_video_editing', 'Advanced', 'ordering', 'Edit Assembly Sequence', 'Order the cleanest edit sequence in CapCut/VN:', ['Import & cull shaky footage on timeline (A-roll voice + B-roll)', 'Tighten story rhythm removing dead breaths and silences (J/L cuts)', 'Overlay B-roll, beat-synced transitions, and safe-zone captions', 'Balance voiceover vs music (-18dB bed), color-match, and export 1080×1920'], [0, 1, 2, 3], 'Editing story and pacing before decorative effects avoids redoing caption timing.')
    ]
  },

  // 2. Canva & Rapid Visual Branding
  {
    skillId: 'canva_brand_design',
    skillName: 'Canva & Rapid Visual Branding',
    category: 'Creative',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Using 5 decorative fonts and clashing neon gradients on one kirana menu or school flyer.',
        guidance: 'Limit every brand kit to max 2 fonts (Heading + Clean Body) and 2–3 high-contrast brand colors.'
      },
      {
        mistake: 'Exporting low-res 72dpi PNGs for physical counter standees or shop flex banners.',
        guidance: 'Export PDF Print with crop marks & bleed for physical printing, and sharp PNGs for WhatsApp/Instagram.'
      }
    ],
    recommendedNextSkills: ['graphic_design', 'social_media_marketing', 'copywriting_storytelling'],
    recommendedProjects: ['Kirana Festive Offer Editable Template Pack', 'Bakery Tabletop QR Standee (Print PDF)', 'School Club Brand Style Sheet'],
    practicalTask: {
      id: 'task_canva_kit',
      skillId: 'canva_brand_design',
      title: 'Specify a Reusable 6-Asset Canva Starter Brand Kit for a Local Shop',
      instructions: 'Define the brand color hex palette (with contrast rationale), 2 Google/Canva font pairings, 6 reusable template dimensions (WhatsApp card, IG Story, Print Flyer, QR Standee), and client reuse instructions.',
      starterTemplate: `# Shop Starter Kit: Lotus Tiffin & Snacks
- Palette: Warm Terracotta (#C2410C), Cream Paper (#FFFBEB), Charcoal Ink (#1C1917)
- Typography: Playfair Display (Menu Headings) + Inter (Prices & Ingredients)
- Exports: PNG (1080x1080 WhatsApp) + PDF Print w/ 3mm bleed (A5 counter card)`,
      expectedOutput: 'Cohesive, contrast-checked mini brand guideline that shopkeepers can update in minutes.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'image', 'link'],
      rubric: buildCreativeRubric('cb', ['Color Contrast & Accessibility', 'Font Pairing Restraint', 'Digital vs Print Export Spec', 'Owner Self-Edit Simplicity'])
    },
    questions: [
      q('q_cb_01', 'canva_brand_design', 'Foundation', 'multiple_choice', 'Typography Restraint', 'What is the maximum number of distinct font families generally recommended across a clean small-business flyer?', ['2 complementary fonts (1 Display/Heading + 1 clean Body font)', '5–6 expressive fonts to fill white space', 'A different font for every bullet line', 'Comic Sans plus 4 scripts'], '2 complementary fonts (1 Display/Heading + 1 clean Body font)', 'Restrained font pairing creates instant visual hierarchy and trustworthiness.'),
      q('q_cb_02', 'canva_brand_design', 'Developing', 'scenario', 'Print Shop Rejection', 'A local print vendor rejects a student\'s bakery menu card because text right on the paper edge gets sliced off during trimming.', 'Which Canva export setting prevents clipped edges?', ['Enable Margins + Print Bleed (3mm) and export as "PDF Print"', 'Export as compressed WhatsApp JPEG', 'Shrink the canvas to 200x200px', 'Change text to light yellow on white'], 'Enable Margins + Print Bleed (3mm) and export as "PDF Print"', 'Print bleed and safe inner margins absorb physical paper guillotine tolerances.'),
      q('q_cb_03', 'canva_brand_design', 'Intermediate', 'true_false', 'Template Handover', 'Locking background geometric shapes while leaving only product photo frames and price text unlocked allows shop owners to update Canva templates without breaking alignment.', ['True', 'False'], 'True', 'Thoughtful layer locking prevents accidental drags by non-designer clients.'),
      q('q_cb_04', 'canva_brand_design', 'Strong', 'multi_select', 'Visual Hierarchy Fixes', 'A festive shop poster looks cluttered and customers miss the ₹199 offer price. Which edits fix scanability immediately? (Select all that apply)', ['Increase whitespace margins around the headline and price block', 'Make the offer price & product hero 3x larger than the fine-print address', 'Align all text boxes cleanly to a consistent 2-column grid', 'Add 8 sparkling sticker badges around every corner'], ['Increase whitespace margins around the headline and price block', 'Make the offer price & product hero 3x larger than the fine-print address', 'Align all text boxes cleanly to a consistent 2-column grid'], 'Whitespace, clear focal scale, and grid alignment guide the viewer\'s eye straight to the offer.'),
      q('q_cb_05', 'canva_brand_design', 'Advanced', 'ordering', 'Brand Kit Delivery Flow', 'Order the workflow for delivering an editable retail brand kit:', ['Collect shop logo, product photos, and top 5 price offers', 'Lock 2-font + 3-color palette inside Canva Brand Kit with contrast check', 'Build matching IG post, WhatsApp flyer, and A5 QR counter standee', 'Hand over shareable "Use as template" link + 3-minute screen-recorded guide'], [0, 1, 2, 3], 'Clean template links let clients duplicate designs safely without editing your master file.')
    ]
  },

  // 3. Podcast & Audio Engineering
  {
    skillId: 'podcast_audio_production',
    skillName: 'Podcast & Audio Engineering',
    category: 'Creative',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Recording beneath a spinning ceiling fan in an empty tiled room, creating harsh metallic echo.',
        guidance: 'Turn off AC/fans for 20 minutes and place thick curtains, cushions, or wardrobe clothes behind/around the mic.'
      },
      {
        mistake: 'Publishing episodes way quieter or louder than Spotify/YouTube standards (-28 LUFS or clipped at 0dBFS).',
        guidance: 'Normalize spoken dialogue cleanly around -16 LUFS (stereo) / -14 LUFS with a -1.5 dB true-peak limiter.'
      }
    ],
    recommendedNextSkills: ['audio_podcasting', 'spoken_english_voice', 'reels_video_editing'],
    recommendedProjects: ['School Alumni Episode Master (-16 LUFS)', 'Room Echo Acoustic Blanket Booth Test', 'Intro-Bed Ducking Mixdown'],
    practicalTask: {
      id: 'task_podcast_chain',
      skillId: 'podcast_audio_production',
      title: 'Design a Home Acoustic Recording Setup & 5-Stage Audio Mastering Chain',
      instructions: 'Detail microphone placement (15cm off-axis + pop filter), room echo damping on a ₹0 budget, and the ordered FX chain in Audacity/Reaper (High-Pass Filter, Noise Profile, De-Esser/Compression, EQ, Loudness Normalization).',
      starterTemplate: `# Zero-Budget Podcast Acoustic & Mastering Chain
1. Room Prep: Fan OFF, open padded wardrobe facing mic, blanket wall behind speaker.
2. Mic Placement: 15cm away at 45° angle to stop P/B plosives.
3. Processing Order: 80Hz High-Pass -> Light Noise Reduction -> 3:1 Compressor -> Loudness Normalize (-16 LUFS, -1.5 dBTP).`,
      expectedOutput: 'Practical studio-clean vocal processing blueprint avoiding metallic over-denoising.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'audio_video', 'file'],
      rubric: buildCreativeRubric('pap', ['Acoustic Isolation Setup', 'Dynamic Range & Compression', 'Correct FX Order', 'Loudness Target (-16/-14 LUFS)'])
    },
    questions: [
      q('q_pap_01', 'podcast_audio_production', 'Foundation', 'multiple_choice', 'Plosive Prevention', 'How should a speaker angle a condenser or dynamic microphone to prevent harsh air bursts ("plosives") on P and B sounds?', ['12–18 cm away, angled ~45° slightly off-axis with a pop filter', 'Pressed touching lips pointing straight on', '2 meters away across the room', 'Facing away inside a metal bucket'], '12–18 cm away, angled ~45° slightly off-axis with a pop filter', 'Slight off-axis placement directs fast breath air past rather than directly into the capsule.'),
      q('q_pap_02', 'podcast_audio_production', 'Developing', 'scenario', 'Robotic Over-Denoising', 'After dragging Noise Reduction sliders to 100%, a teacher\'s recorded voice sounds underwater and metallic.', 'What caused the distortion and how do you fix it?', ['Capturing too strong a noise profile—apply mild 6–9 dB reduction paired with better quiet room recording instead', 'Increase treble by +18 dB', 'Convert stereo to MP3 64kbps', 'Raise volume until red meters hit +6dB'], 'Capturing too strong a noise profile—apply mild 6–9 dB reduction paired with better quiet room recording instead', 'Heavy spectral subtraction strips vocal overtones; physical room quietness beats aggressive plugins.'),
      q('q_pap_03', 'podcast_audio_production', 'Intermediate', 'true_false', 'High-Pass Filtering', 'Applying a gentle 80Hz High-Pass Filter removes low-frequency desk thumps and AC rumble without thinning out human voice clarity.', ['True', 'False'], 'True', 'Fundamental vocal warmth sits above ~85–100Hz, so cutting sub-80Hz cleans mud effortlessly.'),
      q('q_pap_04', 'podcast_audio_production', 'Strong', 'multi_select', 'Multi-Guest Editing Discipline', 'When mixing a 2-person interview recorded on separate tracks, which steps keep listening fatigue low? (Select all that apply)', ['Applying Loudness Normalization so neither speaker jumps abruptly louder', 'Muting or ducking Track B while Track A speaks cleanly in noisy rooms', 'Lowering background intro music under dialogue (-20 dB ducking)', 'Exporting raw uncompressed WAV archive alongside distribution MP3'], ['Applying Loudness Normalization so neither speaker jumps abruptly louder', 'Muting or ducking Track B while Track A speaks cleanly in noisy rooms', 'Lowering background intro music under dialogue (-20 dB ducking)', 'Exporting raw uncompressed WAV archive alongside distribution MP3'], 'Clean vocal leveling and music ducking elevate student recordings to broadcast polish.'),
      q('q_pap_05', 'podcast_audio_production', 'Advanced', 'ordering', 'Vocal Post-Production Order', 'Order the standard Audacity/DAW vocal cleanup sequence:', ['Record 5 seconds of silent room tone before dialogue begins', 'Trim awkward coughs/long pauses and apply 80Hz High-Pass filter', 'Apply light noise reduction + gentle 3:1 dynamic compression', 'Normalize loudness to -16 LUFS (podcast) with -1.5 dB true-peak ceiling'], [0, 1, 2, 3], 'Normalizing loudness after compression prevents background hiss from being boosted inconsistently.')
    ]
  },

  // 4. Figma Prototyping & UX Design
  {
    skillId: 'ui_ux_wireframing',
    skillName: 'Figma Prototyping & UX Design',
    category: 'Creative',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Picking button colors and shadows first before mapping out how a real user finishes the core task.',
        guidance: 'Validate low-fidelity grayscale flow boxes with 3 users before opening color palettes.'
      },
      {
        mistake: 'Designing mobile tap targets smaller than 44×44 px causing thumb mis-taps.',
        guidance: 'Maintain ≥44–48px touch areas and generous vertical spacing on mobile layouts.'
      }
    ],
    recommendedNextSkills: ['ui_ux_design', 'coding', 'app_development'],
    recommendedProjects: ['Tiffin Order 4-Screen Mobile Wireframe', 'Figma Auto-Layout Component Kit', '5-User Usability Friction Report'],
    practicalTask: {
      id: 'task_ux_wireframe_flow',
      skillId: 'ui_ux_wireframing',
      title: 'Map a 4-Screen Low-Fidelity User Flow & Component Spec in Figma',
      instructions: 'Specify screen-by-screen hierarchy, primary action button, error/empty state handling, and WCAG contrast + 44px touch targets for a local clinic appointment or school canteen pre-order mobile app.',
      starterTemplate: `# Mobile Flow Spec: Canteen 2-Tap Pre-Order
Screen 1 (Menu): Search bar + Today's Hot Items (large 48px "Add" buttons)
Screen 2 (Slot): Pickup Break Time chips (10:30 / 13:15) + Empty-cart guard
Screen 3 (Confirm): Single itemized total + UPI QR trigger
Screen 4 (Token): High-contrast giant pickup number (#42) readable in bright sunlight`,
      expectedOutput: 'Friction-free mobile task flow accounting for error/empty states and thumb ergonomics.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'link', 'image'],
      rubric: buildCreativeRubric('uxw', ['Task Flow Efficiency', 'Mobile Ergonomics & WCAG', 'Empty/Error State Coverage', 'Component Consistency'])
    },
    questions: [
      q('q_uxw_01', 'ui_ux_wireframing', 'Foundation', 'multiple_choice', 'Mobile Touch Accessibility', 'What minimum tappable target size ensures comfortable finger taps without frequent accidental clicks on mobile interfaces?', ['44 × 44 px (or 48 × 48 dp)', '12 × 12 px', '8 × 8 px', '18 × 18 px'], '44 × 44 px (or 48 × 48 dp)', 'Apple HIG and Material guidelines both mandate 44–48px minimum hit zones.'),
      q('q_uxw_02', 'ui_ux_wireframing', 'Developing', 'scenario', 'Checkout Drop-Off', 'Students abandon an event ticket form at Step 2 because it demands 14 mandatory fields including home pin code and secondary guardian email.', 'What UX principle solves this immediately?', ['Progressive disclosure: capture only Name + Class/Phone first, removing non-essential fields', 'Make error text bright blinking red', 'Turn labels into 8px italic font', 'Force a CAPTCHA puzzle before Step 1'], 'Progressive disclosure: capture only Name + Class/Phone first, removing non-essential fields', 'Minimizing cognitive and typing load dramatically lifts mobile completion rates.'),
      q('q_uxw_03', 'ui_ux_wireframing', 'Intermediate', 'true_false', 'Figma Auto-Layout', 'Using Auto-Layout frames and reusable Components in Figma lets changes to one master button update 20 screens simultaneously.', ['True', 'False'], 'True', 'Auto-Layout and Component Systems keep UI spacing responsive and maintainable for developers.'),
      q('q_uxw_04', 'ui_ux_wireframing', 'Strong', 'multi_select', 'Real-World Edge States', 'Before handing a Figma prototype to a coding student, which screen states should always be designed alongside the "happy path"? (Select all that apply)', ['Empty state (e.g., no orders placed yet + CTA)', 'Form validation error state with clear recovery message', 'Loading skeleton/progress state for slow 3G/4G connections', 'Only 1 idealized desktop screenshot ignoring mobile viewports'], ['Empty state (e.g., no orders placed yet + CTA)', 'Form validation error state with clear recovery message', 'Loading skeleton/progress state for slow 3G/4G connections'], 'Production apps fail when designers omit empty, error, and slow-network states.'),
      q('q_uxw_05', 'ui_ux_wireframing', 'Advanced', 'ordering', 'Design Thinking Workflow', 'Order the cleanest UX product workflow from problem discovery to developer handoff:', ['Shadow or interview 5 real target users performing the current workflow', 'Sketch rapid paper/grayscale user flow fixing the top bottleneck', 'Test clickable Figma wireframe with 3 users noting hesitation spots', 'Apply polished component tokens, WCAG contrast checks, and hand off specs'], [0, 1, 2, 3], 'Discovering usability blockers in cheap wireframes avoids costly visual rework.')
    ]
  },

  // 5. 2D Motion Graphics & Animation
  {
    skillId: 'animation_motion_graphics',
    skillName: '2D Motion Graphics & Animation',
    category: 'Creative',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Using linear constant-speed keyframes so logos and text look stiff and robotic.',
        guidance: 'Apply Ease-In / Ease-Out speed curves (Easy Ease) and staggered 2–3 frame element entrances.'
      },
      {
        mistake: 'Packing 12 spinning shapes on screen simultaneously while viewers are trying to read the main offer.',
        guidance: 'Honor timing & anticipation: animate one focal hero cleanly while secondary details pause still.'
      }
    ],
    recommendedNextSkills: ['reels_video_editing', 'graphic_design', 'copywriting_storytelling'],
    recommendedProjects: ['Animated Shop Logo Bumper (5s)', 'Kinetic Exam Tip Typography Reel', 'Vector Lottie App Preloader'],
    practicalTask: {
      id: 'task_motion_board',
      skillId: 'animation_motion_graphics',
      title: 'Design a 10-Second Vector Explainer Beat Sheet with Motion Curves',
      instructions: 'Break a 10-second animated brand intro or concept explainer into 4 timed keyframes (0s, 2.5s, 6s, 10s), specifying easing type, anchor-point pivots, sound hits, and legible reading duration.',
      starterTemplate: `# 10s Animated Explainer Beat Sheet: Clean Water Filter Tip
- 0.0–2.0s: Water droplet scales from bottom anchor with overshoot bounce (Ease-Out). SFX: soft pop.
- 2.0–6.0s: Kinetic typography wipes left-to-right (3-frame stagger per word).
- 6.0–10.0s: Split filter icon locks center + crisp CTA holds static 2.5s for easy reading.`,
      expectedOutput: 'Readable, well-eased motion storyboard showing disciplined timing and audio-visual sync.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'link', 'file'],
      rubric: buildCreativeRubric('mgx', ['Easing & Principle Physics', 'Reading Time & Legibility', 'Audio-Motion Hit Sync', 'Clean Asset Layer Prep'])
    },
    questions: [
      q('q_mgx_01', 'animation_motion_graphics', 'Foundation', 'multiple_choice', 'Principles of Animation', 'Why do motion designers replace linear keyframes with Ease-Out curves when cards slide onto the screen?', ['Objects decelerate smoothly into rest like real physical momentum rather than slamming dead', 'It makes files smaller on disk', 'It turns 2D shapes into 3D', 'It removes the need for colors'], 'Objects decelerate smoothly into rest like real physical momentum rather than slamming dead', 'Natural deceleration makes UI transitions and typography feel polished and organic.'),
      q('q_mgx_02', 'animation_motion_graphics', 'Developing', 'scenario', 'Unreadable Text Animation', 'Viewers complain they cannot finish reading a 12-word promotional sentence before it flies off screen in 1.2 seconds.', 'What practical rule sets safe on-screen reading hold time?', ['Hold text steady for roughly 1 second per 3–4 words + clean transition margin', 'Use brighter yellow neon glow', 'Spin the words in 3D continuously', 'Double the frame rate to 120fps'], 'Hold text steady for roughly 1 second per 3–4 words + clean transition margin', 'Reading speed requires static hold beats; motion should introduce text, not fight legibility.'),
      q('q_mgx_03', 'animation_motion_graphics', 'Intermediate', 'true_false', 'Vector Pre-Prep', 'Separating a shop logo\'s icon, background badge, and wordmark onto independent Illustrator/SVG layers before importing lets each piece animate independently.', ['True', 'False'], 'True', 'Flat merged PNGs force whole blocks to move together; layered vectors unlock crisp choreography.'),
      q('q_mgx_04', 'animation_motion_graphics', 'Strong', 'multi_select', 'Lottie & Web Micro-Animations', 'When exporting lightweight vector animations (Lottie JSON) for a student web/mobile app, which habits avoid slow loading? (Select all that apply)', ['Use crisp vector shape paths instead of heavy embedded bitmap PNG sequences', 'Trim invisible off-screen layers and bake only needed keyframes', 'Preview loop smoothness on real mobile screens before handoff', 'Embed 4K ProRes video inside a JSON file'], ['Use crisp vector shape paths instead of heavy embedded bitmap PNG sequences', 'Trim invisible off-screen layers and bake only needed keyframes', 'Preview loop smoothness on real mobile screens before handoff'], 'Clean vector-based Lottie files load in kilobytes at crisp retina resolution.'),
      q('q_mgx_05', 'animation_motion_graphics', 'Advanced', 'ordering', 'Explainer Production Order', 'Order the pipeline for producing a 30-second animated explainer:', ['Lock voiceover script & record timed vocal guide track first', 'Design clean 4-beat style frames with layered vector art', 'Animate keyframes synced to voice pauses with Ease curves & SFX', 'Render H.264 MP4 + lightweight web loop preview'], [0, 1, 2, 3], 'Recording voice pacing first guarantees animation scenes match exact spoken beats.')
    ]
  },

  // 6. Audio Engineering & Podcast Production
  {
    skillId: 'audio_podcasting',
    skillName: 'Audio Engineering & Podcast Production',
    category: 'Creative',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Setting mic gain too high during quiet sound checks so laughter or raised voices digitally clip into flat distortion.',
        guidance: 'Target speaking peaks around -12 dBFS to -6 dBFS to preserve clean headroom.'
      },
      {
        mistake: 'Adding dramatic cinematic music louder than the narrator voice.',
        guidance: 'Keep music beds 18–22 dB below spoken dialogue or use automated sidechain ducking.'
      }
    ],
    recommendedNextSkills: ['podcast_audio_production', 'public_speaking', 'content_creation'],
    recommendedProjects: ['Voice Gain-Staging Test (-12dBFS)', 'Show Notes & Timestamp Package', '2-Voice Interview Stereo Mix'],
    practicalTask: {
      id: 'task_aud_pod_pack',
      skillId: 'audio_podcasting',
      title: 'Assemble a Full Podcast Episode Show Package & Gain-Staging Spec',
      instructions: 'Outline microphone gain headroom targets, RSS episode metadata (title, hook summary, 3 timestamp chapters), royalty-free music licensing rules, and quality-check steps before Spotify/YouTube publish.',
      starterTemplate: `# Episode Production Checklist: Ep 04 — Local Craft Founders
- Input Gain Target: Average peaks -12 dBFS (Zero red clipping >0 dBFS)
- Loudness Final Master: -16 LUFS stereo / -19 LUFS mono
- Show Notes: 50-word listener hook + timestamps (00:00 Intro, 02:15 Cost Breakdown, 08:40 Advice)
- Audio License Log: Creative Commons / YouTube Audio Library verified`,
      expectedOutput: 'End-to-end podcast engineering & publishing workflow protecting audio clarity and copyright hygiene.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'audio_video', 'file'],
      rubric: buildCreativeRubric('ap', ['Gain-Staging & Headroom', 'Music Bed Balance', 'RSS Metadata & Chapters', 'Copyright Audio Hygiene'])
    },
    questions: [
      q('q_ap_01', 'audio_podcasting', 'Foundation', 'multiple_choice', 'Gain Staging Headroom', 'Where should loud natural speech peaks hit on your input meter during recording to avoid irreversible digital clipping?', ['-12 dBFS to -6 dBFS', '0 dBFS to +3 dBFS', '-50 dBFS', 'As red as possible'], '-12 dBFS to -6 dBFS', 'Leaving 6–12 dB of headroom catches sudden laughs safely; digital clipping above 0 dBFS ruins takes.'),
      q('q_ap_02', 'audio_podcasting', 'Developing', 'scenario', 'Copyright Takedown Risk', 'A school club drops a trending Bollywood chart song under their 20-minute YouTube podcast.', 'What happens upon upload and how should producers prevent it?', ['Automated Content-ID flags/mutes monetization—use cleared YouTube Audio Library, CC0, or commissioned jingles instead', 'Pitch it up 1% to hide it', 'Write "no copyright intended" in description', 'Delete the intro dialogue'], 'Automated Content-ID flags/mutes monetization—use cleared YouTube Audio Library, CC0, or commissioned jingles instead', 'Written disclaimers do not grant music rights; cleared or royalty-free stems avoid strikes.'),
      q('q_ap_03', 'audio_podcasting', 'Intermediate', 'true_false', 'Dynamic vs Condenser Mics', 'In untreated living rooms with ceiling hum or distant traffic, close-miked dynamic microphones typically reject off-axis room noise better than sensitive studio condenser mics.', ['True', 'False'], 'True', 'Dynamic capsules require closer acoustic energy and pick up noticeably less room bounce.'),
      q('q_ap_04', 'audio_podcasting', 'Strong', 'multi_select', 'Listener Retention Polish', 'Which edits noticeably raise subscriber finish rates on a 25-minute student podcast? (Select all that apply)', ['Starting with a sharp 20-second highlight cold-open hook before theme music', 'Trimming long "umm", pen clicks, and 4-second dead pauses', 'Publishing chapter timestamps and 3 crisp episode takeaways', 'Uploading unedited 15-minute mic check banter at the start'], ['Starting with a sharp 20-second highlight cold-open hook before theme music', 'Trimming long "umm", pen clicks, and 4-second dead pauses', 'Publishing chapter timestamps and 3 crisp episode takeaways'], 'Respecting listener time with tight cold opens and clear timestamps retains listeners.'),
      q('q_ap_05', 'audio_podcasting', 'Advanced', 'ordering', 'Multi-Track Recording Lifecycle', 'Order the production workflow from guest prep to published feed:', ['Send guest mic/earphone setup note (wired earphones stop speaker bleed)', 'Record separate local WAV tracks with -12 dBFS headroom', 'Edit story flow first, then clean noise/EQ/compression/music ducking', 'Export -16 LUFS MP3, tag ID3/artwork, and publish RSS with chapters'], [0, 1, 2, 3], 'Prevention at guest prep (headphones!) solves echo issues that no plugin can fully fix.')
    ]
  },

  // 7. Interior 3D Visualization & Spatial Design
  {
    skillId: 'interior_3d_spatial',
    skillName: 'Interior 3D Visualization & Spatial Design',
    category: 'Creative',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Placing decorative shelves or café seating without maintaining a minimum 90cm walking circulation clearance.',
        guidance: 'Draw clear scaled human walkways (≥90cm aisle, ≥60cm chair pull-out) before dropping decor.'
      },
      {
        mistake: 'Stretching textures onto untextured walls with zero lighting hierarchy (no warm accent vs ambient daylight).',
        guidance: 'Layer sunlight direction, task spots, and warm pendant pools (2700K–3000K) for realistic depth.'
      }
    ],
    recommendedNextSkills: ['3d_printing_cad', 'gardening_landscaping', 'woodworking'],
    recommendedProjects: ['10x12 Bedroom Study Ergonomic Floorplan', 'Compact Bakery Counter Sightline Mockup', 'SketchUp/Blender Daylight Render'],
    practicalTask: {
      id: 'task_spatial_plan',
      skillId: 'interior_3d_spatial',
      title: 'Draft a Scaled Small-Shop or Study Room Layout & Lighting Schedule',
      instructions: 'Create a scaled spatial plan for a 10ft × 12ft study studio or boutique tea counter: exact furniture footprints, ≥3ft aisle clearance, electrical outlet placement, and warm/daylight color temperature pairing.',
      starterTemplate: `# Spatial Redesign: 10ft x 12ft Boutique Tea Counter & Tasting Bench
- Counter Footprint: 6ft × 2ft (36-inch counter height) along east plumbing wall
- Customer Walkway: Minimum 3.5ft unobstructed clear floor path
- Lighting Mix: 4000K task downlights over espresso/prep zone + 2700K warm pendants over bench
- Acoustic/Eco: Vertical indoor pothos wall on north sunlight edge`,
      expectedOutput: 'Ergonomic, measure-checked spatial spec prioritizing flow and functional lighting.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'image', 'link'],
      rubric: buildCreativeRubric('i3d', ['Scale & Clearance Math', 'Ergonomic Zoning', 'Daylight & Kelvin Layering', 'Client Build Feasibility'])
    },
    questions: [
      q('q_i3d_01', 'interior_3d_spatial', 'Foundation', 'multiple_choice', 'Human Circulation Clearances', 'What minimum aisle width allows one person to walk comfortably past a dining counter or retail display shelf without bumping elbows?', ['90 cm (approx. 3 feet)', '35 cm (14 inches)', '20 cm', '15 cm'], '90 cm (approx. 3 feet)', '90 cm minimum clear passage keeps compact Indian shops and study rooms comfortable.'),
      q('q_i3d_02', 'interior_3d_spatial', 'Developing', 'scenario', 'Glare & Monitor Fatigue', 'A student places a computer study desk facing directly away from a bright uncurtained west window.', 'What spatial problem happens every afternoon and how do you rotate the desk?', ['Window glare washes out the screen—orient the desk perpendicular (90°) to the window with glare blinds', 'Paint the ceiling black', 'Sit 4 inches closer to the screen', 'Use blue 6500K bulbs directly behind the chair'], 'Window glare washes out the screen—orient the desk perpendicular (90°) to the window with glare blinds', 'Perpendicular daylight illuminates the desk evenly while keeping glare off screens and eyes.'),
      q('q_i3d_03', 'interior_3d_spatial', 'Intermediate', 'true_false', 'Lighting Color Temperature', 'Warm lighting (2700K–3000K) feels cozy and appetizing for bakery/cafe seating, while neutral white (4000K) suits kitchen prep and reading tasks.', ['True', 'False'], 'True', 'Matching Kelvin color warmth to zone activity dramatically elevates atmosphere and safety.'),
      q('q_i3d_04', 'interior_3d_spatial', 'Strong', 'multi_select', 'Real-Scale 3D Modeling Hygiene', 'Which practices ensure a 3D Blender/SketchUp/SweetHome3D room render actually fits real furniture when built? (Select all that apply)', ['Measuring wall width, window sill height, door swing arc, and plug points with laser/tape first', 'Modeling strictly in real metric/imperial units (cm/mm) rather than eyeballing scale', 'Verifying cupboard and room door swing clearance on the 2D top plan', 'Stretching sofas to 70% depth just to look cute in wide-angle lens views'], ['Measuring wall width, window sill height, door swing arc, and plug points with laser/tape first', 'Modeling strictly in real metric/imperial units (cm/mm) rather than eyeballing scale', 'Verifying cupboard and room door swing clearance on the 2D top plan'], 'Fake-scaled renders cause costly carpenter errors; accurate door swings protect real layouts.'),
      q('q_i3d_05', 'interior_3d_spatial', 'Advanced', 'ordering', 'Spatial Client Workflow', 'Order the commercial spatial consultation flow from site visit to builder handoff:', ['Capture exact room dimensions, beam drops, outlets, and natural light direction', 'Deliver 2 functional 2D floorplan zoning options testing aisle flow', 'Build selected 3D visualization with real-world materials & lighting warmth', 'Export dimensioned elevation sheet + shopping list for carpenter/shopkeeper'], [0, 1, 2, 3], 'Locking 2D functional zoning before detailed 3D rendering prevents wasted render hours.')
    ]
  },

  // 8. Brand Copywriting & Persuasive Writing
  {
    skillId: 'copywriting_storytelling',
    skillName: 'Brand Copywriting & Persuasive Writing',
    category: 'Creative',
    version: 1,
    published: true,
    lastUpdated: '2026-09-09',
    commonMistakes: [
      {
        mistake: 'Listing technical features ("We use 300 GSM matte paper") instead of tangible customer benefits ("Waterproof menus that never curl in monsoon humidity").',
        guidance: 'Pair every feature with its real "So what?" benefit for the buyer.'
      },
      {
        mistake: 'Writing dense 6-sentence walls of text without a single clear Call To Action (CTA).',
        guidance: 'Lead with the core outcome, break copy into scannable bullets, and finish with one effortless next step.'
      }
    ],
    recommendedNextSkills: ['writing', 'social_media_marketing', 'canva_brand_design'],
    recommendedProjects: ['WhatsApp Shop Launch Bio & Welcome Flow', 'Millet Snack Packaging Back-of-Pack Story', 'Coaching Center Parent Brochure Rewrite'],
    practicalTask: {
      id: 'task_copy_pas_rewrite',
      skillId: 'copywriting_storytelling',
      title: 'Rewrite a Boring Shop Poster into a Crisp PAS + CTA Micro-Copy Kit',
      instructions: 'Take a generic business tagline ("Best Tailoring Shop Since 2010") and rewrite it using the PAS (Problem -> Agitate -> Solution) framework into: (1) an 8-word poster headline, (2) a 45-word WhatsApp broadcast, and (3) a zero-friction CTA button.',
      starterTemplate: `# PAS Copy Rewrite: Neighborhood Tailoring & Alteration Hub
- Headline (8 words): "School Uniform Too Tight? 24-Hour Perfect Fit Express."
- WhatsApp Copy (42 words): "Rushed Monday mornings shouldn't start with snapped zip pulls or uneven trousers. Drop uniforms by 5 PM and pick them up stitched, pressed, and reinforced the next evening—zero 5-day tailor delays."
- Single CTA: "Reply UNIFORM to book today's ₹99 stitch pickup."`,
      expectedOutput: 'Punchy, benefit-driven micro-copy with clear local proof and single concrete action.',
      totalRubricPoints: 20,
      timeEstimateMinutes: 15,
      demonstrationOptions: ['text', 'file', 'link'],
      rubric: buildCreativeRubric('cpw', ['Benefit vs Feature Clarity', 'PAS / AIDA Structure', 'Micro-Copy Brevity', 'Specific Local CTA'])
    },
    questions: [
      q('q_cpw_01', 'copywriting_storytelling', 'Foundation', 'multiple_choice', 'Benefits Over Features', 'Which line best translates a product feature into a vivid customer benefit for parents buying steel lunchboxes?', ['Leakproof silicone locks mean zero dal spills inside heavy school backpacks', 'Made of SS304 grade brushed alloy thickness 0.8mm', 'Available in warehouse SKU #402', 'Our company has 3 factory machines'], 'Leakproof silicone locks mean zero dal spills inside heavy school backpacks', 'Buyers purchase avoided pain (no ruined school books), not raw steel specifications.'),
      q('q_cpw_02', 'copywriting_storytelling', 'Developing', 'scenario', 'Competing CTAs', 'A bakery WhatsApp flyer ends with five requests: "Follow us, visit our website, check PDF menu, refer a friend, OR call three numbers."', 'Why does response rate drop and how do you fix it?', ['Decision fatigue—replace 5 asks with ONE direct action (e.g., "Tap to reserve Saturday box on WhatsApp")', 'Add three more phone numbers', 'Make font smaller so all fit', 'Remove the product photo'], 'Decision fatigue—replace 5 asks with ONE direct action (e.g., "Tap to reserve Saturday box on WhatsApp")', 'One single unmistakable CTA concentrates attention into action.'),
      q('q_cpw_03', 'copywriting_storytelling', 'Intermediate', 'true_false', 'Concrete Social Proof', 'Writing "Tested by 42 Class-8 parents across Sector 4" builds stronger trust than vague claims like "World\'s Best Quality #1".', ['True', 'False'], 'True', 'Specific verifiable numbers defeat generic superlatives that readers ignore.'),
      q('q_cpw_04', 'copywriting_storytelling', 'Strong', 'multi_select', 'Scanning & Mobile Readability', 'Which formatting choices increase reading completion on mobile WhatsApp & landing pages? (Select all that apply)', ['Short 1–2 sentence paragraphs with active verbs', 'Subheadings summarizing each benefit so skimmers still get the offer', 'Replacing vague adjectives ("amazing, revolutionary") with concrete outcomes ("ready in 24 hours")', 'Burying the price and booking step at paragraph 9'], ['Short 1–2 sentence paragraphs with active verbs', 'Subheadings summarizing each benefit so skimmers still get the offer', 'Replacing vague adjectives ("amazing, revolutionary") with concrete outcomes ("ready in 24 hours")'], 'Mobile users scan headings and first lines before committing to read details.'),
      q('q_cpw_05', 'copywriting_storytelling', 'Advanced', 'ordering', 'Persuasive AIDA Flow', 'Order the 4 stages of an AIDA landing page or product brochure:', ['Attention: Sharp headline calling out the target buyer\'s real pain', 'Interest: Tangible process & behind-the-scenes origin story', 'Desire: Visual proof, before/after results, and local testimonials', 'Action: Risk-free single CTA with clear pricing and timing'], [0, 1, 2, 3], 'Guiding readers smoothly from pain recognition -> proof -> clear action creates ethical conversion.')
    ]
  }
];
