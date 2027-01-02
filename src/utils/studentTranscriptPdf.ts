import type { GeneratedPdfResult } from './loginDetailsPdf';
import { SCHOOL_CONTACT } from './schoolSecurity';

export interface StudentTranscriptSkillItem {
  name: string;
  category: string;
  tier: string;
  evidence: string;
  lastAssessed: string;
  score?: number;
}

export interface StudentTranscriptDomainItem {
  domain: string;
  count: number;
  avgScore: number | null;
}

export interface StudentTranscriptPathwayItem {
  title: string;
  subtitle?: string;
  badgeText?: string;
}

export interface StudentTranscriptNoteItem {
  authorName: string;
  authorRole: string;
  dateLabel: string;
  body: string;
}

export interface StudentTranscriptPdfOptions {
  studentName: string;
  studentCode?: string;
  rollNumber?: string;
  schoolName: string;
  gradeLabel: string;
  roleLabel?: string;
  issuedDate?: string;
  verificationSerial: string;
  leadingTrack: string;
  showFinancialMetrics?: boolean;
  monthlyBenchmarkINR?: number;
  monthlyTargetINR?: number;
  activeSkillsCount: number;
  verifiedCount: number;
  averageScore: number;
  projectsCompleted: number;
  projectsTotal: number;
  totalXp?: number;
  streakDays?: number;
  roadmapPct?: number;
  domains: StudentTranscriptDomainItem[];
  skills: StudentTranscriptSkillItem[];
  pathways?: StudentTranscriptPathwayItem[];
  notes?: StudentTranscriptNoteItem[];
  preparedByLabel?: string;
}

const SLATE_900: [number, number, number] = [15, 23, 42];
const SLATE_700: [number, number, number] = [51, 65, 85];
const SLATE_600: [number, number, number] = [71, 85, 105];
const SLATE_400: [number, number, number] = [148, 163, 184];
const SLATE_200: [number, number, number] = [226, 232, 240];
const SLATE_50: [number, number, number] = [248, 250, 252];
const BRAND_BLUE: [number, number, number] = [37, 99, 235];
const INDIGO_700: [number, number, number] = [67, 56, 202];
const EMERALD_700: [number, number, number] = [4, 120, 87];
const GOLD_500: [number, number, number] = [217, 119, 6];

function sanitizeSegment(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 36) || 'student'
  );
}

function getLastTableY(doc: unknown, fallbackY: number): number {
  const maybe = doc as { lastAutoTable?: { finalY?: number } };
  return typeof maybe?.lastAutoTable?.finalY === 'number' ? maybe.lastAutoTable.finalY : fallbackY;
}

/**
 * Generates an official A4 Portrait Student Skill Competency Report PDF.
 * Shared format across Student Dashboard, Student Profile, Teacher Drawer, and Principal Drawer.
 */
