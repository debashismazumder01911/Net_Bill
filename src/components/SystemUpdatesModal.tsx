import React from 'react';
import { Sparkles, Cpu, MapPin, Cloud, CheckCircle2, X, Smartphone, Monitor, Shield, ArrowRight } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  userEmail?: string;
}

export const SystemUpdatesModal: React.FC<Props> = ({
  isOpen,
  onClose,
  userEmail = 'debashis.ict@gmail.com',
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-5 overflow-y-auto">
      <div className="bg-[#14141C] border border-blue-500/30 rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden text-white my-auto animate-fadeIn">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-blue-900/80 via-indigo-900/80 to-purple-900/80 p-5 border-b border-white/10 flex items-start justify-between relative">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-500/20 border border-blue-400/30 text-blue-300 rounded-2xl shadow-inner">
              <Sparkles className="w-6 h-6 animate-spin-slow text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold rounded-full uppercase tracking-wider">
                  গতকাল ও সাম্প্রতিক আপডেট
                </span>
                <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold rounded-full flex items-center gap-1">
                  <Smartphone className="w-3 h-3" />
                  <Monitor className="w-3 h-3" />
                  সকল ডিভাইসে সিঙ্কড
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white mt-1">
                সিস্টেম আপডেট ও পরিবর্তন সমূহের বিবরণ
              </h2>
              <p className="text-xs text-blue-200/80 mt-0.5">
                মোবাইল ও কম্পিউটারের ব্রাউজারে লাইভ প্রসেসকৃত আপডেট রিপোর্ট
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white rounded-xl transition-all"
            title="বন্ধ করুন"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Update List Body */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[70vh] overflow-y-auto text-xs">
          {/* Update Item 1: Mikrotik Router Management */}
          <div className="bg-[#1A1A26] border border-blue-500/20 p-4 rounded-xl space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-500/20 text-blue-400 rounded-lg">
                  <Cpu className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-sm text-white">
                  ১. একাধিক মাইক্রোটিক রাউটার ম্যানেজমেন্ট (Mikrotik_1 Wide Palette)
                </h3>
              </div>
              <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-mono rounded-md">
                Mikrotik Module
              </span>
            </div>

            <p className="text-gray-300 leading-relaxed pl-8">
              `Mikrotik_1` প্যালেটটি ওয়াইড টেবিল ফর্মে তৈরি করা হয়েছে, যাতে ৫টি নির্দিষ্ট ফিল্ডের ভ্যালু সেট করা আছে:
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pl-8 pt-1">
              <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                <span className="text-[10px] text-gray-400 block">নাম:</span>
                <span className="font-mono font-bold text-blue-400 text-xs">Mikrotik_1</span>
              </div>
              <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                <span className="text-[10px] text-gray-400 block">ব্যবহারকারীর নাম:</span>
                <span className="font-mono font-bold text-emerald-400 text-xs">mintu</span>
              </div>
              <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                <span className="text-[10px] text-gray-400 block">হোস্ট:</span>
                <span className="font-mono font-bold text-amber-300 text-xs">38.54.43.39</span>
              </div>
              <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                <span className="text-[10px] text-gray-400 block">পোর্ট:</span>
                <span className="font-mono font-bold text-purple-300 text-xs">51650</span>
              </div>
            </div>
          </div>

          {/* Update Item 2: Area & Coverage Zone Management */}
          <div className="bg-[#1A1A26] border border-emerald-500/20 p-4 rounded-xl space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
                  <MapPin className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-sm text-white">
                  ২. এরিয়া ও কভারেজ জোন ম্যানেজমেন্ট (Nested Sub-Area Navigation)
                </h3>
              </div>
              <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono rounded-md">
                Area Module
              </span>
            </div>

            <ul className="space-y-1.5 text-gray-300 leading-relaxed pl-8 list-disc list-inside">
              <li>
                <strong className="text-white">নেস্টেড সাব-এরিয়া প্যালেট:</strong> `Mikrotik_1` এর সাব-এরিয়া নামের উপর ক্লিক করলে সংশ্লিষ্ট সাব-এরিয়ার জন্য ডেডিকেটেড প্যালেট অপশন ওপেন হবে।
              </li>
              <li>
                <strong className="text-white">সাব-এরিয়া ফরম ও বাটন:</strong> সাব-এরিয়া যোগ করতে "অ্যাড" মোডালে ২টি ফিল্ড (<code className="text-emerald-300 font-mono">সাব-এরিয়া নাম *</code>, <code className="text-emerald-300 font-mono">মন্তব্য</code>) এবং নিচে <code className="text-emerald-300 font-mono">বাতিল</code> ও <code className="text-emerald-300 font-mono">সেভ করুন</code> বাটন রাখা হয়েছে।
              </li>
            </ul>
          </div>

          {/* Update Item 3: Firebase Integration */}
          <div className="bg-[#1A1A26] border border-sky-500/20 p-4 rounded-xl space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-sky-500/20 text-sky-400 rounded-lg">
                  <Cloud className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-sm text-white">
                  ৩. ফায়ারবেস ক্লাউড ডেটাবেস ও অথেন্টিকেশন (Firebase Cloud Sync)
                </h3>
              </div>
              <span className="px-2 py-0.5 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-[10px] font-mono rounded-md">
                Cloud Sync
              </span>
            </div>

            <p className="text-gray-300 leading-relaxed pl-8">
              অ্যাপটি ফায়ারবেসের ক্লাউড ডেটাবেস ও সিকিউর অথেন্টিকেশনের সাথে যুক্ত করা হয়েছে।
            </p>

            <div className="pl-8 bg-sky-500/10 border border-sky-500/20 p-3 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[10px] text-sky-300 block font-bold">এডমিন একাউন্ট জিমেইল:</span>
                <span className="font-mono text-white font-bold text-xs">{userEmail}</span>
              </div>
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold rounded-lg flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Firebase Connected
              </span>
            </div>
          </div>

          {/* Update Item 4: Cross-Device Display Support */}
          <div className="bg-[#1A1A26] border border-purple-500/20 p-4 rounded-xl space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-purple-500/20 text-purple-400 rounded-lg">
                  <Monitor className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-sm text-white">
                  ৪. মোবাইল ও কম্পিউটার ক্রস-ডিভাইস প্রদর্শন (Mobile & Desktop View)
                </h3>
              </div>
              <span className="px-2 py-0.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-[10px] font-mono rounded-md">
                Responsive UI
              </span>
            </div>

            <p className="text-gray-300 leading-relaxed pl-8">
              সকল পরিবর্তন মোবাইল এবং কম্পিউটারের স্ক্রিন সাইজ উপযোগী রেসপন্সিভ ডিজাইন করা হয়েছে। অ্যাপ খুললেই এই পপআপ অথবা উপরের **"সিস্টেম আপডেট"** ব্যানারে ক্লিক করে যেকোনো ডিভাইসে লাইভ দেখা যাবে।
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#181822] border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] text-gray-400">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>সকল পরিবর্তন ক্লাউডে সংরক্ষিত রয়েছে</span>
          </div>

          <button
            onClick={onClose}
            className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-900/30 transition-all active:scale-95"
          >
            <span>ধন্যবাদ, ঠিক আছে</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
