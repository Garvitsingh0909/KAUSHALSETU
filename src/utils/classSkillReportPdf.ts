import type { StudentRosterDoc } from '../types/school';
import type { StudentSkillEntry } from '../services/schoolService';
import { getDaysSinceActive, isStudentInactive, SCHOOL_CONTACT } from './schoolSecurity';
import type { GeneratedPdfResult } from './loginDetailsPdf';

export interface ClassSkillReportPdfOptions {
  schoolName: string;
  city?: string;
  board?: string;
  classLabel: string;
  preparedByName: string;
  preparedByRole: 'Principal' | 'Teacher';
  students: StudentRosterDoc[];
  skillsByStudent?: Record<string, StudentSkillEntry[]>;
  includeDetailedSkills?: boolean;
}

const BRAND_BLUE: [number, number, number] = [37, 99, 235];
const INDIGO_700: [number, number, number] = [67, 56, 202];
const EMERALD_700: [number, number, number] = [4, 120, 87];
const SLATE_900: [number, number, number] = [15, 23, 42];
const SLATE_600: [number, number, number] = [71, 85, 105];
const SLATE_400: [number, number, number] = [148, 163, 184];
const SLATE_100: [number, number, number] = [241, 245, 249];
const BLUE_200: [number, number, number] = [191, 219, 254];

function sanitizeFilenameSegment(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 36) || 'class'
  );
}

