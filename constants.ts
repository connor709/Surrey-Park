import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 'goal',
    type: 'single',
    question: 'What is your primary goal right now?',
    options: [
      { label: 'Trying to conceive currently', value: 'conceive' },
      { label: 'Thinking about egg freezing', value: 'freeze' },
      { label: 'Fertility check / Future planning', value: 'check' },
    ],
  },
  {
    id: 'relationship',
    type: 'single',
    question: 'What is your relationship status?',
    subtext: 'This helps us understand if donor services might be required.',
    options: [
      { label: 'Heterosexual Couple', value: 'hetero' },
      { label: 'Same-Sex Couple (Female)', value: 'same_sex' },
      { label: 'Single / Solo Mum by Choice', value: 'single' },
    ],
  },
  {
    id: 'age',
    type: 'single',
    question: 'What is your age?',
    options: [
      { label: 'Under 30', value: '<30' },
      { label: '30 - 34', value: '30-34' },
      { label: '35 - 37', value: '35-37' },
      { label: '38 - 40', value: '38-40' },
      { label: '41 - 42', value: '41-42' },
      { label: '43+', value: '43+' },
    ],
  },
  {
    id: 'duration',
    type: 'single',
    question: 'How long have you been trying to conceive?',
    options: [
      { label: 'Not started yet', value: 'not_started' },
      { label: 'Less than 6 months', value: '<6m' },
      { label: '6 - 12 months', value: '6-12m' },
      { label: '1 - 2 years', value: '1-2y' },
      { label: 'Over 2 years', value: '2y+' },
    ],
  },
  {
    id: 'cycles',
    type: 'single',
    question: 'How regular are your menstrual cycles?',
    subtext: 'A regular cycle is typically between 21 and 35 days.',
    options: [
      { label: 'Regular (Predictable)', value: 'regular' },
      { label: 'Irregular (Varies widely)', value: 'irregular' },
      { label: 'Absent / Very rare', value: 'absent' },
      { label: 'Not applicable (e.g. on medication)', value: 'na' },
    ],
  },
  {
    id: 'pain',
    type: 'single',
    question: 'Do you experience severe pain during periods?',
    options: [
      { label: 'No, mild or manageable', value: 'mild' },
      { label: 'Yes, severe / debilitating', value: 'severe' },
      { label: 'Moderate', value: 'moderate' },
    ],
  },
  {
    id: 'history_pregnancies',
    type: 'single',
    question: 'Have you been pregnant before?',
    options: [
      { label: 'Never', value: 'never' },
      { label: 'Yes, have had live birth(s)', value: 'live_birth' },
      { label: 'Yes, but experienced miscarriage(s)', value: 'miscarriage' },
      { label: 'Yes, termination/ectopic', value: 'other' },
    ],
  },
  {
    id: 'prior_treatment',
    type: 'single',
    question: 'Have you undergone fertility treatment previously?',
    options: [
      { label: 'No, this is my first time', value: 'none' },
      { label: 'Yes, Ovulation Induction (Clomid/Letrozole)', value: 'meds' },
      { label: 'Yes, IUI (Insemination)', value: 'iui' },
      { label: 'Yes, IVF / ICSI', value: 'ivf' },
    ],
  },
  {
    id: 'known_factors',
    type: 'single',
    question: 'Do you have any known medical factors?',
    options: [
      { label: 'PCOS', value: 'pcos' },
      { label: 'Endometriosis', value: 'endo' },
      { label: 'Male Factor (Low sperm count/motility)', value: 'male' },
      { label: 'Tubal Blockage', value: 'tubes' },
      { label: 'None / Unsure', value: 'none' },
    ],
  },
  {
    id: 'bmi',
    type: 'single',
    question: 'Which range best describes your BMI?',
    subtext: 'BMI impacts medication dosage and success rates.',
    options: [
      { label: 'Under 19 (Underweight)', value: 'under' },
      { label: '19 - 24 (Healthy Range)', value: 'healthy' },
      { label: '25 - 29 (Overweight)', value: 'over' },
      { label: '30+ (Obese)', value: 'obese' },
    ],
  },
  {
    id: 'tests_status',
    type: 'single',
    question: 'Have you had recent fertility investigations?',
    options: [
      { label: 'No, I need to start from scratch', value: 'none' },
      { label: 'Basic bloods done (GP)', value: 'basic' },
      { label: 'Full workup done privately', value: 'full' },
    ],
  },
  {
    id: 'timeline',
    type: 'single',
    question: 'How quickly are you looking to start treatment?',
    options: [
      { label: 'Immediately / As soon as possible', value: 'asap' },
      { label: 'Within 3-6 months', value: 'soon' },
      { label: 'Just researching for the future', value: 'research' },
    ],
  },
];