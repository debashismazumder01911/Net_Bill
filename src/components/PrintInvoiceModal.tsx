import React from 'react';
import { Invoice, CompanySettings } from '../types';
import { Printer, X, CheckCircle, Smartphone, Building, Globe } from 'lucide-react';

interface Props {
  invoice: Invoice | null;
  company: CompanySettings;
  isOpen: boolean;
  onClose: () => void;
}

export const PrintInvoiceModal: React.FC<Props> = ({ invoice, company, isOpen, onClose }) => {
  if (!isOpen || !invoice) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto print:p-0 print:bg-white print:static">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl border border-slate-200 overflow-hidden print:shadow-none print:border-none print:w-full">
        {/* Top toolbar (Hidden during print) */}
        <div className="bg-slate-900 text-white p-4 flex justify-between items-center print:hidden">
          <div className="flex items-center gap-2">
            <Printer className="w-5 h-5 text-indigo-400" />
            <span className="font-semibold text-sm">ইনভয়েস রসিদ প্রিভিউ</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg transition-colors shadow-sm"
            >
              <Printer className="w-4 h-4" /> প্রিন্ট / পিডিএফ ডাউনলোড
            </button>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Paper Body */}
        <div className="p-8 font-sans text-slate-800 bg-white" id="printable-invoice">
          {/* Header & Logo */}
          <div className="flex justify-between items-start border-b border-slate-200 pb-6 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-md">
                  S
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-900">{company.companyName}</h1>
                  <p className="text-xs text-slate-500">{company.tagline}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 mt-3 flex items-center gap-1">
                <Building className="w-3.5 h-3.5 text-slate-400" /> {company.address}
              </p>
              <p className="text-xs text-slate-600 flex items-center gap-1 mt-0.5">
                <Smartphone className="w-3.5 h-3.5 text-slate-400" /> হেল্পলাইন: {company.phone} | ইমেইল: {company.email}
              </p>
            </div>

            <div className="text-right">
              <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 font-semibold text-xs rounded-full uppercase tracking-wider mb-2">
                ইনভয়েস / ক্যাশ মেমো
              </span>
              <p className="text-sm font-bold text-slate-900"># {invoice.invoiceNumber}</p>
              <p className="text-xs text-slate-500 mt-1">তারিখ: {new Date().toLocaleDateString('bn-BD')}</p>
            </div>
          </div>

          {/* Customer & Payment Info Grid */}
          <div className="grid grid-cols-2 gap-6 p-4 bg-slate-50 rounded-xl mb-6 text-xs">
            <div>
              <p className="text-slate-400 font-medium mb-1">গ্রাহকের তথ্য:</p>
              <p className="font-bold text-slate-900 text-sm">{invoice.customerName}</p>
              <p className="text-slate-600 mt-0.5">গ্রাহক আইডি: <span className="font-mono font-semibold text-slate-800">{invoice.customerCode}</span></p>
              <p className="text-slate-600 mt-0.5">মোবাইল: {invoice.customerPhone}</p>
            </div>

            <div>
              <p className="text-slate-400 font-medium mb-1">বিলিং বিবরণ:</p>
              <p className="text-slate-700">মাস: <span className="font-semibold text-slate-900">{invoice.billingMonth}</span></p>
              <p className="text-slate-700 mt-0.5">পরিশোধের শেষ তারিখ: {invoice.dueDate}</p>
              <p className="mt-1">
                স্ট্যাটাস:{' '}
                <span
                  className={`inline-block px-2.5 py-0.5 font-bold rounded-full text-[10px] ${
                    invoice.status === 'Paid'
                      ? 'bg-emerald-100 text-emerald-800'
                      : invoice.status === 'Overdue'
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {invoice.status === 'Paid' ? 'পরিশোধিত (Paid)' : invoice.status === 'Overdue' ? 'বকেয়া (Overdue)' : 'অপরিশোধিত (Unpaid)'}
                </span>
              </p>
            </div>
          </div>

          {/* Line Items Table */}
          <table className="w-full text-xs text-left mb-6 border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-200 bg-slate-100 text-slate-700">
                <th className="py-2.5 px-3">বিবরণ</th>
                <th className="py-2.5 px-3">প্যাকেজ</th>
                <th className="py-2.5 px-3 text-right">মূল্য</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3 px-3">
                  <p className="font-semibold text-slate-800">ইন্টারনেট মাসিক সার্ভিস ফি</p>
                  <p className="text-[11px] text-slate-500">{invoice.billingMonth} বিলিং সাইকেল</p>
                </td>
                <td className="py-3 px-3 font-medium text-slate-700">{invoice.packageName}</td>
                <td className="py-3 px-3 text-right font-mono font-semibold text-slate-900">{invoice.amount} ৳</td>
              </tr>
            </tbody>
          </table>

          {/* Total Breakdown */}
          <div className="flex justify-between items-end border-t border-slate-200 pt-4">
            <div className="text-xs text-slate-500 max-w-xs">
              <p className="font-semibold text-slate-700 mb-1">পেমেন্ট মাধ্যম:</p>
              <p>বিকাশ মার্চেন্ট: <span className="font-mono text-slate-800">{company.bkashMerchant}</span></p>
              <p>নগদ মার্চেন্ট: <span className="font-mono text-slate-800">{company.nagadMerchant}</span></p>
              {invoice.transactionId && (
                <p className="mt-2 p-2 bg-emerald-50 text-emerald-800 rounded font-mono text-[11px] border border-emerald-200">
                  Transaction ID: {invoice.transactionId} ({invoice.paymentMethod})
                </p>
              )}
            </div>

            <div className="w-48 text-right text-xs space-y-1.5">
              <div className="flex justify-between text-slate-600">
                <span>সাব-টোটাল:</span>
                <span className="font-mono">{invoice.amount} ৳</span>
              </div>
              {invoice.discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>ছাড় (Discount):</span>
                  <span className="font-mono">-{invoice.discount} ৳</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-sm text-slate-900 border-t border-slate-200 pt-2">
                <span>সর্বমোট:</span>
                <span className="font-mono text-indigo-700">{invoice.totalAmount} ৳</span>
              </div>
            </div>
          </div>

          {/* Footer note & Stamp */}
          <div className="mt-12 pt-6 border-t border-dashed border-slate-300 flex justify-between items-center text-[11px] text-slate-400">
            <div>
              <p className="font-medium text-slate-600">স্মার্ট নেটওয়ার্ক টেকনোলজি দ্বারা স্বয়ংক্রিয়ভাবে জেনারেটকৃত।</p>
              <p>কোনো জিজ্ঞাসার জন্য যোগাযোগ করুন: {company.phone}</p>
            </div>
            <div className="text-center border-t border-slate-400 pt-1 w-32">
              <p className="text-slate-600 font-semibold">কর্তৃপক্ষের স্বাক্ষর</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
