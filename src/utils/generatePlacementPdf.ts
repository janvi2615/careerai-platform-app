import { jsPDF } from 'jspdf';
import { StudentProfile, PredictionResult, SkillGapItem } from '../types';

interface GenerateReportOptions {
  profile: StudentProfile;
  prediction: PredictionResult;
  skillGaps: SkillGapItem[];
}

export const generatePlacementPdf = ({ profile, prediction, skillGaps }: GenerateReportOptions): jsPDF => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  // --- BRAND HEADER BANNER ---
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, pageWidth, 28, 'F');

  // Accent gradient line
  doc.setFillColor(99, 102, 241); // indigo-500
  doc.rect(0, 27, pageWidth, 1.5, 'F');

  // Logo / Brand
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('CareerAI', margin, 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(165, 180, 252); // indigo-200
  doc.text('CAMPUS PLACEMENT & SKILL PERFORMANCE AUDIT', margin + 27, 13);

  // Document metadata right aligned
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184); // slate-400
  const dateStr = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  doc.text(`Report ID: CAI-${profile.rollNumber || '2024CSE'}-${new Date().getFullYear()}`, pageWidth - margin, 11, { align: 'right' });
  doc.text(`Generated: ${dateStr} • Status: Verified`, pageWidth - margin, 16, { align: 'right' });
  doc.text(`Audit Model: CareerAI ML Engine v2.4`, pageWidth - margin, 21, { align: 'right' });

  let y = 35;

  // --- CANDIDATE PROFILE SUMMARY CARD ---
  doc.setFillColor(248, 250, 252); // slate-50
  doc.setDrawColor(226, 232, 240); // slate-200
  doc.roundedRect(margin, y, contentWidth, 32, 2.5, 2.5, 'FD');

  // Candidate Name & Details
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(15, 23, 42);
  doc.text(profile.name, margin + 4, y + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`${profile.degree} in ${profile.branch} • Batch ${profile.academicYear}`, margin + 4, y + 13);
  doc.text(`Target Specialization: `, margin + 4, y + 19);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(79, 70, 229); // indigo-600
  doc.text(profile.targetRole, margin + 35, y + 19);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text(`College: ${profile.collegeTier} Institution${profile.rollNumber ? ` • Roll No: ${profile.rollNumber}` : ''} • Email: ${profile.email}`, margin + 4, y + 25);

  // Right-side badge in profile card (CGPA + Standing)
  const rightBoxWidth = 52;
  const rightBoxX = pageWidth - margin - rightBoxWidth - 3;
  doc.setFillColor(238, 242, 255); // indigo-50
  doc.setDrawColor(199, 210, 254); // indigo-200
  doc.roundedRect(rightBoxX, y + 4, rightBoxWidth, 24, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(67, 56, 202); // indigo-700
  doc.text('ACADEMIC CGPA', rightBoxX + rightBoxWidth / 2, y + 9, { align: 'center' });
  doc.setFontSize(13);
  doc.setTextColor(15, 23, 42);
  doc.text(`${profile.cgpa.toFixed(1)} / 10.0`, rightBoxX + rightBoxWidth / 2, y + 16, { align: 'center' });
  doc.setFontSize(7);
  doc.setTextColor(5, 150, 105); // emerald-600
  doc.setFont('helvetica', 'bold');
  doc.text(`Top ${Math.max(1, 100 - prediction.percentileInBatch)}% Projected`, rightBoxX + rightBoxWidth / 2, y + 22, { align: 'center' });

  y += 38;

  // --- SECTION: PREDICTIVE PLACEMENT PERFORMANCE ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text('1. Predictive Placement Metrics & CTC Forecast', margin, y);

  // Rubric tag
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(79, 70, 229);
  doc.text('(Weighted Rubric: CGPA 25% • DSA 30% • Skills 25% • Projects & ATS 20%)', margin + 82, y);

  y += 4;

  // 4 Metric KPI Cards
  const kpiWidth = (contentWidth - 9) / 4;
  const kpiHeight = 22;

  const kpis = [
    {
      title: 'Placement Readiness',
      val: `${prediction.overallProbability}%`,
      sub: 'Weighted Live Score',
      color: [16, 185, 129], // emerald
      bg: [236, 253, 245],
      border: [167, 243, 208],
    },
    {
      title: 'Projected CTC Band',
      val: `Rs ${prediction.expectedCtcRange.min.toFixed(1)} - ${prediction.expectedCtcRange.max.toFixed(1)} LPA`,
      sub: 'Profile-based Estimate',
      color: [79, 70, 229], // indigo
      bg: [238, 242, 255],
      border: [199, 210, 254],
    },
    {
      title: 'Batch Percentile',
      val: `${prediction.percentileInBatch}th %ile`,
      sub: `Top ${Math.max(1, 100 - prediction.percentileInBatch)}% Projected`,
      color: [14, 165, 233], // sky
      bg: [240, 249, 255],
      border: [186, 230, 253],
    },
    {
      title: 'DSA & Projects',
      val: `${profile.problemsSolved} Solved`,
      sub: `${profile.projectsCount} Projects • ${profile.internshipsCount} Internships`,
      color: [147, 51, 234], // purple
      bg: [250, 245, 255],
      border: [233, 213, 255],
    },
  ];

  kpis.forEach((kpi, index) => {
    const kpiX = margin + index * (kpiWidth + 3);
    doc.setFillColor(kpi.bg[0], kpi.bg[1], kpi.bg[2]);
    doc.setDrawColor(kpi.border[0], kpi.border[1], kpi.border[2]);
    doc.roundedRect(kpiX, y, kpiWidth, kpiHeight, 1.5, 1.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(71, 85, 105);
    doc.text(kpi.title.toUpperCase(), kpiX + 3, y + 5);

    doc.setFontSize(10.5);
    doc.setTextColor(kpi.color[0], kpi.color[1], kpi.color[2]);
    doc.text(kpi.val, kpiX + 3, y + 12);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(100, 116, 139);
    doc.text(kpi.sub, kpiX + 3, y + 18);
  });

  y += kpiHeight + 6;

  // --- TIER-WISE CONVERSION PROBABILITIES ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('Tier-Wise Campus Offer Likelihood Breakup:', margin, y);
  y += 4;

  const tiers = [
    { label: 'Tier 1 Product / Top Tech (Rs 18-45 LPA)', prob: prediction.tierBreakdown.tier1Product, trend: prediction.tierBreakdown.tier1Product >= 70 ? 'Competitive' : 'Building' },
    { label: 'Tier 2 Startups / Unicorns (Rs 10-22 LPA)', prob: prediction.tierBreakdown.tier2Unicorn, trend: prediction.tierBreakdown.tier2Unicorn >= 70 ? 'Strong Fit' : 'In Progress' },
    { label: 'Fast-Paced Startups (Rs 10-18 LPA)', prob: prediction.tierBreakdown.startupGrowth, trend: prediction.tierBreakdown.startupGrowth >= 70 ? 'Strong Fit' : 'In Progress' },
    { label: 'Service & Enterprise IT (Rs 4-9 LPA)', prob: prediction.tierBreakdown.tier3Enterprise, trend: prediction.tierBreakdown.tier3Enterprise >= 75 ? 'Eligible' : 'Foundation' },
  ];

  tiers.forEach((t) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(30, 41, 59);
    doc.text(t.label, margin + 2, y + 3.5);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(`${t.prob}%`, margin + 98, y + 3.5, { align: 'right' });

    // Progress Bar Track
    const barX = margin + 102;
    const barWidth = 60;
    doc.setFillColor(226, 232, 240);
    doc.roundedRect(barX, y + 1, barWidth, 3, 1, 1, 'F');

    // Progress Bar Fill
    const fillWidth = (barWidth * t.prob) / 100;
    doc.setFillColor(79, 70, 229);
    doc.roundedRect(barX, y + 1, fillWidth, 3, 1, 1, 'F');

    doc.setFontSize(6.5);
    doc.setTextColor(5, 150, 105);
    doc.text(t.trend, barX + barWidth + 3, y + 3.5);

    y += 6;
  });

  y += 4;

  // --- SECTION: VERIFIED SKILLS & COMPETENCY MATRIX ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Verified Skills & Technical Competencies', margin, y);
  y += 4;

  // Table Header
  doc.setFillColor(241, 245, 249); // slate-100
  doc.setDrawColor(203, 213, 225);
  doc.rect(margin, y, contentWidth, 6, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(51, 65, 85);
  doc.text('SKILL / TECHNOLOGY', margin + 3, y + 4.2);
  doc.text('DOMAIN CATEGORY', margin + 70, y + 4.2);
  doc.text('PROFICIENCY', margin + 125, y + 4.2);
  doc.text('VERIFICATION STATUS', margin + 155, y + 4.2);

  y += 6;

  const topSkills = profile.skills.slice(0, 6);
  topSkills.forEach((s) => {
    doc.setDrawColor(241, 245, 249);
    doc.line(margin, y + 6, margin + contentWidth, y + 6);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(30, 41, 59);
    doc.text(s.name, margin + 3, y + 4.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(100, 116, 139);
    doc.text(s.category.toUpperCase().replace('_', ' '), margin + 70, y + 4.2);

    // Score bar & text
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(67, 56, 202);
    doc.text(`${s.level}%`, margin + 125, y + 4.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    if (s.verified) {
      doc.setTextColor(5, 150, 105);
      doc.text('Verified (Projects & Tests)', margin + 155, y + 4.2);
    } else {
      doc.setTextColor(148, 163, 184);
      doc.text('Self-Reported', margin + 155, y + 4.2);
    }

    y += 6;
  });

  y += 4;

  // --- SECTION: SKILL-GAP REMEDIATION ROADMAP ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text(`3. Target Role Skill-Gap Audit (${profile.targetRole})`, margin, y);
  y += 4;

  // Table Header
  doc.setFillColor(254, 242, 242); // red-50
  doc.setDrawColor(254, 202, 202);
  doc.rect(margin, y, contentWidth, 6, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(153, 27, 27);
  doc.text('TARGET SKILL REQUIREMENT', margin + 3, y + 4.2);
  doc.text('CURRENT / BENCHMARK', margin + 70, y + 4.2);
  doc.text('GAP DEFICIT', margin + 115, y + 4.2);
  doc.text('PRIORITY', margin + 140, y + 4.2);
  doc.text('EST. EFFORT', margin + 162, y + 4.2);

  y += 6;

  const topGaps = skillGaps.slice(0, 4);
  topGaps.forEach((gap) => {
    doc.setDrawColor(241, 245, 249);
    doc.line(margin, y + 6, margin + contentWidth, y + 6);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(30, 41, 59);
    doc.text(gap.skill, margin + 3, y + 4.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(100, 116, 139);
    doc.text(`${gap.currentLevel}% / Req: ${gap.requiredLevel}%`, margin + 70, y + 4.2);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(225, 29, 72);
    doc.text(`-${gap.gap}%`, margin + 115, y + 4.2);

    // Priority badge
    if (gap.priority === 'High') {
      doc.setTextColor(185, 28, 28);
    } else if (gap.priority === 'Medium') {
      doc.setTextColor(217, 119, 6);
    } else {
      doc.setTextColor(71, 85, 105);
    }
    doc.text(gap.priority, margin + 140, y + 4.2);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(`${gap.estimatedHours} hrs`, margin + 162, y + 4.2);

    y += 6;
  });

  y += 5;

  // --- SECTION: STRATEGIC RECRUITER TAKEAWAYS & ADVICE ---
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, 24, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text('AI Recommendation & Placement Strategy Takeaway:', margin + 4, y + 5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(51, 65, 85);

  const advicePoints = prediction.simulationAdvice && prediction.simulationAdvice.length > 0 
    ? prediction.simulationAdvice.slice(0, 2)
    : [
        `Build and deploy role-aligned ${profile.targetRole} projects with clean documentation and live demos.`,
        'Solve structured DSA problems consistently and optimize your resume keywords for ATS screening.',
      ];

  advicePoints.forEach((adv, i) => {
    doc.text(`• ${adv}`, margin + 4, y + 11 + i * 5, { maxWidth: contentWidth - 8 });
  });

  // --- FOOTER & COMPLIANCE DISCLAIMER ---
  const footerY = pageHeight - 12;
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, footerY - 4, pageWidth - margin, footerY - 4);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(148, 163, 184);
  doc.text(
    `CONFIDENTIAL REPORT: CareerAI Placement Engine • Candidate: ${profile.name} • ID #CAI-${new Date().getFullYear()}-${profile.id.slice(-6).toUpperCase()}`,
    margin,
    footerY
  );
  doc.text(
    'Weighted Placement Benchmarking • Page 1 of 1',
    pageWidth - margin,
    footerY,
    { align: 'right' }
  );

  return doc;
};
