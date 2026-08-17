import React from 'react';
import { 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  TrendingUp, 
  Download, 
  ArrowUpRight, 
  ShieldAlert, 
  Send 
} from 'lucide-react';
import { ADMIN_SLA_METRICS, ADMIN_SLA_ITEMS } from '../../data/adminData';

export const AdminSLAEscalationsPage: React.FC = () => {
  const handleExport = () => {
    alert('SLA Compliance Audit exported successfully.');
  };

  const handleNotifyHead = (dept: string) => {
    alert(`Urgent SLA notice dispatched to Department Head of ${dept}.`);
  };

  return (
    <div id="admin-sla-escalations-page" className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">SLA & Escalation Monitoring</h2>
          <p className="text-xs text-slate-500">Monitor department SLA compliance, overdue cases, and escalation triggers.</p>
        </div>

        {/* Export SLA Audit Button */}
        <button 
          id="admin-export-sla-btn"
          onClick={handleExport}
          className="px-4 py-2 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-lg shadow-2xs transition-all flex items-center justify-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export SLA Audit</span>
        </button>
      </div>

      {/* Row 1: 4 Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Overall SLA Compliance */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">OVERALL SLA COMPLIANCE</span>
            <div className="text-2xl font-bold text-emerald-600 mt-1">{ADMIN_SLA_METRICS.overallCompliance}</div>
            <span className="text-[11px] text-emerald-700 font-medium">+1.4% from last month</span>
          </div>
          <div className="w-11 h-11 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        {/* Active Breaches */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">ACTIVE BREACHES</span>
            <div className="text-2xl font-bold text-rose-600 mt-1">{ADMIN_SLA_METRICS.activeBreaches}</div>
            <span className="text-[11px] text-rose-600 font-medium">Requires administrative attention</span>
          </div>
          <div className="w-11 h-11 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        {/* Nearing Deadline */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">NEARING DEADLINE (&lt; 6h)</span>
            <div className="text-2xl font-bold text-amber-600 mt-1">{ADMIN_SLA_METRICS.nearingDeadline}</div>
            <span className="text-[11px] text-amber-700 font-medium">Auto-alerts sent to officers</span>
          </div>
          <div className="w-11 h-11 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        {/* Escalated to Supervisor */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">ESCALATED TO SUPERVISOR</span>
            <div className="text-2xl font-bold text-indigo-600 mt-1">{ADMIN_SLA_METRICS.escalatedToSupervisor}</div>
            <span className="text-[11px] text-indigo-700 font-medium">Level 2 intervention</span>
          </div>
          <div className="w-11 h-11 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <ShieldAlert className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Row 2: Department SLA Performance Breakdown Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Department SLA Performance Breakdown</h3>
            <p className="text-[11px] text-slate-500">Benchmark tracking against government service delivery charters</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-5">DEPARTMENT</th>
                <th className="py-3.5 px-5">TARGET SLA</th>
                <th className="py-3.5 px-5">COMPLIANCE RATE</th>
                <th className="py-3.5 px-5">ACTIVE BREACHES</th>
                <th className="py-3.5 px-5">AVG RESOLUTION TIME</th>
                <th className="py-3.5 px-5">ESCALATION LEVEL</th>
                <th className="py-3.5 px-5 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {ADMIN_SLA_ITEMS.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-5 font-semibold text-slate-900">
                    {item.department}
                  </td>
                  <td className="py-3.5 px-5 font-mono text-slate-600">
                    {item.targetSLA}
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-2">
                      <span className={`font-bold ${
                        parseFloat(item.complianceRate) >= 95 ? 'text-emerald-600' :
                        parseFloat(item.complianceRate) >= 90 ? 'text-blue-600' : 'text-rose-600'
                      }`}>
                        {item.complianceRate}
                      </span>
                      <div className="w-16 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            parseFloat(item.complianceRate) >= 95 ? 'bg-emerald-500' :
                            parseFloat(item.complianceRate) >= 90 ? 'bg-blue-500' : 'bg-rose-500'
                          }`}
                          style={{ width: item.complianceRate }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-5 font-bold text-rose-600">
                    {item.activeBreaches}
                  </td>
                  <td className="py-3.5 px-5 font-mono text-slate-600">
                    {item.avgResolutionTime}
                  </td>
                  <td className="py-3.5 px-5">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold ${
                      item.escalationLevel === 'Level 2 (Supervisor)' ? 'bg-indigo-100 text-indigo-800' :
                      item.escalationLevel === 'Level 1 (Officer)' ? 'bg-blue-100 text-blue-800' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {item.escalationLevel}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <button 
                      onClick={() => handleNotifyHead(item.department)}
                      className="px-2.5 py-1 text-xs font-semibold text-[#1D4ED8] hover:bg-blue-50 rounded-lg transition-colors flex items-center gap-1 ml-auto"
                    >
                      <Send className="w-3 h-3" />
                      <span>Notify Head</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Row 3: Active Escalation Triggers Overview */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs">
        <h3 className="text-sm font-bold text-slate-900 mb-3">Critical Escalations Queue</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-rose-50/60 border border-rose-200 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-rose-700">CMP-2024-002 • Electricity</span>
              <span className="text-[11px] font-bold text-rose-600 bg-rose-100 px-2 py-0.5 rounded">Breached by 4h</span>
            </div>
            <p className="text-xs text-slate-800 font-medium">Streetlight Not Working across Sector 4 Main Road</p>
            <div className="flex items-center justify-between pt-2 border-t border-rose-100 text-xs">
              <span className="text-slate-500 text-[11px]">Assigned to: Er. Alok Verma</span>
              <button 
                onClick={() => alert('Supervisor escalated notification dispatched.')}
                className="text-xs font-bold text-rose-700 hover:underline"
              >
                Trigger Priority Override →
              </button>
            </div>
          </div>

          <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-amber-700">CMP-2024-005 • Water Supply</span>
              <span className="text-[11px] font-bold text-amber-600 bg-amber-100 px-2 py-0.5 rounded">4h remaining</span>
            </div>
            <p className="text-xs text-slate-800 font-medium">Low Water Pressure in Block B Pipeline Distribution</p>
            <div className="flex items-center justify-between pt-2 border-t border-amber-100 text-xs">
              <span className="text-slate-500 text-[11px]">Assigned to: Er. Sunil Gupta</span>
              <button 
                onClick={() => alert('Automated SMS/Email reminder dispatched to officer.')}
                className="text-xs font-bold text-amber-700 hover:underline"
              >
                Send Reminder →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
