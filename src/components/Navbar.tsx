import React from 'react';
import { CompanySettings } from '../types';
import { Wifi, MessageSquare, UserCheck, Shield, Search, Globe, LogOut, Cloud, Sparkles } from 'lucide-react';

interface Props {
  company: CompanySettings;
  isAdmin: boolean;
  userEmail?: string;
  onOpenPromptModal: () => void;
  onOpenLoginModal: () => void;
  onOpenUpdatesModal?: () => void;
  onToggleAdmin: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  language: 'bn' | 'en';
  setLanguage: (lang: 'bn' | 'en') => void;
}

export const Navbar: React.FC<Props> = ({
  company,
  isAdmin,
  userEmail = 'debashis.ict@gmail.com',
  onOpenPromptModal,
  onOpenLoginModal,
  onOpenUpdatesModal,
  onToggleAdmin,
  searchQuery,
  setSearchQuery,
  language,
  setLanguage,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#16161D] border-b border-white/10 text-white shadow-lg">
      {/* System Updates Top Announcement Bar */}
      <div className="bg-gradient-to-r from-blue-900/90 via-indigo-900/90 to-purple-900/90 border-b border-blue-500/30 px-3 py-1.5 text-xs text-white flex items-center justify-between gap-2 shadow-inner">
        <div className="flex items-center gap-2 overflow-hidden text-[11px] sm:text-xs">
          <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40 rounded-full text-[10px] uppercase shrink-0 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-300 animate-spin-slow" />
            গতকালকের আপডেট
          </span>
          <span className="truncate text-blue-100 font-medium">
            মাইক্রোটিক রাউটার (<code className="font-mono text-amber-300">Mikrotik_1</code>), নেস্টেড সাব-এরিয়া এবং ফায়ারবেস ক্লাউড কানেক্টেড।
          </span>
        </div>

        {onOpenUpdatesModal && (
          <button
            onClick={onOpenUpdatesModal}
            className="px-2.5 py-0.5 bg-blue-500 hover:bg-blue-600 text-white font-bold text-[11px] rounded-lg shadow transition-all shrink-0 flex items-center gap-1"
          >
            <span>আপডেট দেখুন</span>
          </button>
        )}
      </div>

      <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Brand & Logo */}
        <div className="flex items-center gap-3 min-w-max">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-900/20 text-white">
            <Wifi className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-tight text-white">{company.companyName}</h1>
              <span className="hidden sm:inline-block px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] font-medium rounded-full border border-blue-500/20">
                v2.5 Pro
              </span>
            </div>
            <p className="text-[11px] text-gray-400 hidden sm:block">স্মার্ট আইএসপি ও বিলিং সলিউশন</p>
          </div>
        </div>

        {/* Quick Search */}
        <div className="flex-1 max-w-md hidden md:block">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="গ্রাহকের নাম, ইউজারনেম, ফোন বা কোড দিয়ে খুঁজুন..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-1.5 text-xs text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Right Badges & Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* System Updates Bell Button */}
          {onOpenUpdatesModal && (
            <button
              onClick={onOpenUpdatesModal}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 font-semibold text-xs rounded-xl transition-all shadow-sm"
              title="গতকালকের নতুন আপডেটসমূহ"
            >
              <Sparkles className="w-4 h-4 text-amber-400 animate-bounce" />
              <span className="hidden sm:inline">সিস্টেম আপডেট</span>
            </button>
          )}

          {/* Firebase Connection Badge */}
          <div className="hidden md:flex items-center gap-1.5 bg-sky-500/10 border border-sky-500/20 px-3 py-1.5 rounded-xl text-xs text-sky-300">
            <Cloud className="w-4 h-4 text-sky-400 animate-bounce" />
            <div>
              <span className="text-[9px] text-sky-400 font-bold uppercase block leading-tight">ফায়ারবেস ক্লাউড</span>
              <span className="font-mono text-[10px] text-white font-semibold truncate max-w-[140px] block">
                {userEmail}
              </span>
            </div>
          </div>

          {/* SMS Balance Badge */}
          <div className="hidden lg:flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl text-xs">
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <div>
              <span className="text-[10px] text-gray-400 block leading-tight">এসএমএস ব্যালেন্স</span>
              <span className="font-bold text-emerald-400 font-mono text-xs">{company.smsBalance} টি</span>
            </div>
          </div>

          {/* Language Switch */}
          <button
            onClick={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium rounded-xl transition-colors text-gray-300"
            title="ভাষা পরিবর্তন করুন"
          >
            <Globe className="w-3.5 h-3.5 text-blue-400" />
            <span>{language === 'bn' ? 'বাংলা' : 'English'}</span>
          </button>

          {/* Admin Auth Switcher */}
          {isAdmin ? (
            <div className="flex items-center gap-2 bg-blue-950/60 border border-blue-500/30 px-3 py-1 rounded-xl">
              <Shield className="w-4 h-4 text-emerald-400" />
              <div className="hidden sm:block text-left">
                <span className="text-[10px] text-blue-300 block font-semibold leading-tight">ফায়ারবেস এডমিন</span>
                <span className="text-[11px] font-bold text-white truncate max-w-[120px] block">{userEmail}</span>
              </div>
              <button
                onClick={onToggleAdmin}
                className="ml-1 p-1 hover:bg-white/10 text-gray-300 hover:text-white rounded-lg transition-colors"
                title="লগআউট করুন"
              >
                <LogOut className="w-3.5 h-3.5 text-rose-400" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLoginModal}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-md transition-all"
            >
              <UserCheck className="w-4 h-4" />
              <span>অ্যাডমিন লগইন</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};


