import React from 'react';
import { Customer, MikrotikRouter, Invoice, CompanySettings } from '../types';
import {
  Users,
  CreditCard,
  AlertTriangle,
  Cpu,
  TrendingUp,
  UserCheck,
  UserX,
  Zap,
  PlusCircle,
  FileText,
  Send
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

interface Props {
  customers: Customer[];
  routers: MikrotikRouter[];
  invoices: Invoice[];
  company: CompanySettings;
  onNavigateTab: (tab: any) => void;
  onOpenAddCustomerModal: () => void;
  onOpenMassInvoiceModal: () => void;
  onOpenMassSmsModal: () => void;
  onQuickCollectBill: (inv: Invoice) => void;
}

export const DashboardOverview: React.FC<Props> = ({
  customers,
  routers,
  invoices,
  company,
  onNavigateTab,
  onOpenAddCustomerModal,
  onOpenMassInvoiceModal,
  onOpenMassSmsModal,
  onQuickCollectBill,
}) => {
  // Metric calculations
  const totalSubscribers = customers.length;
  const activeSubscribers = customers.filter((c) => c.status === 'Active').length;
  const disconnectedSubscribers = customers.filter((c) => c.status === 'Disconnected' || c.status === 'Suspended').length;

  const totalCollectedThisMonth = invoices
    .filter((inv) => inv.status === 'Paid')
    .reduce((sum, inv) => sum + inv.totalAmount, 0);

  const totalPendingDues = customers.reduce((sum, c) => sum + c.dueAmount, 0);

  const onlineRouters = routers.filter((r) => r.status === 'Online').length;

  // Chart Data: Monthly Revenue Trend
  const revenueChartData = [
    { month: 'মার্চ', collected: 145000, due: 12000 },
    { month: 'এপ্রিল', collected: 168000, due: 9500 },
    { month: 'মে', collected: 182000, due: 14000 },
    { month: 'জুন', collected: 195000, due: 18000 },
    { month: 'জুলাই', collected: 210000, due: 11000 },
    { month: 'আগস্ট', collected: totalCollectedThisMonth || 228000, due: totalPendingDues },
  ];

  const unpaidInvoices = invoices.filter((inv) => inv.status !== 'Paid');

  return (
    <div className="space-y-6">
      {/* Top Banner / Hero Greeting */}
      <div className="bg-[#16161D] text-white rounded-xl p-6 shadow-xl relative overflow-hidden border border-white/5">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-0.5 bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 font-medium text-xs rounded-full">
                স্মার্ট আইএসপি ম্যানেজমেন্ট ও বিলিং সিস্টেম
              </span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              স্বাগতম, {company.companyName} এডমিন ড্যাশবোর্ডে!
            </h2>
            <p className="text-gray-400 text-xs mt-1 max-w-xl">
              একই প্ল্যাটফর্ম থেকে রিয়েলটাইম গ্রাহক ব্যবস্থাপনা, অটোমেটেড বিলিং, একাধিক মাইক্রোটিক কন্ট্রোল ও এসএমএস নোটিফিকেশন পরিচালনা করুন।
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={onOpenAddCustomerModal}
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg shadow-lg shadow-blue-900/20 transition-all active:scale-95"
            >
              <PlusCircle className="w-4 h-4" /> নতুন গ্রাহক যোগ করুন
            </button>
            <button
              onClick={onOpenMassInvoiceModal}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-white/5 hover:bg-white/10 text-gray-200 font-semibold text-xs rounded-lg border border-white/10 transition-all"
            >
              <FileText className="w-4 h-4 text-blue-400" /> চলতি মাসের ইনভয়েস
            </button>
            <button
              onClick={onOpenMassSmsModal}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 font-semibold text-xs rounded-lg transition-all"
            >
              <Send className="w-4 h-4" /> বকেয়া এসএমএস অ্যালার্ট
            </button>
          </div>
        </div>
      </div>

      {/* Top Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total & Active Subscribers */}
        <div
          onClick={() => onNavigateTab('customers')}
          className="bg-[#16161D] p-5 rounded-xl border border-white/5 shadow-sm hover:border-white/20 transition-all cursor-pointer group"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-gray-400">মোট গ্রাহক সংখ্যা</span>
            <div className="p-2 bg-white/5 text-blue-400 rounded-lg group-hover:bg-blue-600/20 transition-colors">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-white font-mono">{totalSubscribers} জন</h3>
            <div className="flex items-center gap-3 text-xs mt-2 font-medium">
              <span className="text-green-400 flex items-center gap-1">
                <UserCheck className="w-3.5 h-3.5" /> সচল: {activeSubscribers}
              </span>
              <span className="text-rose-400 flex items-center gap-1">
                <UserX className="w-3.5 h-3.5" /> বিচ্ছিন্ন: {disconnectedSubscribers}
              </span>
            </div>
          </div>
        </div>

        {/* Card 2: Total Collection this Month */}
        <div
          onClick={() => onNavigateTab('billing')}
          className="bg-[#16161D] p-5 rounded-xl border border-white/5 shadow-sm hover:border-white/20 transition-all cursor-pointer group"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-gray-400">চলতি মাসের আয়</span>
            <div className="p-2 bg-white/5 text-blue-400 rounded-lg group-hover:bg-blue-600/20 transition-colors">
              <CreditCard className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-blue-400 font-mono">
              {totalCollectedThisMonth.toLocaleString('bn-BD')} {company.currencySymbol}
            </h3>
            <p className="text-[11px] text-green-400 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-green-400" /> রিয়েলটাইম পেমেন্ট কালেকশন
            </p>
          </div>
        </div>

        {/* Card 3: Pending Dues */}
        <div
          onClick={() => onNavigateTab('billing')}
          className="bg-[#16161D] p-5 rounded-xl border border-white/5 shadow-sm hover:border-white/20 transition-all cursor-pointer group"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-gray-400">মোট বকেয়া বিল</span>
            <div className="p-2 bg-white/5 text-orange-400 rounded-lg group-hover:bg-orange-500/20 transition-colors">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-orange-400 font-mono">
              {totalPendingDues.toLocaleString('bn-BD')} {company.currencySymbol}
            </h3>
            <p className="text-[11px] text-gray-500 mt-2">
              {customers.filter((c) => c.dueAmount > 0).length} জন গ্রাহকের কাছে পাওনা
            </p>
          </div>
        </div>

        {/* Card 4: Multi-MikroTik Routers */}
        <div
          onClick={() => onNavigateTab('mikrotik')}
          className="bg-[#16161D] p-5 rounded-xl border border-white/5 shadow-sm hover:border-white/20 transition-all cursor-pointer group"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-gray-400">সংযুক্ত মাইক্রোটিক</span>
            <div className="p-2 bg-white/5 text-emerald-400 rounded-lg group-hover:bg-emerald-500/20 transition-colors">
              <Cpu className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-emerald-400 font-mono">
              {onlineRouters} / {routers.length} অনলাইন
            </h3>
            <p className="text-[11px] text-gray-500 mt-2 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-400" /> অ্যাক্টিভ সেশন: {routers.reduce((s, r) => s + r.activeSessions, 0)}
            </p>
          </div>
        </div>
      </div>

      {/* Analytics & Charts Section */}
      <div className="bg-[#16161D] p-6 rounded-xl border border-white/5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="font-bold text-white text-base">মাসিক আয় ও বকেয়া তুলনামূলক চিত্র</h3>
            <p className="text-xs text-gray-400">গত ৬ মাসের বিল পরিশোধের সমীকরণ</p>
          </div>
          <span className="text-xs font-medium text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
            লাইভ আপডেট
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorDue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#fb923c" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#fb923c" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#262630" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `${v/1000}k`} />
              <Tooltip
                contentStyle={{ backgroundColor: '#16161D', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
                formatter={(value: any) => [`${value} ৳`, 'পরিমাণ']}
              />
              <Area type="monotone" dataKey="collected" name="আদায়কৃত বিল" stroke="#2563eb" fillOpacity={1} fill="url(#colorCollected)" strokeWidth={2} />
              <Area type="monotone" dataKey="due" name="বকেয়া বিল" stroke="#fb923c" fillOpacity={1} fill="url(#colorDue)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Unpaid Invoices Quick Pay */}
      <div className="bg-[#16161D] p-6 rounded-xl border border-white/5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="font-bold text-white text-base">জরুরি বকেয়া বিল আদায় তালিকা</h3>
            <p className="text-xs text-gray-400">১-ক্লিকে বিকাশ/নগদ বা ক্যাশ বিল গ্রহণ করুন</p>
          </div>
          <button
            onClick={() => onNavigateTab('billing')}
            className="text-xs text-blue-400 hover:underline font-medium"
          >
            সকল ইনভয়েস দেখুন
          </button>
        </div>

        <div className="divide-y divide-white/5">
          {unpaidInvoices.length === 0 ? (
            <p className="text-xs text-gray-500 py-6 text-center">কোনো বকেয়া ইনভয়েস নেই!</p>
          ) : (
            unpaidInvoices.slice(0, 5).map((inv) => (
              <div key={inv.id} className="py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">{inv.customerName}</span>
                    <span className="font-mono text-gray-500">({inv.customerCode})</span>
                  </div>
                  <p className="text-gray-400 mt-0.5">{inv.packageName} • {inv.billingMonth}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-orange-400 text-sm">{inv.totalAmount} ৳</span>
                  <button
                    onClick={() => onQuickCollectBill(inv)}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm transition-all text-xs"
                  >
                    বিল গ্রহণ
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