function formatSkillName(raw: string): string {
  return raw
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function compareStudents(a: StudentRosterDoc, b: StudentRosterDoc): number {
  const gradeCmp = a.grade.localeCompare(b.grade, undefined, { numeric: true });
  if (gradeCmp !== 0) return gradeCmp;
  const classCmp = a.classLabel.localeCompare(b.classLabel, undefined, { numeric: true });
  if (classCmp !== 0) return classCmp;
  return a.rollNumber.localeCompare(b.rollNumber, undefined, { numeric: true });
}

function getLastTableY(doc: unknown, fallbackY: number): number {
  const maybe = doc as { lastAutoTable?: { finalY?: number } };
  return typeof maybe?.lastAutoTable?.finalY === 'number' ? maybe.lastAutoTable.finalY : fallbackY;
}

export async function generateClassSkillReportPdf(
  options: ClassSkillReportPdfOptions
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

  const generatedOn = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const schoolMeta = [options.city?.trim(), options.board?.trim()].filter(Boolean).join(' · ');
  const reportSerial = `KSR-${new Date().getFullYear()}-${String(options.students.length).padStart(3, '0')}`;

  // Top Institutional Accent Strip
  doc.setFillColor(...SLATE_900);
  doc.rect(0, 0, pageWidth, 3.2, 'F');
  doc.setFillColor(...BRAND_BLUE);
  doc.rect(0, 3.2, pageWidth, 1.3, 'F');

  doc.setFillColor(...BRAND_BLUE);
  doc.roundedRect(marginX, 10, 11, 11, 2.2, 2.2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('KS', marginX + 5.5, 17, { align: 'center' });

  doc.setTextColor(...BRAND_BLUE);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('KAUSHAL SETU · INSTITUTIONAL COHORT SKILL & READINESS TRANSCRIPT', marginX + 14.5, 13.2);

  doc.setTextColor(...SLATE_900);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(options.schoolName || 'Kaushal Setu School', marginX + 14.5, 18.8);

  doc.setTextColor(...SLATE_600);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  const subtitle = `Cohort Scope: ${options.classLabel}`;
  doc.text(schoolMeta ? `${subtitle}  ·  ${schoolMeta}` : subtitle, marginX + 14.5, 23.2);

  doc.setTextColor(...SLATE_900);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.text(`Generated: ${generatedOn}`, pageWidth - marginX, 14, { align: 'right' });
  doc.setTextColor(...SLATE_600);
  doc.setFont('courier', 'bold');
  doc.text(`Ref: ${reportSerial}`, pageWidth - marginX, 18.6, { align: 'right' });
  doc.setTextColor(...BRAND_BLUE);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.4);
  doc.text(
    `Prepared by ${options.preparedByName} (${options.preparedByRole})`,
    pageWidth - marginX,
    23,
    { align: 'right' }
  );

  doc.setDrawColor(...SLATE_900);
  doc.setLineWidth(0.45);
  doc.line(marginX, 26.8, pageWidth - marginX, 26.8);

  let y = 31.5;

  const sortedStudents = [...options.students].sort(compareStudents);
  const activeStudents = sortedStudents.filter((s) => s.status === 'active');
  const activeCount = activeStudents.length;
  const diagDone = activeStudents.filter((s) => s.onboardingCompleted).length;
  const diagPct = activeCount > 0 ? Math.round((diagDone / activeCount) * 100) : 0;
  const verifiedTotal = activeStudents.reduce((sum, s) => sum + s.verifiedAssessmentsCount, 0);
  const skillsLoggedTotal = activeStudents.reduce((sum, s) => sum + s.skillsCount, 0);
  const avgXp =
    activeCount > 0
      ? Math.round(activeStudents.reduce((sum, s) => sum + s.totalXp, 0) / activeCount)
      : 0;
  const roadmapDoneTotal = activeStudents.reduce((sum, s) => sum + s.roadmapCompletedCount, 0);
  const roadmapMaxTotal = activeStudents.reduce((sum, s) => sum + s.roadmapTotalCount, 0);
  const roadmapPct =
    roadmapMaxTotal > 0 ? Math.round((roadmapDoneTotal / roadmapMaxTotal) * 100) : 0;

  // 4 Summary KPI Boxes
  const kpiGap = 3;
  const kpiW = (contentWidth - kpiGap * 3) / 4;
  const kpiH = 18;
  const kpis = [
    {
      label: 'STUDENTS IN SCOPE',
      value: `${activeCount} active`,
      sub: `${sortedStudents.length} total enrolled`,
    },
    {
      label: 'DIAGNOSTIC DONE',
      value: `${diagPct}%`,
      sub: `${diagDone} of ${activeCount} completed`,
    },
    {
      label: 'VERIFIED SKILLS',
      value: `${verifiedTotal}`,
      sub: `${skillsLoggedTotal} skills logged`,
    },
    {
      label: 'AVG XP · ROADMAP',
      value: `${avgXp.toLocaleString('en-IN')} XP`,
      sub: `${roadmapPct}% steps completed`,
    },
  ];

  kpis.forEach((kpi, idx) => {
    const x = marginX + idx * (kpiW + kpiGap);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.25);
    doc.roundedRect(x, y, kpiW, kpiH, 2, 2, 'FD');

    doc.setTextColor(...SLATE_600);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.text(kpi.label, x + 3, y + 5.2);

    doc.setTextColor(...SLATE_900);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text(kpi.value, x + 3, y + 11.4);

    doc.setTextColor(...SLATE_600);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.text(kpi.sub, x + 3, y + 15.6);
  });

  y += kpiH + 7;

  if (sortedStudents.length === 0) {
    doc.setFillColor(...SLATE_100);
    doc.roundedRect(marginX, y, contentWidth, 22, 2, 2, 'F');
    doc.setTextColor(...SLATE_600);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text('No students found in this class selection yet.', pageWidth / 2, y + 12.5, {
      align: 'center',
    });
  } else {
    // 1. Multi-section breakdown if more than one class section exists in scope
    const sectionBuckets = new Map<string, StudentRosterDoc[]>();
    for (const stu of sortedStudents) {
      const list = sectionBuckets.get(stu.classLabel) || [];
      list.push(stu);
      sectionBuckets.set(stu.classLabel, list);
    }

    if (sectionBuckets.size > 1) {
      doc.setTextColor(...SLATE_900);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.text('Section-Wise Skill Readiness Summary', marginX, y);
      y += 2.5;

      const sectionRows = Array.from(sectionBuckets.entries())
        .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
        .map(([label, list]) => {
          const act = list.filter((s) => s.status === 'active');
          const dPct =
            act.length > 0
              ? `${Math.round((act.filter((s) => s.onboardingCompleted).length / act.length) * 100)}%`
              : '0%';
          const logged = act.reduce((s, x) => s + x.skillsCount, 0);
          const verified = act.reduce((s, x) => s + x.verifiedAssessmentsCount, 0);
          const sAvgXp =
            act.length > 0
              ? Math.round(act.reduce((s, x) => s + x.totalXp, 0) / act.length).toLocaleString('en-IN')
              : '0';
          const followUp = act.filter(
            (s) => !s.onboardingCompleted || isStudentInactive(s.lastActiveDate, 7)
          ).length;

          return [label, `${act.length}`, dPct, `${logged}`, `${verified}`, sAvgXp, `${followUp}`];
        });

      autoTable(doc, {
        startY: y,
        margin: { left: marginX, right: marginX, bottom: 18 },
        head: [['Class / Section', 'Active', 'Diagnostic %', 'Skills Logged', 'Verified', 'Avg XP', 'Follow-Up']],
        body: sectionRows,
        theme: 'grid',
        styles: {
          font: 'helvetica',
          fontSize: 7.5,
          cellPadding: 2.2,
          textColor: SLATE_900,
          lineColor: [203, 213, 225],
          lineWidth: 0.2,
        },
        headStyles: {
          fillColor: INDIGO_700,
          textColor: [255, 255, 255],
          fontStyle: 'bold',
          fontSize: 7.3,
        },
        alternateRowStyles: { fillColor: [248, 250, 252] },
        columnStyles: {
          0: { fontStyle: 'bold' },
          1: { halign: 'right', font: 'courier' },
          2: { halign: 'right', font: 'courier' },
          3: { halign: 'right', font: 'courier' },
          4: { halign: 'right', font: 'courier' },
          5: { halign: 'right', font: 'courier' },
          6: { halign: 'right', font: 'courier' },
        },
      });

      y = getLastTableY(doc, y + 20) + 6;
    }

    // 2. Top Career Domains & Top Verified Skills Summary
    const domainCounts = new Map<string, number>();
    for (const s of activeStudents) {
      const dom = s.topDomain?.trim() || (s.onboardingCompleted ? 'General' : 'Diagnostic Pending');
      domainCounts.set(dom, (domainCounts.get(dom) || 0) + 1);
    }
    const domainRows = Array.from(domainCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([dom, count]) => [
        dom,
        `${count}`,
        `${activeCount > 0 ? Math.round((count / activeCount) * 100) : 0}%`,
      ]);

    const skillStats = new Map<
      string,
      { students: number; verified: number; scoreSum: number; scoreCount: number }
    >();
    if (options.includeDetailedSkills && options.skillsByStudent) {
      for (const stu of activeStudents) {
        const list = options.skillsByStudent[stu.uid] || [];
        for (const sk of list) {
          const name = formatSkillName(sk.skillId || 'Skill');
          const cur = skillStats.get(name) || {
            students: 0,
            verified: 0,
            scoreSum: 0,
            scoreCount: 0,
          };
          cur.students += 1;
          if (sk.evidenceLevel?.toLowerCase().includes('verified')) {
            cur.verified += 1;
          }
          if (typeof sk.latestScorePercentage === 'number') {
            cur.scoreSum += sk.latestScorePercentage;
            cur.scoreCount += 1;
          }
          skillStats.set(name, cur);
        }
      }
    }

    const topSkillRows = Array.from(skillStats.entries())
      .sort((a, b) => b[1].students - a[1].students || b[1].verified - a[1].verified)
      .slice(0, 8)
      .map(([skillName, stat]) => [
        skillName,
        `${stat.students}`,
        `${stat.verified}`,
        stat.scoreCount > 0 ? `${Math.round(stat.scoreSum / stat.scoreCount)}%` : '—',
      ]);

    if (domainRows.length > 0) {
      const boxHeight = Math.ceil(domainRows.length / 2) * 12 + 6;
      if (y + boxHeight > pageHeight - 40) {
        doc.addPage();
        y = 16;
      }
      doc.setTextColor(...SLATE_900);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.text('Career Domain Focus & Engagement', marginX, y);
      y += 2.8;

      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.25);
      doc.roundedRect(marginX, y, contentWidth, boxHeight, 2, 2, 'FD');

      const colW = (contentWidth - 12) / 2;
      domainRows.forEach(([domName, stuCountStr, shareStr], idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const bx = marginX + 4 + col * (colW + 4);
        const by = y + 5.5 + row * 12;
        const shareNum = Number.parseInt(shareStr, 10) || 10;

        doc.setTextColor(...SLATE_900);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.6);
        doc.text(domName.slice(0, 26), bx, by);

        doc.setTextColor(...SLATE_600);
        doc.setFont('courier', 'bold');
        doc.setFontSize(7.1);
        doc.text(`${stuCountStr} stu · ${shareStr}`, bx + colW, by, { align: 'right' });

        doc.setFillColor(226, 232, 240);
        doc.roundedRect(bx, by + 1.8, colW, 2.3, 1, 1, 'F');
        doc.setFillColor(...EMERALD_700);
        doc.roundedRect(bx, by + 1.8, Math.max(4, (colW * Math.min(100, shareNum)) / 100), 2.3, 1, 1, 'F');
      });

      y += boxHeight + 6;
    }

    if (topSkillRows.length > 0) {
      if (y > pageHeight - 55) {
        doc.addPage();
        y = 16;
      }
      doc.setTextColor(...SLATE_900);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.text('Most Active & Assessed Skills in Class', marginX, y);
      y += 2.5;

      autoTable(doc, {
        startY: y,
        margin: { left: marginX, right: marginX, bottom: 18 },
        head: [['Skill Name', 'Students', 'Quiz Verified', 'Avg Score']],
        body: topSkillRows,
        theme: 'grid',
        styles: {
          font: 'helvetica',
          fontSize: 7.5,
          cellPadding: 2,
          textColor: SLATE_900,
          lineColor: [203, 213, 225],
          lineWidth: 0.2,
        },
        headStyles: {
          fillColor: BRAND_BLUE,
          textColor: [255, 255, 255],
          fontStyle: 'bold',
          fontSize: 7.3,
        },
        alternateRowStyles: { fillColor: [248, 250, 252] },
        columnStyles: {
          0: { fontStyle: 'bold' },
          1: { cellWidth: 22, halign: 'right', font: 'courier' },
          2: { cellWidth: 26, halign: 'right', font: 'courier' },
          3: { cellWidth: 24, halign: 'right', font: 'courier' },
        },
      });
      y = getLastTableY(doc, y + 18) + 6;
    }

    // 3. Student-by-Student Skill Breakdown Table
    if (y > pageHeight - 45) {
      doc.addPage();
      y = 16;
    }
    doc.setTextColor(...SLATE_900);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text(`Student-by-Student Skill Report (${sortedStudents.length})`, marginX, y);
    y += 2.5;

    const studentRows = sortedStudents.map((s) => {
      const detailed = options.includeDetailedSkills ? options.skillsByStudent?.[s.uid] || [] : [];
      let skillsSummary: string;
      if (detailed.length > 0) {
        const formatted = detailed.slice(0, 4).map((sk) => {
          const name = formatSkillName(sk.skillId);
          if (typeof sk.latestScorePercentage === 'number') {
            return `${name} (${Math.round(sk.latestScorePercentage)}%)`;
          }
          return `${name} (${sk.proficiency || 'Beginner'})`;
        });
        const remaining = detailed.length - formatted.length;
        skillsSummary = remaining > 0 ? `${formatted.join(', ')} +${remaining} more` : formatted.join(', ');
      } else {
        skillsSummary =
          s.skillsCount > 0
            ? `${s.skillsCount} logged · ${s.verifiedAssessmentsCount} verified`
            : 'No skills logged yet';
      }

      const daysInactive = getDaysSinceActive(s.lastActiveDate);
      let statusNote = 'On Track';
      if (s.status !== 'active') {
        statusNote = 'Disabled';
      } else if (!s.onboardingCompleted) {
        statusNote = 'Diagnostic Pending';
      } else if (isStudentInactive(s.lastActiveDate, 7)) {
        statusNote = daysInactive === null ? 'Not active yet' : `Inactive ${daysInactive}d`;
      }

      return [
        s.rollNumber,
        s.studentCode ? `${s.displayLabel}\n${s.studentCode}` : s.displayLabel,
        s.classLabel,
        s.topDomain || (s.onboardingCompleted ? 'General' : 'Pending'),
        skillsSummary,
        `${s.roadmapCompletedCount}/${s.roadmapTotalCount}`,
        `${s.totalXp.toLocaleString('en-IN')} XP\n${s.streakDays}d streak`,
        statusNote,
      ];
    });

    autoTable(doc, {
      startY: y,
      margin: { left: marginX, right: marginX, bottom: 18 },
      head: [['Roll', 'Student', 'Class', 'Top Domain', 'Skills & Quiz Scores', 'Roadmap', 'XP / Streak', 'Status']],
      body: studentRows,
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 7.2,
        cellPadding: 2.2,
        textColor: SLATE_900,
        lineColor: [203, 213, 225],
        lineWidth: 0.2,
        valign: 'middle',
      },
      headStyles: {
        fillColor: BRAND_BLUE,
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 7.2,
      },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      columnStyles: {
        0: { cellWidth: 11, halign: 'center', font: 'courier', fontStyle: 'bold' },
        1: { cellWidth: 28, fontStyle: 'bold' },
        2: { cellWidth: 18 },
        3: { cellWidth: 20 },
        4: { cellWidth: 48 },
        5: { cellWidth: 15, halign: 'center', font: 'courier' },
        6: { cellWidth: 20, halign: 'right', font: 'courier' },
        7: { cellWidth: 'auto', fontSize: 7 },
      },
    });
    y = getLastTableY(doc, y + 20) + 8;

    // 4. Formal Institutional Sign-Off Block
    if (y > pageHeight - 36) {
      doc.addPage();
      y = 20;
    }
    const sigY = Math.max(y, pageHeight - 35);
    const sigW = (contentWidth - 16) / 3;
    const sigCols = [
      { title: `Prepared By (${options.preparedByRole})`, sub: options.preparedByName },
      { title: 'Academic / Skill Coordinator', sub: options.classLabel },
      { title: 'Principal & Institutional Seal', sub: `${options.schoolName} · ${reportSerial}` },
    ];
    sigCols.forEach((sc, idx) => {
      const sx = marginX + idx * (sigW + 8);
      doc.setDrawColor(...SLATE_400);
      doc.setLineWidth(0.3);
      doc.line(sx, sigY + 9, sx + sigW, sigY + 9);

      doc.setTextColor(...SLATE_900);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.4);
      doc.text(sc.title, sx, sigY + 13);

      doc.setTextColor(...SLATE_600);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.7);
      doc.text(sc.sub.slice(0, 40), sx, sigY + 16.8);
    });
  }

  // Footer & Page Numbers
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i += 1) {
    doc.setPage(i);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.25);
    doc.line(marginX, pageHeight - 12, pageWidth - marginX, pageHeight - 12);

    doc.setTextColor(...SLATE_400);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.text(
      `Kaushal Setu Class Skill Report · ${options.schoolName} · Support: ${SCHOOL_CONTACT.email}`,
      marginX,
      pageHeight - 7.5
    );
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - marginX, pageHeight - 7.5, {
      align: 'right',
    });
  }

  const schoolSlug = sanitizeFilenameSegment(options.schoolName);
  const classSlug = sanitizeFilenameSegment(options.classLabel);
  const dateStamp = new Date().toISOString().slice(0, 10);
  const filename = `${schoolSlug}-${classSlug}-skill-report-${dateStamp}.pdf`;
  const blob = doc.output('blob');
  const file = new File([blob], filename, { type: 'application/pdf' });

  return { blob, filename, file };
}
