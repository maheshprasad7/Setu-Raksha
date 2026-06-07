import React, { useState } from 'react';
import { Shield, Clock, ShieldCheck, ShieldOff, Users, AlertTriangle, Lock, CheckCircle2, ChevronRight, Eye, Ban, Bell, Fingerprint, Plus } from 'lucide-react';

/* ─── Shield Status Bar ─── */
export const ShieldStatus = ({ contactsCount, alertsCount, isLocked }) => (
  <div className={`rounded-2xl p-5 border transition-all duration-700 ${
    isLocked 
      ? 'bg-[#1a0a0a] border-[#FF4D4D]/30 shadow-[0_0_40px_rgba(255,77,77,0.08)]' 
      : 'bg-[#121A2B] border-white/5'
  }`}>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div className="bg-[#0B1020] rounded-xl p-4 border border-white/5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#00D1FF]/10 border border-[#00D1FF]/15 flex items-center justify-center">
          <Users className="w-5 h-5 text-[#00D1FF]" />
        </div>
        <div>
          <div className="text-2xl font-bold text-white">{contactsCount}</div>
          <div className="text-[10px] text-gray-500 uppercase tracking-wider">Guardians</div>
        </div>
      </div>
      <div className="bg-[#0B1020] rounded-xl p-4 border border-white/5 flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${alertsCount > 0 ? 'bg-[#FF4D4D]/10 border border-[#FF4D4D]/15' : 'bg-[#22C55E]/10 border border-[#22C55E]/15'}`}>
          {alertsCount > 0 ? <AlertTriangle className="w-5 h-5 text-[#FF4D4D]" /> : <CheckCircle2 className="w-5 h-5 text-[#22C55E]" />}
        </div>
        <div>
          <div className={`text-2xl font-bold ${alertsCount > 0 ? 'text-[#FF4D4D]' : 'text-[#22C55E]'}`}>{alertsCount}</div>
          <div className="text-[10px] text-gray-500 uppercase tracking-wider">Active Alerts</div>
        </div>
      </div>
      <div className="bg-[#0B1020] rounded-xl p-4 border border-white/5 flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isLocked ? 'bg-[#FF4D4D]/10 border border-[#FF4D4D]/15' : 'bg-[#22C55E]/10 border border-[#22C55E]/15'}`}>
          {isLocked ? <Lock className="w-5 h-5 text-[#FF4D4D]" /> : <ShieldCheck className="w-5 h-5 text-[#22C55E]" />}
        </div>
        <div>
          <div className={`text-sm font-bold ${isLocked ? 'text-[#FF4D4D]' : 'text-[#22C55E]'}`}>{isLocked ? 'Protected' : 'Secure'}</div>
          <div className="text-[10px] text-gray-500 uppercase tracking-wider">Identity Status</div>
        </div>
      </div>
    </div>
  </div>
);

/* ─── Severity Badge with Glow ─── */
export const SeverityBadge = ({ severity }) => {
  const config = {
    LOW:      { cls: 'bg-[#22C55E]/10 text-[#22C55E] border-[#22C55E]/20' },
    INFO:     { cls: 'bg-[#00D1FF]/10 text-[#00D1FF] border-[#00D1FF]/20' },
    MEDIUM:   { cls: 'bg-[#FFB547]/10 text-[#FFB547] border-[#FFB547]/20' },
    HIGH:     { cls: 'bg-[#FF4D4D]/10 text-[#FF4D4D] border-[#FF4D4D]/20' },
    CRITICAL: { cls: 'bg-red-500/20 text-red-400 border-red-500/30 animate-pulse' }
  };
  const c = config[severity] || config.LOW;
  return (
    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase border tracking-wider ${c.cls}`}>
      {severity}
    </span>
  );
};

/* ─── Security Timeline Item ─── */
export const TimelineItem = ({ log, isNew }) => {
  const getIcon = (action) => {
    if (action.includes('APPROVED')) return { icon: CheckCircle2, color: 'text-[#22C55E] bg-[#22C55E]/10 border-[#22C55E]/20' };
    if (action.includes('REJECTED')) return { icon: ShieldOff, color: 'text-[#FF4D4D] bg-[#FF4D4D]/10 border-[#FF4D4D]/20' };
    if (action.includes('THREAT') || action.includes('ALERT')) return { icon: AlertTriangle, color: 'text-[#FFB547] bg-[#FFB547]/10 border-[#FFB547]/20' };
    if (action.includes('LOCKED') || action.includes('PROTECTION')) return { icon: Lock, color: 'text-[#FF4D4D] bg-[#FF4D4D]/10 border-[#FF4D4D]/20' };
    if (action.includes('UNLOCKED') || action.includes('SECURE')) return { icon: ShieldCheck, color: 'text-[#22C55E] bg-[#22C55E]/10 border-[#22C55E]/20' };
    if (action.includes('CONTACT') || action.includes('GUARDIAN')) return { icon: Users, color: 'text-[#00D1FF] bg-[#00D1FF]/10 border-[#00D1FF]/20' };
    if (action.includes('NOTIF')) return { icon: Bell, color: 'text-[#FFB547] bg-[#FFB547]/10 border-[#FFB547]/20' };
    return { icon: Clock, color: 'text-gray-400 bg-white/5 border-white/10' };
  };
  const { icon: Icon, color } = getIcon(log.action);
  const time = new Date(log.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

  return (
    <div className={`flex gap-3 relative transition-all duration-500 ${isNew ? 'animate-slideIn' : ''}`}>
      <div className="w-px bg-white/5 absolute left-[15px] top-8 bottom-0" />
      <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 z-10 ${color}`}>
        <Icon className="w-3.5 h-3.5" />
      </div>
      <div className="flex-1 bg-[#0B1020] p-3.5 rounded-xl border border-white/5 mb-3 hover:border-white/8 transition-colors">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-bold text-[#00D1FF]/80 tracking-wider font-mono">{log.action}</span>
          <span className="text-[10px] text-gray-600 font-mono">{time}</span>
        </div>
        <p className="text-xs text-gray-400 leading-relaxed">{log.details}</p>
      </div>
    </div>
  );
};

