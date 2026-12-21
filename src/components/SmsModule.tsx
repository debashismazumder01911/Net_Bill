import React, { useState } from 'react';
import { CompanySettings, SmsLog, SmsTemplate, Customer } from '../types';
import {
  MessageSquare,
  Send,
  Settings,
  Clock,
  CheckCircle,
  XCircle,
  Zap,
  Filter,
  Sliders,
  Plus,
  RefreshCw,
  Search
} from 'lucide-react';

interface Props {
  company: CompanySettings;
  smsLogs: SmsLog[];
  smsTemplates: SmsTemplate[];
  customers: Customer[];
  onUpdateCompanySettings: (updated: Partial<CompanySettings>) => void;
  onSendBulkSms: (phoneNumbers: string[], message: string) => void;
}

export const SmsModule: React.FC<Props> = ({
  company,
  smsLogs,
  smsTemplates,
  customers,
  onUpdateCompanySettings,
  onSendBulkSms,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'broadcast' | 'templates' | 'logs' | 'gateway'>('broadcast');

  // Broadcast state
  const [targetZone, setTargetZone] = useState('All');
  const [targetStatus, setTargetStatus] = useState('All');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [selectedTemplateId, setSelectedTemplateId] = useState('');

  // Gateway Config state
  const [gatewayName, setGatewayName] = useState(company.smsGatewayName);
  const [apiKey, setApiKey] = useState(company.smsApiKey);
  const [senderId, setSenderId] = useState(company.smsSenderId);

  // Auto trigger toggles
  const [autoDueSms, setAutoDueSms] = useState(true);
  const [autoPaymentSms, setAutoPaymentSms] = useState(true);
  const [autoCutoffSms, setAutoCutoffSms] = useState(true);

  // Filter SMS recipients
  const targetCustomers = customers.filter((c) => {
    const matchesZone = targetZone === 'All' || c.zone === targetZone;
    const matchesStatus = targetStatus === 'All' || c.status === targetStatus;
    return matchesZone && matchesStatus;
  });

  const handleTemplateChange = (tplId: string) => {
    setSelectedTemplateId(tplId);
    const tpl = smsTemplates.find((t) => t.id === tplId);
    if (tpl) {
      setBroadcastMessage(tpl.content);
    }
  };

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastMessage.trim()) return;

    const phones = targetCustomers.map((c) => c.phone);
    onSendBulkSms(phones, broadcastMessage);
    setBroadcastMessage('');
  };

  const handleSaveGateway = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCompanySettings({
      smsGatewayName: gatewayName,
      smsApiKey: apiKey,
      smsSenderId: senderId,
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Balance */}
      <div className="bg-[#16161D] text-white p-6 rounded-xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-3 py-0.5 bg-emerald-500/20 text-emerald-400 font-semibold text-xs rounded-full border border-emerald-500/30">
              স্মার্ট এসএমএস নোটিফিকেশন মডিউল
            </span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            বিলিং ও কাস্টমার এসএমএস সার্ভিস
          </h2>
          <p className="text-gray-400 text-xs mt-1">
            বিল বকেয়া, পেমেন্ট কনফার্মেশন ও সার্ভিস আপডেটের মেসেজ তাৎক্ষণিক কাস্টমারের মোবাইলে পৌঁছে দিন
          </p>
        </div>

        <div className="bg-[#1A1A24] px-5 py-3 rounded-xl border border-white/10 flex items-center gap-4">
          <MessageSquare className="w-8 h-8 text-emerald-400 animate-bounce" />
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold tracking-wider">
              অবশিষ্ট এসএমএস ক্রেডিট
            </span>
            <span className="text-2xl font-bold font-mono text-white">
              {company.smsBalance} টি
            </span>
          </div>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="bg-[#16161D] p-2 rounded-xl border border-white/5 shadow-sm flex gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveSubTab('broadcast')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeSubTab === 'broadcast'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20'
              : 'text-gray-400 hover:bg-white/5 hover:text-white'
          }`}
        >
          বাল্ক এসএমএস পাঠান (Broadcast)
        </button>

        <button
          onClick={() => setActiveSubTab('templates')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeSubTab === 'templates'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20'
              : 'text-gray-400 hover:bg-white/5 hover:text-white'
          }`}
        >
          এসএমএস টেমপ্লেটসমূহ
        </button>

        <button
          onClick={() => setActiveSubTab('logs')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeSubTab === 'logs'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20'
              : 'text-gray-400 hover:bg-white/5 hover:text-white'
          }`}
        >
          এসএমএস ডেলিভারি লগ ({smsLogs.length})
        </button>

        <button
          onClick={() => setActiveSubTab('gateway')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeSubTab === 'gateway'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20'
              : 'text-gray-400 hover:bg-white/5 hover:text-white'
          }`}
        >
          গেটওয়ে ও অটোমেটিক ট্রিগার
        </button>
      </div>

      {/* Tab Content 1: Broadcast Custom SMS */}
      {activeSubTab === 'broadcast' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-[#16161D] p-6 rounded-xl border border-white/5 shadow-sm">
            <h3 className="font-bold text-white text-base mb-4 flex items-center gap-2">
              <Send className="w-5 h-5 text-emerald-400" />
              একক্লিকে বাল্ক এসএমএস সেন্ডার
            </h3>

            <form onSubmit={handleSendBroadcast} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-gray-300 mb-1">জোন নির্বাচন করুন</label>
                  <select
                    value={targetZone}
                    onChange={(e) => setTargetZone(e.target.value)}
                    className="w-full bg-[#1A1A24] border border-white/10 rounded-lg p-2.5 text-xs font-medium text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  >
                    <option value="All">সকল জোন (All Zones)</option>
                    {Array.from(new Set(customers.map((c) => c.zone))).map((z) => (
                      <option key={z} value={z}>{z}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1">গ্রাহকের স্ট্যাটাস ফিল্টার</label>
                  <select
                    value={targetStatus}
                    onChange={(e) => setTargetStatus(e.target.value)}
                    className="w-full bg-[#1A1A24] border border-white/10 rounded-lg p-2.5 text-xs font-medium text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  >
                    <option value="All">সকল গ্রাহক ({customers.length} জন)</option>
                    <option value="Active">শুধুমাত্র সচল গ্রাহক</option>
                    <option value="Disconnected">শুধুমাত্র বিচ্ছিন্ন গ্রাহক</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">রেডিমেইড টেমপ্লেট নির্বাচন করুন (Optional)</label>
                <select
                  value={selectedTemplateId}
                  onChange={(e) => handleTemplateChange(e.target.value)}
                  className="w-full bg-[#1A1A24] border border-white/10 rounded-lg p-2.5 text-xs font-medium text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  <option value="">ম্যানুয়ালি লিখুন বা টেমপ্লেট সিলেক্ট করুন...</option>
                  {smsTemplates.map((t) => (
                    <option key={t.id} value={t.id}>{t.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">এসএমএস মেসেজ টেক্সট</label>
                <textarea
                  rows={5}
                  required
                  placeholder="মেসেজ লিখুন... যেমন: প্রিয় গ্রাহক, আগামী ৫ তারিখের মধ্যে বিল পরিশোধ করার জন্য অনুরোধ করা হচ্ছে।"
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
                <div className="flex justify-between items-center text-[11px] text-gray-400 mt-1">
                  <span>ক্যারেক্টার সংখ্যা: {broadcastMessage.length}</span>
                  <span>আনুমানিক এসএমএস গণনা: {Math.ceil((broadcastMessage.length || 1) / 70)} টি</span>
                </div>
              </div>

              <div className="p-4 bg-emerald-500/10 rounded-lg border border-emerald-500/20 text-emerald-300 flex justify-between items-center">
                <div>
                  <p className="font-bold">মোট প্রাপ্তির সংখ্যা: {targetCustomers.length} জন গ্রাহক</p>
                  <p className="text-[11px] text-emerald-400/80">মেসেজ পাঠানো হবে নির্বাচিত গ্রাহকদের ফোন নম্বরে।</p>
                </div>

                <button
                  type="submit"
                  disabled={targetCustomers.length === 0}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg shadow-blue-900/20 transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" /> এখন এসএমএস পাঠান
                </button>
              </div>
            </form>
          </div>

          {/* Quick Target Summary */}
          <div className="bg-[#16161D] p-6 rounded-xl border border-white/5 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-white text-base mb-3">মেসেজ ডায়নামিক ট্যাগস (Tags)</h3>
              <p className="text-xs text-gray-400 mb-4">
                টেমপ্লেটে নিচের ট্যাগগুলো ব্যবহার করলে তা স্বয়ংক্রিয়ভাবে গ্রাহকের নাম বা অ্যামাউন্টে পরিবর্তিত হবে:
              </p>

              <div className="space-y-2 text-xs font-mono">
                <div className="p-2 bg-white/5 rounded-lg border border-white/5 text-gray-300">
                  <span className="text-blue-400 font-bold">{'{NAME}'}</span> = গ্রাহকের নাম
                </div>
                <div className="p-2 bg-white/5 rounded-lg border border-white/5 text-gray-300">
                  <span className="text-blue-400 font-bold">{'{AMOUNT}'}</span> = বকেয়া বা পরিশোধের টাকা
                </div>
                <div className="p-2 bg-white/5 rounded-lg border border-white/5 text-gray-300">
                  <span className="text-blue-400 font-bold">{'{MONTH}'}</span> = বিলিং মাস (যেমন: আগস্ট)
                </div>
                <div className="p-2 bg-white/5 rounded-lg border border-white/5 text-gray-300">
                  <span className="text-blue-400 font-bold">{'{BKASH}'}</span> = বিকাশ মার্চেন্ট নম্বর
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 2: Templates */}
      {activeSubTab === 'templates' && (
        <div className="bg-[#16161D] p-6 rounded-xl border border-white/5 shadow-sm space-y-4">
          <h3 className="font-bold text-white text-base mb-2">এসএমএস টেমপ্লেট লাইব্রেরি</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {smsTemplates.map((t) => (
              <div key={t.id} className="p-4 bg-white/5 rounded-lg border border-white/5 space-y-2">
                <h4 className="font-bold text-blue-400 text-sm">{t.title}</h4>
                <p className="text-xs text-gray-300 bg-[#1A1A24] p-3 rounded-lg border border-white/5 leading-relaxed font-mono">
                  {t.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab Content 3: Logs */}
      {activeSubTab === 'logs' && (
        <div className="bg-[#16161D] rounded-xl border border-white/5 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-white/5 font-bold text-white text-sm">
            পাঠানো এসএমএস হিস্ট্রি ও ডেলিভারি রিপোর্ট
          </div>

          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-[#1A1A24] border-b border-white/10 text-gray-400 uppercase text-[11px]">
              <tr>
                <th className="p-3.5">গ্রহীতার নাম ও ফোন</th>
                <th className="p-3.5">এসএমএস টাইপ</th>
                <th className="p-3.5">মেসেজ কনটেন্ট</th>
                <th className="p-3.5">সময়</th>
                <th className="p-3.5">স্ট্যাটাস</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {smsLogs.map((log) => (
                <tr key={log.id} className="hover:bg-white/5">
                  <td className="p-3.5">
                    <p className="font-bold text-white">{log.recipientName}</p>
                    <p className="font-mono text-gray-400 text-[11px]">{log.recipientPhone}</p>
                  </td>
                  <td className="p-3.5 font-semibold text-gray-200">{log.type}</td>
                  <td className="p-3.5 text-gray-400 max-w-sm truncate">{log.message}</td>
                  <td className="p-3.5 font-mono text-[11px] text-gray-400">{log.sentAt}</td>
                  <td className="p-3.5">
                    <span className="px-2.5 py-0.5 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold rounded-full inline-flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> ডেলিভার্ড
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab Content 4: Gateway Settings & Auto-triggers */}
      {activeSubTab === 'gateway' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#16161D] p-6 rounded-xl border border-white/5 shadow-sm">
            <h3 className="font-bold text-white text-base mb-4">এসএমএস গেটওয়ে কনফিগারেশন</h3>

            <form onSubmit={handleSaveGateway} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-300 mb-1">গেটওয়ে সার্ভিস প্রোভাইডার</label>
                <input
                  type="text"
                  value={gatewayName}
                  onChange={(e) => setGatewayName(e.target.value)}
                  placeholder="Greenweb / BulksmsBD / Teletalk"
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">API Key (এপিআই কী)</label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">Sender ID (সেন্ডার আইডেন্টিটি)</label>
                <input
                  type="text"
                  value={senderId}
                  onChange={(e) => setSenderId(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg shadow-blue-900/20 transition-all"
              >
                গেটওয়ে সেটিংস সেভ করুন
              </button>
            </form>
          </div>

          <div className="bg-[#16161D] p-6 rounded-xl border border-white/5 shadow-sm space-y-4">
            <h3 className="font-bold text-white text-base mb-2">অটোমেটিক ইভেন্ট এসএমএস ট্রিগার</h3>
            <p className="text-xs text-gray-400 mb-4">
              নিচের অ্যাকশনগুলোতে গ্রাহকের মোবাইলে স্বয়ংক্রিয় এসএমএস যাবে:
            </p>

            <div className="space-y-3 text-xs">
              <label className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5 cursor-pointer">
                <div>
                  <p className="font-bold text-white">ইনভয়েস তৈরির সাথে সাথে বিল মেসেজ</p>
                  <p className="text-[11px] text-gray-400">মাসিক বিল তৈরির সাথে অটোমেটিক এসএমএস পাঠায়</p>
                </div>
                <input
                  type="checkbox"
                  checked={autoDueSms}
                  onChange={(e) => setAutoDueSms(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded bg-white/10 border-white/20"
                />
              </label>

              <label className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5 cursor-pointer">
                <div>
                  <p className="font-bold text-white">বিল পেমেন্টের পর রসিদ নোটিফিকেশন</p>
                  <p className="text-[11px] text-gray-400">টাকা জমা হলে ট্রানজেকশন আইডিসহ কনফার্মেশন পাঠায়</p>
                </div>
                <input
                  type="checkbox"
                  checked={autoPaymentSms}
                  onChange={(e) => setAutoPaymentSms(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded bg-white/10 border-white/20"
                />
              </label>

              <label className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5 cursor-pointer">
                <div>
                  <p className="font-bold text-white">লাইন কাটার ৩ দিন আগে স্মারক এসএমএস</p>
                  <p className="text-[11px] text-gray-400">সংযোগ বিচ্ছিন্নকরণ রোধ করতে গ্রাহককে সতর্ক করে</p>
                </div>
                <input
                  type="checkbox"
                  checked={autoCutoffSms}
                  onChange={(e) => setAutoCutoffSms(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded bg-white/10 border-white/20"
                />
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
