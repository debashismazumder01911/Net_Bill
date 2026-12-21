import React, { useState } from 'react';
import { Ticket, TicketPriority, TicketStatus } from '../types';
import { LifeBuoy, Plus, CheckCircle, Clock, AlertTriangle, UserCheck, X } from 'lucide-react';

interface Props {
  tickets: Ticket[];
  onAddTicket: (t: Omit<Ticket, 'id' | 'ticketNumber' | 'createdAt'>) => void;
  onUpdateTicketStatus: (id: string, status: TicketStatus, tech?: string) => void;
}

export const TicketsManagement: React.FC<Props> = ({
  tickets,
  onAddTicket,
  onUpdateTicketStatus,
}) => {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    customerZone: 'উত্তরা জোন',
    issue: '',
    priority: 'Medium' as TicketPriority,
    status: 'Open' as TicketStatus,
    assignedTechnician: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTicket(formData);
    setIsAddOpen(false);
    setFormData({
      customerName: '',
      customerPhone: '',
      customerZone: 'উত্তরা জোন',
      issue: '',
      priority: 'Medium',
      status: 'Open',
      assignedTechnician: '',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-[#16161D] p-5 rounded-xl border border-white/5 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <LifeBuoy className="w-6 h-6 text-rose-400" />
            গ্রাহক কমপ্লেন ও সাপোর্ট টিকেট
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            ফাইবার লাইন সমস্যা, স্পিড ইস্যু ও টেকনিশিয়ান অ্যাসাইনমেন্ট ট্র্যাকার
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg shadow-lg shadow-blue-900/20 transition-all"
        >
          <Plus className="w-4 h-4" /> কমপ্লেন টিকেট এন্ট্রি
        </button>
      </div>

      <div className="bg-[#16161D] rounded-xl border border-white/5 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs text-gray-300">
          <thead className="bg-[#1A1A24] border-b border-white/10 text-gray-400 uppercase text-[11px]">
            <tr>
              <th className="p-3.5">টিকেট নম্বর</th>
              <th className="p-3.5">গ্রাহক ও জোন</th>
              <th className="p-3.5">সমস্যার বিবরণ</th>
              <th className="p-3.5">প্রাধিকার (Priority)</th>
              <th className="p-3.5">টেকনিশিয়ান</th>
              <th className="p-3.5">স্ট্যাটাস</th>
              <th className="p-3.5 text-right">অ্যাকশন</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {tickets.map((t) => (
              <tr key={t.id} className="hover:bg-white/5">
                <td className="p-3.5 font-mono font-bold text-white">{t.ticketNumber}</td>
                <td className="p-3.5">
                  <p className="font-bold text-white">{t.customerName}</p>
                  <p className="text-[11px] text-gray-400">{t.customerPhone} ({t.customerZone})</p>
                </td>
                <td className="p-3.5 font-medium text-gray-200 max-w-xs">{t.issue}</td>
                <td className="p-3.5">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      t.priority === 'Urgent'
                        ? 'bg-rose-500/20 border border-rose-500/30 text-rose-400'
                        : t.priority === 'High'
                        ? 'bg-amber-500/20 border border-amber-500/30 text-amber-400'
                        : 'bg-blue-500/20 border border-blue-500/30 text-blue-400'
                    }`}
                  >
                    {t.priority}
                  </span>
                </td>
                <td className="p-3.5 text-gray-300 font-semibold">{t.assignedTechnician || 'অ্যাসাইন করা হয়নি'}</td>
                <td className="p-3.5">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      t.status === 'Resolved'
                        ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-400'
                        : t.status === 'In Progress'
                        ? 'bg-blue-500/20 border border-blue-500/30 text-blue-400'
                        : 'bg-rose-500/20 border border-rose-500/30 text-rose-400'
                    }`}
                  >
                    {t.status === 'Resolved' ? 'সমাধানকৃত' : t.status === 'In Progress' ? 'চলমান' : 'ওপেন'}
                  </span>
                </td>
                <td className="p-3.5 text-right">
                  {t.status !== 'Resolved' && (
                    <button
                      onClick={() => onUpdateTicketStatus(t.id, 'Resolved', 'ইঞ্জিনিয়ার সজীব')}
                      className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[11px] rounded-lg shadow-sm"
                    >
                      সলভড মার্ক করুন
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-white/10 overflow-hidden text-white">
            <div className="bg-[#1A1A24] text-white p-4 flex justify-between items-center border-b border-white/10">
              <h3 className="font-bold text-sm">নতুন কমপ্লেন টিকেট তৈরি</h3>
              <button onClick={() => setIsAddOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-gray-300 mb-1">গ্রাহকের নাম</label>
                <input
                  type="text"
                  required
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">মোবাইল নম্বর</label>
                <input
                  type="text"
                  required
                  value={formData.customerPhone}
                  onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">সমস্যার বিবরণ</label>
                <textarea
                  rows={3}
                  required
                  value={formData.issue}
                  onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-300 mb-1">প্রাধিকার (Priority)</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                    className="w-full bg-[#1A1A24] border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  >
                    <option value="Low">Low (সাধারণ)</option>
                    <option value="Medium">Medium (মাঝারি)</option>
                    <option value="High">High (জরুরি)</option>
                    <option value="Urgent">Urgent (অতি জরুরি)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1">টেকনিশিয়ান নাম</label>
                  <input
                    type="text"
                    placeholder="যেমন: আরিফ হোসেন"
                    value={formData.assignedTechnician}
                    onChange={(e) => setFormData({ ...formData, assignedTechnician: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 border border-white/10 text-gray-300 font-semibold rounded-lg hover:bg-white/5"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg shadow-blue-900/20"
                >
                  টিকেট তৈরি করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