/* ─── Empty State with Onboarding ─── */
export const EmptyState = ({ icon: Icon, title, subtitle, actionLabel, onAction }) => (
  <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00D1FF]/5 to-[#00D1FF]/[0.02] border border-[#00D1FF]/10 flex items-center justify-center mb-5 relative">
      <Icon className="w-8 h-8 text-[#00D1FF]/40" />
      <div className="absolute inset-0 rounded-2xl bg-[#00D1FF]/5 animate-ping opacity-30" />
    </div>
    <p className="text-sm font-semibold text-gray-300 mb-1.5">{title}</p>
    <p className="text-xs text-gray-600 max-w-xs mb-5 leading-relaxed">{subtitle}</p>
    {actionLabel && onAction && (
      <button onClick={onAction} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00D1FF]/10 text-[#00D1FF] text-xs font-bold border border-[#00D1FF]/20 hover:bg-[#00D1FF]/15 hover:border-[#00D1FF]/30 transition-all">
        <Plus className="w-3.5 h-3.5" /> {actionLabel}
      </button>
    )}
    {/* How It Works — shown only on guardian empty state */}
    {actionLabel && (
      <div className="mt-8 w-full max-w-sm">
        <p className="text-[10px] text-gray-600 uppercase tracking-widest mb-3 font-bold">How Family Shield Works</p>
        <div className="grid grid-cols-2 gap-2">
          {[
            { step: '1', label: 'Guardian receives alert', icon: Bell },
            { step: '2', label: 'Reviews suspicious activity', icon: Eye },
            { step: '3', label: 'You get notified instantly', icon: Bell },
            { step: '4', label: 'Identity stays protected', icon: ShieldCheck },
          ].map(s => (
            <div key={s.step} className="bg-[#0B1020] border border-white/5 rounded-lg p-3 flex items-start gap-2">
              <div className="w-5 h-5 rounded-md bg-[#00D1FF]/10 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-[9px] font-bold text-[#00D1FF]">{s.step}</span>
              </div>
              <p className="text-[10px] text-gray-500 leading-snug">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
);

/* ─── Emergency Protection Panel ─── */
export const EmergencyProtectionPanel = ({ isLocked, onToggle, guardianCount }) => {
  if (!isLocked) return null;
  return (
    <div className="bg-[#1a0808]/80 border border-[#FF4D4D]/15 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(255,77,77,0.06)] animate-slideIn">
      {/* Animated danger stripe */}
      <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-[#FF4D4D]/60 to-transparent" />
      <div className="p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#FF4D4D]/10 border border-[#FF4D4D]/20 flex items-center justify-center relative">
              <Lock className="w-5 h-5 text-[#FF4D4D]" />
              <div className="absolute inset-0 rounded-xl border border-[#FF4D4D]/30 animate-ping opacity-20" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#FF4D4D]">Emergency Protection Active</p>
              <p className="text-[11px] text-[#FF4D4D]/50">All high-risk actions are restricted until you deactivate protection.</p>
            </div>
          </div>
          <button onClick={onToggle} className="px-4 py-2.5 rounded-xl bg-[#22C55E]/10 text-[#22C55E] text-xs font-bold border border-[#22C55E]/20 hover:bg-[#22C55E]/15 transition-all whitespace-nowrap">
            Deactivate Protection
          </button>
        </div>
        {/* Protection Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {[
            { icon: ShieldCheck, label: 'Identity Protection', status: 'Active', color: '#FF4D4D' },
            { icon: Eye, label: 'Guardian Monitoring', status: guardianCount > 0 ? 'Enabled' : 'No Guardians', color: guardianCount > 0 ? '#FFB547' : '#666' },
            { icon: Ban, label: 'High-Risk Actions', status: 'Restricted', color: '#FF4D4D' },
          ].map((item, i) => (
            <div key={i} className="bg-[#0B1020]/60 rounded-xl p-3 border border-white/5 flex items-center gap-2.5">
              <item.icon className="w-4 h-4 shrink-0" style={{ color: item.color }} />
              <div className="min-w-0">
                <p className="text-[10px] text-gray-600 uppercase tracking-wider">{item.label}</p>
                <p className="text-xs font-bold" style={{ color: item.color }}>{item.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ─── Security Insights ─── */
export const SecurityInsights = ({ guardianCount, lastVerification, isLocked }) => (
  <div className="bg-[#121A2B] rounded-2xl p-5 border border-white/5">
    <h3 className="text-gray-400 font-medium text-xs tracking-widest uppercase mb-4 flex items-center gap-2">
      <Fingerprint className="w-4 h-4 text-[#00D1FF]" /> Security Insights
    </h3>
    <div className="space-y-2.5">
      {[
        { label: 'Guardian Protection', value: guardianCount > 0 ? 'Active' : 'Inactive', color: guardianCount > 0 ? '#22C55E' : '#666', dot: guardianCount > 0 },
        { label: 'Trusted Guardians', value: `${guardianCount} configured`, color: '#00D1FF' },
        { label: 'Last Verification', value: lastVerification, color: '#FFB547' },
        { label: 'Unresolved Actions', value: 'None', color: '#22C55E' },
      ].map((insight, i) => (
        <div key={i} className="flex items-center justify-between py-2 px-3 rounded-lg bg-[#0B1020] border border-white/5">
          <span className="text-[11px] text-gray-500">{insight.label}</span>
          <div className="flex items-center gap-2">
            {insight.dot && <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] shadow-[0_0_4px_rgba(34,197,94,0.5)]" />}
            <span className="text-[11px] font-bold" style={{ color: insight.color }}>{insight.value}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

/* ─── Guardian Card ─── */
const TRUST_COLORS = {
  'Primary Guardian':    { bg: 'bg-[#FFB547]/10', border: 'border-[#FFB547]/20', text: 'text-[#FFB547]' },
  'Secondary Guardian':  { bg: 'bg-[#00D1FF]/10', border: 'border-[#00D1FF]/20', text: 'text-[#00D1FF]' },
  'Emergency Contact':   { bg: 'bg-[#FF4D4D]/10', border: 'border-[#FF4D4D]/20', text: 'text-[#FF4D4D]' },
};

export const GuardianCard = ({ contact, onClick, onRemove }) => {
  const trust = TRUST_COLORS[contact.trustLevel] || TRUST_COLORS['Secondary Guardian'];
  return (
    <div
      onClick={() => onClick?.(contact)}
      className="bg-[#0B1020] p-4 rounded-xl border border-white/5 flex items-center gap-3 group hover:border-[#00D1FF]/15 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
    >
      <div className={`w-10 h-10 rounded-full ${trust.bg} ${trust.border} border flex items-center justify-center ${trust.text} font-bold text-xs`}>
        {contact.name.substring(0, 2).toUpperCase()}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <p className="text-sm font-bold text-white truncate">{contact.name}</p>
          <span className={`text-[8px] px-1.5 py-0.5 rounded ${trust.bg} ${trust.text} font-bold uppercase tracking-wider`}>
            {contact.trustLevel === 'Primary Guardian' ? 'PRIMARY' : contact.trustLevel === 'Emergency Contact' ? 'EMERGENCY' : 'SECONDARY'}
          </span>
        </div>
        <p className="text-[10px] text-gray-500 uppercase tracking-wider">{contact.relation}</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#22C55E] shadow-[0_0_6px_rgba(34,197,94,0.4)]" />
        <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-[#00D1FF] transition-colors" />
      </div>
    </div>
  );
};

/* ─── Identity Lock Banner (simple banner kept as fallback) ─── */
export const LockBanner = ({ isLocked, onToggle }) => {
  // Now handled by EmergencyProtectionPanel
  return null;
};
