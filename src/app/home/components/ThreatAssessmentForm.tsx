'use client';
import React, { useState, useRef, useEffect } from 'react';

type ClientType = 'enterprise' | 'institution' | 'government' | 'research' | '';
type AnalysisContext = 'active-incident' | 'preventive' | 'event-specific' | 'operational' | '';

interface FormData {
  clientType: ClientType;
  analysisContext: AnalysisContext;
  operationalWindow: string;
  secureMessage: string;
  email: string;
}

const clientOptions = [
  { value: 'enterprise', label: 'Fortune 500 / Corporate', desc: 'Multinational corporation requiring strategic intelligence' },
  { value: 'institution', label: 'Financial Institution', desc: 'Bank or investment firm needing risk analysis' },
  { value: 'government', label: 'Government Agency', desc: 'Public sector entity requiring operational support' },
  { value: 'research', label: 'Research Organization', desc: 'Think tank or academic institution needing data insights' },
];

const analysisContextOptions = [
  { value: 'active-incident', label: 'Active Incident', desc: 'Current situation requiring immediate intelligence support' },
  { value: 'preventive', label: 'Preventive Analysis', desc: 'Strategic assessment to establish baseline intelligence posture' },
  { value: 'event-specific', label: 'Event Monitoring', desc: 'Conference, summit, or public engagement requiring coverage' },
  { value: 'operational', label: 'Operational Support', desc: 'Ongoing operations needing real-time intelligence' },
];

