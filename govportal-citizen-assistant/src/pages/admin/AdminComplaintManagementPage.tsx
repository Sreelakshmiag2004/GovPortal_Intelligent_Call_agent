import React, { useState } from 'react';
import { 
  Search, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  MoreVertical, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  X
} from 'lucide-react';
import { ADMIN_COMPLAINTS_LIST } from '../../data/adminData';
import { AdminComplaintItem } from '../../types';

export const AdminComplaintManagementPage: React.FC = () => {
  const [complaints, setComplaints] = useState<AdminComplaintItem[]>(ADMIN_COMPLAINTS_LIST);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('All Departments');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [selectedPriority, setSelectedPriority] = useState('All Priorities');
  const [currentPage, setCurrentPage] = useState(1);

  // Reassign Modal State
  const [reassignModalOpen, setReassignModalOpen] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState<AdminComplaintItem | null>(null);
  const [targetDept, setTargetDept] = useState('Water Supply');
  const [reassignReason, setReassignReason] = useState('');

  const filtered = complaints.filter(c => {
    const matchesSearch = 
      c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.citizenName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = selectedDept === 'All Departments' || c.department === selectedDept;
    const matchesStatus = selectedStatus === 'All Status' || c.status === selectedStatus;
    const matchesPriority = selectedPriority === 'All Priorities' || c.priority === selectedPriority;
    return matchesSearch && matchesDept && matchesStatus && matchesPriority;
  });

  const handleExport = () => {
    alert('System-wide complaints dataset exported successfully.');
  };

  const handleOpenReassign = (c: AdminComplaintItem) => {
    setSelectedComplaint(c);
    setTargetDept(c.department);
    setReassignModalOpen(true);
  };

  const handleConfirmReassign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedComplaint) return;

    setComplaints(complaints.map(c => 
      c.id === selectedComplaint.id ? { ...c, department: targetDept } : c
    ));
    setReassignModalOpen(false);
    setSelectedComplaint(null);
    setReassignReason('');
    alert(`Complaint ${selectedComplaint.id} reassigned to ${targetDept}.`);
  };

  return (
    <div id="admin-complaint-mgmt-page" className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Complaint Management</h2>
          <p className="text-xs text-slate-500">System-wide complaints tracking, reassignment, and overrides.</p>
        </div>

        {/* Export Data Button */}
        <button 
          id="admin-export-complaints-btn"
          onClick={handleExport}
          className="px-4 py-2 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-lg shadow-2xs transition-all flex items-center justify-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Data</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Search input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="admin-complaint-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Complaint ID, Citizen Name, or Keyword..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-all text-slate-800 placeholder:text-slate-400"
          />
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {/* Dept Filter */}
          <select 
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-none focus:border-[#1D4ED8]"
          >
            <option>All Departments</option>
            <option>Water Supply</option>
            <option>Public Works</option>
            <option>Sanitation</option>
            <option>Electricity</option>
            <option>Transport</option>
          </select>

          {/* Status Filter */}
          <select 
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-none focus:border-[#1D4ED8]"
          >
            <option>All Status</option>
            <option>New</option>
            <option>In Progress</option>
            <option>Overdue</option>
            <option>Resolved</option>
          </select>

          {/* Priority Filter */}
          <select 
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-none focus:border-[#1D4ED8]"
          >
            <option>All Priorities</option>
            <option>Urgent</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <button 
            onClick={() => { setSearchQuery(''); setSelectedDept('All Departments'); setSelectedStatus('All Status'); setSelectedPriority('All Priorities'); }}
            className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
          >
            Filter
          </button>
        </div>
      </div>

      {/* Complaints Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-5">COMPLAINT ID</th>
                <th className="py-3.5 px-5">CITIZEN NAME</th>
                <th className="py-3.5 px-5">CATEGORY</th>
                <th className="py-3.5 px-5">DEPARTMENT</th>
                <th className="py-3.5 px-5">SUBMITTED ON</th>
                <th className="py-3.5 px-5">SLA STATUS</th>
                <th className="py-3.5 px-5">PRIORITY</th>
                <th className="py-3.5 px-5">STATUS</th>
                <th className="py-3.5 px-5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-5 font-mono font-bold text-[#1D4ED8]">
                    {c.id}
                  </td>
                  <td className="py-3.5 px-5 font-semibold text-slate-900">
                    {c.citizenName}
                  </td>
                  <td className="py-3.5 px-5 text-slate-700">
                    {c.category}
                  </td>
                  <td className="py-3.5 px-5 text-slate-600">
                    {c.department}
                  </td>
                  <td className="py-3.5 px-5 text-slate-500">
                    {c.submittedOn}
                  </td>
                  <td className="py-3.5 px-5">
                    <span className={`inline-flex items-center gap-1 font-medium ${
                      c.slaStatus.includes('Breached') 
                        ? 'text-rose-600 font-bold' 
                        : c.slaStatus === 'Resolved' 
                          ? 'text-emerald-600' 
                          : 'text-amber-600'
                    }`}>
                      {c.slaStatus.includes('Breached') ? <AlertCircle className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                      {c.slaStatus}
                    </span>
                  </td>
                  <td className="py-3.5 px-5">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold ${
                      c.priority === 'Urgent' ? 'bg-rose-100 text-rose-800' :
                      c.priority === 'High' ? 'bg-orange-100 text-orange-800' :
                      c.priority === 'Medium' ? 'bg-amber-100 text-amber-800' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {c.priority}
                    </span>
                  </td>
                  <td className="py-3.5 px-5">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      c.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                      c.status === 'In Progress' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                      c.status === 'Overdue' ? 'bg-rose-50 text-rose-700 border border-rose-200' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <button 
                      onClick={() => handleOpenReassign(c)}
                      className="px-2.5 py-1 text-xs font-semibold text-[#1D4ED8] hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      Reassign
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>Showing 1 to {filtered.length} of 25,421 complaints</span>
          <div className="flex items-center gap-1.5">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              className="p-1.5 border border-slate-200 rounded-md hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button className="w-7 h-7 rounded-md bg-[#1D4ED8] text-white font-bold text-xs flex items-center justify-center shadow-xs">
              1
            </button>
            <button className="w-7 h-7 rounded-md border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center justify-center">
              2
            </button>
            <button className="w-7 h-7 rounded-md border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center justify-center">
              3
            </button>
            <span className="px-1 text-slate-400">...</span>
            <button className="w-7 h-7 rounded-md border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center justify-center">
              509
            </button>
            <button 
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="p-1.5 border border-slate-200 rounded-md hover:bg-slate-50"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Reassign Modal */}
      {reassignModalOpen && selectedComplaint && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-md w-full p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Reassign Complaint</h3>
                <p className="text-xs text-slate-500">{selectedComplaint.id} • {selectedComplaint.category}</p>
              </div>
              <button 
                onClick={() => setReassignModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmReassign} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Target Department</label>
                <select
                  value={targetDept}
                  onChange={(e) => setTargetDept(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                >
                  <option>Water Supply</option>
                  <option>Public Works</option>
                  <option>Sanitation</option>
                  <option>Electricity</option>
                  <option>Transport</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Administrative Note / Reason</label>
                <textarea
                  rows={3}
                  value={reassignReason}
                  onChange={(e) => setReassignReason(e.target.value)}
                  placeholder="Explain why this complaint is being rerouted..."
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setReassignModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#1D4ED8] hover:bg-[#1e40af] text-white text-xs font-semibold rounded-lg shadow-sm"
                >
                  Confirm Reassignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
