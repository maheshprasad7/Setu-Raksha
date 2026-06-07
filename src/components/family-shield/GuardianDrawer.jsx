import React from 'react';
import { X, Shield, Users, Clock, CheckCircle2, ShieldOff, Eye, ChevronRight, Phone, Mail, Fingerprint } from 'lucide-react';

/* ─── Trust Level Config ─── */
const TRUST_CONFIG = {
  'Primary Guardian':   { color: '#FFB547', label: 'PRIMARY', desc: 'Full protection permissions' },
  'Secondary Guardian': { color: '#00D1FF', label: 'SECONDARY', desc: 'Limited notification access' },
  'Emergency Contact':  { color: '#FF4D4D', label: 'EMERGENCY', desc: 'Emergency-only access' },
};

/* ─── Seeded Verification History ─── */
const getSeededHistory = (name) => [
  { id: 1, action: 'Acknowledged login notification', time: '2 days ago', type: 'notification' },
  { id: 2, action: 'Guardian verification completed', time: '5 days ago', type: 'success' },
];

/* ─── Guardian Profile Drawer ─── */
export const GuardianDrawer = ({ contact, isOpen, onClose, onRemove }) => {
  if (!isOpen || !contact) return null;

  const trust = TRUST_CONFIG[contact.trustLevel] || TRUST_CONFIG['Secondary Guardian'];
  const history = getSeededHistory(contact.name);

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={onClose} />

      {/* Drawer — side panel on desktop, bottom sheet on mobile */}
      <div className="fixed z-50 inset-x-0 bottom-0 sm:inset-y-0 sm:left-auto sm:right-0 sm:w-[400px] bg-[#121A2B] border-t sm:border-t-0 sm:border-l border-white/10 shadow-2xl animate-drawerIn flex flex-col max-h-[85vh] sm:max-h-full">
        {/* Mobile drag handle */}
        <div className="sm:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-white/15" />
        </div>

        {/* Header */}
        <div className="p-5 border-b border-white/5 flex items-center justify-between shrink-0">
          <h2 className="text-base font-bold text-white">Guardian Profile</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-5">
          {/* Profile Header */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg border" style={{ backgroundColor: `${trust.color}15`, borderColor: `${trust.color}25`, color: trust.color }}>
              {contact.name.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{contact.name}</h3>
              <p className="text-xs text-gray-500">{contact.relation}</p>
              <span className="inline-block mt-1 text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider" style={{ backgroundColor: `${trust.color}15`, color: trust.color }}>
                {trust.label} — {trust.desc}
              </span>
            </div>
          </div>

          {/* Contact Info */}
          <div className="bg-[#0B1020] rounded-xl border border-white/5 divide-y divide-white/5">
            <div className="flex items-center gap-3 p-3.5">
              <Phone className="w-4 h-4 text-gray-500 shrink-0" />
              <div>
                <p className="text-[10px] text-gray-600 uppercase tracking-wider">Contact Method</p>
                <p className="text-sm text-gray-300">{contact.phone || '+91 •••••  •••••'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3.5">
              <Shield className="w-4 h-4 text-gray-500 shrink-0" />
              <div>
                <p className="text-[10px] text-gray-600 uppercase tracking-wider">Trust Level</p>
                <p className="text-sm font-bold" style={{ color: trust.color }}>{contact.trustLevel}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3.5">
              <Clock className="w-4 h-4 text-gray-500 shrink-0" />
              <div>
                <p className="text-[10px] text-gray-600 uppercase tracking-wider">Last Activity</p>
                <p className="text-sm text-gray-300">2 days ago</p>
              </div>
            </div>
          </div>

          {/* Protection Permissions */}
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-3 font-bold">Protection Permissions</p>
            <div className="space-y-2">
              {(contact.permissions || ['Receive security notifications', 'View activity alerts']).map((perm, i) => (
                <div key={i} className="flex items-center gap-2.5 py-2 px-3 rounded-lg bg-[#0B1020] border border-white/5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                  <span className="text-xs text-gray-400">{perm}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Verification History */}
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-3 font-bold">Verification History</p>
            <div className="space-y-2">
              {history.map(h => (
                <div key={h.id} className="flex items-center gap-3 py-2.5 px-3 rounded-lg bg-[#0B1020] border border-white/5">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                    h.type === 'success' ? 'bg-[#22C55E]/10 text-[#22C55E]' : 'bg-[#00D1FF]/10 text-[#00D1FF]'
                  }`}>
                    {h.type === 'success' ? <CheckCircle2 className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-300 truncate">{h.action}</p>
                    <p className="text-[10px] text-gray-600">{h.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-white/5 shrink-0">
          <button
            onClick={() => { onRemove(contact.id); onClose(); }}
            className="w-full px-4 py-2.5 rounded-xl border border-[#FF4D4D]/15 text-[#FF4D4D] text-xs font-bold hover:bg-[#FF4D4D]/5 transition-all"
          >
            Remove Guardian
          </button>
        </div>
      </div>
    </>
  );
};