export async function generateStudentSkillReportPdf(
  options: StudentTranscriptPdfOptions
): Promise<GeneratedPdfResult> {
  const [{ jsPDF }, { default: autoTable }] = await Promise.all([
    import('jspdf'),
    import('jspdf-autotable'),
  ]);

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 14;
  const contentWidth = pageWidth - marginX * 2;
  const issuedDate =
    options.issuedDate ||
    new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

  // Top Institutional Accent Strip
  doc.setFillColor(...SLATE_900);
  doc.rect(0, 0, pageWidth, 3.2, 'F');
  doc.setFillColor(...BRAND_BLUE);
  doc.rect(0, 3.2, pageWidth, 1.3, 'F');

  // Emblem Box
  doc.setFillColor(...BRAND_BLUE);
  doc.roundedRect(marginX, 10, 11, 11, 2.2, 2.2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('KS', marginX + 5.5, 17, { align: 'center' });

  // Letterhead Titles
  doc.setTextColor(...BRAND_BLUE);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('KAUSHAL SETU · OFFICIAL STUDENT SKILL COMPETENCY TRANSCRIPT', marginX + 14.5, 13.2);

  doc.setTextColor(...SLATE_900);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text(options.studentName || 'Student Learner', marginX + 14.5, 19);

  doc.setTextColor(...SLATE_600);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.text(
    `${options.schoolName || 'Kaushal Setu School'}  ·  ${options.gradeLabel || 'Class 10'}`,
    marginX + 14.5,
    23.4
  );

  // Right Verification Column
  doc.setTextColor(...SLATE_900);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(`Issued: ${issuedDate}`, pageWidth - marginX, 14, { align: 'right' });

  doc.setTextColor(...SLATE_600);
  doc.setFont('courier', 'bold');
  doc.setFontSize(8);
  doc.text(`Dossier: ${options.verificationSerial}`, pageWidth - marginX, 18.6, {
    align: 'right',
  });

  if (options.preparedByLabel) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text(options.preparedByLabel, pageWidth - marginX, 23, { align: 'right' });
  }

  doc.setDrawColor(...SLATE_900);
  doc.setLineWidth(0.45);
  doc.line(marginX, 27, pageWidth - marginX, 27);

  // Metadata Strip
  let y = 31;
  doc.setFillColor(...SLATE_50);
  doc.setDrawColor(...SLATE_200);
  doc.setLineWidth(0.25);
  doc.roundedRect(marginX, y, contentWidth, 12.5, 1.8, 1.8, 'FD');

  const metaCols = [
    { label: 'STUDENT ID', value: options.studentCode || options.verificationSerial },
    { label: 'CLASS / SECTION', value: options.gradeLabel || 'Class 10' },
    { label: 'ROLL NUMBER', value: options.rollNumber || 'Registered' },
    { label: 'LEADING TRACK', value: options.leadingTrack || 'Applied Skills' },
  ];
  const metaStep = contentWidth / metaCols.length;
  metaCols.forEach((m, idx) => {
    const mx = marginX + idx * metaStep + 3.5;
    doc.setTextColor(...SLATE_600);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.text(m.label, mx, y + 4.8);

    doc.setTextColor(...SLATE_900);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.text(String(m.value).slice(0, 26), mx, y + 9.6);
  });

  y += 16.5;

  // 4 Executive KPI Cards
  const kpiGap = 3;
  const kpiW = (contentWidth - kpiGap * 3) / 4;
  const kpiH = 18;
  const kpiCards = [
    {
      label: 'ACTIVE SKILLS',
      value: String(options.activeSkillsCount),
      sub:
        typeof options.totalXp === 'number'
          ? `${options.totalXp.toLocaleString('en-IN')} XP earned`
          : `${options.domains.length} competency tracks`,
      accent: SLATE_900,
    },
    {
      label: 'VERIFIED ASSESSMENTS',
      value: `${options.verifiedCount}`,
      sub: options.averageScore > 0 ? `${options.averageScore}% average score` : 'Ready to verify',
      accent: BRAND_BLUE,
    },
    {
      label: 'PORTFOLIO & ROADMAP',
      value:
        options.projectsTotal > 0
          ? `${options.projectsCompleted}/${options.projectsTotal}`
          : typeof options.roadmapPct === 'number'
          ? `${options.roadmapPct}%`
          : 'Active',
      sub:
        typeof options.streakDays === 'number'
          ? `${options.streakDays}d learning streak`
          : 'Applied portfolio projects',
      accent: INDIGO_700,
    },
    options.showFinancialMetrics && typeof options.monthlyBenchmarkINR === 'number'
      ? {
          label: 'MONTHLY BENCHMARK',
          value: `Rs ${options.monthlyBenchmarkINR.toLocaleString('en-IN')}`,
          sub:
            typeof options.monthlyTargetINR === 'number'
              ? `Goal: Rs ${options.monthlyTargetINR.toLocaleString('en-IN')}`
              : 'Estimated capacity',
          accent: EMERALD_700,
        }
      : {
          label: 'READINESS STANDING',
          value:
            options.verifiedCount > 0 && options.averageScore >= 75
              ? 'Distinction'
              : options.verifiedCount > 0
              ? 'Verified'
              : 'Developing',
          sub: `${options.domains.length || 1} active domain(s)`,
          accent: EMERALD_700,
        },
  ];

  kpiCards.forEach((card, idx) => {
    const x = marginX + idx * (kpiW + kpiGap);
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...SLATE_200);
    doc.setLineWidth(0.28);
    doc.roundedRect(x, y, kpiW, kpiH, 2, 2, 'FD');

    doc.setTextColor(...SLATE_600);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.text(card.label, x + 3, y + 5.2);

    doc.setTextColor(...card.accent);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text(card.value, x + 3, y + 11.4);

    doc.setTextColor(...SLATE_600);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.text(card.sub, x + 3, y + 15.6);
  });

  y += kpiH + 7;

  // Section 01: Domain & Track Competency Profile (Visual Horizontal Bars)
  if (options.domains.length > 0) {
    doc.setTextColor(...SLATE_900);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('01. Track Competency Profile', marginX, y);
    y += 3;

    const rowsCount = Math.ceil(options.domains.length / 2);
    const boxHeight = rowsCount * 12.5 + 5;
    doc.setFillColor(...SLATE_50);
    doc.setDrawColor(...SLATE_200);
    doc.setLineWidth(0.25);
    doc.roundedRect(marginX, y, contentWidth, boxHeight, 2, 2, 'FD');

    const colW = (contentWidth - 12) / 2;
    options.domains.forEach((d, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = marginX + 4 + col * (colW + 4);
      const by = y + 5.5 + row * 12.5;
      const pct = d.avgScore !== null ? Math.min(100, Math.max(8, d.avgScore)) : 35;

      doc.setTextColor(...SLATE_900);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      doc.text(d.domain, bx, by);

      doc.setTextColor(...SLATE_600);
      doc.setFont('courier', 'bold');
      doc.setFontSize(7.2);
      const rightTxt =
        d.avgScore !== null
          ? `${d.count} ${d.count === 1 ? 'skill' : 'skills'} · ${d.avgScore}%`
          : `${d.count} ${d.count === 1 ? 'skill' : 'skills'}`;
      doc.text(rightTxt, bx + colW, by, { align: 'right' });

      // Track background bar + filled progress bar
      doc.setFillColor(...SLATE_200);
      doc.roundedRect(bx, by + 2, colW, 2.5, 1, 1, 'F');
      doc.setFillColor(...BRAND_BLUE);
      doc.roundedRect(bx, by + 2, (colW * pct) / 100, 2.5, 1, 1, 'F');
    });

    y += boxHeight + 6.5;
  }

  // Section 02: Verified Skill Competency Matrix
  if (y > pageHeight - 55) {
    doc.addPage();
    y = 16;
  }
  doc.setTextColor(...SLATE_900);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('02. Verified Skill Competency Matrix', marginX, y);
  y += 2.8;

  if (options.skills.length === 0) {
    doc.setFillColor(...SLATE_50);
    doc.setDrawColor(...SLATE_200);
    doc.roundedRect(marginX, y, contentWidth, 14, 1.8, 1.8, 'FD');
    doc.setTextColor(...SLATE_600);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(
      'No verified skills recorded yet. Complete skill assessments to populate competency scores.',
      marginX + 4,
      y + 8.5
    );
    y += 19;
  } else {
    autoTable(doc, {
      startY: y,
      margin: { left: marginX, right: marginX, bottom: 18 },
      head: [['Skill Name', 'Track', 'Proficiency', 'Evidence', 'Updated', 'Score']],
      body: options.skills.map((s) => [
        s.name,
        s.category,
        s.tier,
        s.evidence,
        s.lastAssessed || 'Recorded',
        typeof s.score === 'number' ? `${Math.round(s.score)}%` : '—',
      ]),
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 7.8,
        cellPadding: 2.4,
        textColor: SLATE_900,
        lineColor: SLATE_200,
        lineWidth: 0.2,
      },
      headStyles: {
        fillColor: SLATE_900,
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 7.5,
      },
      alternateRowStyles: { fillColor: SLATE_50 },
      columnStyles: {
        0: { fontStyle: 'bold', cellWidth: 52 },
        1: { cellWidth: 26 },
        2: { textColor: BRAND_BLUE, fontStyle: 'bold', cellWidth: 26 },
        3: { cellWidth: 32 },
        4: { font: 'courier', fontSize: 7.2, cellWidth: 24 },
        5: { halign: 'right', font: 'courier', fontStyle: 'bold', cellWidth: 'auto' },
      },
    });
    y = getLastTableY(doc, y + 20) + 6.5;
  }

  // Section 03: Top Matched Career Pathways / Roadmap Highlights
  if (options.pathways && options.pathways.length > 0) {
    if (y > pageHeight - 52) {
      doc.addPage();
      y = 16;
    }
    doc.setTextColor(...SLATE_900);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('03. Applied Pathways & Roadmap Highlights', marginX, y);
    y += 2.8;

    autoTable(doc, {
      startY: y,
      margin: { left: marginX, right: marginX, bottom: 18 },
      head: [['Pathway / Milestone', 'Focus / Context', 'Standing']],
      body: options.pathways.slice(0, 8).map((p) => [
        p.title,
        p.subtitle || 'Applied skill application',
        p.badgeText || 'Active',
      ]),
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 7.6,
        cellPadding: 2.2,
        textColor: SLATE_900,
        lineColor: SLATE_200,
        lineWidth: 0.2,
      },
      headStyles: {
        fillColor: BRAND_BLUE,
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 7.4,
      },
      alternateRowStyles: { fillColor: SLATE_50 },
      columnStyles: {
        0: { fontStyle: 'bold', cellWidth: 56 },
        1: { cellWidth: 'auto' },
        2: { halign: 'right', fontStyle: 'bold', textColor: EMERALD_700, cellWidth: 32 },
      },
    });
    y = getLastTableY(doc, y + 18) + 6.5;
  }

  // Section 04: Faculty Mentor / Principal Remarks (when recorded)
  if (options.notes && options.notes.length > 0) {
    if (y > pageHeight - 50) {
      doc.addPage();
      y = 16;
    }
    doc.setTextColor(...SLATE_900);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('04. Faculty Mentor & Principal Remarks', marginX, y);
    y += 2.8;

    autoTable(doc, {
      startY: y,
      margin: { left: marginX, right: marginX, bottom: 18 },
      head: [['Reviewer', 'Date', 'Observation / Remark']],
      body: options.notes.slice(0, 6).map((n) => [
        `${n.authorName} (${n.authorRole})`,
        n.dateLabel,
        n.body,
      ]),
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 7.6,
        cellPadding: 2.3,
        textColor: SLATE_900,
        lineColor: SLATE_200,
        lineWidth: 0.2,
      },
      headStyles: {
        fillColor: SLATE_700,
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 7.4,
      },
      columnStyles: {
        0: { fontStyle: 'bold', cellWidth: 44 },
        1: { font: 'courier', fontSize: 7.2, cellWidth: 24 },
        2: { cellWidth: 'auto' },
      },
    });
    y = getLastTableY(doc, y + 18) + 7;
  }

  // Formal 3-Column Sign-Off Block
  if (y > pageHeight - 38) {
    doc.addPage();
    y = 20;
  }
  const sigY = Math.max(y + 4, pageHeight - 36);
  const sigW = (contentWidth - 16) / 3;
  const sigCols = [
    { title: 'Student Acknowledgment', sub: `${options.studentName} · ${options.gradeLabel}` },
    { title: 'Faculty Mentor / Class Teacher', sub: 'Signature & Observation Date' },
    { title: 'Principal & Institutional Seal', sub: `${options.schoolName} · ${options.verificationSerial}` },
  ];
  sigCols.forEach((sc, idx) => {
    const sx = marginX + idx * (sigW + 8);
    doc.setDrawColor(...SLATE_400);
    doc.setLineWidth(0.3);
    doc.line(sx, sigY + 10, sx + sigW, sigY + 10);

    doc.setTextColor(...SLATE_900);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.text(sc.title, sx, sigY + 14);

    doc.setTextColor(...SLATE_600);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.text(sc.sub.slice(0, 42), sx, sigY + 17.8);
  });

  // Footer & Page Numbers
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i += 1) {
    doc.setPage(i);
    doc.setDrawColor(...SLATE_200);
    doc.setLineWidth(0.25);
    doc.line(marginX, pageHeight - 11.5, pageWidth - marginX, pageHeight - 11.5);

    doc.setTextColor(...SLATE_400);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.text(
      `Kaushal Setu Competency Transcript · ${options.schoolName} · Support: ${SCHOOL_CONTACT.email}`,
      marginX,
      pageHeight - 7
    );
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - marginX, pageHeight - 7, { align: 'right' });
  }

  const nameSlug = sanitizeSegment(options.studentName);
  const dateStamp = new Date().toISOString().slice(0, 10);
  const filename = `${nameSlug}-skill-report-${dateStamp}.pdf`;
  const blob = doc.output('blob');
  const file = new File([blob], filename, { type: 'application/pdf' });
  return { blob, filename, file };
}

