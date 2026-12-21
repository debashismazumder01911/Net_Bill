import React, { useState } from 'react';
import { BarChart3, TrendingUp, Download, Printer, DollarSign, Users, Package, Calendar } from 'lucide-react';
import { Invoice, Customer } from '../types';

interface Props {
  invoices: Invoice[];
  customers: Customer[];
}

export const ReportsManagement: React.FC<Props> = ({ invoices, customers }) => {
  const [selectedMonth, setSelectedMonth] = useState('আগস্ট ২০২৬');

  const totalRevenueCollected = invoices
    .filter((inv) => inv.status === 'Paid')
    .reduce((sum, inv) => sum + inv.totalAmount, 0);

  const totalDuePending = invoices
    .filter((inv) => inv.status !== 'Paid')
    .reduce((sum, inv) => sum + inv.totalAmount, 0);

  const totalActiveUsers = customers.filter((c) => c.status === 'Active').length;

  return (
    <div className="space-y-6 text-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#16161D] p-5 rounded-xl border border-white/5 shadow-sm">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2 text-white">
            <BarChart3 className="w-6 h-6 text-blue-400" />
            আইএসপি বিজনেস অ্যানালিটিক্স ও রিপোর্ট
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            মাসিক বিল কালেকশন, বকেয়া তালিকা, গ্রাহক গ্রোথ ও আয়-ব্যয় বিবরণী
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => alert('রিপোর্ট পিডিএফ ফাইল প্রস্তুত হচ্ছে...')}
            className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 rounded-lg text-xs font-semibold transition-all"
          >
            <Download className="w-4 h-4 text-blue-400" /> এক্সপোর্ট (CSV/PDF)
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg shadow-lg shadow-blue-900/20 transition-all"
          >
            <Printer className="w-4 h-4" /> প্রিন্ট সামারি
          </button>
        </div>
      </div>

      {/* Top Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#16161D] p-5 rounded-xl border border-white/5 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-gray-400 block">মোট কালেকশন (আদায়কৃত)</span>
            <span className="text-2xl font-bold font-mono text-emerald-400">
              ৳ {totalRevenueCollected.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="bg-[#16161D] p-5 rounded-xl border border-white/5 flex items-center gap-4">
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-gray-400 block">মোট অনাদায়ী বকেয়া</span>
            <span className="text-2xl font-bold font-mono text-rose-400">
              ৳ {totalDuePending.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="bg-[#16161D] p-5 rounded-xl border border-white/5 flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-gray-400 block">সচল পেইড গ্রাহক</span>
            <span className="text-2xl font-bold font-mono text-white">
              {totalActiveUsers} জন
            </span>
          </div>
        </div>
      </div>

      {/* Report Tables & Detailed Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Package Revenue Distribution */}
        <div className="bg-[#16161D] p-6 rounded-xl border border-white/5 space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-400" />
            প্যাকেজভিত্তিক রেভিনিউ ব্রেকডাউন
          </h3>

          <div className="space-y-3">
            <div className="p-3.5 bg-[#1A1A24] rounded-lg border border-white/5 flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-white">10 Mbps Standard Unlimited</p>
                <p className="text-[11px] text-gray-400">মূল্য: ৮০০ ৳/মাস</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-blue-400 font-mono">৳ ২৪,০০০</p>
                <p className="text-[10px] text-gray-400">৩০ জন ইউজার</p>
              </div>
            </div>

            <div className="p-3.5 bg-[#1A1A24] rounded-lg border border-white/5 flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-white">20 Mbps Ultra Fiber Pro</p>
                <p className="text-[11px] text-gray-400">মূল্য: ১,২০০ ৳/মাস</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-blue-400 font-mono">৳ ৩০,০০০</p>
                <p className="text-[10px] text-gray-400">২৫ জন ইউজার</p>
              </div>
            </div>

            <div className="p-3.5 bg-[#1A1A24] rounded-lg border border-white/5 flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-white">50 Mbps Executive Enterprise</p>
                <p className="text-[11px] text-gray-400">মূল্য: ২,৫০০ ৳/মাস</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-blue-400 font-mono">৳ ১৫,০০০</p>
                <p className="text-[10px] text-gray-400">৬ জন ইউজার</p>
              </div>
            </div>
          </div>
        </div>

        {/* Collection Method Distribution */}
        <div className="bg-[#16161D] p-6 rounded-xl border border-white/5 space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-400" />
            পেমেন্ট গেটওয়ে কালেকশন মাধ্যম
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center p-3.5 bg-[#1A1A24] rounded-lg border border-white/5">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                <span className="font-bold text-white">বিকাশ (bKash Auto Gateway)</span>
              </div>
              <span className="font-mono font-bold text-emerald-400 text-sm">৬৫%</span>
            </div>

            <div className="flex justify-between items-center p-3.5 bg-[#1A1A24] rounded-lg border border-white/5">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-orange-500"></span>
                <span className="font-bold text-white">নগদ (Nagad Online Payment)</span>
              </div>
              <span className="font-mono font-bold text-emerald-400 text-sm">২০%</span>
            </div>

            <div className="flex justify-between items-center p-3.5 bg-[#1A1A24] rounded-lg border border-white/5">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                <span className="font-bold text-white">ক্যাশ বা অফিস কাউন্টার</span>
              </div>
              <span className="font-mono font-bold text-emerald-400 text-sm">১৫%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
