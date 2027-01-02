import type { SectionDoc, StaffMemberDoc, StudentRosterDoc } from '../types/school';
import { SCHOOL_CONTACT } from './schoolSecurity';

export type LoginPdfScope = 'students' | 'teachers' | 'both';

export interface LoginDetailsPdfOptions {
  scope: LoginPdfScope;
  schoolName: string;
  city?: string;
  board?: string;
  students: StudentRosterDoc[];
  teachers: StaffMemberDoc[];
  sections: SectionDoc[];
  studentJoinCode?: string;
  teacherInviteCode?: string;
  includeStudentJoinCode?: boolean;
  includeTeacherInviteCode?: boolean;
  initialPins?: Record<string, string>;
  portalUrl?: string;
}

export interface GeneratedPdfResult {
  blob: Blob;
  filename: string;
  file: File;
}

const BRAND_BLUE: [number, number, number] = [37, 99, 235];
const SLATE_900: [number, number, number] = [15, 23, 42];
const SLATE_600: [number, number, number] = [71, 85, 105];
const SLATE_400: [number, number, number] = [148, 163, 184];
const SLATE_100: [number, number, number] = [241, 245, 249];
const BLUE_50: [number, number, number] = [239, 246, 255];
const BLUE_200: [number, number, number] = [191, 219, 254];
const INDIGO_700: [number, number, number] = [67, 56, 202];

function sanitizeFilenameSegment(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'school'
  );
}

