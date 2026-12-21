import React, { useState } from 'react';
import { MessageSquare, Send, CheckCircle, Clock, LifeBuoy, User, Trash2 } from 'lucide-react';
import { Ticket, Customer } from '../types';

interface Props {
  tickets: Ticket[];
  customers: Customer[];
  onAddTicket: (t: Omit<Ticket, 'id' | 'ticketNumber' | 'createdAt'>) => void;
  onUpdateTicketStatus: (id: string, status: any, tech?: string) => void;
  onDeleteTicket?: (id: string) => void;
}

export const MessagesManagement: React.FC<Props> = ({
  tickets,
  customers,
  onAddTicket,
  onUpdateTicketStatus,
  onDeleteTicket,
}) => {
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(tickets[0] || null);
  const [ticketToDeleteConfirm, setTicketToDeleteConfirm] = useState<Ticket | null>(null);
  const [replyText, setReplyText] = useState('');

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || !replyText) return;
    alert(`গ্রাহক ${selectedTicket.customerName}-কে রিপ্লাই বার্তা ও এসএমএস পাঠানো হয়েছে!`);
    setReplyText('');
  };

  return (
    <div className="space-y-6 text-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#16161D] p-5 rounded-xl border border-white/5 shadow-sm">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2 text-white">
            <MessageSquare className="w-6 h-6 text-blue-400" />
            গ্রাহক মেসেজ সেন্টার ও কমপ্লেন ইনবক্স (Messages Inbox)
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            গ্রাহকদের তাৎক্ষণিক টেক্সট মেসেজ, হেল্পডেস্ক ইনকোয়ারি ও লাইভ রিপ্লাই কনসোল
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Inbox List */}
        <div className="bg-[#16161D] rounded-xl border border-white/5 shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 bg-[#1A1A24] border-b border-white/10 font-bold text-white text-xs uppercase tracking-wider flex justify-between items-center">
            <span>মেসেজ থ্রেড তালিকা ({tickets.length})</span>
            <span className="text-blue-400 font-normal">লাইভ ইনবক্স</span>
          </div>

          <div className="divide-y divide-white/5 overflow-y-auto max-h-[500px]">
            {tickets.map((t) => (
              <div
                key={t.id}
                className={`w-full text-left p-4 transition-colors flex flex-col gap-1 relative group ${
                  selectedTicket?.id === t.id
                    ? 'bg-blue-600/10 border-l-4 border-blue-500'
                    : 'hover:bg-white/5'
                }`}
              >
                <button
                  onClick={() => setSelectedTicket(t)}
                  className="w-full text-left"
                >
                  <div className="flex justify-between items-center pr-6">
                    <span className="font-bold text-white text-xs">{t.customerName}</span>
                    <span className="text-[10px] text-gray-400 font-mono">{t.createdAt}</span>
                  </div>
                  <p className="text-xs text-gray-300 line-clamp-1 mt-1">{t.issue}</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="font-mono text-[10px] text-gray-400">#{t.ticketNumber}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        t.status === 'Resolved'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setTicketToDeleteConfirm(t);
                  }}
                  className="absolute top-3 right-3 p-1 bg-rose-500/20 border border-rose-500/30 hover:bg-rose-500/40 text-rose-400 rounded transition-colors"
                  title="মেসেজ থ্রেড বাদ দিন"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Active Message Thread Details */}
        <div className="lg:col-span-2 bg-[#16161D] rounded-xl border border-white/5 p-6 shadow-sm flex flex-col justify-between">
          {selectedTicket ? (
            <div className="space-y-6">
              <div className="border-b border-white/5 pb-4 flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-blue-400" />
                    <h3 className="font-bold text-white text-base">{selectedTicket.customerName}</h3>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    ফোন: <span className="font-mono text-white">{selectedTicket.customerPhone}</span> | জোন:{' '}
                    <span className="text-blue-400">{selectedTicket.customerZone}</span>
                  </p>
                </div>

                <div className="text-right">
                  <span className="font-mono text-xs font-bold text-gray-300">
                    টিকেট #{selectedTicket.ticketNumber}
                  </span>
                  <p className="text-[11px] text-gray-400 mt-1">প্রাধিকার: {selectedTicket.priority}</p>
                </div>
              </div>

              {/* Chat Bubble View */}
              <div className="space-y-4">
                {/* Incoming Message from Customer */}
                <div className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-300 text-xs font-bold shrink-0">
                    C
                  </div>
                  <div className="bg-[#1A1A24] p-4 rounded-2xl rounded-tl-none border border-white/5 max-w-lg space-y-1">
                    <div className="flex justify-between items-center gap-4 text-[10px] text-gray-400">
                      <span className="font-bold text-white">{selectedTicket.customerName}</span>
                      <span>{selectedTicket.createdAt}</span>
                    </div>
                    <p className="text-xs text-gray-200 leading-relaxed">{selectedTicket.issue}</p>
                  </div>
                </div>

                {/* Agent Response */}
                <div className="flex gap-3 items-start justify-end">
                  <div className="bg-blue-600/20 p-4 rounded-2xl rounded-tr-none border border-blue-500/30 max-w-lg space-y-1 text-right">
                    <div className="flex justify-between items-center gap-4 text-[10px] text-blue-400">
                      <span>আজ ১২:১৫ PM</span>
                      <span className="font-bold">সাপোর্ট অপারেটর</span>
                    </div>
                    <p className="text-xs text-white leading-relaxed">
                      প্রিয় গ্রাহক, আমরা আপনার বিষয়টি নোট করেছি। টেকনিশিয়ান দায়িত্বপ্রাপ্ত আছেন এবং দ্রুত সমাধান করা হচ্ছে।
                    </p>
                  </div>
                </div>
              </div>

              {/* Reply Form */}
              <form onSubmit={handleSendReply} className="pt-4 border-t border-white/5 space-y-3">
                <label className="block text-xs font-semibold text-gray-300">
                  গ্রাহককে মেসেজ / ডায়রেক্ট এসএমএস রিপ্লাই পাঠান
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="আপনার বার্তা টাইপ করুন..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="flex-1 bg-white/5 border border-white/10 rounded-lg p-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg shadow-blue-900/20 flex items-center gap-2 text-xs transition-all"
                  >
                    <Send className="w-4 h-4" /> পাঠান
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="py-20 text-center text-gray-400 text-xs">
              বামে একটি মেসেজ থ্রেড সিলেক্ট করুন
            </div>
          )}
        </div>
      </div>

      {/* Modal: Delete Ticket Confirmation */}
      {ticketToDeleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-rose-500/30 overflow-hidden text-white p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-rose-500/20 text-rose-400 rounded-full flex items-center justify-center mx-auto border border-rose-500/30">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">মেসেজ থ্রেড বাদ দিন</h3>
              <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                আপনি কি নিশ্চিত যে গ্রাহক <span className="font-bold text-white">{ticketToDeleteConfirm.customerName}</span>-এর টিকেট বার্তা <span className="font-bold text-rose-400">#{ticketToDeleteConfirm.ticketNumber}</span> ডিলিট করতে চান?
              </p>
            </div>

            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={() => setTicketToDeleteConfirm(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 font-semibold text-xs transition-colors"
              >
                বাতিল করুন
              </button>
              <button
                onClick={() => {
                  if (onDeleteTicket) {
                    onDeleteTicket(ticketToDeleteConfirm.id);
                  }
                  if (selectedTicket?.id === ticketToDeleteConfirm.id) {
                    setSelectedTicket(null);
                  }
                  setTicketToDeleteConfirm(null);
                }}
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
