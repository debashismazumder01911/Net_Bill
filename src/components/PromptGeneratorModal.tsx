import React, { useState } from 'react';
import { Copy, Check, Sparkles, Terminal, Cpu, MessageSquare, CreditCard, ShieldAlert, X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const PromptGeneratorModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState<'mikrotik' | 'sms' | 'billing' | 'system'>('system');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const prompts = [
    {
      category: 'system',
      title: 'স্মার্ট আইএসপি ও বিলিং সমাধান সিস্টেম প্রম্পট (Full System Prompt)',
      description: 'একটি পূর্ণাঙ্গ আইএসপি ম্যানেজমেন্ট প্ল্যাটফর্ম তৈরির জন্য বিস্তারিত সিস্টেম প্রম্পট।',
      icon: <Sparkles className="w-5 h-5 text-indigo-600" />,
      text: `You are an expert full-stack ISP Software Architect. Build a modern, high-performance Smart ISP Solution & Billing Management Platform with Bengali (বাংলা) & English localization.

Key Modules & Requirements:
1. Admin Dashboard: Key metrics including Total Active/Suspended Subscribers, Monthly Revenue, Unpaid Dues, Multi-MikroTik Router status, and Live SMS Gateway credits.
2. Customer Management: Support PPPoE, Static IP, and DHCP connections. Features to Filter by Router/Zone/Status, Add/Edit customer details, 1-click Disconnect/Reconnect trigger for MikroTik API, and Quick SMS alerts.
3. Multi-MikroTik Integration: Manage multiple NAS/MikroTik routers (e.g. CCR2004, RB4011). Live health monitoring (CPU, RAM, Uptime), PPPoE active session control, bandwidth profile queue sync, and remote ping tests.
4. Billing & Automated Invoicing: Monthly bill generation, instant bill collection via bKash/Nagad/Rocket/Cash, printable PDF/paper invoice receipts, and mass automated due reminder SMS broadcast.
5. SMS Notification Gateway: Automated SMS on Bill Generation, Payment Confirmation, and Line Cutoff Warning. Custom SMS broadcast tools with template tags like {NAME}, {AMOUNT}, {MONTH}, {BKASH}.
6. Support Ticket & Complaints System: Assign technicians to fiber line issues with priority tracking (Low, Medium, Urgent).`
    },
    {
      category: 'mikrotik',
      title: 'মাইক্রোটিক পিপিওই ইউজার ট্রাফিক অটো-কাটঅফ স্ক্রিপ্ট',
      description: 'মাইক্রোটিক রাউটারে বকেয়া গ্রাহকের সংযোগ বন্ধ ও রিডাইরেক্ট পেজ প্রদর্শনের প্রম্পট।',
      icon: <Cpu className="w-5 h-5 text-blue-600" />,
      text: `Create a MikroTik RouterOS script and API listener for ISP billing auto-suspension.
Features:
- On billing due date, query ISP backend API via HTTPS POST with router API key.
- Move unpaid PPPoE usernames from active profiles to 'Suspended_Speed_Profile' (64k/64k limit).
- Redirect HTTP requests to a localized Payment Gateway landing page (bKash/Nagad scan-to-pay).
- Automatically restore full speed profile immediately upon payment webhook signal from bKash merchant API.`
    },
    {
      category: 'sms',
      title: 'স্বয়ংক্রিয় এসএমএস গেটওয়ে ওয়েবহুক প্রম্পট',
      description: 'গ্রীনওয়েব/বাল্কএসএমএসবিডি এপিআই এর সাথে বিলিং নোটিফিকেশন ইন্টিগ্রেশন প্রম্পট।',
      icon: <MessageSquare className="w-5 h-5 text-emerald-600" />,
      text: `Write a Node.js/Express service for sending automated SMS triggers via BulkSMSBD or Greenweb API for an ISP billing system.
Include functions for:
1. sendBillDueSMS(phone, name, amount, dueDate, bkashNumber)
2. sendPaymentConfirmationSMS(phone, name, amount, txnId)
3. sendLineCutoffWarningSMS(phone, name, dueDate)
4. Handle rate-limiting, SMS character counting (Bangla Unicode vs English ASCII), and retry queues for failed delivery logs.`
    },
    {
      category: 'billing',
      title: 'বিকাশ/নগদ মার্চেন্ট এপিআই অটো পেমেন্ট রিকনসিলিয়েশন',
      description: 'বিকাশ অনলাইন পেমেন্ট এর মাধ্যমে রিয়েলটাইম গ্রাহকের বিল রিসিভ ও ইনভয়েস আপডেট।',
      icon: <CreditCard className="w-5 h-5 text-amber-600" />,
      text: `Design an automated bKash Payment Gateway Reconciliation prompt for an ISP billing platform.
Requirements:
- Parse incoming bKash b2c/c2b webhook notifications or SMS payment logs.
- Match Transaction ID or Customer Code (SNET-XXXX) in reference field.
- Auto-mark invoice as 'Paid', update customer account status to 'Active', and trigger immediate MikroTik PPPoE enable API command.
- Send an automated SMS receipt to the customer with transaction verification code.`
    }
  ];

  const filteredPrompts = prompts.filter(p => selectedCategory === 'system' || p.category === selectedCategory);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl border border-slate-100 overflow-hidden my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white p-6 flex justify-between items-start">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/10 rounded-xl backdrop-blur-md">
              <Sparkles className="w-7 h-7 text-amber-300" />
            </div>
            <div>
              <h2 className="text-xl font-bold">স্মার্ট আইএসপি প্রম্পট জেনারেটর</h2>
              <p className="text-xs text-indigo-200 mt-1">
                মাইক্রোটিক অটোমেশন, এসএমএস এপিআই ও বিলিং সলিউশনের জন্য রেডিমেইড প্রম্পটসমূহ
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="bg-slate-50 border-b border-slate-200 p-3 flex gap-2 overflow-x-auto">
          <button
            onClick={() => setSelectedCategory('system')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedCategory === 'system'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            সকল প্রম্পট
          </button>
          <button
            onClick={() => setSelectedCategory('mikrotik')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
              selectedCategory === 'mikrotik'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Cpu className="w-4 h-4" /> মাইক্রোটিক স্কিপ্ট
          </button>
          <button
            onClick={() => setSelectedCategory('sms')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
              selectedCategory === 'sms'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <MessageSquare className="w-4 h-4" /> এসএমএস ইন্টিগ্রেশন
          </button>
          <button
            onClick={() => setSelectedCategory('billing')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
              selectedCategory === 'billing'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <CreditCard className="w-4 h-4" /> বিলিং ও বিকাশ
          </button>
        </div>

        {/* Content list */}
        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
          {filteredPrompts.map((item, idx) => (
            <div key={idx} className="border border-slate-200 rounded-xl p-5 hover:border-indigo-300 transition-all bg-slate-50/50">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2.5">
                  {item.icon}
                  <div>
                    <h3 className="font-semibold text-slate-800 text-base">{item.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{item.description}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(item.text, idx)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    copiedIndex === idx
                      ? 'bg-emerald-600 text-white'
                      : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200'
                  }`}
                >
                  {copiedIndex === idx ? (
                    <>
                      <Check className="w-4 h-4" /> কপি হয়েছে!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" /> কপি করুন
                    </>
                  )}
                </button>
              </div>

              <div className="bg-slate-900 rounded-lg p-4 font-mono text-xs text-emerald-400 whitespace-pre-wrap leading-relaxed overflow-x-auto border border-slate-800">
                {item.text}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="bg-slate-100 border-t border-slate-200 p-4 flex justify-between items-center text-xs text-slate-600">
          <span>💡 টিপস: এই প্রম্পটগুলো আপনার নিজস্ব প্রয়োজন অনুযায়ী পরিবর্তন করে ব্যবহার করতে পারেন।</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-900 font-medium transition-colors"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
};