function resolvePortalUrl(override?: string): string {
  if (override && override.trim()) return override.trim();
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}/login`;
  }
  return 'https://www.kaushalsetu.in/login';
}

function compareStudents(a: StudentRosterDoc, b: StudentRosterDoc): number {
  const gradeCmp = a.grade.localeCompare(b.grade, undefined, { numeric: true });
  if (gradeCmp !== 0) return gradeCmp;
  const classCmp = a.classLabel.localeCompare(b.classLabel, undefined, { numeric: true });
  if (classCmp !== 0) return classCmp;
  return a.rollNumber.localeCompare(b.rollNumber, undefined, { numeric: true });
}

function getSectionLabels(sectionIds: string[], sections: SectionDoc[]): string {
  if (!sectionIds || sectionIds.length === 0) return 'Not assigned yet';
  const lookup = new Map(sections.map((s) => [s.sectionId, s.label]));
  const labels = sectionIds.map((id) => lookup.get(id)).filter(Boolean) as string[];
  return labels.length > 0 ? labels.join(', ') : 'Assigned';
}

/**
 * Generates an A4 PDF containing Student and/or Teacher login sheets.
 * Lazy-loads jsPDF and jspdf-autotable so initial landing bundle size is unaffected.
 */
export async function generateLoginDetailsPdf(
  options: LoginDetailsPdfOptions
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
  const portalUrl = resolvePortalUrl(options.portalUrl);
  const generatedOn = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const schoolMeta = [options.city?.trim(), options.board?.trim()].filter(Boolean).join(' · ');

  const drawPageHeader = (subtitle: string, accent: [number, number, number]) => {
    doc.setFillColor(...accent);
    doc.rect(0, 0, pageWidth, 4, 'F');

    // Simple KS emblem box
    doc.setFillColor(...accent);
    doc.roundedRect(marginX, 11, 10, 10, 2, 2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('KS', marginX + 5, 17.5, { align: 'center' });

    doc.setTextColor(...SLATE_900);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(options.schoolName || 'Kaushal Setu School', marginX + 13.5, 15.8);

    doc.setTextColor(...SLATE_600);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    const metaLine = schoolMeta ? `${subtitle}  ·  ${schoolMeta}` : subtitle;
    doc.text(metaLine, marginX + 13.5, 20.6);

    doc.setTextColor(...SLATE_600);
    doc.setFontSize(7.5);
    doc.text(`Generated: ${generatedOn}`, pageWidth - marginX, 15, { align: 'right' });
    doc.setTextColor(...accent);
    doc.setFont('helvetica', 'bold');
    doc.text(portalUrl, pageWidth - marginX, 19.8, { align: 'right' });

    doc.setDrawColor(...BLUE_200);
    doc.setLineWidth(0.35);
    doc.line(marginX, 25.5, pageWidth - marginX, 25.5);

    return 31;
  };

  const drawInfoCard = (
    y: number,
    title: string,
    codeLabel: string | null,
    codeValue: string | null,
    steps: string[]
  ) => {
    const hasCode = Boolean(codeLabel && codeValue);
    const cardHeight = 25;
    doc.setFillColor(...BLUE_50);
    doc.setDrawColor(...BLUE_200);
    doc.setLineWidth(0.3);
    doc.roundedRect(marginX, y, contentWidth, cardHeight, 2.5, 2.5, 'FD');

    doc.setTextColor(...SLATE_900);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text(title, marginX + 4, y + 6);

    doc.setTextColor(...SLATE_600);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    const maxStepWidth = hasCode ? contentWidth - 56 : contentWidth - 8;
    steps.forEach((step, idx) => {
      const clipped = doc.splitTextToSize(`${idx + 1}. ${step}`, maxStepWidth)[0] || step;
      doc.text(clipped, marginX + 4, y + 11.2 + idx * 4.5);
    });

    if (hasCode && codeLabel && codeValue) {
      const boxW = 46;
      const boxX = pageWidth - marginX - boxW - 3.5;
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(...BRAND_BLUE);
      doc.setLineWidth(0.4);
      doc.roundedRect(boxX, y + 4.2, boxW, 16.5, 2, 2, 'FD');

      doc.setTextColor(...SLATE_600);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.5);
      doc.text(codeLabel.toUpperCase(), boxX + boxW / 2, y + 9.2, { align: 'center' });

      doc.setTextColor(...BRAND_BLUE);
      doc.setFont('courier', 'bold');
      doc.setFontSize(12);
      doc.text(codeValue, boxX + boxW / 2, y + 16.2, { align: 'center' });
    }

    return y + cardHeight + 6;
  };

  const renderStudentSection = () => {
    let y = drawPageHeader('Kaushal Setu · Student Login Details Sheet', BRAND_BLUE);
    const includeCode = Boolean(options.includeStudentJoinCode && options.studentJoinCode);
    y = drawInfoCard(
      y,
      'How students sign in',
      includeCode ? 'School Join Code' : null,
      includeCode ? options.studentJoinCode || null : null,
      [
        `Open ${portalUrl} and select the Student tab.`,
        'Enter your Login ID (Student ID) and your private 6-digit PIN.',
        'New students can register using Roll Number, Class, and the School Join Code.',
      ]
    );

    const sortedStudents = [...options.students].sort(compareStudents);

    doc.setTextColor(...SLATE_900);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(`Student Roster (${sortedStudents.length})`, marginX, y);
    y += 3;

    if (sortedStudents.length === 0) {
      doc.setFillColor(...SLATE_100);
      doc.roundedRect(marginX, y + 2, contentWidth, 22, 2, 2, 'F');
      doc.setTextColor(...SLATE_600);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.text(
        'No students are registered yet. Share the School Join Code above or use Bulk Register to add students.',
        pageWidth / 2,
        y + 14.5,
        { align: 'center' }
      );
      return;
    }

    const rows = sortedStudents.map((s) => {
      const initialPin =
        options.initialPins?.[s.uid] ||
        (s.studentCode ? options.initialPins?.[s.studentCode] : undefined) ||
        '';
      return [
        s.rollNumber,
        s.displayLabel,
        s.classLabel,
        s.studentCode || 'Use Class + Roll No',
        s.status === 'active' ? 'Active' : 'Disabled',
        initialPin ? initialPin : '_ _ _ _ _ _  (Private)',
      ];
    });

    autoTable(doc, {
      startY: y + 2,
      margin: { left: marginX, right: marginX, bottom: 18 },
      head: [['Roll', 'Student Name', 'Class', 'Login ID (Student ID)', 'Status', '6-Digit PIN']],
      body: rows,
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 8,
        cellPadding: 2.6,
        textColor: SLATE_900,
        lineColor: [203, 213, 225],
        lineWidth: 0.2,
        valign: 'middle',
      },
      headStyles: {
        fillColor: BRAND_BLUE,
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 7.5,
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252],
      },
      columnStyles: {
        0: { cellWidth: 14, halign: 'center', font: 'courier', fontStyle: 'bold' },
        1: { cellWidth: 36, fontStyle: 'bold' },
        2: { cellWidth: 24 },
        3: { cellWidth: 46, font: 'courier', textColor: [29, 78, 216] },
        4: { cellWidth: 17, halign: 'center' },
        5: { cellWidth: 'auto', font: 'courier', textColor: SLATE_600 },
      },
    });
  };

  const renderTeacherSection = () => {
    let y = drawPageHeader('Kaushal Setu · Teacher Login Details Sheet', INDIGO_700);
    const includeCode = Boolean(options.includeTeacherInviteCode && options.teacherInviteCode);
    y = drawInfoCard(
      y,
      'How teachers sign in or register',
      includeCode ? 'Teacher Invite Code' : null,
      includeCode ? options.teacherInviteCode || null : null,
      [
        `Open ${portalUrl} and select the Teacher / Principal tab.`,
        'Existing teachers: sign in with your registered Email and private Password.',
        'New teachers: choose Register, enter your Email, Password, and the Teacher Invite Code.',
      ]
    );

    const sortedTeachers = [...options.teachers].sort((a, b) =>
      a.fullName.localeCompare(b.fullName)
    );

    doc.setTextColor(...SLATE_900);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(`Teacher Accounts (${sortedTeachers.length})`, marginX, y);
    y += 3;

    if (sortedTeachers.length === 0) {
      doc.setFillColor(...SLATE_100);
      doc.roundedRect(marginX, y + 2, contentWidth, 20, 2, 2, 'F');
      doc.setTextColor(...SLATE_600);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.text(
        'No teachers have registered yet. Share this sheet so teachers can join with the Teacher Invite Code above.',
        pageWidth / 2,
        y + 13.5,
        { align: 'center' }
      );

      // Include a clean blank onboarding log so the Principal can print & circulate it
      autoTable(doc, {
        startY: y + 28,
        margin: { left: marginX, right: marginX, bottom: 18 },
        head: [['Teacher Name', 'Official Email', 'Assigned Class / Section', 'Registered?']],
        body: Array.from({ length: 8 }, () => ['', '', '', '']),
        theme: 'grid',
        styles: {
          minCellHeight: 10,
          fontSize: 8,
          lineColor: [203, 213, 225],
          lineWidth: 0.25,
        },
        headStyles: {
          fillColor: INDIGO_700,
          textColor: [255, 255, 255],
          fontStyle: 'bold',
          fontSize: 7.5,
        },
        columnStyles: {
          0: { cellWidth: 46 },
          1: { cellWidth: 62 },
          2: { cellWidth: 48 },
          3: { cellWidth: 'auto' },
        },
      });
      return;
    }

    const rows = sortedTeachers.map((t) => [
      t.fullName,
      t.email,
      t.status === 'active' ? 'Active' : t.status === 'pending' ? 'Pending' : 'Disabled',
      getSectionLabels(t.assignedSectionIds, options.sections),
      'Private (or Forgot password?)',
    ]);

    autoTable(doc, {
      startY: y + 2,
      margin: { left: marginX, right: marginX, bottom: 18 },
      head: [['Teacher Name', 'Registered Email', 'Status', 'Assigned Classes', 'Password']],
      body: rows,
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 8,
        cellPadding: 2.8,
        textColor: SLATE_900,
        lineColor: [203, 213, 225],
        lineWidth: 0.2,
        valign: 'middle',
      },
      headStyles: {
        fillColor: INDIGO_700,
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 7.5,
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252],
      },
      columnStyles: {
        0: { cellWidth: 34, fontStyle: 'bold' },
        1: { cellWidth: 50, textColor: [29, 78, 216] },
        2: { cellWidth: 18, halign: 'center' },
        3: { cellWidth: 38 },
        4: { cellWidth: 'auto', textColor: SLATE_600, fontSize: 7.3 },
      },
    });
  };

  if (options.scope === 'students') {
    renderStudentSection();
  } else if (options.scope === 'teachers') {
    renderTeacherSection();
  } else {
    renderTeacherSection();
    doc.addPage();
    renderStudentSection();
  }

  // Stamp confidential footer & page numbers on every page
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
      `Confidential School Copy · Passwords and existing student PINs stay private · Support: ${SCHOOL_CONTACT.email}`,
      marginX,
      pageHeight - 7.5
    );
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - marginX, pageHeight - 7.5, {
      align: 'right',
    });
  }

  const slug = sanitizeFilenameSegment(options.schoolName);
  const dateStamp = new Date().toISOString().slice(0, 10);
  const scopeTag =
    options.scope === 'both'
      ? 'school-login-pack'
      : options.scope === 'teachers'
      ? 'teacher-login-details'
      : 'student-login-details';
  const filename = `${slug}-${scopeTag}-${dateStamp}.pdf`;
  const blob = doc.output('blob');
  const file = new File([blob], filename, { type: 'application/pdf' });

  return { blob, filename, file };
}

export function triggerPdfDownload(result: GeneratedPdfResult): void {
  const url = URL.createObjectURL(result.blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = result.filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Uses the native Web Share API to share the PDF file (WhatsApp, Gmail, Drive, etc.)
 * when supported by the browser/device; otherwise downloads the PDF cleanly.
 */
export async function shareOrDownloadPdf(
  result: GeneratedPdfResult,
  title: string,
  text: string
): Promise<'shared' | 'downloaded' | 'cancelled'> {
  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function'
  ) {
    try {
      if (navigator.canShare({ files: [result.file] })) {
        await navigator.share({
          files: [result.file],
          title,
          text,
        });
        return 'shared';
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'cancelled';
      }
    }
  }

  triggerPdfDownload(result);
  return 'downloaded';
}
