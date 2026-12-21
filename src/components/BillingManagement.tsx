import React, { useState } from 'react';
import { Invoice, Customer, CompanySettings, PaymentMethod } from '../types';
import {
  CreditCard,
  Printer,
  Send,
  Plus,
  CheckCircle,
  AlertCircle,
  Clock,
  Search,
  Check,
  X,
  FileText,
  DollarSign,
  Trash2,
  BellRing,
  Calendar,
  Sparkles,
  Settings2,
  CheckCircle2,
  RefreshCw,
  Smartphone
} from 'lucide-react';

interface Props {
  invoices: Invoice[];
  customers: Customer[];
  company: CompanySettings;
  onCollectPayment: (
    invoiceId: string,
    method: PaymentMethod,
    txnId: string,
    discount: number
  ) => void;
  onGenerateMonthlyInvoices: (monthName: string) => void;
  onSendMassDueSms: () => void;
  onPrintInvoice: (inv: Invoice) => void;
  onDeleteInvoice?: (id: string) => void;
}

export const BillingManagement: React.FC<Props> = ({
  invoices,
  customers,
  company,
  onCollectPayment,
  onGenerateMonthlyInvoices,
  onSendMassDueSms,
  onPrintInvoice,
  onDeleteInvoice,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Collect Modal State
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [invoiceToDeleteConfirm, setInvoiceToDeleteConfirm] = useState<Invoice | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bKash');
  const [transactionId, setTransactionId] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);

  // Mass Invoice Modal State
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('আগস্ট ২০২৬');

  // Auto SMS Reminder Scheduler State
  const [isSchedulerModalOpen, setIsSchedulerModalOpen] = useState(false);
  const [isSchedulerActive, setIsSchedulerActive] = useState(true);
  const [reminderDaysBefore, setReminderDaysBefore] = useState(2);
  const [reminderTime, setReminderTime] = useState('10:00 AM');
  const [reminderMessage, setReminderMessage] = useState(
    'সম্মানিত গ্রাহক, {গ্রাহকের নাম} ({কোড})। আপনার ইন্টারনেট বিল {মেয়াদ} তারিখের মধ্যে পরিশোধের জন্য বিনীত অনুরোধ করা হচ্ছে। পরিমাণ: {টাকা} ৳। ধন্যবাদ, {কোম্পানির নাম}।'
  );
  const [schedulerNotice, setSchedulerNotice] = useState<string | null>(null);

  // Filter invoices that are unpaid for auto reminder target preview
  const upcomingDueInvoices = invoices.filter((inv) => inv.status !== 'Paid');

  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch =
      inv.customerName.toLowerCase().includes(search.toLowerCase()) ||
      inv.customerCode.toLowerCase().includes(search.toLowerCase()) ||
      inv.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
      inv.customerPhone.includes(search);

    const matchesStatus = statusFilter === 'All' || inv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleOpenCollect = (inv: Invoice) => {
    setSelectedInvoice(inv);
    setPaymentMethod('bKash');
    setTransactionId(`BK${Math.floor(100000 + Math.random() * 900000)}`);
    setDiscountAmount(0);
  };

  const handleConfirmCollect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvoice) return;

    onCollectPayment(
      selectedInvoice.id,
      paymentMethod,
      transactionId,
      Number(discountAmount)
    );
    setSelectedInvoice(null);
  };

  return (
    <div className="space-y-6">
      {/* Header & Quick Action */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#16161D] p-5 rounded-xl border border-white/5 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-emerald-400" />
            আইএসপি বিলিং ও ইনভয়েস ম্যানেজমেন্ট
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            বিকাশ, নগদ, রকেট ও ক্যাশ বিল কালেকশন ও স্বয়ংক্রিয় রসিদ জেনারেটর
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setIsSchedulerModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 font-semibold text-xs rounded-lg transition-all shadow-sm active:scale-95"
            title="বিল পরিশোধের ২ দিন আগে অটোমেটিক এসএমএস শিডিউল কনফিগার করুন"
          >
            <BellRing className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>অটো এসএমএস শিডিউলার ({reminderDaysBefore} দিন আগে)</span>
            <span
              className={`px-1.5 py-0.5 text-[10px] rounded font-bold ${
                isSchedulerActive
                  ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/40'
                  : 'bg-rose-500/30 text-rose-300 border border-rose-500/40'
              }`}
            >
              {isSchedulerActive ? 'সক্রিয়' : 'বন্ধ'}
            </span>
          </button>

          <button
            onClick={() => setIsGenerateModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg shadow-lg shadow-blue-900/20 transition-all"
          >
            <FileText className="w-4 h-4" /> মাস ভিত্তিক ইনভয়েস তৈরি
          </button>

          <button
            onClick={onSendMassDueSms}
            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 font-semibold text-xs rounded-lg transition-all"
          >
            <Send className="w-4 h-4" /> বকেয়া বিল এসএমএস ব্রডকাস্ট
          </button>
        </div>
      </div>

      {/* Auto Scheduler Active Banner */}
      {isSchedulerActive && (
        <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 p-3.5 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-amber-200 shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-lg shrink-0">
              <BellRing className="w-4 h-4 animate-bounce text-amber-400" />
            </div>
            <div>
              <p className="font-bold text-amber-300 flex items-center gap-2 flex-wrap">
                অটোমেটিক এসএমএস রিমাইন্ডার শিডিউলার সক্রিয়
                <span className="px-2 py-0.5 bg-amber-400/20 text-amber-300 border border-amber-500/30 font-mono text-[10px] rounded-full">
                  পরিশোধের {reminderDaysBefore} দিন পূর্বে ({reminderTime})
                </span>
              </p>
              <p className="text-[11px] text-amber-200/80 mt-0.5">
                প্রতিদিন সকাল {reminderTime}-এ যেসব গ্রাহকের বিল পরিশোধের তারিখের ঠিক {reminderDaysBefore} দিন বাকি আছে, তাদেরকে স্বয়ংক্রিয় রিমাইন্ডার এসএমএস পাঠানো হবে। (টার্গেট গ্রাহক: {upcomingDueInvoices.length} জন)
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsSchedulerModalOpen(true)}
            className="px-3.5 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-bold text-[11px] rounded-lg transition-all shrink-0 flex items-center gap-1.5 self-end sm:self-auto"
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>শিডিউল সেটিংস</span>
          </button>
        </div>
      )}

      {/* Filter and Stats Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-[#16161D] p-4 rounded-xl border border-white/5">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Search */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="গ্রাহকের নাম বা ইনভয়েস নং..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#1A1A24] border border-white/10 rounded-lg px-3 py-2 text-xs font-semibold text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            <option value="All">সকল ইনভয়েস (All Status)</option>
            <option value="Paid">পরিশোধিত (Paid)</option>
            <option value="Unpaid">অপরিশোধিত (Unpaid)</option>
            <option value="Overdue">বকেয়া (Overdue)</option>
          </select>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <span className="text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-lg">
            পরিশোধিত: {invoices.filter((i) => i.status === 'Paid').length} টি
          </span>
          <span className="text-rose-400 font-bold bg-rose-500/10 border border-rose-500/20 px-3 py-1 rounded-lg">
            বকেয়া: {invoices.filter((i) => i.status !== 'Paid').length} টি
          </span>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-[#16161D] rounded-xl border border-white/5 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-[#1A1A24] border-b border-white/10 text-gray-400 font-semibold uppercase text-[11px]">
              <tr>
                <th className="py-3.5 px-4">ইনভয়েস নং</th>
                <th className="py-3.5 px-4">গ্রাহকের নাম ও কোড</th>
                <th className="py-3.5 px-4">বিলিং মাস</th>
                <th className="py-3.5 px-4">প্যাকেজ ও পরিমাণ</th>
                <th className="py-3.5 px-4">স্ট্যাটাস</th>
                <th className="py-3.5 px-4 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-medium">
              {filteredInvoices.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-gray-500">
                    কোনো ইনভয়েস পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                filteredInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-white">
                      {inv.invoiceNumber}
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-bold text-white">{inv.customerName}</p>
                      <p className="font-mono text-[11px] text-gray-400">{inv.customerCode} • {inv.customerPhone}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-gray-200">{inv.billingMonth}</p>
                      <p className="text-[10px] text-gray-400">মেয়াদ: {inv.dueDate}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="text-gray-300">{inv.packageName}</p>
                      <p className="font-mono font-bold text-blue-400 text-sm mt-0.5">
                        {inv.totalAmount} ৳
                      </p>
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          inv.status === 'Paid'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : inv.status === 'Overdue'
                            ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                            : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        }`}
                      >
                        {inv.status === 'Paid'
                          ? `পরিশোধিত (${inv.paymentMethod || 'Paid'})`
                          : inv.status === 'Overdue'
                          ? 'বকেয়া (Overdue)'
                          : 'অপরিশোধিত'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {inv.status !== 'Paid' ? (
                          <button
                            onClick={() => handleOpenCollect(inv)}
                            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm transition-all"
                          >
                            বিল গ্রহণ করুন
                          </button>
                        ) : (
                          <button
                            onClick={() => onPrintInvoice(inv)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-white/5 border border-white/10 hover:bg-white/10 text-gray-200 font-semibold rounded-lg transition-colors"
                          >
                            <Printer className="w-3.5 h-3.5 text-blue-400" /> রসিদ প্রিন্ট
                          </button>
                        )}
                        <button
                          onClick={() => setInvoiceToDeleteConfirm(inv)}
                          className="p-1.5 bg-rose-500/20 border border-rose-500/30 hover:bg-rose-500/30 text-rose-400 rounded-lg transition-colors active:scale-95"
                          title="ইনভয়েস বাদ দিন"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Payment Collection */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-lg border border-white/10 overflow-hidden text-white">
            <div className="bg-[#1A1A24] text-white p-5 flex justify-between items-center border-b border-white/10">
              <div>
                <h3 className="font-bold text-base text-white">বিল গ্রহণ ও রসিদ প্রদান</h3>
                <p className="text-xs text-blue-400 mt-0.5">ইনভয়েস # {selectedInvoice.invoiceNumber}</p>
              </div>
              <button
                onClick={() => setSelectedInvoice(null)}
                className="p-1 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmCollect} className="p-6 space-y-4 text-xs">
              <div className="p-4 bg-white/5 border border-white/5 rounded-lg space-y-1">
                <p className="font-bold text-white text-sm">{selectedInvoice.customerName}</p>
                <p className="text-gray-400 font-mono">কোড: {selectedInvoice.customerCode} | ফোন: {selectedInvoice.customerPhone}</p>
                <p className="text-gray-300">প্যাকেজ: {selectedInvoice.packageName} ({selectedInvoice.billingMonth})</p>
                <p className="text-lg font-bold text-blue-400 font-mono pt-1">
                  মোট বিল: {selectedInvoice.amount} ৳
                </p>
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">পেমেন্ট মাধ্যম (Payment Method)</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['bKash', 'Nagad', 'Rocket', 'Cash', 'Bank'] as PaymentMethod[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPaymentMethod(m)}
                      className={`py-2 px-3 rounded-lg border text-center font-bold transition-all ${
                        paymentMethod === m
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                      }`}
                    >
                      {m === 'bKash' ? 'বিকাশ' : m === 'Nagad' ? 'নগদ' : m === 'Rocket' ? 'রকেট' : m === 'Cash' ? 'ক্যাশ' : 'ব্যাংক'}
                    </button>
                  ))}
                </div>
              </div>

              {paymentMethod !== 'Cash' && (
                <div>
                  <label className="block font-semibold text-gray-300 mb-1">Transaction ID (ট্রানজেকশন আইডি)</label>
                  <input
                    type="text"
                    required
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs font-mono font-bold text-white focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>
              )}

              <div>
                <label className="block font-semibold text-gray-300 mb-1">ডিসকাউন্ট বা ছাড় (Optional ৳)</label>
                <input
                  type="number"
                  value={discountAmount}
                  onChange={(e) => setDiscountAmount(Number(e.target.value))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white font-mono focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div className="p-3 bg-blue-500/10 text-blue-300 rounded-lg text-[11px] border border-blue-500/20 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0 text-blue-400" />
                <span>বিল নিশ্চিতের সাথে সাথে গ্রাহকের মোবাইলে স্বয়ংক্রিয় পেমেন্ট মেসেজ চলে যাবে।</span>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedInvoice(null)}
                  className="px-4 py-2 border border-white/10 text-gray-300 font-semibold rounded-lg hover:bg-white/5"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg shadow-blue-900/20"
                >
                  বিল পেমেন্ট নিশ্চিত করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Mass Generate Monthly Invoices */}
      {isGenerateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-white/10 overflow-hidden text-white">
            <div className="bg-[#1A1A24] text-white p-4 flex justify-between items-center border-b border-white/10">
              <h3 className="font-bold text-sm">মাসিক ইনভয়েস জেনারেটর</h3>
              <button onClick={() => setIsGenerateModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <p className="text-gray-300 leading-relaxed">
                সকল সচল ({customers.filter((c) => c.status === 'Active').length} জন) গ্রাহকের জন্য একসাথে নতুন বিলিং ইনভয়েস তৈরি করুন।
              </p>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">বিলিং মাস নির্বাচন করুন</label>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="w-full bg-[#1A1A24] border border-white/10 rounded-lg p-2.5 text-xs font-semibold text-white focus:ring-2 focus:ring-blue-500/50"
                >
                  <option value="আগস্ট ২০২৬">আগস্ট ২০২৬</option>
                  <option value="সেপ্টেম্বর ২০২৬">সেপ্টেম্বর ২০২৬</option>
                  <option value="অক্টোবর ২০২৬">অক্টোবর ২০২৬</option>
                </select>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  onClick={() => setIsGenerateModalOpen(false)}
                  className="px-4 py-2 border border-white/10 text-gray-300 font-semibold rounded-lg hover:bg-white/5"
                >
                  বাতিল
                </button>
                <button
                  onClick={() => {
                    onGenerateMonthlyInvoices(selectedMonth);
                    setIsGenerateModalOpen(false);
                  }}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg shadow-blue-900/20"
                >
                  ইনভয়েস তৈরি করুন
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Delete Invoice Confirmation */}
      {invoiceToDeleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-rose-500/30 overflow-hidden text-white p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-rose-500/20 text-rose-400 rounded-full flex items-center justify-center mx-auto border border-rose-500/30">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">ইনভয়েস ডিলিট করা নিশ্চিত করুন</h3>
              <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                আপনি কি নিশ্চিত যে গ্রাহক <span className="font-bold text-white">{invoiceToDeleteConfirm.customerName}</span>-এর ইনভয়েস <span className="font-bold text-rose-400">#{invoiceToDeleteConfirm.invoiceNumber}</span> (মূল্য: {invoiceToDeleteConfirm.totalAmount} ৳) ডিলিট করতে চান?
              </p>
            </div>

            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={() => setInvoiceToDeleteConfirm(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 font-semibold text-xs transition-colors"
              >
                বাতিল করুন
              </button>
              <button
                onClick={() => {
                  if (onDeleteInvoice) {
                    onDeleteInvoice(invoiceToDeleteConfirm.id);
                  }
                  setInvoiceToDeleteConfirm(null);
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs rounded-lg shadow-lg shadow-rose-900/30 transition-all active:scale-95"
              >
                হ্যাঁ, বাদ দিন
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Auto SMS Reminder Scheduler Setup */}
      {isSchedulerModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 text-white">
          <div className="bg-[#16161D] rounded-2xl shadow-2xl w-full max-w-xl border border-amber-500/30 overflow-hidden text-white my-auto animate-fadeIn">
            <div className="bg-gradient-to-r from-amber-900/80 via-amber-950/80 to-[#16161D] p-5 flex justify-between items-center border-b border-amber-500/30">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-amber-500/20 border border-amber-500/30 text-amber-400 rounded-xl">
                  <BellRing className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white flex items-center gap-2">
                    অটোমেটিক এসএমএস রিমাইন্ডার শিডিউলার
                    <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono text-[10px] rounded-full">
                      {reminderDaysBefore} দিন পূর্বে
                    </span>
                  </h3>
                  <p className="text-xs text-amber-200/80 mt-0.5">
                    গ্রাহকের বিল পরিশোধের তারিখের ২ দিন আগে স্বয়ংক্রিয় এসএমএস কনফিগারেশন
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsSchedulerModalOpen(false)}
                className="p-1.5 text-gray-400 hover:text-white bg-white/5 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 text-xs max-h-[75vh] overflow-y-auto">
              {schedulerNotice && (
                <div className="p-3 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-xl flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>{schedulerNotice}</span>
                </div>
              )}

              {/* Status Toggle & Timing */}
              <div className="bg-[#1A1A24] p-4 rounded-xl border border-white/5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-bold text-white text-sm block">
                      স্বয়ংক্রিয় রিমাইন্ডার সার্ভিস
                    </label>
                    <p className="text-gray-400 text-[11px] mt-0.5">
                      বিল পরিশোধের মেয়াদের ২ দিন পূর্বে স্বয়ংক্রিয় রিমাইন্ডার মেসেজ সেন্ডিং
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsSchedulerActive(!isSchedulerActive)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      isSchedulerActive ? 'bg-emerald-600' : 'bg-gray-700'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        isSchedulerActive ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/5">
                  <div>
                    <label className="block font-semibold text-gray-300 mb-1">
                      কতদিন পূর্বে এসএমএস যাবে?
                    </label>
                    <select
                      value={reminderDaysBefore}
                      onChange={(e) => setReminderDaysBefore(Number(e.target.value))}
                      className="w-full bg-[#16161D] border border-white/10 rounded-lg p-2.5 font-mono text-white text-xs font-bold"
                    >
                      <option value={1}>১ দিন আগে (১ Day Prior)</option>
                      <option value={2}>২ দিন আগে (২ Days Prior - Recommended)</option>
                      <option value={3}>৩ দিন আগে (৩ Days Prior)</option>
                      <option value={5}>৫ দিন আগে (৫ Days Prior)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-gray-300 mb-1">
                      দৈনিক অটো চেক টাইম
                    </label>
                    <select
                      value={reminderTime}
                      onChange={(e) => setReminderTime(e.target.value)}
                      className="w-full bg-[#16161D] border border-white/10 rounded-lg p-2.5 font-mono text-white text-xs font-bold"
                    >
                      <option value="09:00 AM">সকাল ০৯:০০ টা</option>
                      <option value="10:00 AM">সকাল ১০:০০ টা (Standard)</option>
                      <option value="11:00 AM">সকাল ১১:০০ টা</option>
                      <option value="04:00 PM">বিকাল ০৪:০০ টা</option>
                      <option value="08:00 PM">রাত ০৮:০০ টা</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Message Template Editor */}
              <div className="bg-[#1A1A24] p-4 rounded-xl border border-white/5 space-y-2">
                <label className="block font-bold text-white text-xs">
                  এসএমএস মেসেজ টেমপ্লেট
                </label>
                <textarea
                  rows={3}
                  value={reminderMessage}
                  onChange={(e) => setReminderMessage(e.target.value)}
                  className="w-full bg-[#16161D] border border-white/10 rounded-lg p-3 text-xs text-white leading-relaxed font-sans focus:ring-2 focus:ring-amber-500/50"
                />
                <p className="text-[10px] text-gray-400">
                  💡 ডাইনামিক ফিল্ডসমূহ: <code className="text-amber-300">{'{গ্রাহকের নাম}'}</code>, <code className="text-amber-300">{'{কোড}'}</code>, <code className="text-amber-300">{'{মেয়াদ}'}</code>, <code className="text-amber-300">{'{টাকা}'}</code>, <code className="text-amber-300">{'{কোম্পানির নাম}'}</code>
                </p>
              </div>

              {/* Target Customers Preview */}
              <div className="bg-[#1A1A24] p-4 rounded-xl border border-white/5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white flex items-center gap-1.5">
                    <Smartphone className="w-4 h-4 text-amber-400" />
                    পরবর্তী ২ দিনে রিমাইন্ডার পাওয়ার উপযুক্ত গ্রাহক ({upcomingDueInvoices.length} জন)
                  </h4>
                  <span className="text-[10px] text-amber-300 font-mono">
                    অটোমেটিক শিডিউল রেডি
                  </span>
                </div>

                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                  {upcomingDueInvoices.length === 0 ? (
                    <p className="text-gray-500 text-center py-4 text-[11px]">
                      বর্তমানে কোনো বকেয়া ইনভয়েস নেই।
                    </p>
                  ) : (
                    upcomingDueInvoices.slice(0, 5).map((inv) => (
                      <div
                        key={inv.id}
                        className="bg-[#16161D] p-2.5 rounded-lg border border-white/5 flex items-center justify-between"
                      >
                        <div>
                          <p className="font-bold text-white">{inv.customerName}</p>
                          <p className="text-[10px] text-gray-400 font-mono">
                            {inv.customerPhone} • মেয়াদ: {inv.dueDate}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono font-bold text-amber-400">
                            {inv.totalAmount} ৳
                          </p>
                          <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                            ২ দিন আগে শিডিউল্ড
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onSendMassDueSms();
                    setSchedulerNotice(
                      `টেস্ট ম্যানুয়ালি রান করা হয়েছে! ${upcomingDueInvoices.length} জন গ্রাহককে ২ দিন আগের বিল পরিশোধ রিমাইন্ডার এসএমএস পাঠানো হয়েছে।`
                    );
                    setTimeout(() => setSchedulerNotice(null), 3500);
                  }}
                  className="px-4 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>এখনই টেস্ট ম্যানুয়াল রান করুন</span>
                </button>

                <div className="flex gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setIsSchedulerModalOpen(false)}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 font-bold rounded-xl"
                  >
                    বন্ধ করুন
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSchedulerNotice(
                        'অটোমেটিক এসএমএস রিমাইন্ডার সেটিংস সেভ করা হয়েছে এবং ২ দিন আগে এসএমএস পাঠানোর শিডিউল সক্রিয় করা হয়েছে!'
                      );
                      setTimeout(() => {
                        setSchedulerNotice(null);
                        setIsSchedulerModalOpen(false);
                      }, 1200);
                    }}
                    className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl shadow-lg shadow-amber-900/30 transition-all"
                  >
                    সেটিংস সেভ ও শিডিউল এক্টিভ করুন
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
