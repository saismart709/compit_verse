import { jsPDF } from 'jspdf';

/**
 * Generates and downloads a structured, offline-ready PDF study pack or syllabus.
 * @param {Object} docConfig
 * @param {string} docConfig.filename - Output PDF filename (without .pdf or with .pdf)
 * @param {string} docConfig.title - Document main title
 * @param {string} docConfig.subtitle - Subtitle / exam category
 * @param {string} docConfig.badge - Badge label (e.g. "LOGIN-FREE RESOURCE")
 * @param {Array<{heading: string, bullets: string[]}>} docConfig.sections - Structured content sections
 * @param {string} [docConfig.sourceUrl] - Optional official reference URL
 */
export function downloadStudyPdf({
  filename,
  title,
  subtitle,
  badge = 'CompitVerse Free Open Study Pack',
  sections = [],
  sourceUrl,
}) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const maxLineWidth = pageWidth - margin * 2;
  let y = 52;

  const ensureSpace = (needed = 24) => {
    if (y + needed > pageHeight - 54) {
      doc.addPage();
      y = 52;
    }
  };

  // Top Header Banner
  doc.setFillColor(15, 23, 42); // slate-900
  doc.roundedRect(margin, y - 24, maxLineWidth, 74, 8, 8, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(96, 165, 250); // blue-400
  doc.text(badge.toUpperCase(), margin + 16, y - 6);

  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  const titleLines = doc.splitTextToSize(title, maxLineWidth - 32);
  doc.text(titleLines, margin + 16, y + 14);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(203, 213, 225);
  doc.text(subtitle, margin + 16, y + 36);

  y += 74;

  // Sections
  sections.forEach((section) => {
    ensureSpace(40);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(30, 64, 175); // blue-800
    doc.text(section.heading, margin, y);
    y += 6;

    doc.setDrawColor(219, 234, 254);
    doc.setLineWidth(1);
    doc.line(margin, y, pageWidth - margin, y);
    y += 16;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(30, 41, 59);

    section.bullets.forEach((bullet) => {
      const wrapped = doc.splitTextToSize(`•  ${bullet}`, maxLineWidth - 8);
      ensureSpace(wrapped.length * 14 + 6);
      doc.text(wrapped, margin + 4, y);
      y += wrapped.length * 14 + 5;
    });

    y += 10;
  });

  if (sourceUrl) {
    ensureSpace(34);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9.5);
    doc.setTextColor(71, 85, 105);
    doc.text(`Official Reference Portal: ${sourceUrl}`, margin, y);
    y += 18;
  }

  // Page footer on all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i += 1) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `CompitVerse — Free Competitive Exam Resource (No Login Required)  |  Page ${i} of ${totalPages}`,
      margin,
      pageHeight - 24
    );
  }

  const safeName = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
  doc.save(safeName);
}

/**
 * Generates a syllabus + preparation PDF dynamically for any exam program.
 */
export function downloadExamRoadmapPdf(exam) {
  downloadStudyPdf({
    filename: `${exam.id}-syllabus-strategy`,
    title: `${exam.fullName} — Syllabus & Preparation Guide`,
    subtitle: `Conducting Body: ${exam.conductingBody}  |  Category: ${exam.category}`,
    badge: `${exam.shortName} Official Blueprint & Prep Pack`,
    sourceUrl: exam.officialPortal,
    sections: [
      {
        heading: '1. Exam Overview & Selection Stages',
        bullets: [
          `Eligibility: ${exam.eligibility}`,
          `Selection Stages: ${exam.selectionStages.join(' -> ')}`,
          `Target Focus: ${exam.tagline}`,
        ],
      },
      {
        heading: '2. Core Syllabus Modules',
        bullets: exam.syllabusModules,
      },
      {
        heading: '3. Recommended Journals & Free Official Sources',
        bullets: [
          'NCERT Textbooks (Class 6 to 12) for General Science, Polity, History, and Geography (ncert.nic.in)',
          'Yojana & Kurukshetra monthly journals for socio-economic & rural policy essays (yojana.gov.in)',
          'PIB Ministry Releases & RBI Monthly Bulletin for authentic current affairs & banking metrics',
          `Official Notifications & Previous Papers: ${exam.officialPortal}`,
        ],
      },
      {
        heading: '4. 90-Day High-Yield Preparation Roadmap',
        bullets: [
          'Days 1-30: Complete core concept videos (English / Telugu / Hindi) and NCERT base notes.',
          'Days 31-60: Solve topic-wise Quant, Reasoning, and General Awareness sets with formula sheets.',
          'Days 61-90: Attempt full-length CBT mock tests, analyze weak zones, and revise monthly journals.',
        ],
      },
    ],
  });
}
