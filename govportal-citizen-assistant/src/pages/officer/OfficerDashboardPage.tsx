import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  MoreVertical, 
  AlertTriangle, 
  ArrowUpRight, 
  ArrowDownRight, 
  ClipboardList, 
  PlusCircle, 
  BarChart3, 
  Filter, 
  Droplets, 
  Zap, 
  Trash2, 
  Wrench, 
  Clock, 
  X,
  ChevronRight
} from 'lucide-react';
import { 
  OFFICER_METRICS, 
  OFFICER_COMPLAINTS_OVERVIEW, 
  OFFICER_RECENT_ASSIGNMENTS, 
  OFFICER_SLA_ALERTS 
} from '../../data/officerData';

export const OfficerDashboardPage: React.FC = () => {
  const { navigate, setSelectedComplaintId } = useApp();
  const [slaBannerVisible, setSlaBannerVisible] = useState(true);

  const getCategoryIcon = (type: string) => {
    switch (type) {
      case 'water':
        return <Droplets className="w-4 h-4 text-blue-600" />;
      case 'electricity':
        return <Zap className="w-4 h-4 text-amber-500" />;
      case 'sanitation':
        return <Trash2 className="w-4 h-4 text-rose-500" />;
      case 'road':
      default:
        return <Wrench className="w-4 h-4 text-emerald-600" />;
    }
  };

  const handleRowClick = (complaintId: string) => {
    setSelectedComplaintId(complaintId);
    navigate('officer-complaint-details', complaintId);
  };

  return (
    <div id="officer-dashboard-screen" className="space-y-6 animate-in fade-in duration-200">
      {/* Top Metric Cards (5 Cards) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {/* Total Complaints */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs relative group hover:shadow-xs transition-all">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              TOTAL COMPLAINTS
            </span>
            <button className="text-slate-400 hover:text-slate-600 cursor-pointer">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {OFFICER_METRICS.totalComplaints}
            </span>
            <span className="inline-flex items-center gap-0.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
              <ArrowUpRight className="w-3.5 h-3.5" />
              {OFFICER_METRICS.totalComplaintsChange}
            </span>
          </div>
        </div>

        {/* Assigned to You */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs relative group hover:shadow-xs transition-all">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              ASSIGNED TO YOU
            </span>
            <button className="text-slate-400 hover:text-slate-600 cursor-pointer">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {OFFICER_METRICS.assignedToYou}
            </span>
            <span className="inline-flex items-center gap-0.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
              <ArrowUpRight className="w-3.5 h-3.5" />
              {OFFICER_METRICS.assignedToYouChange}
            </span>
          </div>
        </div>

        {/* In Progress */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs relative group hover:shadow-xs transition-all">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              IN PROGRESS
            </span>
            <button className="text-slate-400 hover:text-slate-600 cursor-pointer">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {OFFICER_METRICS.inProgress}
            </span>
            <span className="inline-flex items-center gap-0.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
              <ArrowUpRight className="w-3.5 h-3.5" />
              {OFFICER_METRICS.inProgressChange}
            </span>
          </div>
        </div>

        {/* Resolved */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs relative group hover:shadow-xs transition-all">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              RESOLVED
            </span>
            <button className="text-slate-400 hover:text-slate-600 cursor-pointer">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {OFFICER_METRICS.resolved}
            </span>
            <span className="inline-flex items-center gap-0.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
              <ArrowUpRight className="w-3.5 h-3.5" />
              {OFFICER_METRICS.resolvedChange}
            </span>
          </div>
        </div>

        {/* Overdue / SLA (Critical Highlight) */}
        <div className="bg-rose-50/70 p-4 rounded-xl border border-rose-200/80 shadow-2xs relative group hover:shadow-xs transition-all col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between text-rose-700 mb-2">
            <div className="flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
              <span className="text-[11px] font-bold tracking-wider text-rose-700 uppercase">
                OVERDUE / SLA
              </span>
            </div>
            <button className="text-rose-400 hover:text-rose-600 cursor-pointer">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-2xl sm:text-3xl font-extrabold text-rose-600 tracking-tight">
              {OFFICER_METRICS.overdueSla}
            </span>
            <span className="inline-flex items-center gap-0.5 text-xs font-bold text-rose-700 bg-rose-100/80 px-1.5 py-0.5 rounded">
              <ArrowDownRight className="w-3.5 h-3.5" />
              {OFFICER_METRICS.overdueSlaChange}
            </span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Dashboard Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Complaints Overview Donut + Quick Actions (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Complaints Overview Card */}
          <div className="bg-white p-5 sm:p-6 rounded-xl border border-slate-200/80 shadow-2xs">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-slate-900">
                Complaints Overview
              </h2>
              <button className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>

            {/* Circular Donut Representation */}
            <div className="flex flex-col items-center justify-center py-4">
              <div className="relative w-40 h-40 flex items-center justify-center">
                {/* SVG Multi-segment Donut Ring */}
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  {/* Background Circle */}
                  <path
                    className="text-slate-100"
                    strokeWidth="3.8"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  {/* Resolved Segment (61%) - Green */}
                  <path
                    className="text-emerald-500"
                    strokeDasharray="61, 100"
                    strokeDashoffset="0"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  {/* In Progress Segment (14%) - Amber */}
                  <path
                    className="text-amber-500"
                    strokeDasharray="14, 100"
                    strokeDashoffset="-61"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  {/* New Segment (8%) - Blue */}
                  <path
                    className="text-blue-600"
                    strokeDasharray="8, 100"
                    strokeDashoffset="-75"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                {/* Donut Center Count */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-2xl font-black text-slate-900 leading-none">
                    {OFFICER_COMPLAINTS_OVERVIEW.total}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400 mt-0.5">
                    Total
                  </span>
                </div>
              </div>

              {/* Legend Grid */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 mt-5 w-full pt-4 border-t border-slate-100">
                {OFFICER_COMPLAINTS_OVERVIEW.breakdown.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs">
                    <span 
                      className="w-2.5 h-2.5 rounded-full shrink-0" 
                      style={{ backgroundColor: item.color }} 
                    />
                    <span className="text-slate-600 font-medium">
                      {item.label} <strong className="text-slate-800">{item.count}</strong> ({item.percentage})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="bg-white p-5 sm:p-6 rounded-xl border border-slate-200/80 shadow-2xs">
            <h2 className="text-sm font-bold text-slate-900 mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {/* My Assignments */}
              <button
                id="officer-quick-assignments-btn"
                onClick={() => navigate('my-assignments')}
                className="p-3 bg-slate-50 hover:bg-blue-50/80 border border-slate-200/70 hover:border-blue-300 rounded-xl flex flex-col items-center text-center transition-all cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-full bg-blue-100/70 text-[#003B95] flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                  <ClipboardList className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-800">
                  My Assignments
                </span>
              </button>

              {/* New Complaint (Dept) */}
              <button
                id="officer-quick-new-complaint-btn"
                onClick={() => navigate('complaints')}
                className="p-3 bg-slate-50 hover:bg-blue-50/80 border border-slate-200/70 hover:border-blue-300 rounded-xl flex flex-col items-center text-center transition-all cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-full bg-blue-100/70 text-[#003B95] flex items-center justify-center mb-2 group-hover:scale-105 transition-transform relative">
                  <PlusCircle className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                </div>
                <span className="text-xs font-bold text-slate-800">
                  New Complaint (Dept)
                </span>
              </button>

              {/* SLA Alerts */}
              <button
                id="officer-quick-sla-alerts-btn"
                onClick={() => navigate('my-assignments')}
                className="p-3 bg-slate-50 hover:bg-rose-50/80 border border-slate-200/70 hover:border-rose-300 rounded-xl flex flex-col items-center text-center transition-all cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-full bg-rose-100/80 text-rose-600 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-800">
                  SLA Alerts
                </span>
              </button>

              {/* Reports (Dept) */}
              <button
                id="officer-quick-reports-btn"
                onClick={() => navigate('complaints')}
                className="p-3 bg-slate-50 hover:bg-blue-50/80 border border-slate-200/70 hover:border-blue-300 rounded-xl flex flex-col items-center text-center transition-all cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-full bg-blue-100/70 text-[#003B95] flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-800">
                  Reports (Dept)
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Recent Assignments Table + SLA Alerts Banner (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Recent Assignments Card */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">
                Recent Assignments
              </h2>
              <button 
                onClick={() => navigate('my-assignments')}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                title="Filter"
              >
                <Filter className="w-4 h-4" />
              </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50/70 text-slate-500 font-bold border-b border-slate-100 uppercase tracking-wider text-[10px]">
                    <th className="py-2.5 px-4">COMPLAINT ID / ISSUE</th>
                    <th className="py-2.5 px-3">PRIORITY</th>
                    <th className="py-2.5 px-4 text-right">TIME / DATE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {OFFICER_RECENT_ASSIGNMENTS.map((item) => (
                    <tr 
                      key={item.id}
                      onClick={() => handleRowClick(item.id)}
                      className="hover:bg-blue-50/40 cursor-pointer transition-colors group"
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                            {getCategoryIcon(item.type)}
                          </div>
                          <div>
                            <span className="font-bold text-[#003B95] font-mono group-hover:underline">
                              {item.id}
                            </span>
                            <p className="text-slate-700 font-medium text-xs truncate max-w-[200px] sm:max-w-xs">
                              {item.issue}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold ${
                            item.priority === 'High'
                              ? 'bg-red-50 text-red-600 border border-red-200/50'
                              : 'bg-amber-50 text-amber-700 border border-amber-200/50'
                          }`}
                        >
                          {item.priority}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right text-slate-500 font-medium">
                        {item.timeDate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* View All Footer Link */}
            <div className="p-3 border-t border-slate-100 bg-slate-50/50 flex justify-center">
              <button
                id="officer-view-all-assignments-btn"
                onClick={() => navigate('my-assignments')}
                className="text-xs font-bold text-[#003B95] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>View All</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* SLA Alerts Alert Box (Pink/Red tinted box matching Screenshot 1) */}
          {slaBannerVisible && (
            <div className="bg-rose-50/80 border border-rose-200/80 rounded-xl p-4 sm:p-5 relative animate-in fade-in duration-150">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-rose-100 text-rose-600 flex items-center justify-center">
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="text-xs font-bold text-rose-900">
                    SLA Alerts
                  </h3>
                </div>
                <button
                  onClick={() => setSlaBannerVisible(false)}
                  className="text-rose-400 hover:text-rose-700 p-1 rounded hover:bg-rose-100/50 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* SLA Alerts List */}
              <div className="space-y-2 mb-3">
                {OFFICER_SLA_ALERTS.map((alert) => (
                  <div 
                    key={alert.id}
                    onClick={() => handleRowClick(alert.complaintId)}
                    className="flex items-center justify-between bg-white/70 hover:bg-white p-2.5 rounded-lg border border-rose-100 transition-colors cursor-pointer text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${
                        alert.urgency === 'critical' ? 'bg-rose-600' : 'bg-amber-500'
                      }`} />
                      <span className="font-mono font-bold text-slate-800">
                        {alert.complaintId}
                      </span>
                    </div>
                    <span className={`font-bold ${
                      alert.urgency === 'critical' ? 'text-rose-600' : 'text-amber-600'
                    }`}>
                      {alert.statusText}
                    </span>
                  </div>
                ))}
              </div>

              {/* View All Alerts Link */}
              <button
                id="officer-view-all-alerts-btn"
                onClick={() => navigate('my-assignments')}
                className="text-xs font-bold text-rose-700 hover:text-rose-900 hover:underline cursor-pointer"
              >
                View All Alerts →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
