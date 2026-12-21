import React, { useState, useEffect } from 'react';
import { Activity, Radio, Wifi, ShieldCheck, Zap, Server, ArrowDown, ArrowUp, Trash2, X } from 'lucide-react';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const defaultCoreLinks = [
  { id: '1', name: 'উত্তরা প্রাইমারি Uplink (IIG Direct)', speed: '10 Gbps', usage: '6.4 Gbps (64%)', latency: '1.8 ms', status: 'Optimal' },
  { id: '2', name: 'ধানমন্ডি ব্যাকআপ Line', speed: '5 Gbps', usage: '2.1 Gbps (42%)', latency: '2.4 ms', status: 'Optimal' },
  { id: '3', name: 'মিরপুর ফাইবার লুপ Core', speed: '2 Gbps', usage: '1.8 Gbps (90%)', latency: '4.5 ms', status: 'High Traffic' },
  { id: '4', name: 'গুলশান জোন লিংক B', speed: '1 Gbps', usage: '0.4 Gbps (40%)', latency: '3.1 ms', status: 'Optimal' },
];

export const MonitoringManagement: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'core' | 'pop' | 'latency'>('all');

  const [coreLinksList, setCoreLinksList] = useState(() =>
    loadFromStorage('snet_isp_core_links', defaultCoreLinks)
  );

  useEffect(() => {
    saveToStorage('snet_isp_core_links', coreLinksList);
  }, [coreLinksList]);

  const [linkToDeleteConfirm, setLinkToDeleteConfirm] = useState<any | null>(null);

  const handleDeleteLink = (id: string) => {
    setCoreLinksList((prev) => prev.filter((l) => l.id !== id));
    setLinkToDeleteConfirm(null);
  };

  return (
    <div className="space-y-6 text-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#16161D] p-5 rounded-xl border border-white/5 shadow-sm">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2 text-white">
            <Activity className="w-6 h-6 text-emerald-400 animate-pulse" />
            নেটওয়ার্ক ও ব্যান্ডউইথ পর্যবেক্ষণ কেন্দ্র (Live Network Monitor)
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            আইআইজি (IIG) আপলিঙ্ক ট্র্যাফিক, পপ নোড পিং লেটেন্সি ও লাইভ ব্যান্ডউইথ রিডিং
          </p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg text-emerald-400 font-mono text-xs font-bold">
          <Zap className="w-4 h-4 text-emerald-400" /> Realtime Traffic: 8.9 Gbps Peak
        </div>
      </div>

      {/* Top Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#16161D] p-5 rounded-xl border border-white/5">
          <div className="flex justify-between items-center text-gray-400 text-xs">
            <span>মোট লাইভ ব্যান্ডউইথ ইউজেজ</span>
            <ArrowDown className="w-4 h-4 text-blue-400" />
          </div>
          <p className="text-2xl font-bold font-mono text-white mt-2">8.92 Gbps</p>
          <span className="text-[11px] text-emerald-400 mt-1 block">↑ 10 Gbps ক্যাপাসিটি</span>
        </div>

        <div className="bg-[#16161D] p-5 rounded-xl border border-white/5">
          <div className="flex justify-between items-center text-gray-400 text-xs">
            <span>গড় আইআইজি লেটেন্সি (Ping)</span>
            <Radio className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold font-mono text-emerald-400 mt-2">2.1 ms</p>
          <span className="text-[11px] text-gray-400 mt-1 block">জিরো প্যাকেট লস (0% Loss)</span>
        </div>

        <div className="bg-[#16161D] p-5 rounded-xl border border-white/5">
          <div className="flex justify-between items-center text-gray-400 text-xs">
            <span>সচল নেটওয়ার্ক নোড (POP)</span>
            <Server className="w-4 h-4 text-blue-400" />
          </div>
          <p className="text-2xl font-bold font-mono text-white mt-2">12 / 12</p>
          <span className="text-[11px] text-emerald-400 mt-1 block">১০০% নোড ইউptime</span>
        </div>

        <div className="bg-[#16161D] p-5 rounded-xl border border-white/5">
          <div className="flex justify-between items-center text-gray-400 text-xs">
            <span>অ্যাক্টিভ PPPoE কানেকশন</span>
            <Wifi className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-bold font-mono text-purple-400 mt-2">1,245</p>
          <span className="text-[11px] text-gray-400 mt-1 block">মাইক্রোটিকে অটোকানেক্টেড</span>
        </div>
      </div>

      {/* Live Graph Simulation Box */}
      <div className="bg-[#16161D] p-6 rounded-xl border border-white/5 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-400" />
            লাইভ ব্যান্ডউইথ স্পেকট্রাম (Realtime Throughput Graph)
          </h3>
          <span className="text-xs font-mono text-gray-400">আপডেট: প্রতি ১ সেকেন্ডে</span>
        </div>

        {/* Visual Simulated SVG Chart */}
        <div className="h-44 w-full bg-[#1A1A24] rounded-lg p-4 flex flex-col justify-end relative overflow-hidden border border-white/5">
          <div className="absolute inset-0 bg-gradient-to-t from-blue-600/10 to-transparent pointer-events-none" />
          <svg className="w-full h-full overflow-visible" viewBox="0 0 500 100" preserveAspectRatio="none">
            <path
              d="M 0 80 Q 50 20, 100 50 T 200 30 T 300 60 T 400 20 T 500 40 L 500 100 L 0 100 Z"
              fill="rgba(59, 130, 246, 0.15)"
            />
            <path
              d="M 0 80 Q 50 20, 100 50 T 200 30 T 300 60 T 400 20 T 500 40"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="3"
            />
          </svg>
          <div className="flex justify-between text-[10px] text-gray-400 font-mono mt-2 pt-2 border-t border-white/5">
            <span>12:00 PM</span>
            <span>12:15 PM</span>
            <span>12:30 PM</span>
            <span>12:45 PM</span>
            <span>এখন (NOW)</span>
          </div>
        </div>
      </div>

      {/* Core Links Table */}
      <div className="bg-[#16161D] rounded-xl border border-white/5 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-white/5 font-bold text-white text-sm flex justify-between items-center">
          <span>ব্যাকবোন ও কোর আপলিঙ্ক পর্যবেক্ষণ স্ট্যাটাস</span>
          <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> সকল সিস্টেম নিরাপদ
          </span>
        </div>

        <table className="w-full text-left text-xs text-gray-300">
          <thead className="bg-[#1A1A24] border-b border-white/10 text-gray-400 uppercase text-[11px]">
            <tr>
              <th className="p-3.5">কোর ব্যাকবোন লিংক</th>
              <th className="p-3.5">ক্যাপাসিটি</th>
              <th className="p-3.5">লাইভ ট্র্যাফিক লোড</th>
              <th className="p-3.5">পিং লেটেন্সি</th>
              <th className="p-3.5 text-center">স্ট্যাটাস</th>
              <th className="p-3.5 text-right">অ্যাকশন</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {coreLinksList.map((link) => (
              <tr key={link.id} className="hover:bg-white/5">
                <td className="p-3.5 font-bold text-white">{link.name}</td>
                <td className="p-3.5 font-mono text-gray-400">{link.speed}</td>
                <td className="p-3.5 font-mono font-semibold text-blue-400">{link.usage}</td>
                <td className="p-3.5 font-mono text-emerald-400">{link.latency}</td>
                <td className="p-3.5 text-center">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      link.status === 'Optimal'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}
                  >
                    {link.status}
                  </span>
                </td>
                <td className="p-3.5 text-right">
                  <button
                    onClick={() => setLinkToDeleteConfirm(link)}
                    className="p-1.5 bg-rose-500/20 border border-rose-500/30 hover:bg-rose-500/30 text-rose-400 rounded-lg transition-colors active:scale-95"
                    title="ব্যাকবোন লিংক ডিলিট করুন"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal: Delete Confirmation Modal */}
      {linkToDeleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-rose-500/30 overflow-hidden text-white p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-rose-500/20 text-rose-400 rounded-full flex items-center justify-center mx-auto border border-rose-500/30">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">ব্যাকবোন লিংক বাদ দিন</h3>
              <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                আপনি কি নিশ্চিত যে <span className="font-bold text-rose-400">"{linkToDeleteConfirm.name}"</span> আপলিঙ্কটি সিস্টেম থেকে মুছে ফেলতে চান?
              </p>
            </div>

            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={() => setLinkToDeleteConfirm(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 font-semibold text-xs transition-colors"
              >
                বাতিল করুন
              </button>
              <button
                onClick={() => handleDeleteLink(linkToDeleteConfirm.id)}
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
