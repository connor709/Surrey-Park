import React, { useState } from 'react';
import { Hero, TrustSection, ProcessSection, Footer, FAQSection, PathwaysSection } from './components/LandingPage';
import { Quiz, Results } from './components/Quiz';
import { SegmentType, ContactDetails } from './types';
import { Phone, ShieldCheck } from 'lucide-react';

function App() {
  const [resultData, setResultData] = useState<{segment: SegmentType, contact: ContactDetails, answers: Record<string, string>} | null>(null);

  // When quiz completes, we just update state to show results IN PLACE of the quiz form
  const handleQuizComplete = (segment: SegmentType, contact: ContactDetails, answers: Record<string, string>) => {
    setResultData({ segment, contact, answers });
  };

  const handleReset = () => {
    setResultData(null);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 flex flex-col">
      {/* Header - Sticky */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        {/* Changed container to max-w-6xl for better centering on large screens */}
        <div className="max-w-6xl mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center cursor-pointer h-full py-2" onClick={handleReset}>
             <img 
               src="https://res.cloudinary.com/djox322kc/image/upload/v1765932519/IVF-Fertility-Clinic-London-Surrey-12-17-2025_12_47_AM_xllxdn.png" 
               alt="The Surrey Park Clinic" 
               className="h-full w-auto object-contain max-h-16"
             />
          </div>

          {/* Right Side: Trust Badge + Phone */}
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-brand-navy bg-brand-stone px-3 py-1 rounded-sm border border-gray-200">
               <ShieldCheck className="w-4 h-4 text-brand-gold" />
               <span className="text-[10px] font-bold tracking-wider uppercase">CQC Regulated</span>
            </div>

            <div className="flex flex-col items-end">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest hidden sm:block">Patient Team</span>
              <a href="tel:01483975641" className="text-lg font-serif font-bold text-brand-navy hover:text-brand-gold transition-colors flex items-center gap-2 whitespace-nowrap">
                <Phone className="w-4 h-4 sm:hidden" />
                <span>01483 975 641</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow">
        
        {!resultData ? (
          <>
            {/* Landing Page Mode: Hero contains the embedded Quiz */}
            <Hero 
              quizComponent={
                <Quiz onComplete={handleQuizComplete} />
              } 
            />
            <ProcessSection />
            <PathwaysSection />
            <TrustSection />
            <FAQSection />
          </>
        ) : (
          <div className="bg-brand-stone min-h-screen py-8 md:py-12">
            {/* Constrained width for results view as well */}
            <div className="max-w-5xl mx-auto px-4 lg:px-8">
              <Results 
                segment={resultData.segment} 
                contact={resultData.contact} 
                answers={resultData.answers}
              />
              <div className="text-center mt-8">
                <button onClick={handleReset} className="text-xs text-gray-400 underline hover:text-brand-navy">
                  Start New Assessment
                </button>
              </div>
            </div>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}

export default App;