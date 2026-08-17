import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Building2, 
  Users, 
  Headphones, 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  ChevronRight, 
  ArrowUpRight, 
  CheckCircle2, 
  RefreshCw, 
  UserPlus, 
  FileText,
  ChevronDown
} from 'lucide-react';
import { 
  ADMIN_DASHBOARD_STATS, 
  ADMIN_COMPLAINT_TRENDS, 
  ADMIN_DEPT_WORKLOAD, 
  ADMIN_RECENT_ACTIVITY, 
  ADMIN_IMPORTANT_ALERTS 
} from '../../data/adminData';

export const AdminDashboardPage: React.FC = () => {
  const { navigate } = useApp();
  const [reportsOpen, setReportsOpen] = useState(false);

  return (
    <div id="admin-dashboard-page" className="space-y-6">
      {/* Top Header Actions Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">System Overview</h2>
          <p className="text-xs text-slate-500">Real-time status of complaints, departments, and SLA metrics</p>
        </div>
        
        {/* System Reports Dropdown Button */}
        <div className="relative">
          <button 
            id="admin-system-reports-btn"
            onClick={() => setReportsOpen(prev => !prev)}
            className="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-xs font-semibold rounded-lg shadow-2xs hover:bg-slate-50 transition-all flex items-center gap-2"
          >
            <span>System Reports</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {reportsOpen && (
            <div className="absolute right-0 mt-1.5 w-48 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-30 text-xs">
              <button 
                onClick={() => { setReportsOpen(false); navigate('complaint-management'); }}
                className="w-full px-4 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center justify-between"
              >
                <span>Monthly Complaint Audit</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
              <button 
                onClick={() => { setReportsOpen(false); navigate('sla-escalations'); }}
                className="w-full px-4 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center justify-between"
              >
                <span>SLA Compliance Summary</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
              <button 
                onClick={() => { setReportsOpen(false); navigate('call-center-management'); }}
                className="w-full px-4 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center justify-between"
              >
                <span>Executive Performance</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Row 1: Top 5 Complaint KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {/* Total Complaints */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs relative overflow-hidden flex flex-col justify-between">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#1D4ED8]" />
          <div>
            <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">TOTAL COMPLAINTS</span>
            <div className="text-2xl font-bold text-slate-900 mt-1">{ADMIN_DASHBOARD_STATS.totalComplaints}</div>
          </div>
          <button 
            onClick={() => navigate('complaint-management')}
            className="text-[11px] text-[#1D4ED8] hover:underline font-semibold mt-3 text-left flex items-center gap-0.5"
          >
            <span>View all</span>
          </button>
        </div>

        {/* Active Complaints */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs relative overflow-hidden flex flex-col justify-between">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500" />
          <div>
            <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">ACTIVE COMPLAINTS</span>
            <div className="text-2xl font-bold text-slate-900 mt-1">{ADMIN_DASHBOARD_STATS.activeComplaints}</div>
          </div>
          <button 
            onClick={() => navigate('complaint-management')}
            className="text-[11px] text-[#1D4ED8] hover:underline font-semibold mt-3 text-left flex items-center gap-0.5"
          >
            <span>View all</span>
          </button>
        </div>

        {/* Resolved Complaints */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs relative overflow-hidden flex flex-col justify-between">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-400" />
          <div>
            <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">RESOLVED COMPLAINTS</span>
            <div className="text-2xl font-bold text-slate-900 mt-1">{ADMIN_DASHBOARD_STATS.resolvedComplaints}</div>
          </div>
          <button 
            onClick={() => navigate('complaint-management')}
            className="text-[11px] text-[#1D4ED8] hover:underline font-semibold mt-3 text-left flex items-center gap-0.5"
          >
            <span>View all</span>
          </button>
        </div>

        {/* Overdue Complaints */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs relative overflow-hidden flex flex-col justify-between">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-rose-500" />
          <div>
            <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">OVERDUE COMPLAINTS</span>
            <div className="text-2xl font-bold text-rose-600 mt-1">{ADMIN_DASHBOARD_STATS.overdueComplaints}</div>
          </div>
          <button 
            onClick={() => navigate('sla-escalations')}
            className="text-[11px] text-[#1D4ED8] hover:underline font-semibold mt-3 text-left flex items-center gap-0.5"
          >
            <span>View all</span>
          </button>
        </div>

        {/* High Priority Complaints */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs relative overflow-hidden flex flex-col justify-between">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-rose-600" />
          <div>
            <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">HIGH PRIORITY COMPLAINTS</span>
            <div className="text-2xl font-bold text-slate-900 mt-1">{ADMIN_DASHBOARD_STATS.highPriorityComplaints}</div>
          </div>
          <button 
            onClick={() => navigate('complaint-management')}
            className="text-[11px] text-[#1D4ED8] hover:underline font-semibold mt-3 text-left flex items-center gap-0.5"
          >
            <span>View all</span>
          </button>
        </div>
      </div>

      {/* Row 2: Secondary System Metric Cards (4 cards with icons) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Total Departments */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">TOTAL DEPARTMENTS</span>
            <div className="text-2xl font-bold text-slate-900 mt-0.5">{ADMIN_DASHBOARD_STATS.totalDepartments}</div>
            <button 
              onClick={() => navigate('department-management')}
              className="text-[11px] text-[#1D4ED8] hover:underline font-semibold mt-1 inline-block"
            >
              View all
            </button>
          </div>
          <div className="w-11 h-11 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <Building2 className="w-5 h-5" />
          </div>
        </div>

        {/* Registered Users */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">REGISTERED USERS</span>
            <div className="text-2xl font-bold text-slate-900 mt-0.5">{ADMIN_DASHBOARD_STATS.registeredUsers}</div>
            <button 
              onClick={() => navigate('user-management')}
              className="text-[11px] text-[#1D4ED8] hover:underline font-semibold mt-1 inline-block"
            >
              View all
            </button>
          </div>
          <div className="w-11 h-11 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
        </div>

        {/* Active Call Center Execs */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">ACTIVE CALL CENTER EXECS</span>
            <div className="text-2xl font-bold text-slate-900 mt-0.5">{ADMIN_DASHBOARD_STATS.activeCallCenterExecs}</div>
            <button 
              onClick={() => navigate('call-center-management')}
              className="text-[11px] text-[#1D4ED8] hover:underline font-semibold mt-1 inline-block"
            >
              View all
            </button>
          </div>
          <div className="w-11 h-11 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center">
            <Headphones className="w-5 h-5" />
          </div>
        </div>

        {/* Overall SLA Performance */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">OVERALL SLA PERFORMANCE</span>
            <div className="text-2xl font-bold text-emerald-600 mt-0.5">{ADMIN_DASHBOARD_STATS.overallSlaPerformance}</div>
            <button 
              onClick={() => navigate('sla-escalations')}
              className="text-[11px] text-[#1D4ED8] hover:underline font-semibold mt-1 inline-block"
            >
              View details
            </button>
          </div>
          <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Row 3: Visual Charts & System Activity (3 Panels) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Panel 1: Complaint Trends Line Chart (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Complaint Trends</h3>
                <p className="text-[11px] text-slate-500">Last 7 Days</p>
              </div>
              {/* Legend */}
              <div className="flex items-center gap-3 text-[11px]">
                <span className="flex items-center gap-1 text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1D4ED8]" /> New
                </span>
                <span className="flex items-center gap-1 text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> In Progress
                </span>
                <span className="flex items-center gap-1 text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Resolved
                </span>
              </div>
            </div>

            {/* SVG Line Chart */}
            <div className="h-48 w-full relative pt-2">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 350 140" preserveAspectRatio="none">
                {/* Horizontal Grid lines */}
                <line x1="0" y1="20" x2="350" y2="20" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="0" y1="55" x2="350" y2="55" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="0" y1="90" x2="350" y2="90" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="0" y1="125" x2="350" y2="125" stroke="#E2E8F0" strokeWidth="1" />

                {/* Line 1: New (Blue) */}
                <polyline
                  fill="none"
                  stroke="#1D4ED8"
                  strokeWidth="2.5"
                  points="20,70 70,55 120,40 170,48 220,32 270,12 320,20"
                />
                {/* Line 2: In Progress (Yellow) */}
                <polyline
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                  points="20,95 70,85 120,75 170,68 220,60 270,45 320,52"
                />
                {/* Line 3: Resolved (Green) */}
                <polyline
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2.5"
                  points="20,105 70,90 120,72 170,65 220,50 270,40 320,30"
                />

                {/* Circles for New */}
                {[[20,70],[70,55],[120,40],[170,48],[220,32],[270,12],[320,20]].map(([x,y], idx) => (
                  <circle key={idx} cx={x} cy={y} r="3.5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1.5" />
                ))}
              </svg>
            </div>

            {/* X Axis Labels */}
            <div className="flex justify-between text-[11px] text-slate-400 font-medium px-2 pt-1">
              {ADMIN_COMPLAINT_TRENDS.map((item, idx) => (
                <span key={idx}>{item.date}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Panel 2: Department Workload Donut Chart (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="mb-3">
              <h3 className="text-sm font-bold text-slate-900">Department Workload</h3>
              <p className="text-[11px] text-slate-500">By Active Complaints</p>
            </div>

            <div className="flex items-center justify-center gap-4 pt-2">
              {/* Donut Graphic */}
              <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#E2E8F0" strokeWidth="12" />
                  {/* Segment 1: Water Supply (35%) */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#3B82F6" strokeWidth="12" strokeDasharray="83 238" strokeDashoffset="0" />
                  {/* Segment 2: Public Works (28%) */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#10B981" strokeWidth="12" strokeDasharray="66 238" strokeDashoffset="-83" />
                  {/* Segment 3: Sanitation (18%) */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#F59E0B" strokeWidth="12" strokeDasharray="42 238" strokeDashoffset="-149" />
                  {/* Segment 4: Electricity (12%) */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#6366F1" strokeWidth="12" strokeDasharray="28 238" strokeDashoffset="-191" />
                  {/* Segment 5: Transport & Others (7%) */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#EF4444" strokeWidth="12" strokeDasharray="19 238" strokeDashoffset="-219" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-base font-bold text-slate-900 leading-tight">8,734</span>
                  <span className="text-[9px] text-slate-400 font-medium">Total Active</span>
                </div>
              </div>

              {/* Department Legend */}
              <div className="space-y-1.5 text-[11px] flex-1">
                {ADMIN_DEPT_WORKLOAD.map((dept, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-slate-700">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: dept.color }} />
                      <span className="truncate">{dept.name}</span>
                    </span>
                    <span className="font-semibold text-slate-900">{dept.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Panel 3: Recent System Activity (3 cols) */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900">Recent System Activity</h3>
              <button 
                onClick={() => navigate('audit-logs')}
                className="text-[11px] text-[#1D4ED8] hover:underline font-semibold"
              >
                View All
              </button>
            </div>

            <div className="space-y-3 pt-1">
              {ADMIN_RECENT_ACTIVITY.map((act) => (
                <div key={act.id} className="flex items-start gap-2.5 text-xs">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${act.color}`}>
                    {act.type === 'user' && <UserPlus className="w-3.5 h-3.5" />}
                    {act.type === 'alert' && <AlertTriangle className="w-3.5 h-3.5" />}
                    {act.type === 'refresh' && <RefreshCw className="w-3.5 h-3.5" />}
                    {act.type === 'check' && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-900 leading-snug">{act.title}</p>
                    <p className="text-[11px] text-slate-500 truncate">{act.subtitle}</p>
                    <span className="text-[10px] text-slate-400">{act.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: Important Alerts */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-md bg-rose-100 text-rose-600 flex items-center justify-center">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-slate-900">Important Alerts</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ADMIN_IMPORTANT_ALERTS.map((alert) => (
            <div 
              key={alert.id} 
              className={`rounded-xl p-4 border flex items-center justify-between ${alert.bgColor}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${alert.iconColor}`}>
                  {alert.id === 'alt-1' && <Clock className="w-4 h-4" />}
                  {alert.id === 'alt-2' && <ArrowUpRight className="w-4 h-4" />}
                  {alert.id === 'alt-3' && <Clock className="w-4 h-4" />}
                </div>
                <div>
                  <h4 className={`text-xs font-bold ${alert.textColor}`}>{alert.title}</h4>
                  <p className="text-[11px] text-slate-600">{alert.countText}</p>
                </div>
              </div>
              <button 
                onClick={() => navigate(alert.link as any)}
                className="text-xs font-semibold text-[#1D4ED8] hover:underline flex items-center gap-0.5 shrink-0"
              >
                <span>View details</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