/**
 * Generates a crisp A4 Landscape Official Certificate PDF that never clips across browsers/iframes.
 */
export async function generateStudentCertificatePdf(
  options: StudentTranscriptPdfOptions
): Promise<GeneratedPdfResult> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const centerX = pageWidth / 2;

  const issuedDate =
    options.issuedDate ||
    new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

  // White paper background
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Double Architectural Frame
  doc.setDrawColor(...SLATE_900);
  doc.setLineWidth(1.2);
  doc.rect(10, 10, pageWidth - 20, pageHeight - 20);

  doc.setDrawColor(...BRAND_BLUE);
  doc.setLineWidth(0.35);
  doc.rect(14, 14, pageWidth - 28, pageHeight - 28);

  // Gold Corner L-Brackets
  const corners = [
    [16, 16, 1, 1],
    [pageWidth - 16, 16, -1, 1],
    [16, pageHeight - 16, 1, -1],
    [pageWidth - 16, pageHeight - 16, -1, -1],
  ] as const;
  doc.setDrawColor(...GOLD_500);
  doc.setLineWidth(0.8);
  corners.forEach(([cx, cy, dx, dy]) => {
    doc.line(cx, cy, cx + 8 * dx, cy);
    doc.line(cx, cy, cx, cy + 8 * dy);
  });

  // Top Crest Emblem
  doc.setFillColor(...BRAND_BLUE);
  doc.roundedRect(centerX - 8, 22, 16, 16, 3, 3, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('KS', centerX, 32, { align: 'center' });

  doc.setTextColor(...BRAND_BLUE);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('KAUSHAL SETU  ·  APPLIED SKILLS & CAREER PATHWAYS PROGRAM', centerX, 45, {
    align: 'center',
  });

  // Main Certificate Heading
  doc.setTextColor(...SLATE_900);
  doc.setFont('times', 'bold');
  doc.setFontSize(28);
  doc.text('Certificate of Vocational Competency', centerX, 58, { align: 'center' });

  doc.setTextColor(...SLATE_600);
  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.text(`Credential No. ${options.verificationSerial}  ·  www.kaushalsetu.in`, centerX, 65, {
    align: 'center',
  });

  // Recipient Citation
  doc.setTextColor(...SLATE_600);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text('This certificate is proudly awarded to', centerX, 78, { align: 'center' });

  doc.setTextColor(...SLATE_900);
  doc.setFont('times', 'bolditalic');
  doc.setFontSize(34);
  doc.text(options.studentName || 'Student Learner', centerX, 94, { align: 'center' });

  doc.setDrawColor(...SLATE_400);
  doc.setLineWidth(0.35);
  doc.line(centerX - 75, 98, centerX + 75, 98);

  doc.setTextColor(...SLATE_700);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  const citationLine1 = `of ${options.schoolName || 'Kaushal Setu Partner School'} (${options.gradeLabel || 'Class 10'}), in recognition of`;
  const citationLine2 =
    'completing practical skill diagnostics, competency mapping, and applied career pathway planning.';
  doc.text(citationLine1, centerX, 108, { align: 'center' });
  doc.text(citationLine2, centerX, 114, { align: 'center' });

  // 4-Metric Summary Strip
  const bandY = 124;
  doc.setDrawColor(...SLATE_200);
  doc.setLineWidth(0.35);
  doc.line(34, bandY, pageWidth - 34, bandY);
  doc.line(34, bandY + 22, pageWidth - 34, bandY + 22);

  const metrics = [
    {
      label: 'VERIFIED SKILLS',
      value: String(options.verifiedCount || options.activeSkillsCount),
      color: SLATE_900,
    },
    {
      label: 'ASSESSMENT AVERAGE',
      value: options.averageScore > 0 ? `${options.averageScore}%` : 'Completed',
      color: BRAND_BLUE,
    },
    {
      label: 'PORTFOLIO PROJECTS',
      value: String(options.projectsCompleted),
      color: EMERALD_700,
    },
    {
      label: 'LEADING TRACK',
      value: options.leadingTrack || 'Applied Skills',
      color: SLATE_900,
    },
  ];
  const metricW = (pageWidth - 68) / 4;
  metrics.forEach((m, idx) => {
    const mx = 34 + idx * metricW + metricW / 2;
    doc.setTextColor(...SLATE_600);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.text(m.label, mx, bandY + 7.5, { align: 'center' });

    doc.setTextColor(...m.color);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(m.value.slice(0, 18), mx, bandY + 16, { align: 'center' });
  });

  // Demonstrated Areas Line
  if (options.skills.length > 0) {
    const summarySkills = options.skills
      .slice(0, 5)
      .map((s) => `${s.name} (${s.tier})`)
      .join('  ·  ');
    doc.setTextColor(...SLATE_600);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.text('DEMONSTRATED COMPETENCY AREAS', centerX, 155, { align: 'center' });

    doc.setTextColor(...SLATE_900);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    const wrapped = doc.splitTextToSize(summarySkills, pageWidth - 64);
    doc.text(wrapped.slice(0, 2), centerX, 161, { align: 'center' });
  }

  // 3-Column Signature Footer
  const sigY = 183;
  const sigColW = 64;
  const sigOffsets = [36, centerX - sigColW / 2, pageWidth - 36 - sigColW];
  const sigContent = [
    { top: options.schoolName || 'Kaushal Setu Partner School', bottom: 'Principal / Lab Coordinator' },
    { top: issuedDate, bottom: 'Date of Issuance' },
    { top: options.verificationSerial, bottom: 'Credential Verification ID' },
  ];

  sigContent.forEach((sc, idx) => {
    const sx = sigOffsets[idx];
    const mid = sx + sigColW / 2;
    doc.setTextColor(...SLATE_900);
    doc.setFont(idx === 0 ? 'helvetica' : 'courier', 'bold');
    doc.setFontSize(9);
    doc.text(sc.top.slice(0, 32), mid, sigY - 2.5, { align: 'center' });

    doc.setDrawColor(...SLATE_400);
    doc.setLineWidth(0.35);
    doc.line(sx, sigY, sx + sigColW, sigY);

    doc.setTextColor(...SLATE_600);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text(sc.bottom, mid, sigY + 4.5, { align: 'center' });
  });

  const nameSlug = sanitizeSegment(options.studentName);
  const dateStamp = new Date().toISOString().slice(0, 10);
  const filename = `${nameSlug}-kaushal-setu-certificate-${dateStamp}.pdf`;
  const blob = doc.output('blob');
  const file = new File([blob], filename, { type: 'application/pdf' });
  return { blob, filename, file };
}
