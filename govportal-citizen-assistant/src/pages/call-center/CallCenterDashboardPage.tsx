import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Phone, 
  Bot, 
  CheckCircle2, 
  AlertCircle, 
  AlertTriangle, 
  XCircle, 
  Percent, 
  ShieldCheck,
  ChevronRight,
  Headphones
} from 'lucide-react';
import { CALL_CENTER_STATS, CALL_CENTER_RECENT_ACTIVITY } from '../../data/callCenterData';

export const CallCenterDashboardPage: React.FC = () => {
  const { navigate, setSelectedComplaintId } = useApp();

  const statCards = [
    {
      title: 'Active Calls',
      value: CALL_CENTER_STATS.activeCalls,
      subtext: 'In Progress',
      icon: <Phone className="w-5 h-5 text-blue-600" />,
      iconBg: 'bg-blue-50',
      action: () => navigate('live-calls'),
    },
    {
      title: 'Calls Processed by AI',
      value: CALL_CENTER_STATS.callsProcessedToday,
      subtext: 'Today',
      icon: <Bot className="w-5 h-5 text-purple-600" />,
      iconBg: 'bg-purple-50',
      action: () => navigate('complaints'),
    },
    {
      title: 'Successfully Routed',
      value: CALL_CENTER_STATS.successfullyRouted,
      subtext: 'Today',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
      iconBg: 'bg-emerald-50',
      action: () => navigate('complaints'),
    },
    {
      title: 'High Priority Cases',
      value: CALL_CENTER_STATS.highPriorityCases,
      subtext: 'Requires Attention',
      icon: <AlertCircle className="w-5 h-5 text-rose-600" />,
      iconBg: 'bg-rose-50',
      action: () => navigate('complaints'),
    },
    {
      title: 'AI Exceptions',
      value: CALL_CENTER_STATS.aiExceptions,
      subtext: 'Needs Review',
      icon: <AlertTriangle className="w-5 h-5 text-amber-600" />,
      iconBg: 'bg-amber-50',
      action: () => navigate('exceptions'),
    },
    {
      title: 'Failed Processing',
      value: CALL_CENTER_STATS.failedProcessing,
      subtext: 'Today',
      icon: <XCircle className="w-5 h-5 text-rose-600" />,
      iconBg: 'bg-rose-50',
      action: () => navigate('exceptions'),
    },
    {
      title: 'Avg. AI Confidence',
      value: `${CALL_CENTER_STATS.avgAiConfidence}%`,
      subtext: 'Today',
      icon: <Percent className="w-5 h-5 text-emerald-600" />,
      iconBg: 'bg-emerald-50',
    },
    {
      title: 'SLA Compliance',
      value: `${CALL_CENTER_STATS.slaCompliance}%`,
      subtext: 'Today',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
      iconBg: 'bg-emerald-50',
    },
  ];

  return (
    <div id="call-center-dashboard" className="space-y-6">
      {/* Top Banner with Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Welcome, Priya Sharma 👋
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Call Center Executive
          </p>
        </div>

        <button
          id="dashboard-view-live-calls-btn"
          onClick={() => navigate('live-calls')}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm rounded-lg shadow-sm transition-all"
        >
          <span>View Live Calls</span>
        </button>
      </div>

      {/* 8 Stats Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, idx) => (
          <div
            key={idx}
            id={`cc-stat-card-${idx}`}
            onClick={card.action}
            className={`bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs transition-all ${
              card.action ? 'cursor-pointer hover:border-blue-300 hover:shadow-sm' : ''
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`w-10 h-10 rounded-full ${card.iconBg} flex items-center justify-center shrink-0`}>
                {card.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-slate-500">{card.title}</p>
                <p className="text-2xl font-bold text-slate-900 mt-1 tracking-tight">{card.value}</p>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">{card.subtext}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Two Column Layout: Recent Activity & AI Processing Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity Section */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 p-6 shadow-2xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
            <h3 className="text-base font-bold text-slate-900">Recent Activity</h3>
            <button
              id="recent-activity-view-all-btn"
              onClick={() => navigate('complaints')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 hover:underline"
            >
              View All
            </button>
          </div>

          {/* Activity Timeline List */}
          <div className="space-y-4 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
            {CALL_CENTER_RECENT_ACTIVITY.map((activity, idx) => (
              <div
                key={activity.id}
                id={`recent-activity-${idx}`}
                onClick={() => {
                  if (activity.complaintId) {
                    setSelectedComplaintId(activity.complaintId);
                    navigate('complaint-details');
                  } else {
                    navigate('live-calls');
                  }
                }}
                className="flex items-start justify-between gap-3 p-2.5 rounded-lg hover:bg-slate-50/80 transition-all cursor-pointer relative z-10"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-2xs mt-0.5">
                    {activity.badgeType === 'Routed' && <Phone className="w-3.5 h-3.5 text-blue-600" />}
                    {activity.badgeType === 'Exception' && <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />}
                    {activity.badgeType === 'Failed' && <XCircle className="w-3.5 h-3.5 text-rose-600" />}
                    {activity.badgeType === 'High Priority' && <AlertCircle className="w-3.5 h-3.5 text-rose-600" />}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-800 leading-relaxed">
                      {activity.text}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{activity.timeAgo}</p>
                  </div>
                </div>

                {/* Badge */}
                <div className="shrink-0">
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${activity.badgeColor}`}>
                    {activity.badgeType}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Processing Overview (Donut Chart) */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-2xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-6">AI Processing Overview</h3>

            {/* Donut Chart Visual Representation */}
            <div className="relative flex items-center justify-center my-6">
              <svg className="w-48 h-48 -rotate-90 transform" viewBox="0 0 100 100">
                {/* Background Ring */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#F1F5F9"
                  strokeWidth="12"
                />
                {/* Routed Segment (75%) -> green */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#10B981"
                  strokeWidth="12"
                  strokeDasharray="238.76"
                  strokeDashoffset="59.69" // 75%
                />
                {/* In Progress Segment (18%) -> blue */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#3B82F6"
                  strokeWidth="12"
                  strokeDasharray="42.97 195.79"
                  strokeDashoffset="-179.07"
                />
                {/* Exceptions Segment (5%) -> amber */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#F59E0B"
                  strokeWidth="12"
                  strokeDasharray="11.93 226.83"
                  strokeDashoffset="-222.04"
                />
                {/* Failed Segment (2%) -> red */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#EF4444"
                  strokeWidth="12"
                  strokeDasharray="4.77 233.99"
                  strokeDashoffset="-233.97"
                />
              </svg>

              {/* Center Counter */}
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-bold text-slate-900 tracking-tight">
                  {CALL_CENTER_STATS.callsProcessedToday}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">Total Calls</span>
              </div>
            </div>
          </div>

          {/* Legend Items Breakdown */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-slate-600 font-medium">Routed</span>
              </div>
              <span className="font-semibold text-slate-800">
                {CALL_CENTER_STATS.breakdown.routed.count} ({CALL_CENTER_STATS.breakdown.routed.percentage}%)
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="text-slate-600 font-medium">Exceptions</span>
              </div>
              <span className="font-semibold text-slate-800">
                {CALL_CENTER_STATS.breakdown.exceptions.count} ({CALL_CENTER_STATS.breakdown.exceptions.percentage}%)
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="text-slate-600 font-medium">Failed</span>
              </div>
              <span className="font-semibold text-slate-800">
                {CALL_CENTER_STATS.breakdown.failed.count} ({CALL_CENTER_STATS.breakdown.failed.percentage}%)
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                <span className="text-slate-600 font-medium">In Progress</span>
              </div>
              <span className="font-semibold text-slate-800">
                {CALL_CENTER_STATS.breakdown.inProgress.count} ({CALL_CENTER_STATS.breakdown.inProgress.percentage}%)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
