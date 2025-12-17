import React, { ReactNode } from 'react';
import { Shield, Clock, User, MapPin, Award, CheckCircle, Lightbulb, CalendarCheck, Compass, Coffee } from 'lucide-react';

interface HeroProps {
  quizComponent: ReactNode;
}

export const Hero: React.FC<HeroProps> = ({ quizComponent }) => {
  return (
    <div className="relative w-full overflow-hidden bg-brand-stone min-h-[700px] flex items-center">
       {/* High Quality Background Image */}
       <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=2068&q=80" 
          alt="Modern Clinic Interior" 
          className="w-full h-full object-cover"
        />
        {/* Premium Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-stone via-brand-stone/90 to-brand-stone/30"></div>
        {/* Texture Overlay */}
        <div className="absolute inset-0 opacity-40 mix-blend-multiply" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>
      </div>

      {/* Content Container - max-w-6xl for alignment */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 lg:px-8 py-8 md:py-16 flex flex-col lg:flex-row items-center gap-12">
        
        {/* Left Side: Copy - Increased width share to 55% to prevent heading wrap */}
        <div className="w-full lg:w-[55%] text-center lg:text-left pt-8 lg:pt-0">
          <div className="flex items-center justify-center lg:justify-start gap-2 mb-8">
            <span className="text-brand-navy font-bold tracking-widest text-[10px] uppercase bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200 flex items-center gap-2 shadow-sm">
              <Award className="w-4 h-4 text-brand-gold" />
              Partnership with London Womens Clinic
            </span>
          </div>
          {/* Adjusted typography: lg:text-5xl to fit width, xl:text-6xl for large screens, tighter tracking */}
          <h1 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-serif text-brand-navy mb-6 leading-[1.1] drop-shadow-sm tracking-tight">
            Expert fertility care, <br/>
            <span className="text-brand-gold italic">tailored to your life.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
            Every journey is unique. Complete our <span className="font-semibold text-brand-navy">clinical assessment</span> to receive a personalized pathway recommendation from our specialists.
          </p>
          
          {/* VISIBLE ON MOBILE NOW: Changed 'hidden lg:flex' to 'flex flex-col' with responsive alignment */}
          <div className="flex flex-col gap-3 lg:gap-4 mb-8 lg:mb-0 items-center lg:items-start">
            <div className="flex items-center gap-3 text-brand-navy font-medium">
              <CheckCircle className="w-5 h-5 text-brand-gold shrink-0" />
              <span className="text-sm md:text-base text-left">No waiting lists - start immediately</span>
            </div>
            <div className="flex items-center gap-3 text-brand-navy font-medium">
              <CheckCircle className="w-5 h-5 text-brand-gold shrink-0" />
              <span className="text-sm md:text-base text-left">Personalized, lower-drug protocols</span>
            </div>
            <div className="flex items-center gap-3 text-brand-navy font-medium">
              <CheckCircle className="w-5 h-5 text-brand-gold shrink-0" />
              <span className="text-sm md:text-base text-left">Consultant-led continuity of care</span>
            </div>
          </div>

          <div className="mt-8 bg-brand-gold/15 backdrop-blur-sm border border-brand-gold/30 rounded-lg p-4 flex items-start gap-4 max-w-md mx-auto lg:mx-0 shadow-sm">
             <div className="bg-brand-gold/20 p-2 rounded-full shrink-0">
               <Lightbulb className="w-5 h-5 text-brand-gold-dark" strokeWidth={2.5} />
             </div>
             <div className="text-left">
               <h3 className="font-bold text-brand-navy text-sm mb-1">Confused by your options?</h3>
               <p className="text-xs text-brand-navy/80 leading-relaxed">
                 Get a clear, personalized roadmap in just 2 minutes.
               </p>
             </div>
          </div>

        </div>

        {/* Right Side: Embedded Quiz - 45% width */}
        <div className="w-full lg:w-[45%] max-w-lg lg:max-w-xl relative animate-fade-in">
           {/* Decorative elements behind quiz */}
           <div className="absolute -top-8 -right-8 w-48 h-48 bg-brand-gold/20 rounded-full blur-2xl"></div>
           <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-brand-navy/10 rounded-full blur-2xl"></div>
           
           <div className="relative z-10 h-full transform transition-transform hover:scale-[1.01] duration-500">
             {quizComponent}
           </div>
        </div>

      </div>
    </div>
  );
};

export const PathwaysSection = () => {
  return (
    <div className="bg-brand-stone/30 py-20 relative border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-brand-navy mb-4">We meet you where you are</h2>
          <div className="w-20 h-0.5 bg-brand-gold mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">Whether you're ready to start or just exploring, we have a pathway for you.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1: Ready Now */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-brand-gold"></div>
            <div className="w-14 h-14 bg-brand-stone rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-gold/10 transition-colors">
              <CalendarCheck className="w-7 h-7 text-brand-navy" />
            </div>
            <h3 className="text-xl font-bold text-brand-navy mb-3">Ready Now</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Ready to start in 0-3 months? See your next 7 days: prep checklist, what to bring, and 2 suggested slots.
            </p>
            <span className="text-brand-gold font-bold text-sm flex items-center gap-2 uppercase tracking-wide">
              Book right away
            </span>
          </div>

          {/* Card 2: Need Clarity */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-brand-navy/30"></div>
            <div className="w-14 h-14 bg-brand-stone rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-gold/10 transition-colors">
              <Compass className="w-7 h-7 text-brand-navy" />
            </div>
            <h3 className="text-xl font-bold text-brand-navy mb-3">Need Clarity</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              3-6 months out or not sure? Get your pathway guide + nurse call form. Sort questions before deciding.
            </p>
             <span className="text-brand-navy font-bold text-sm flex items-center gap-2 uppercase tracking-wide">
              Get Guidance
            </span>
          </div>

          {/* Card 3: Research Phase */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gray-200"></div>
            <div className="w-14 h-14 bg-brand-stone rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-gold/10 transition-colors">
              <Coffee className="w-7 h-7 text-brand-navy" />
            </div>
            <h3 className="text-xl font-bold text-brand-navy mb-3">Research Phase</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Just planning ahead? Grab your next-steps checklist with GP labs and when to book. No rush.
            </p>
             <span className="text-gray-500 font-bold text-sm flex items-center gap-2 uppercase tracking-wide">
              Plan Ahead
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const TrustSection = () => {
  const features = [
    {
      icon: Shield,
      title: "Evidence-Based Care",
      desc: "Founded by leading specialists, we prioritize safer, lower-drug approaches focusing on long-term health."
    },
    {
      icon: Clock,
      title: "No Waiting Lists",
      desc: "Time is valuable. Our streamlined pathways ensure you can start your treatment immediately."
    },
    {
      icon: User,
      title: "Personalized Plans",
      desc: "We treat the patient, not just the test results. Your pathway is bespoke to your body and history."
    }
  ];

  return (
    <div className="bg-white py-20 relative">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/linen.png")' }}></div>
      <div className="max-w-6xl mx-auto px-4 lg:px-8 relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
            {/* Left Column: Content */}
            <div className="w-full lg:w-1/2 lg:sticky lg:top-24">
                <div className="inline-block w-16 h-1 bg-brand-gold mb-6"></div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-brand-navy mb-6 leading-tight">
                    Why choose <br/> The Surrey Park Clinic?
                </h2>
                <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                    <p>
                        Navigating fertility treatment can feel overwhelming. We exist to provide clarity, clinical excellence, and compassion in equal measure.
                    </p>
                    <p>
                        Located in the quiet sanctuary of the Surrey Research Park, we offer a distinct alternative to busy hospital environments. Our partnership with the <strong>London Women's Clinic</strong> grants you access to world-class laboratories and donor banks, while ensuring you receive the personalized, continuity of care that only a dedicated local team can provide.
                    </p>
                    <p>
                        We directly address the frustrations often found elsewhere: <strong>no waiting lists</strong>, full <strong>cost transparency</strong>, and <strong>consultant-led appointments</strong> from your very first visit. We don't believe in "one-size-fits-all"; we believe in a plan that fits you.
                    </p>
                </div>
            </div>

            {/* Right Column: Vertical Cards */}
            <div className="w-full lg:w-1/2 flex flex-col gap-6">
                {features.map((f, i) => (
                    <div key={i} className="flex flex-col sm:flex-row items-start gap-6 p-8 rounded-xl bg-brand-stone/30 border border-transparent hover:border-brand-gold/30 hover:bg-brand-stone/60 transition-all group">
                        <div className="shrink-0 w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm text-brand-navy ring-1 ring-gray-100 group-hover:ring-brand-gold transition-colors">
                            <f.icon className="w-6 h-6 text-brand-gold" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-brand-navy mb-2 group-hover:text-brand-gold-dark transition-colors">{f.title}</h3>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {f.desc}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};

export const ProcessSection = () => {
  return (
    <div className="bg-brand-navy py-24 text-white border-t-4 border-brand-gold relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #C5A065 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      
      <div className="max-w-6xl mx-auto px-4 lg:px-8 relative z-10">
        <h2 className="text-center text-3xl md:text-4xl font-serif mb-16">Your Pathway to Parenthood</h2>
        <div className="grid md:grid-cols-3 gap-8 relative">
           
           {/* Connecting Line (Desktop) */}
           <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-brand-gold/30 -z-10"></div>

           {[
             { title: "Clinical Triage", text: "Complete the assessment above to help us understand your history and urgency factors." },
             { title: "Strategic Protocol", text: "Receive a personalized report outlining whether you need exploration, testing, or immediate treatment." },
             { title: "Specialist Review", text: "Book a prioritized consultation or free nurse call to finalize your plan and start." }
           ].map((step, i) => (
             <div key={i} className="relative">
               <div className="w-24 h-24 mx-auto bg-brand-navy border-2 border-brand-gold rounded-full flex items-center justify-center text-3xl font-serif font-bold text-brand-gold mb-6 shadow-xl relative z-10">
                 {i + 1}
               </div>
               <div className="bg-white/5 p-8 border border-white/10 rounded-lg hover:bg-white/10 transition-colors backdrop-blur-sm text-center">
                 <h3 className="font-bold text-xl text-brand-gold mb-3 font-serif">{step.title}</h3>
                 <p className="text-gray-300 text-sm leading-relaxed">{step.text}</p>
               </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}

export const FAQSection = () => {
  const faqs = [
    {
      question: "Do I need a GP referral to attend The Surrey Park Clinic?",
      answer: "No, you do not need a GP referral. We are a private clinic, which means you can self-refer. Simply complete the assessment above or contact us directly to book your initial consultation."
    },
    {
      question: "How long are the waiting lists for treatment?",
      answer: "Unlike many other clinics, we currently have no waiting lists. Once your initial consultation and necessary diagnostic tests are complete, treatment can typically begin immediately, often with your next cycle."
    },
    {
      question: "What happens during the initial consultation?",
      answer: "Your first consultation is a comprehensive 45-60 minute review with a fertility specialist. We review your medical history, discuss your goals, and analyze any test results. You will leave with a clear, personalized treatment plan, not just generic advice."
    },
    {
      question: "Is the cost of treatment transparent?",
      answer: "Yes. We believe in complete financial transparency. After your consultation, you will receive a fully costed treatment plan with no hidden fees. We also offer fixed-price packages for IVF and Egg Freezing to provide financial certainty."
    },
    {
      question: "I have complex conditions (PCOS/Endometriosis/Low AMH). Can you help?",
      answer: "Absolutely. Our consultants are specialists in managing complex fertility issues. We believe in 'evidence-based' medicine and tailor protocols specifically for conditions like PCOS, Endometriosis, and low ovarian reserve, rather than using a 'one-size-fits-all' approach."
    },
    {
      question: "Do you treat single women and same-sex couples?",
      answer: "Yes, we welcome all patients. We have specific pathways for solo motherhood and same-sex couples, including access to donor sperm through our partnership with London Women's Clinic and other regulated banks."
    },
    {
      question: "Why should I take the clinical assessment quiz first?",
      answer: "Fertility is complex, and the right path depends on your unique history. Our digital assessment helps us triage your needs before you pay for a consultation, ensuring you are booked with the right specialist for your specific situation."
    },
    {
      question: "Where is the clinic located?",
      answer: "We are located at Stirling House in the Surrey Research Park, Guildford. We are easily accessible from the A3 and M25, with ample free parking available for our patients."
    }
  ];

  return (
    <div className="bg-brand-stone/30 py-20 border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-brand-navy mb-4">Frequently Asked Questions</h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">Clear answers to help you move forward with confidence.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden group">
              <details className="group">
                <summary className="flex justify-between items-center p-6 cursor-pointer list-none select-none">
                  <span className="font-bold text-brand-navy text-lg">{faq.question}</span>
                  <span className="transform transition-transform duration-200 group-open:rotate-180 text-brand-gold flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="text-gray-600 px-6 pb-6 leading-relaxed text-sm animate-fade-in bg-white">
                  {faq.answer}
                </div>
              </details>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
            <p className="text-gray-500 mb-4">Still have questions?</p>
            <a href="tel:01483975641" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-navy hover:bg-brand-navy/90 md:py-4 md:text-lg md:px-10 transition-all shadow-md">
                Speak to our Patient Team
            </a>
        </div>
      </div>
    </div>
  );
}

export const Footer = () => {
  return (
    <footer className="bg-white text-brand-navy pt-20 pb-8 border-t border-gray-100 relative">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/linen.png")' }}></div>
      <div className="max-w-6xl mx-auto px-4 lg:px-8 flex flex-col items-center text-center relative z-10">
        
        <h4 className="font-serif text-3xl font-bold text-brand-navy mb-6">The Surrey Park Clinic</h4>
        <div className="flex items-center gap-2 text-gray-500 mb-10 text-sm bg-brand-stone/50 px-4 py-2 rounded-full">
            <MapPin className="w-4 h-4 text-brand-gold" />
            <span>Stirling House, Surrey Research Park, Guildford, GU2 7RF</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-4xl border-t border-b border-gray-200 py-10 mb-10">
          <div>
            <p className="font-bold text-brand-navy mb-2 uppercase tracking-widest text-xs">Regulation</p>
            <p className="font-serif text-lg text-brand-gold">CQC Regulated</p>
            <p className="text-xs text-gray-500 mt-1">Highest standards of safety</p>
          </div>
          <div>
             <p className="font-bold text-brand-navy mb-2 uppercase tracking-widest text-xs">Contact</p>
            <p className="font-serif text-lg text-brand-gold">01483 975 641</p>
            <p className="text-xs text-gray-500 mt-1">Mon - Fri: 8am - 6pm</p>
          </div>
          <div>
             <p className="font-bold text-brand-navy mb-2 uppercase tracking-widest text-xs">Network</p>
            <p className="font-serif text-lg text-brand-gold">London Womens Clinic</p>
            <p className="text-xs text-gray-500 mt-1">Strategic Partnership</p>
          </div>
        </div>

        <p className="text-gray-400 text-[10px] max-w-2xl mx-auto leading-relaxed">
          The Surrey Park Clinic is a limited company registered in England and Wales. 
          The content on this page is for informational purposes only and does not constitute medical advice.
        </p>
        
        <div className="mt-8 text-gray-400 text-[10px]">
          &copy; {new Date().getFullYear()} The Surrey Park Clinic. All rights reserved.
        </div>
      </div>
    </footer>
  )
}