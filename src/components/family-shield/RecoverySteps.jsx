import React, { useState } from 'react';
import { Phone, CreditCard, Bell, Fingerprint, ChevronRight, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';

/* ─── Recovery Steps ─── */
const RECOVERY_STEPS = [
  { step: 1, title: 'Contact your telecom provider', description: 'Call your carrier immediately to freeze SIM porting and verify ownership.', icon: Phone, color: '#FF4D4D' },
  { step: 2, title: 'Freeze UPI & banking access', description: 'Temporarily block UPI transactions via your bank app or NPCI helpline.', icon: CreditCard, color: '#FFB547' },
  { step: 3, title: 'Notify your guardian', description: 'Your trusted guardian will receive an automated alert. They can help verify your identity.', icon: Bell, color: '#00D1FF' },
  { step: 4, title: 'Verify your identity', description: 'Complete Aadhaar-based re-verification to restore access to protected services.', icon: Fingerprint, color: '#22C55E' },
];

export const RecoverySteps = () => {
  const [expandedStep, setExpandedStep] = useState(null);

  return (
    <div className="bg-[#121A2B] rounded-2xl p-5 border border-white/5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-400 font-medium text-xs tracking-widest uppercase flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-[#FFB547]" /> Fraud Recovery Steps
        </h3>
        <span className="text-[10px] text-gray-600 bg-[#FFB547]/10 text-[#FFB547] px-2 py-0.5 rounded font-bold">REFERENCE GUIDE</span>
      </div>
      <p className="text-[11px] text-gray-500 mb-4 leading-relaxed">If you suspect fraud or identity theft, follow these steps immediately.</p>
      <div className="space-y-2">
        {RECOVERY_STEPS.map((item) => (
          <div
            key={item.step}
            className="bg-[#0B1020] rounded-xl border border-white/5 overflow-hidden hover:border-white/8 transition-all duration-300"
          >
            <button
              onClick={() => setExpandedStep(expandedStep === item.step ? null : item.step)}
              className="w-full p-3.5 flex items-center gap-3 text-left"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${item.color}12`, border: `1px solid ${item.color}20` }}>
                <item.icon className="w-4 h-4" style={{ color: item.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/5 text-gray-500">STEP {item.step}</span>
                  <span className="text-xs font-bold text-white truncate">{item.title}</span>
                </div>
              </div>
              <ChevronRight className={`w-3.5 h-3.5 text-gray-600 transition-transform duration-200 shrink-0 ${expandedStep === item.step ? 'rotate-90' : ''}`} />
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${expandedStep === item.step ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="px-3.5 pb-3.5">
                <p className="text-[11px] text-gray-500 leading-relaxed pl-11">{item.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
