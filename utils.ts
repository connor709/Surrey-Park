import { SegmentType } from './types';

export const trackEvent = (eventName: string, params: Record<string, any> = {}) => {
  console.log(`📡 GA4 Event: ${eventName}`, params);
};

export const determineSegment = (answers: Record<string, string>): SegmentType => {
  // Extract key metrics
  const age = answers['age'];
  const duration = answers['duration'];
  const history = answers['prior_treatment'];
  const factors = answers['known_factors'];
  const timeline = answers['timeline'];
  const bmi = answers['bmi'];
  const cycles = answers['cycles'];
  const pain = answers['pain'];

  // 1. HOT LOGIC (Urgent/Ready)
  const isOlder = ['38-40', '41-42', '43+'].includes(age);
  const isLongDuration = ['1-2y', '2y+'].includes(duration);
  const hasPriorIVF = history === 'ivf';
  const hasMedicalFactors = ['pcos', 'endo', 'male', 'tubes'].includes(factors);
  const isUrgentTimeline = timeline === 'asap';
  const isCycleIssue = ['irregular', 'absent'].includes(cycles);
  
  // If Age > 38 OR (Tried > 1y AND Urgent) OR Prior IVF OR Medical Factors -> HOT
  if (isOlder || (isLongDuration && isUrgentTimeline) || hasPriorIVF || hasMedicalFactors) {
    return 'HOT';
  }

  // 2. COLD LOGIC (Research/Early)
  // Young, short duration, no factors, researching
  if (age === '<30' && ['not_started', '<6m'].includes(duration) && timeline === 'research' && factors === 'none') {
    return 'COLD';
  }

  // 3. WARM LOGIC (Default - needs clarification/nurse triage)
  // E.g., High BMI, Irregular cycles but young, Unsure timeline
  return 'WARM';
};

export const saveProgress = (state: any) => {
  try {
    localStorage.setItem('spc_quiz_state', JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save state', e);
  }
};

export const loadProgress = () => {
  try {
    const saved = localStorage.getItem('spc_quiz_state');
    return saved ? JSON.parse(saved) : null;
  } catch (e) {
    return null;
  }
};

interface ReportSection {
  heading: string;
  content: string;
}

export const generateClinicalReport = (answers: Record<string, string>, name: string): ReportSection[] => {
  const sections: ReportSection[] = [];
  
  // 1. AGE & RESERVE ANALYSIS
  let ageText = "";
  const age = answers['age'];
  if (['<30', '30-34'].includes(age)) {
    ageText = "Your age places you in the peak fertility bracket. However, if cycles are irregular or conception hasn't occurred within 12 months, this warrants investigation into ovulatory or tubal causes.";
  } else if (['35-37'].includes(age)) {
    ageText = "You are in a pivotal fertility window. While natural conception is very likely, statistical models show a sharper decline in egg quality after 37. Proactive testing is highly recommended to baseline your ovarian reserve (AMH).";
  } else {
    ageText = "At this age stage, chromosomal health of the egg becomes the primary limiting factor. Time is your most valuable asset, and we generally advise moving directly to assisted reproductive technologies (ART) rather than expectant management.";
  }
  sections.push({
    heading: "Biological Timeline Analysis",
    content: `${name}, based on your profile, we have analyzed your timeline against clinical benchmarks. ${ageText}`
  });

  // 2. GYNAECOLOGICAL HEALTH & SYMPTOMS
  let gynaeText = "";
  const cycles = answers['cycles'];
  const pain = answers['pain'];
  const factors = answers['known_factors'];

  if (factors === 'pcos' || cycles === 'irregular' || cycles === 'absent') {
    gynaeText = "Your reported cycle history suggests potential ovulatory dysfunction (such as PCOS). This is one of the most treatable forms of infertility. Our protocol typically involves inducing ovulation while monitoring response to ensure safe, effective timing.";
  } else if (factors === 'endo' || pain === 'severe') {
    gynaeText = "The presence of significant pelvic pain or Endometriosis requires a tailored approach. Inflammation can affect egg quality and implantation. We may recommend an extended preparation phase or specific protocol to calm the uterine environment before transfer.";
  } else {
    gynaeText = "Your cycle regularity is a positive clinical sign. It suggests spontaneous ovulation is likely occurring, allowing us to focus our investigation on other factors such as tubal patency or sperm quality.";
  }
  sections.push({
    heading: "Gynaecological Health Profile",
    content: gynaeText
  });

  // 3. FACTOR-SPECIFIC RECOMMENDATION
  let factorText = "";
  const relationship = answers['relationship'];
  const bmi = answers['bmi'];
  const history = answers['history_pregnancies'];

  if (relationship === 'same_sex' || relationship === 'single') {
    factorText = "As you will require donor sperm, your pathway will involve a dedicated counselling session and donor selection appointment. We have excellent partnerships with major sperm banks to facilitate this process smoothly.";
  } else if (answers['known_factors'] === 'male') {
    factorText = "With indicated male factor issues, ICSI (Intracytoplasmic Sperm Injection) is often the gold standard treatment, yielding high fertilization rates even with lower sperm parameters.";
  }

  if (bmi === 'obese') {
    factorText += " We also noted your BMI range. Optimizing this closer to the healthy range can significantly improve response to stimulation drugs and reduce miscarriage risk. Our support team can provide nutritional guidance alongside treatment.";
  }

  if (history === 'miscarriage') {
    factorText += " Given your history of pregnancy loss, we would recommend a Recurrent Miscarriage Panel. This blood work helps identifying clotting or immune factors that might be preventing a pregnancy from progressing.";
  }

  if (factorText) {
    sections.push({
      heading: "Specific Clinical Considerations",
      content: factorText
    });
  }

  return sections;
};

export const getClinicalProtocol = (segment: SegmentType) => {
  switch (segment) {
    case 'HOT':
      return [
        "Priority 'One-Stop' Fertility Assessment (Scan + AMH + Semen Analysis)",
        "Review with Consultant (Fast-Track Pathway)",
        "Discuss IVF/ICSI or IUI protocols immediately"
      ];
    case 'WARM':
      return [
        "Initial Triage Call with Senior Fertility Nurse",
        "Review of previous history and gap analysis",
        "Book Baseline Diagnostic Package (Scan & Bloods)"
      ];
    case 'COLD':
      return [
        "Attend Fertility Awareness Open Evening",
        "Monitor ovulation using LH strips for 3 months",
        "Lifestyle optimization (Nutrition/Supplements)"
      ];
    default:
      return [];
  }
};