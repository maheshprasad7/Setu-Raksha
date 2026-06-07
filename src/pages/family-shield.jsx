import React, { useState, useRef } from 'react';
import Head from 'next/head';
import { ShieldStatus, EmptyState, EmergencyProtectionPanel, SecurityInsights, GuardianCard } from '../components/family-shield/UI';
import { SecurityActivityFeed } from '../components/family-shield/SecurityActivityFeed';
import { GuardianDrawer } from '../components/family-shield/GuardianDrawer';
import { RecoverySteps } from '../components/family-shield/RecoverySteps';
import { AddContactModal, GuardianNotificationModal } from '../components/family-shield/Modals';
import { Users, Plus, ShieldCheck, Lock, Bell, Activity } from 'lucide-react';

export default function FamilyShield() {
  const [contacts, setContacts] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [logs, setLogs] = useState([]);
  const [isLocked, setIsLocked] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [guardianModal, setGuardianModal] = useState(null);
  const [selectedGuardian, setSelectedGuardian] = useState(null);
  const [activityEvents, setActivityEvents] = useState([]);
  const logIdRef = useRef(1);

  /* ─── Helpers ─── */
  const addLog = (action, details) => {
    const id = logIdRef.current++;
    setLogs(prev => [{ id, action, details, created_at: new Date().toISOString(), isNew: true }, ...prev]);
    setTimeout(() => {
      setLogs(prev => prev.map(l => l.id === id ? { ...l, isNew: false } : l));
    }, 800);
  };

  /* ─── Contact CRUD ─── */
  const handleAddContact = (data) => {
    const newContact = { id: Date.now(), ...data };
    setContacts(prev => [newContact, ...prev]);
    addLog('GUARDIAN_ADDED', `Added ${data.trustLevel}: ${data.name} (${data.relation})`);
    // Add to activity feed
    setActivityEvents(prev => [{
      id: Date.now(),
      title: 'New trusted guardian added',
      description: `${data.name} was added as ${data.trustLevel}.`,
      severity: 'INFO',
      status: 'Completed',
      icon: Users,
      timestamp: new Date().toISOString(),
      details: { guardian: data.name, relation: data.relation, trustLevel: data.trustLevel },
    }, ...prev]);
    setIsAddModalOpen(false);
  };

  const handleRemoveContact = (id) => {
    const c = contacts.find(x => x.id === id);
    if (c) {
      setContacts(prev => prev.filter(x => x.id !== id));
      addLog('GUARDIAN_REMOVED', `Removed guardian: ${c.name}`);
    }
  };

  /* ─── Emergency Protection ─── */
  const activateProtection = () => {
    setIsLocked(true);
    addLog('PROTECTION_ACTIVATED', 'Emergency identity protection activated. All high-risk actions restricted.');
    setActivityEvents(prev => [{
      id: Date.now(),
      title: 'Emergency protection activated',
      description: 'Identity protection mode was manually activated. High-risk actions are now restricted.',
      severity: 'HIGH',
      status: 'Active',
      icon: Lock,
      timestamp: new Date().toISOString(),
      details: { trigger: 'Manual activation', status: 'All high-risk actions blocked' },
    }, ...prev]);
    // Notify guardians
    if (contacts.length > 0) {
      const primary = contacts.find(c => c.trustLevel === 'Primary Guardian') || contacts[0];
      addLog('GUARDIAN_NOTIFIED', `Emergency notification sent to ${primary.name}`);
    }
  };

  const deactivateProtection = () => {
    setIsLocked(false);
    addLog('PROTECTION_DEACTIVATED', 'Emergency protection deactivated. Normal operations resumed.');
  };

  /* ─── Guardian Notification Response ─── */
  const handleGuardianRespond = (status) => {
    const gm = guardianModal;
    setGuardianModal(null);
    if (status === 'REJECTED') {
      addLog('ALERT_REJECTED', `Guardian ${gm.contact_name} flagged suspicious activity — ${gm.request_type}`);
      setTimeout(() => activateProtection(), 300);
    } else {
      addLog('ALERT_ACKNOWLEDGED', `Activity acknowledged — ${gm.request_type}. Guardian ${gm.contact_name} notified.`);
      setAlerts(prev => prev.map(a => a.alert_type === gm.request_type && a.status === 'ACTIVE' ? { ...a, status: 'RESOLVED' } : a));
    }
  };

  const activeAlerts = alerts.filter(a => a.status === 'ACTIVE');

  return (
    <div className="min-h-[calc(100vh-2rem)] bg-[#0B1020] text-white rounded-3xl p-4 sm:p-6 -m-4 border border-white/5 shadow-2xl relative overflow-hidden font-sans">
      <Head><title>Trusted Family Shield | Setu-Raksha</title></Head>

      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00D1FF]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className={`absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none transition-all duration-1000 ${
        isLocked ? 'bg-[#FF4D4D]/8' : 'bg-[#00D1FF]/3'
      }`} />

      <div className="relative z-10 space-y-5">

        {/* ═══ Header ═══ */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-all duration-500 ${
              isLocked
                ? 'bg-[#FF4D4D]/15 border-[#FF4D4D]/20 shadow-[0_0_20px_rgba(255,77,77,0.15)]'
                : 'bg-gradient-to-br from-[#00D1FF]/20 to-[#00D1FF]/5 border-[#00D1FF]/20 shadow-[0_0_20px_rgba(0,209,255,0.1)]'
            }`}>
              {isLocked ? <Lock className="w-5 h-5 text-[#FF4D4D]" /> : <ShieldCheck className="w-5 h-5 text-[#00D1FF]" />}
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-wide">Trusted Family Shield</h1>
              <p className="text-[11px] text-gray-500 font-medium">Guardian Awareness & Identity Protection</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            {!isLocked ? (
              <button
                onClick={activateProtection}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#FF4D4D]/20 text-[#FF4D4D] text-xs font-bold hover:bg-[#FF4D4D]/10 hover:border-[#FF4D4D]/40 transition-all"
              >
                <Lock className="w-3.5 h-3.5" /> Emergency Protect
              </button>
            ) : (
              <button
                onClick={deactivateProtection}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#22C55E]/20 text-[#22C55E] text-xs font-bold hover:bg-[#22C55E]/10 transition-all"
              >
                <ShieldCheck className="w-3.5 h-3.5" /> Deactivate
              </button>
            )}
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#00D1FF] text-[#0B1020] font-bold text-xs hover:shadow-[0_0_15px_rgba(0,209,255,0.3)] transition-all"
            >
              <Plus className="w-3.5 h-3.5" /> Add Guardian
            </button>
          </div>
        </div>

        {/* ═══ Emergency Protection Panel ═══ */}
        <EmergencyProtectionPanel isLocked={isLocked} onToggle={deactivateProtection} guardianCount={contacts.length} />

        {/* ═══ Protection Status + Security Insights ═══ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2">
            <ShieldStatus contactsCount={contacts.length} alertsCount={activeAlerts.length} isLocked={isLocked} />
          </div>
          <SecurityInsights guardianCount={contacts.length} lastVerification="3 days ago" isLocked={isLocked} />
        </div>

        {/* ═══ Guardians + Security Activity ═══ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Protected Guardians */}
          <div className="lg:col-span-2 bg-[#121A2B] rounded-2xl p-5 border border-white/5">
            <h3 className="text-gray-400 font-medium text-xs tracking-widest uppercase mb-4 flex items-center gap-2">
              <Users className="w-4 h-4 text-[#00D1FF]" /> Protected Guardians
            </h3>
            {contacts.length === 0 ? (
              <EmptyState
                icon={Users}
                title="Protect your identity with a trusted guardian"
                subtitle="Add a family member or trusted contact to receive security notifications and help protect your digital identity."
                actionLabel="Add Your First Guardian"
                onAction={() => setIsAddModalOpen(true)}
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {contacts.map(c => (
                  <GuardianCard
                    key={c.id}
                    contact={c}
                    onClick={setSelectedGuardian}
                    onRemove={handleRemoveContact}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Recent Security Activity */}
          <SecurityActivityFeed additionalEvents={activityEvents} />
        </div>

        {/* ═══ Recovery Steps ═══ */}
        <RecoverySteps />
      </div>

      {/* ═══ Modals & Drawer ═══ */}
      <AddContactModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAdd={handleAddContact} />
      <GuardianNotificationModal data={guardianModal} onRespond={handleGuardianRespond} />
      <GuardianDrawer
        contact={selectedGuardian}
        isOpen={!!selectedGuardian}
        onClose={() => setSelectedGuardian(null)}
        onRemove={handleRemoveContact}
      />

      {/* ═══ Global Styles ═══ */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.15); }

        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-slideIn { animation: slideIn 0.4s ease-out; }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-slideUp { animation: slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1); }

        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.97); }
          to   { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn { animation: fadeIn 0.25s ease-out; }

        @keyframes drawerIn {
          from { opacity: 0; transform: translateX(100%); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @media (max-width: 639px) {
          @keyframes drawerIn {
            from { opacity: 0; transform: translateY(100%); }
            to   { opacity: 1; transform: translateY(0); }
          }
        }
        .animate-drawerIn { animation: drawerIn 0.35s cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>
    </div>
  );
}
