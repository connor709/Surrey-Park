import React, { useState, useEffect } from 'react';
import { QUESTIONS } from '../constants';
import { Question, SegmentType, ContactDetails } from '../types';
import { trackEvent, determineSegment, saveProgress, generateClinicalReport, getClinicalProtocol } from '../utils';
import { ArrowRight, Check, ChevronLeft, Calendar, Phone, FileText, Download, Activity, Clock, AlertCircle, Stethoscope, ChevronRight } from 'lucide-react';

interface QuizProps {
  onComplete: (segment: SegmentType, contact: ContactDetails, answers: Record<string, string>) => void;
  onCancel?: () => void;
}

export const Quiz: React.FC<QuizProps> = ({ onComplete, onCancel }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contact, setContact] = useState<ContactDetails>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    gdpr: false,
  });

  const currentQuestion = QUESTIONS[step];
  const progress = ((step + 1) / (QUESTIONS.length + 1)) * 100;

  useEffect(() => {
    trackEvent('quiz_step_view', { step: step + 1, question_id: currentQuestion?.id || 'lead_form' });
  }, [step, currentQuestion]);

  const handleOptionSelect = (value: string) => {
    const newAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(newAnswers);
    saveProgress({ step: step + 1, answers: newAnswers });

    setTimeout(() => {
      setStep(step + 1);
    }, 250);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.gdpr) return alert('Please consent to communications to proceed.');
    
    setIsSubmitting(true);
    const segment = determineSegment(answers);
    
    trackEvent('quiz_complete', { segment, ...answers });
    
    setTimeout(() => {
      setIsSubmitting(false);
      onComplete(segment, contact, answers);
    }, 1500);
  };

  // Lead Form (Embedded Style)
  if (step === QUESTIONS.length) {
    return (
      <div className="w-full bg-white rounded-lg shadow-xl overflow-hidden border border-gray-100 animate-fade-in flex flex-col h-full min-h-[400px]">
        <div className="bg-brand-navy p-6 md:p-8 text-white text-center">
          <h3 className="text-xl md:text-2xl font-serif font-medium mb-2">Assessment Complete</h3>
          <p className="opacity-80 text-xs md:text-sm">Enter your details to generate your clinical report.</p>
        </div>
        <div className="p-6 md:p-10 flex-1 flex flex-col justify-center">
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">First Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full p-3 md:p-3.5 border border-gray-300 rounded bg-brand-stone/30 focus:bg-white focus:ring-1 focus:ring-brand-gold focus:border-brand-gold outline-none text-base"
                  value={contact.firstName}
                  onChange={(e) => setContact({...contact, firstName: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Last Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full p-3 md:p-3.5 border border-gray-300 rounded bg-brand-stone/30 focus:bg-white focus:ring-1 focus:ring-brand-gold focus:border-brand-gold outline-none text-base"
                  value={contact.lastName}
                  onChange={(e) => setContact({...contact, lastName: e.target.value})}
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Email</label>
              <input 
                required
                type="email" 
                className="w-full p-3 md:p-3.5 border border-gray-300 rounded bg-brand-stone/30 focus:bg-white focus:ring-1 focus:ring-brand-gold focus:border-brand-gold outline-none text-base"
                value={contact.email}
                onChange={(e) => setContact({...contact, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Mobile</label>
              <input 
                required
                type="tel" 
                className="w-full p-3 md:p-3.5 border border-gray-300 rounded bg-brand-stone/30 focus:bg-white focus:ring-1 focus:ring-brand-gold focus:border-brand-gold outline-none text-base"
                value={contact.phone}
                onChange={(e) => setContact({...contact, phone: e.target.value})}
              />
            </div>
            
            <div className="pt-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  required
                  checked={contact.gdpr}
                  onChange={(e) => setContact({...contact, gdpr: e.target.checked})}
                  className="mt-1 w-4 h-4 text-brand-gold rounded border-gray-300 focus:ring-brand-gold" 
                />
                <span className="text-xs text-gray-500 leading-tight">
                  I consent to The Surrey Park Clinic analyzing my data to provide treatment options. Privacy Policy.
                </span>
              </label>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full mt-4 bg-brand-gold hover:bg-brand-gold-dark text-white font-bold py-4 px-6 rounded shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70 text-base md:text-lg uppercase tracking-wider"
            >
              {isSubmitting ? 'Analyzing...' : 'Reveal My Report'}
              {!isSubmitting && <ArrowRight className="w-5 h-5" />}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Question Card (Embedded Style)
  return (
    <div className="w-full bg-white rounded-lg shadow-xl overflow-hidden border border-gray-100 flex flex-col h-full min-h-[320px] md:min-h-[480px]">
      <div className="h-1.5 bg-gray-100 w-full">
        <div 
          className="h-full bg-brand-gold transition-all duration-500 ease-out" 
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex-1 p-6 md:p-10 flex flex-col">
        <div className="flex justify-between items-center mb-6 md:mb-8">
          {step > 0 ? (
            <button 
              onClick={handleBack}
              className="text-gray-400 hover:text-brand-navy flex items-center gap-1.5 text-xs md:text-sm font-medium transition-colors"
            >
              <ChevronLeft className="w-3 h-3 md:w-4 md:h-4" /> Back
            </button>
          ) : <div></div>}
          <span className="text-[10px] md:text-xs font-bold text-brand-gold tracking-[0.2em] uppercase">
            Step {step + 1}/{QUESTIONS.length}
          </span>
        </div>

        <div className="mb-8 md:mb-10 animate-fade-in">
          <h2 className="text-xl md:text-3xl font-serif text-brand-navy mb-3 leading-tight">
            {currentQuestion.question}
          </h2>
          {currentQuestion.subtext && (
            <p className="text-gray-500 text-xs md:text-sm border-l-2 border-brand-gold pl-3 py-1">
              {currentQuestion.subtext}
            </p>
          )}
        </div>

        <div className="space-y-3 md:space-y-4 flex-1 overflow-y-auto pr-1 custom-scrollbar">
          {currentQuestion.options?.map((option) => (
            <button
              key={option.value}
              onClick={() => handleOptionSelect(option.value)}
              className={`w-full text-left p-3.5 md:p-5 rounded border transition-all duration-200 group flex items-center justify-between
                ${answers[currentQuestion.id] === option.value 
                  ? 'border-brand-gold bg-brand-stone ring-1 ring-brand-gold/50' 
                  : 'border-gray-200 hover:border-brand-gold hover:bg-brand-stone'
                }
              `}
            >
              <span className={`text-sm md:text-lg font-medium ${answers[currentQuestion.id] === option.value ? 'text-brand-navy' : 'text-gray-700'}`}>
                {option.label}
              </span>
              {answers[currentQuestion.id] === option.value && (
                <Check className="w-4 h-4 md:w-5 md:h-5 text-brand-gold" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

interface ResultsProps {
  segment: SegmentType;
  contact: ContactDetails;
  answers: Record<string, string>;
}

export const Results: React.FC<ResultsProps> = ({ segment, contact, answers }) => {
  useEffect(() => {
     window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const reportSections = generateClinicalReport(answers, contact.firstName);
  const nextSteps = getClinicalProtocol(segment);
  
  const getPathway = () => {
    switch(segment) {
      case 'HOT':
        return {
          header: "Priority Pathway Recommended",
          mainText: "Consultant-Led Fertility Assessment",
          subText: "Your profile indicates time-sensitive factors. We recommend bypassing general inquiries and proceeding to a diagnostic scan and consultation.",
          cta: "Book Assessment (£315)",
          secondary: "View Consultant Availability",
          urgency: "High: Priority slots held for your profile",
          icon: Activity
        };
      case 'WARM':
        return {
          header: "Exploratory Pathway Recommended",
          mainText: "Senior Nurse Discovery Call",
          subText: "You have options. A free 15-minute clinical triage with our nursing team will help you choose between IUI, IVF, or egg freezing.",
          cta: "Book Free Nurse Call",
          secondary: "Download Price List",
          urgency: "Medium: Appointments available this week",
          icon: Phone
        };
      case 'COLD':
      default:
        return {
          header: "Educational Pathway Recommended",
          mainText: "Fertility Awareness",
          subText: "You are in the information gathering phase. We recommend monitoring your cycle and attending our next open evening.",
          cta: "Download Info Pack",
          secondary: "Register for Open Evening",
          urgency: "Low: Learn at your own pace",
          icon: FileText
        };
    }
  };

  const pathway = getPathway();

  return (
    <div className="w-full bg-white rounded-xl shadow-2xl overflow-hidden animate-fade-in border-t-8 border-brand-gold">
      {/* Header */}
      <div className="bg-brand-stone border-b border-gray-200 p-8 text-center">
         <span className="inline-block py-1 px-3 bg-brand-navy text-white text-[10px] font-bold tracking-widest uppercase mb-4 rounded-sm">
           Clinical Assessment Report
         </span>
         <h1 className="text-3xl font-serif text-brand-navy mb-2">
           {contact.firstName}'s Fertility Profile
         </h1>
         <p className="text-gray-500 text-xs uppercase tracking-wide">
           ID: {Math.random().toString(36).substr(2, 9).toUpperCase()} • {new Date().toLocaleDateString()}
         </p>
      </div>

      <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">
        
        {/* Left: Clinical Narrative */}
        <div className="md:col-span-2 p-8 space-y-8">
          {reportSections.map((section, idx) => (
            <div key={idx}>
              <h3 className="text-sm font-bold text-brand-navy uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="text-brand-gold text-lg">•</span> {section.heading}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm text-justify">
                {section.content}
              </p>
            </div>
          ))}
          
          {/* New Section: Effective Next Steps */}
          <div className="bg-brand-navy/5 p-6 rounded-lg border border-brand-navy/10 mt-6">
             <h3 className="text-sm font-bold text-brand-navy uppercase tracking-wider mb-4 flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-brand-gold" />
                Recommended Clinical Protocol
             </h3>
             <ul className="space-y-3">
               {nextSteps.map((step, i) => (
                 <li key={i} className="flex items-start gap-3 text-sm text-brand-navy font-medium">
                   <div className="min-w-[20px] h-[20px] rounded-full bg-brand-gold/20 text-brand-gold flex items-center justify-center text-xs font-bold mt-0.5">
                     {i + 1}
                   </div>
                   {step}
                 </li>
               ))}
             </ul>
          </div>
        </div>

        {/* Right: Action Box */}
        <div className="bg-brand-stone/30 p-8 flex flex-col justify-between">
           <div>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-center mb-6">
                 <pathway.icon className="w-12 h-12 text-brand-gold mx-auto mb-4" />
                 <h2 className="text-lg font-serif font-bold text-brand-navy mb-2 leading-tight">{pathway.mainText}</h2>
                 <p className="text-xs text-gray-500 mb-4">{pathway.subText}</p>
                 <button className="w-full bg-brand-gold hover:bg-brand-gold-dark text-white font-bold py-3 px-4 rounded shadow transition-all text-sm uppercase tracking-wide mb-3">
                   {pathway.cta}
                 </button>
                 <button className="text-xs text-gray-500 underline hover:text-brand-gold">
                    {pathway.secondary}
                 </button>
              </div>

              <div className="flex items-start gap-3 p-4 bg-blue-50 rounded border border-blue-100">
                <AlertCircle className="w-5 h-5 text-brand-navy shrink-0" />
                <p className="text-[10px] text-brand-navy leading-relaxed">
                  <strong>Medical Disclaimer:</strong> This report is for information only. Results must be verified by a consultant.
                </p>
              </div>
           </div>
           
           <div className="mt-8 text-center">
             <p className="text-xs text-gray-400 mb-1">Need to speak to a human?</p>
             <a href="tel:01483975641" className="text-brand-navy font-serif font-bold text-lg">01483 975 641</a>
           </div>
        </div>

      </div>
    </div>
  );
};