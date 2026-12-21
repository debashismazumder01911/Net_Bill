import React, { useState } from 'react';
import { CompanySettings } from '../types';
import { Settings, Save, Building, Phone, Mail, CreditCard, ShieldCheck } from 'lucide-react';

interface Props {
  company: CompanySettings;
  onUpdateCompany: (updated: CompanySettings) => void;
}

export const SettingsManagement: React.FC<Props> = ({ company, onUpdateCompany }) => {
  const [formData, setFormData] = useState<CompanySettings>({ ...company });
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCompany(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-[#16161D] p-6 rounded-xl border border-white/5 shadow-sm text-white">
        <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-1">
          <Settings className="w-6 h-6 text-blue-400" />
          আইএসপি কোম্পানি সেটিংস ও পেমেন্ট নম্বর
        </h2>
        <p className="text-xs text-gray-400">
          ইনভয়েস, কাস্টমার প্রিন্ট রসিদ ও বিকাশ মার্চেন্ট নম্বর সেটিংস
        </p>

        {savedSuccess && (
          <div className="mt-4 p-3 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold rounded-lg flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> সেটিংস সফলভাবে সংরক্ষিত হয়েছে!
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-gray-300 mb-1">কোম্পানির নাম (ISP Company Name)</label>
              <input
                type="text"
                required
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-300 mb-1">স্লোগান / ট্যাগলাইন</label>
              <input
                type="text"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-300 mb-1">হেল্পলাইন ফোন নম্বর</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs font-mono text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-300 mb-1">অফিসিয়াল ইমেইল</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs font-mono text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-gray-300 mb-1">অফিসের প্রধান ঠিকানা</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-300 mb-1">বিকাশ মার্চেন্ট / পার্সোনাল নম্বর</label>
              <input
                type="text"
                value={formData.bkashMerchant}
                onChange={(e) => setFormData({ ...formData, bkashMerchant: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs font-mono font-bold text-pink-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-300 mb-1">নগদ মার্চেন্ট নম্বর</label>
              <input
                type="text"
                value={formData.nagadMerchant}
                onChange={(e) => setFormData({ ...formData, nagadMerchant: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs font-mono font-bold text-orange-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg shadow-blue-900/20 transition-all flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> আপডেট সংরক্ষণ করুন
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