export default function ThreatAssessmentForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    clientType: '',
    analysisContext: '',
    operationalWindow: '',
    secureMessage: '',
    email: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && formRef.current) {
            formRef.current.style.opacity = '1';
            formRef.current.style.transform = 'translateY(0)';
          }
        });
      },
      { threshold: 0.1 }
    );
    if (formRef.current) observer.observe(formRef.current);
    return () => observer.disconnect();
  }, []);

  const handleClientSelect = (value: ClientType) => {
    setFormData((prev) => ({ ...prev, clientType: value }));
    setTimeout(() => setStep(2), 300);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Backend integration point — connect to secure CRM or encrypted form handler
    setSubmitted(true);
  };

  return (
    <section
      id="threat-assessment"
      ref={sectionRef}
      className="relative py-32 px-6 overflow-hidden"
      style={{ background: 'rgba(15, 23, 42, 0.9)' }}
    >
      <div
        className="absolute inset-0 grid-bg opacity-20"
        style={{ backgroundSize: '40px 40px' }}
      />

      {/* Emerald ambient */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] parallax-blob"
        style={{
          background: 'radial-gradient(ellipse, rgba(16,185,129,0.06) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px bg-stone/50 w-16" />
            <span className="section-label">04 // ANALYSIS REQUEST</span>
            <div className="h-px bg-stone/50 w-16" />
          </div>
          <h2 className="font-sans text-4xl md:text-5xl font-bold tracking-tight text-primary-white mb-4">
            Request a Confidential<br />
            <span className="text-emerald">Intelligence Analysis</span>
          </h2>
          <p className="font-sans text-primary-muted text-lg max-w-xl mx-auto">
            Response within 4 hours during operational hours. No phone number required at this stage. Your submission is encrypted end-to-end.
          </p>
        </div>

        {/* Form panel */}
        <div
          ref={formRef}
          className="reveal-item command-panel-primary rounded-sm overflow-hidden"
          style={{ transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)' }}
        >
          {/* Form header */}
          <div
            className="flex items-center justify-between px-6 py-4 border-b"
            style={{ borderColor: 'rgba(16, 185, 129, 0.2)', background: 'rgba(30, 41, 59, 0.8)' }}
          >
            <div className="flex items-center gap-3">
              <div className="status-dot-emerald" style={{ width: 6, height: 6 }} />
              <span className="font-mono text-[9px] text-primary-muted tracking-[0.3em] uppercase">
                SECURE ANALYSIS REQUEST // TLS 1.3 ENCRYPTED
              </span>
            </div>
            {/* Step indicator */}
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className="w-6 h-1 rounded-full transition-all duration-300"
                  style={{
                    background: s <= step ? '#10B981' : 'rgba(71, 85, 105, 0.5)',
                  }}
                />
              ))}
            </div>
          </div>

          {submitted ? (
            /* Success state */
            <div className="p-12 text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)' }}
              >
                <span className="text-emerald text-2xl">✓</span>
              </div>
              <h3 className="font-sans text-2xl font-bold text-primary-white mb-3">
                Analysis Request Received
              </h3>
              <p className="font-sans text-secure-muted text-base mb-2">
                Reference: <span className="font-mono text-amber">SHIELD-{Date.now().toString(36).toUpperCase()}</span>
              </p>
              <p className="font-sans text-secure-muted text-sm max-w-md mx-auto">
                A senior analyst will review your submission and respond within 4 hours. All communications are encrypted. No information is shared with third parties.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 md:p-8">
              {/* STEP 1: Principal Type */}
              <div className={`form-step ${step >= 1 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <div className="mb-6">
                  <label className="font-mono text-[10px] text-emerald tracking-[0.3em] uppercase block mb-4">
                    STEP 01 — CLIENT TYPE
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {clientOptions.map((opt: any) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleClientSelect(opt.value as ClientType)}
                        className="text-left p-4 rounded-sm transition-all duration-200"
                        style={{
                          background: formData.clientType === opt.value
                            ? 'rgba(16, 185, 129, 0.1)'
                            : 'rgba(51, 65, 85, 0.6)',
                          border: formData.clientType === opt.value
                            ? '1px solid rgba(16, 185, 129, 0.5)'
                            : '1px solid rgba(71, 85, 105, 0.5)',
                        }}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <div
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{
                              background: formData.clientType === opt.value
                                ? '#10B981' :'rgba(71, 85, 105, 0.6)',
                            }}
                          />
                          <span
                            className="font-sans text-sm font-semibold"
                            style={{
                              color: formData.clientType === opt.value
                                ? '#F8FAFC' :'#CBD5E1',
                            }}
                          >
                            {opt.label}
                          </span>
                        </div>
                        <p className="font-sans text-[11px] text-primary-muted ml-4">{opt.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* STEP 2: Analysis Context + Operational Window */}
              {step >= 2 && (
                <div className="form-step border-t pt-6 mt-2" style={{ borderColor: 'rgba(71, 85, 105, 0.4)' }}>
                  <label className="font-mono text-[10px] text-emerald tracking-[0.3em] uppercase block mb-4">
                    STEP 02 — ANALYSIS CONTEXT
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                    {analysisContextOptions.map((opt: any) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, analysisContext: opt.value as AnalysisContext }));
                          setTimeout(() => setStep(3), 300);
                        }}
                        className="text-left p-4 rounded-sm transition-all duration-200"
                        style={{
                          background: formData.analysisContext === opt.value
                            ? 'rgba(16, 185, 129, 0.1)'
                            : 'rgba(51, 65, 85, 0.6)',
                          border: formData.analysisContext === opt.value
                            ? '1px solid rgba(16, 185, 129, 0.5)'
                            : '1px solid rgba(71, 85, 105, 0.5)',
                        }}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <div
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{
                              background: formData.analysisContext === opt.value
                                ? '#10B981' :'rgba(71, 85, 105, 0.6)',
                            }}
                          />
                          <span
                            className="font-sans text-sm font-semibold"
                            style={{
                              color: formData.analysisContext === opt.value ? '#F8FAFC' : '#CBD5E1',
                            }}
                          >
                            {opt.label}
                          </span>
                        </div>
                        <p className="font-sans text-[11px] text-primary-muted ml-4">{opt.desc}</p>
                      </button>
                    ))}
                  </div>

                  <div className="mb-6">
                    <label className="font-mono text-[10px] text-primary-muted tracking-[0.25em] uppercase block mb-2">
                      OPERATIONAL WINDOW (OPTIONAL)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., March 2026 — 3 weeks, Mexico City + São Paulo"
                      value={formData.operationalWindow}
                      onChange={(e) => setFormData((prev) => ({ ...prev, operationalWindow: e.target.value }))}
                      className="primary-input w-full px-4 py-3 rounded-sm text-sm"
                    />
                  </div>
                </div>
              )}

              {/* STEP 3: Message + Email */}
              {step >= 3 && (
                <div className="form-step border-t pt-6 mt-2" style={{ borderColor: 'rgba(71, 85, 105, 0.4)' }}>
                  <label className="font-mono text-[10px] text-emerald tracking-[0.3em] uppercase block mb-4">
                    STEP 03 — SECURE MESSAGE
                  </label>

                  <div className="mb-4">
                    <label className="font-mono text-[10px] text-primary-muted tracking-[0.25em] uppercase block mb-2">
                      ANALYSIS CONTEXT / ADDITIONAL DETAILS
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Describe the analysis context, operational requirements, or specific intelligence needs. This message is encrypted and reviewed only by senior analysts."
                      value={formData.secureMessage}
                      onChange={(e) => setFormData((prev) => ({ ...prev, secureMessage: e.target.value }))}
                      className="primary-input w-full px-4 py-3 rounded-sm text-sm resize-none"
                    />
                  </div>

                  <div className="mb-6">
                    <label className="font-mono text-[10px] text-primary-muted tracking-[0.25em] uppercase block mb-2">
                      SECURE EMAIL (ENCRYPTED RESPONSE DELIVERED HERE)
                    </label>
                    <input
                      type="email"
                      placeholder="your@organization.com"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      required
                      className="primary-input w-full px-4 py-3 rounded-sm text-sm"
                    />
                  </div>

                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <p className="font-mono text-[9px] text-primary-muted max-w-sm leading-relaxed">
                      No phone number required at this stage. Response within 4 hours. No information shared with third parties.
                    </p>
                    <button
                      type="submit"
                      className="btn-primary px-10 py-4 rounded-sm text-[11px] flex-shrink-0"
                    >
                      Submit Analysis Request
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>

        {/* Secondary CTA — checklist download */}
        <div
          className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 p-5 rounded-sm"
          style={{
            background: 'rgba(51, 65, 85, 0.5)',
            border: '1px solid rgba(71, 85, 105, 0.4)',
          }}
        >
          <div>
            <div className="font-mono text-[9px] text-primary-muted tracking-[0.25em] uppercase mb-1">
              STILL IN RESEARCH MODE?
            </div>
            <p className="font-sans text-sm text-primary-dim">
              Download our intelligence checklist — the same 47-point protocol our teams use before every analysis.
            </p>
          </div>
          <div className="flex flex-col items-center gap-2 flex-shrink-0">
            <input
              type="email"
              placeholder="Email for secure delivery"
              className="primary-input px-4 py-2.5 rounded-sm text-sm w-56"
            />
            <button
              className="font-mono text-[10px] text-emerald tracking-[0.2em] uppercase hover:text-emerald-bright transition-colors w-full text-center"
              style={{ letterSpacing: '0.15em' }}
            >
              → Get the Checklist
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}