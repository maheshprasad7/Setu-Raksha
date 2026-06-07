import React, { useState } from 'react';
import { Activity, ChevronDown, ChevronUp, Shield, CheckCircle2, Users, Smartphone, Fingerprint, ShieldCheck } from 'lucide-react';
import { SeverityBadge } from './UI';

/* ─── Seeded Activity Data (3 realistic events with static timestamps) ─── */
const SEEDED_EVENTS = [
  {
    id: 1,
    title: 'SIM verification completed',
    description: 'Your SIM card ownership was verified successfully with Jio Telecom. No unauthorized porting detected.',
    severity: 'LOW',
    status: 'Completed',
    icon: Shield,
    timeAgo: '2h ago',
    timeLabel: '7 Jun 2026, 11:30 am',
    details: {
      source: 'Jio Telecom API',
      result: 'SIM ownership confirmed',
      action: 'No action required',
    }
  },
  {
    id: 2,
    title: 'Guardian notification sent',
    description: 'Your primary guardian was notified about a new device login attempt from Bengaluru.',
    severity: 'MEDIUM',
    status: 'Notified',
    icon: Users,
    timeAgo: '18h ago',
    timeLabel: '6 Jun 2026, 7:45 pm',
    details: {
      source: 'Device Monitor',
      result: 'Guardian acknowledged within 12 minutes',
      action: 'Login was from your secondary phone — no threat detected',
    }
  },
  {
    id: 3,
    title: 'Device trust score updated',
    description: 'Your primary device trust score was recalculated based on recent activity patterns.',
    severity: 'INFO',
    status: 'Updated',
    icon: Smartphone,
    timeAgo: '3d ago',
    timeLabel: '4 Jun 2026, 9:00 am',
    details: {
      source: 'Trust Engine',
      result: 'Trust score: 92/100 (High)',
      action: 'Device remains in trusted list',
    }
  },
];

/* ─── Status Badge ─── */
const StatusBadge = ({ status }) => {
  const styles = {
    'Completed': 'bg-[#22C55E]/10 text-[#22C55E] border-[#22C55E]/20',
    'Notified':  'bg-[#FFB547]/10 text-[#FFB547] border-[#FFB547]/20',
    'Updated':   'bg-[#00D1FF]/10 text-[#00D1FF] border-[#00D1FF]/20',
    'Active':    'bg-[#FF4D4D]/10 text-[#FF4D4D] border-[#FF4D4D]/20',
  };
  return (
    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border tracking-wider ${styles[status] || styles['Updated']}`}>
      {status}
    </span>
  );
};

/* ─── Single Activity Event ─── */
const ActivityEvent = ({ event, index }) => {
  const [expanded, setExpanded] = useState(false);
  const Icon = event.icon;

  // Use static timeAgo/timeLabel for seeded data, compute for dynamic events
  let timeAgo = event.timeAgo || 'Just now';
  let timeLabel = event.timeLabel || '';
  if (!event.timeAgo && event.timestamp) {
    const time = new Date(event.timestamp);
    const now = new Date();
    const diffMs = now - time;
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    timeAgo = diffDays > 0 ? `${diffDays}d ago` : diffHrs > 0 ? `${diffHrs}h ago` : 'Just now';
    timeLabel = time.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  }

  const severityColor = {
    LOW: '#22C55E', INFO: '#00D1FF', MEDIUM: '#FFB547', HIGH: '#FF4D4D', CRITICAL: '#FF4D4D',
  };
  const accentColor = severityColor[event.severity] || '#00D1FF';

  return (
    <div
      className="bg-[#0B1020] rounded-xl border border-white/5 overflow-hidden hover:border-white/8 transition-all duration-300"
      style={{ animationDelay: `${index * 100}ms`, borderLeftWidth: '3px', borderLeftColor: accentColor }}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-3.5 flex items-center gap-3 text-left"
      >
        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${accentColor}15`, border: `1px solid ${accentColor}25` }}>
          <Icon className="w-4 h-4" style={{ color: accentColor }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
            <span className="text-xs font-bold text-white">{event.title}</span>
            <StatusBadge status={event.status} />
          </div>
          <p className="text-[11px] text-gray-500 truncate">{event.description}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[10px] text-gray-600 font-mono hidden sm:block">{timeAgo}</span>
          {expanded ? <ChevronUp className="w-3.5 h-3.5 text-gray-600" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-600" />}
        </div>
      </button>
      {/* Expandable Details */}
      <div className={`overflow-hidden transition-all duration-300 ${expanded ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-3.5 pb-3.5 pt-0">
          <div className="bg-[#121A2B] rounded-lg p-3 border border-white/5 space-y-2">
            {Object.entries(event.details).map(([key, val]) => (
              <div key={key} className="flex items-start justify-between gap-4">
                <span className="text-[10px] text-gray-600 uppercase tracking-wider shrink-0 capitalize">{key}</span>
                <span className="text-[11px] text-gray-400 text-right">{val}</span>
              </div>
            ))}
            <div className="flex items-start justify-between gap-4">
              <span className="text-[10px] text-gray-600 uppercase tracking-wider shrink-0">Time</span>
              <span className="text-[11px] text-gray-400 text-right">{timeLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── Security Activity Feed ─── */
export const SecurityActivityFeed = ({ additionalEvents = [] }) => {
  const allEvents = [...additionalEvents, ...SEEDED_EVENTS].slice(0, 6);

  return (
    <div className="bg-[#121A2B] rounded-2xl p-5 border border-white/5">
      <h3 className="text-gray-400 font-medium text-xs tracking-widest uppercase mb-4 flex items-center gap-2">
        <Activity className="w-4 h-4 text-[#00D1FF]" /> Recent Security Activity
      </h3>
      <div className="space-y-2.5">
        {allEvents.map((event, i) => (
          <ActivityEvent key={event.id} event={event} index={i} />
        ))}
      </div>
    </div>
  );
};
