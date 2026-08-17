import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Search, 
  Filter, 
  ChevronLeft, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { OFFICER_DEPARTMENT_COMPLAINTS, OfficerDepartmentComplaint } from '../../data/officerData';

export const OfficerComplaintsPage: React.FC = () => {
  const { navigate, setSelectedComplaintId } = useApp();
  const [activeTab, setActiveTab] = useState<'all' | 'new' | 'in-progress' | 'resolved' | 'closed'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const tabs = [
    { id: 'all', label: 'All (542)' },
    { id: 'new', label: 'New (42)' },
    { id: 'in-progress', label: 'In Progress (74)' },
    { id: 'resolved', label: 'Resolved (312)' },
    { id: 'closed', label: 'Closed (57)' },
  ];

  const filteredComplaints = OFFICER_DEPARTMENT_COMPLAINTS.filter(item => {
    const matchesSearch = 
      item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeTab === 'new') return item.status === 'New';
    if (activeTab === 'in-progress') return item.status === 'In Progress' || item.status === 'Pending';
    if (activeTab === 'resolved') return item.status === 'Resolved';
    if (activeTab === 'closed') return item.status === 'Closed';
    return true;
  });

  const handleRowClick = (complaintId: string) => {
    setSelectedComplaintId(complaintId);
    navigate('officer-complaint-details', complaintId);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'In Progress':
        return 'bg-blue-50 text-blue-700 border border-blue-200/60';
      case 'New':
        return 'bg-sky-50 text-sky-700 border border-sky-200/60';
      case 'Pending':
        return 'bg-amber-50 text-amber-700 border border-amber-200/60';
      case 'Resolved':
        return 'bg-emerald-50 text-emerald-700 border border-emerald-200/60';
      case 'Closed':
      default:
        return 'bg-slate-100 text-slate-700 border border-slate-200';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-rose-50 text-rose-600 border border-rose-200/60';
      case 'Medium':
        return 'bg-amber-50 text-amber-700 border border-amber-200/60';
      case 'Low':
      default:
        return 'bg-emerald-50 text-emerald-700 border border-emerald-200/60';
    }
  };

  return (
    <div id="officer-complaints-screen" className="space-y-5 animate-in fade-in duration-200">
      {/* Header with Title and Subtitle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Complaints
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Department complaints (accessible to you)
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex items-center gap-2.5">
          <div className="relative w-full sm:w-80">
            <input
              id="officer-complaints-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search complaint ID, citizen or issue..."
              className="w-full pl-9 pr-3.5 py-2 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#003B95] focus:ring-1 focus:ring-[#003B95] transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>

          <button
            id="officer-filter-complaints-btn"
            className="px-3 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-lg transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer"
          >
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Tabs Header matching Screenshot 3 */}
      <div className="border-b border-slate-200 flex items-center gap-6 overflow-x-auto text-xs font-semibold scrollbar-none">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`complaints-tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id as any)}
            className={`pb-3 whitespace-nowrap cursor-pointer transition-all border-b-2 ${
              activeTab === tab.id
                ? 'border-[#003B95] text-[#003B95] font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Complaints Table Card */}
      <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50/80 text-slate-500 font-bold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Complaint ID</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-3">Priority</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4">AI Confidence</th>
                <th className="py-3 px-4 text-right">Created On</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredComplaints.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => handleRowClick(row.id)}
                  className="hover:bg-blue-50/40 cursor-pointer transition-colors group"
                >
                  <td className="py-3 px-4">
                    <span className="font-bold text-[#003B95] font-mono group-hover:underline">
                      {row.id}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-800">
                    {row.category}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold ${getPriorityBadge(
                        row.priority
                      )}`}
                    >
                      {row.priority}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-600 font-medium">
                    {row.location}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded text-[11px] font-bold ${getStatusBadge(
                        row.status
                      )}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5 font-bold text-emerald-700">
                      <Sparkles className="w-3 h-3 text-emerald-500" />
                      <span>{row.aiConfidence}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right text-slate-500 font-medium">
                    {row.createdOn}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Pagination */}
        <div className="p-4 border-t border-slate-200/80 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            Showing <strong className="text-slate-800 font-bold">1 to {filteredComplaints.length}</strong> of{' '}
            <strong className="text-slate-800 font-bold">542</strong> complaints
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <button
                disabled={currentPage === 1}
                className="w-7 h-7 rounded border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button className="w-7 h-7 rounded bg-[#003B95] text-white font-bold flex items-center justify-center shadow-2xs">
                1
              </button>
              <button className="w-7 h-7 rounded border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600 font-semibold cursor-pointer">
                2
              </button>
              <button className="w-7 h-7 rounded border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600 font-semibold cursor-pointer">
                3
              </button>
              <button className="w-7 h-7 rounded border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600 font-semibold cursor-pointer">
                4
              </button>
              <button className="w-7 h-7 rounded border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600 font-semibold cursor-pointer">
                5
              </button>
              <span className="px-1 text-slate-400">...</span>
              <button className="w-7 h-7 rounded border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer">
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <select className="bg-white border border-slate-300 rounded px-2 py-1 text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer">
              <option>10 / page</option>
              <option>25 / page</option>
              <option>50 / page</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
