import React, { useState, useEffect } from 'react';
import { History, Search, ShieldCheck, UserCheck, CreditCard, Cpu, MessageSquare, Trash2 } from 'lucide-react';
import { loadFromStorage, saveToStorage } from '../utils/storage';

interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  category: 'Billing' | 'Mikrotik' | 'Customer' | 'SMS' | 'System';
  ipAddress: string;
  details: string;
}

const defaultAuditLogs: AuditLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-08-04 12:02:15',
    user: 'Super Admin',
    action: 'পেমেন্ট রিসিভ ও ইনভয়েস মার্ক পেইড',
    category: 'Billing',
    ipAddress: '103.145.22.10',
    details: 'গ্রাহক কাজী আরিফুল ইসলাম-এর আগস্ট ২০২৬ বিল ৳৮০০ বিকাশ মারফত জমা নেওয়া হয়েছে। TrxID: BK928172',
  },
  {
    id: 'log-2',
    timestamp: '2026-08-04 11:45:30',
    user: 'সজীব (ইঞ্জিনিয়ার)',
    action: 'মাইক্রোটিক PPPoE প্রোফাইল আপডেট',
    category: 'Mikrotik',
    ipAddress: '103.145.22.12',
    details: 'উত্তরা কোর রাউটারে Speed Limit Profile 10M/10M আপডেট করা হয়েছে।',
  },
  {
    id: 'log-3',
    timestamp: '2026-08-04 10:15:00',
    user: 'Super Admin',
    action: 'বাল্ক এসএমএস ব্রডকাস্ট প্রেরিত',
    category: 'SMS',
    ipAddress: '103.145.22.10',
    details: 'উত্তরা জোনের ১২০ জন গ্রাহককে বিল বকেয়া স্মারক এসএমএস পাঠানো হয়েছে।',
  },
  {
    id: 'log-4',
    timestamp: '2026-08-04 09:30:22',
    user: 'আরিফ (টেকনিশিয়ান)',
    action: 'নতুন গ্রাহক অ্যাকাউন্ট সচল',
    category: 'Customer',
    ipAddress: '103.145.22.18',
    details: 'নতুন গ্রাহক মোসাঃ রিনা বেগম (SNET-1005) একটিভ করা হয়েছে।',
  },
  {
    id: 'log-5',
    timestamp: '2026-08-03 18:20:10',
    user: 'System Bot',
    action: 'স্বয়ংক্রিয় ওএলটি অপটিক্যাল পাওয়ার স্ক্যান',
    category: 'System',
    ipAddress: '127.0.0.1 (Local)',
    details: 'VSOL GPON OLT 8 PON Ports অটোমেটিক হেলথ সিঙ্ক সম্পন্ন।',
  },
];

export const ActivityLogManagement: React.FC = () => {
  const [logsList, setLogsList] = useState<AuditLog[]>(() =>
    loadFromStorage('snet_isp_activity_logs', defaultAuditLogs)
  );

  useEffect(() => {
    saveToStorage('snet_isp_activity_logs', logsList);
  }, [logsList]);

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [logToDeleteConfirm, setLogToDeleteConfirm] = useState<AuditLog | null>(null);

  const handleDeleteLog = (id: string) => {
    setLogsList((prev) => prev.filter((l) => l.id !== id));
    setLogToDeleteConfirm(null);
  };

  const filteredLogs = logsList.filter((l) => {
    const matchesCategory = categoryFilter === 'All' || l.category === categoryFilter;
    const matchesSearch =
      l.action.toLowerCase().includes(search.toLowerCase()) ||
      l.user.toLowerCase().includes(search.toLowerCase()) ||
      l.details.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (cat: AuditLog['category']) => {
    switch (cat) {
      case 'Billing':
        return <CreditCard className="w-3.5 h-3.5 text-emerald-400" />;
      case 'Mikrotik':
        return <Cpu className="w-3.5 h-3.5 text-blue-400" />;
      case 'SMS':
        return <MessageSquare className="w-3.5 h-3.5 text-purple-400" />;
      case 'Customer':
        return <UserCheck className="w-3.5 h-3.5 text-amber-400" />;
      default:
        return <ShieldCheck className="w-3.5 h-3.5 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6 text-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#16161D] p-5 rounded-xl border border-white/5 shadow-sm">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2 text-white">
            <History className="w-6 h-6 text-blue-400" />
            সিস্টেম একটিভিটি ও অডিট লগ (Activity Logs)
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            আইএসপি প্যানেলের সকল এডমিন ও অপারেটর অ্যাকশন, পেমেন্ট ট্র্যাকিং ও মাইক্রোটিক সিঙ্ক লগ
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#16161D] p-4 rounded-xl border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full max-w-xs">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="অ্যাকশন, ইউজার বা বিষয় বিবরণ দিয়ে খুঁজুন..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          {['All', 'Billing', 'Mikrotik', 'SMS', 'Customer', 'System'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                categoryFilter === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat === 'All' ? 'সকল ক্যাটাগরি' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-[#16161D] rounded-xl border border-white/5 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-white/5 font-bold text-white text-sm">
          অডিট রেকর্ড হিস্ট্রি ({filteredLogs.length} টি এন্ট্রি)
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-[#1A1A24] border-b border-white/10 text-gray-400 uppercase text-[11px]">
              <tr>
                <th className="p-3.5">টাইমস্ট্যাম্প</th>
                <th className="p-3.5">অপারেটর ইউজার</th>
                <th className="p-3.5">ক্যাটাগরি & অ্যাকশন</th>
                <th className="p-3.5">বিস্তারিত বিবরণ</th>
                <th className="p-3.5 font-mono">আইপি এড্রেস</th>
                <th className="p-3.5 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-white/5">
                  <td className="p-3.5 font-mono text-gray-400 text-[11px] shrink-0">{log.timestamp}</td>
                  <td className="p-3.5">
                    <span className="font-bold text-white">{log.user}</span>
                  </td>
                  <td className="p-3.5">
                    <div className="flex items-center gap-2">
                      <span className="p-1 rounded bg-white/5">{getCategoryIcon(log.category)}</span>
                      <span className="font-semibold text-gray-200">{log.action}</span>
                    </div>
                  </td>
                  <td className="p-3.5 text-gray-300 max-w-md">{log.details}</td>
                  <td className="p-3.5 font-mono text-gray-400 text-[11px]">{log.ipAddress}</td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => setLogToDeleteConfirm(log)}
                      className="p-1.5 bg-rose-500/20 border border-rose-500/30 hover:bg-rose-500/30 text-rose-400 rounded-lg transition-colors active:scale-95"
                      title="অডিট লগ ডিলিট করুন"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Delete Audit Log Confirmation */}
      {logToDeleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-rose-500/30 overflow-hidden text-white p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-rose-500/20 text-rose-400 rounded-full flex items-center justify-center mx-auto border border-rose-500/30">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">অডিট লগ এন্ট্রি ডিলিট করুন</h3>
              <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                আপনি কি নিশ্চিত যে <span className="font-bold text-white">{logToDeleteConfirm.timestamp}</span>-এর অডিট রেকর্ড <span className="font-bold text-rose-400">"{logToDeleteConfirm.action}"</span> সিস্টেমে আর রাখবেন না?
              </p>
            </div>

            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={() => setLogToDeleteConfirm(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 font-semibold text-xs transition-colors"
              >
                বাতিল করুন
              </button>
              <button
                onClick={() => handleDeleteLog(logToDeleteConfirm.id)}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs rounded-lg shadow-lg shadow-rose-900/30 transition-all active:scale-95"
              >
                হ্যাঁ, বাদ দিন
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
