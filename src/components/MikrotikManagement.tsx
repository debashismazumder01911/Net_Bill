import React, { useState } from 'react';
import { MikrotikRouter, Customer } from '../types';
import {
  Cpu,
  Plus,
  Search,
  CheckCircle,
  XCircle,
  Users,
  Activity,
  Server,
  Zap,
  Trash2,
  X,
  SlidersHorizontal,
  ChevronDown,
  Package,
  UserCheck
} from 'lucide-react';

interface Props {
  routers: MikrotikRouter[];
  customers: Customer[];
  onAddRouter: (r: Omit<MikrotikRouter, 'id' | 'activeSessions' | 'uptime' | 'cpuLoad' | 'memoryUsage'>) => void;
  onDeleteRouter: (id: string) => void;
  onTestPingRouter: (id: string) => void;
  onSyncMikrotikUsers: (routerId: string) => void;
  onSyncMikrotikPackages?: (routerId: string) => void;
}

export const MikrotikManagement: React.FC<Props> = ({
  routers,
  customers,
  onAddRouter,
  onDeleteRouter,
  onTestPingRouter,
  onSyncMikrotikUsers,
  onSyncMikrotikPackages,
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [routerToDeleteConfirm, setRouterToDeleteConfirm] = useState<MikrotikRouter | null>(null);
  const [selectedRouterSessions, setSelectedRouterSessions] = useState<MikrotikRouter | null>(null);
  const [openConfigDropdownId, setOpenConfigDropdownId] = useState<string | null>(null);
  const [openActionDropdownId, setOpenActionDropdownId] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  // Add Form with defaults
  const [formData, setFormData] = useState({
    name: 'Mikrotik_1',
    username: 'mintu',
    ipAddress: '38.54.43.39',
    apiPort: 51650,
    password: '',
    location: 'উত্তরা পপ (Pop-1)',
    status: 'Online' as 'Online' | 'Offline',
    version: 'RouterOS v7.14.2',
    model: 'CCR2004-16G-2S+',
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddRouter(formData);
    setIsAddModalOpen(false);
    setFormData({
      name: 'Mikrotik_1',
      username: 'mintu',
      ipAddress: '38.54.43.39',
      apiPort: 51650,
      password: '',
      location: 'উত্তরা পপ (Pop-1)',
      status: 'Online',
      version: 'RouterOS v7.14.2',
      model: 'CCR2004-16G-2S+',
    });
  };

  // Ensure router-1 defaults match exact prompt requirements even if loaded from old localStorage
  const activeRouters = routers.map((r) => {
    if (r.id === 'router-1' && (r.name !== 'Mikrotik_1' || r.username !== 'mintu' || r.ipAddress !== '38.54.43.39')) {
      return {
        ...r,
        name: 'Mikrotik_1',
        username: 'mintu',
        ipAddress: '38.54.43.39',
        apiPort: 51650,
      };
    }
    return r;
  });

  const filteredRouters = activeRouters.filter((r) => {
    const q = search.toLowerCase();
    return (
      r.name.toLowerCase().includes(q) ||
      r.username.toLowerCase().includes(q) ||
      r.ipAddress.toLowerCase().includes(q) ||
      r.apiPort.toString().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#16161D] p-5 rounded-xl border border-white/5 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Cpu className="w-6 h-6 text-blue-400" />
            একাধিক মাইক্রোটিক রাউটার ম্যানেজমেন্ট
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            একটি সেন্ট্রাল ড্যাশবোর্ড থেকে সকল পপ (POP) ও কোর মাইক্রোটিক রাউটার সংযুক্ত ও ব্যান্ডউইথ নিয়ন্ত্রণ করুন
          </p>
        </div>

        <div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg shadow-lg shadow-blue-900/20 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" /> নতুন মাইক্রোটিক যুক্ত করুন
          </button>
        </div>
      </div>

      {/* Search Filter Bar */}
      <div className="bg-[#16161D] p-4 rounded-xl border border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="নাম, ব্যবহারকারীর নাম, হোস্ট বা পোর্ট দিয়ে খুঁজুন..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>
        <div className="text-xs text-gray-400 font-medium">
          মোট নিবন্ধিত রাউটার: <span className="text-white font-bold font-mono">{activeRouters.length}</span> টি
        </div>
      </div>

      {/* Mikrotik_1 Wide Palette Table (Increased Height & Spacious Layout) */}
      <div className="bg-[#16161D] rounded-2xl border border-white/10 shadow-2xl overflow-hidden text-white min-h-[380px] flex flex-col justify-between">
        <div className="bg-[#1F1F2C] px-6 py-6 border-b border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-2xl shadow-inner">
              <Server className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white flex items-center gap-2">
                Mikrotik_1 প্যালেট কভারেজ নেটওয়ার্ক
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                সংযুক্ত মাইক্রোটিক রাউটারসমূহের লাইভ কানেক্টিভিটি, হোস্ট, পোর্ট ও একশন তালিকা
              </p>
            </div>
          </div>
          <span className="px-4 py-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full text-xs font-bold font-mono shadow-sm">
            Mikrotik_1 Active Network
          </span>
        </div>

        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left text-xs min-w-[700px]">
            <thead className="bg-[#181824] text-gray-300 font-bold uppercase tracking-wider border-b border-white/10">
              <tr>
                <th className="p-5 w-1/5 text-blue-400">নাম</th>
                <th className="p-5 w-1/5 text-emerald-400">ব্যবহারকারীর নাম</th>
                <th className="p-5 w-1/5 text-amber-400">হোস্ট</th>
                <th className="p-5 w-1/6 text-purple-400">পোর্ট</th>
                <th className="p-5 text-center w-1/4 text-rose-400">একশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredRouters.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-gray-400 text-sm">
                    কোনো মাইক্রোটিক রাউটার তথ্য পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                filteredRouters.map((r) => {
                  const routerCustomers = customers.filter((c) => c.routerId === r.id);
                  return (
                    <tr key={r.id} className="hover:bg-white/5 transition-colors">
                      {/* 1. নাম */}
                      <td className="p-6 font-bold">
                        <div className="flex items-center gap-2">
                          <span className="px-3.5 py-1.5 bg-blue-500/15 border border-blue-500/30 text-blue-400 rounded-xl font-mono text-xs font-bold inline-block">
                            {r.name}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full ${
                              r.status === 'Online'
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                            }`}
                          >
                            {r.status === 'Online' ? <CheckCircle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                            {r.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-400 mt-1.5">{r.location}</p>
                      </td>

                      {/* 2. ব্যবহারকারীর নাম */}
                      <td className="p-6 font-bold">
                        <span className="px-3.5 py-1.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-xl font-mono text-xs font-bold inline-block">
                          {r.username}
                        </span>
                      </td>

                      {/* 3. হোস্ট */}
                      <td className="p-6 font-bold">
                        <span className="px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/30 text-amber-300 rounded-xl font-mono text-xs font-bold inline-block">
                          {r.ipAddress}
                        </span>
                      </td>

                      {/* 4. পোর্ট */}
                      <td className="p-6 font-bold">
                        <span className="px-3.5 py-1.5 bg-purple-500/15 border border-purple-500/30 text-purple-300 rounded-xl font-mono text-xs font-bold inline-block">
                          {r.apiPort}
                        </span>
                      </td>

                      {/* 5. একশন */}
                      <td className="p-6 text-center">
                        <div className="flex items-center justify-center gap-2 relative">
                          {/* Configure Dropdown */}
                          <div className="relative">
                            <button
                              onClick={() => {
                                setOpenConfigDropdownId(openConfigDropdownId === r.id ? null : r.id);
                                setOpenActionDropdownId(null);
                              }}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600/20 border border-blue-500/30 hover:bg-blue-600/30 text-blue-400 font-semibold rounded-lg transition-colors active:scale-95 text-xs"
                            >
                              <SlidersHorizontal className="w-3.5 h-3.5" />
                              <span>কনফিগার</span>
                              <ChevronDown className={`w-3 h-3 transition-transform ${openConfigDropdownId === r.id ? 'rotate-180' : ''}`} />
                            </button>

                            {openConfigDropdownId === r.id && (
                              <>
                                <div className="fixed inset-0 z-10" onClick={() => setOpenConfigDropdownId(null)} />
                                <div className="absolute right-0 top-full mt-1 w-48 bg-[#1A1A24] border border-white/10 rounded-xl shadow-2xl z-20 p-1.5 space-y-1 text-xs text-left">
                                  <button
                                    onClick={() => {
                                      onSyncMikrotikPackages?.(r.id);
                                      setOpenConfigDropdownId(null);
                                    }}
                                    className="w-full flex items-center gap-2 px-3 py-2 text-left text-gray-200 hover:text-white hover:bg-blue-600/20 rounded-lg transition-colors font-medium"
                                  >
                                    <Package className="w-4 h-4 text-amber-400" />
                                    <span>প্যাকেজ সিঙ্ক</span>
                                  </button>

                                  <button
                                    onClick={() => {
                                      onSyncMikrotikUsers(r.id);
                                      setOpenConfigDropdownId(null);
                                    }}
                                    className="w-full flex items-center gap-2 px-3 py-2 text-left text-gray-200 hover:text-white hover:bg-blue-600/20 rounded-lg transition-colors font-medium"
                                  >
                                    <UserCheck className="w-4 h-4 text-emerald-400" />
                                    <span>গ্রাহক সিঙ্ক</span>
                                  </button>
                                </div>
                              </>
                            )}
                          </div>

                          {/* Action Dropdown */}
                          <div className="relative">
                            <button
                              onClick={() => {
                                setOpenActionDropdownId(openActionDropdownId === r.id ? null : r.id);
                                setOpenConfigDropdownId(null);
                              }}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600/20 border border-emerald-500/30 hover:bg-emerald-600/30 text-emerald-400 font-semibold rounded-lg transition-colors active:scale-95 text-xs"
                            >
                              <Zap className="w-3.5 h-3.5" />
                              <span>একশন</span>
                              <ChevronDown className={`w-3 h-3 transition-transform ${openActionDropdownId === r.id ? 'rotate-180' : ''}`} />
                            </button>

                            {openActionDropdownId === r.id && (
                              <>
                                <div className="fixed inset-0 z-10" onClick={() => setOpenActionDropdownId(null)} />
                                <div className="absolute right-0 top-full mt-1 w-52 bg-[#1A1A24] border border-white/10 rounded-xl shadow-2xl z-20 p-1.5 space-y-1 text-xs text-left">
                                  <button
                                    onClick={() => {
                                      onTestPingRouter(r.id);
                                      setOpenActionDropdownId(null);
                                    }}
                                    className="w-full flex items-center gap-2 px-3 py-2 text-left text-gray-200 hover:text-white hover:bg-emerald-600/20 rounded-lg transition-colors font-medium"
                                  >
                                    <Activity className="w-4 h-4 text-blue-400" />
                                    <span>কানেকশন চেক</span>
                                  </button>

                                  <button
                                    onClick={() => {
                                      setSelectedRouterSessions(r);
                                      setOpenActionDropdownId(null);
                                    }}
                                    className="w-full flex items-center gap-2 px-3 py-2 text-left text-gray-200 hover:text-white hover:bg-emerald-600/20 rounded-lg transition-colors font-medium"
                                  >
                                    <Users className="w-4 h-4 text-cyan-400" />
                                    <span>ইউজারসমূহ ({routerCustomers.length})</span>
                                  </button>
                                </div>
                              </>
                            )}
                          </div>

                          {/* Delete Router */}
                          <button
                            onClick={() => setRouterToDeleteConfirm(r)}
                            className="p-2 bg-rose-500/20 border border-rose-500/30 hover:bg-rose-500/30 text-rose-400 rounded-lg transition-all active:scale-95"
                            title="রাউটারটি বাদ দিন"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Add Router */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-lg border border-white/10 overflow-hidden text-white">
            <div className="bg-[#1A1A24] text-white p-4 flex justify-between items-center border-b border-white/10">
              <h3 className="font-bold text-sm">নতুন মাইক্রোটিক রাউটার যুক্ত করুন</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="p-5 space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-gray-300 mb-1">মাইক্রোটিকের নাম *</label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: Mikrotik_1"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-300 mb-1">ব্যবহারকারীর নাম *</label>
                  <input
                    type="text"
                    required
                    placeholder=" যেমন: mintu"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white font-mono focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1">মাইক্রোটিক ইউজার পাসওয়ার্ড</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white font-mono focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-300 mb-1">হোস্ট (আইপি) *</label>
                  <input
                    type="text"
                    required
                    placeholder="যেমন: 38.54.43.39"
                    value={formData.ipAddress}
                    onChange={(e) => setFormData({ ...formData, ipAddress: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white font-mono focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1">পোর্ট *</label>
                  <input
                    type="number"
                    required
                    placeholder="যেমন: 51650"
                    value={formData.apiPort}
                    onChange={(e) => setFormData({ ...formData, apiPort: Number(e.target.value) })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white font-mono focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-white/10 rounded-lg text-gray-300 font-semibold hover:bg-white/5 transition-colors"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg shadow-blue-900/20 transition-colors"
                >
                  সংযুক্ত করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: View Active Users for Router */}
      {selectedRouterSessions && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-2xl border border-white/10 overflow-hidden text-white">
            <div className="bg-[#1A1A24] text-white p-4 flex justify-between items-center border-b border-white/10">
              <div>
                <h3 className="font-bold text-sm text-white">{selectedRouterSessions.name} - অ্যাক্টিভ ইউজারসমূহ</h3>
                <p className="text-xs text-gray-400 font-mono">হোস্ট: {selectedRouterSessions.ipAddress}:{selectedRouterSessions.apiPort}</p>
              </div>
              <button
                onClick={() => setSelectedRouterSessions(null)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 max-h-96 overflow-y-auto">
              <table className="w-full text-left text-xs text-gray-300">
                <thead className="bg-[#1A1A24] text-gray-400 uppercase text-[10px]">
                  <tr>
                    <th className="p-2">গ্রাহকের নাম</th>
                    <th className="p-2">ইউজারনেম / আইপি</th>
                    <th className="p-2">প্যাকেজ</th>
                    <th className="p-2">স্ট্যাটাস</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {customers
                    .filter((c) => c.routerId === selectedRouterSessions.id)
                    .map((cust) => (
                      <tr key={cust.id} className="hover:bg-white/5">
                        <td className="p-2 font-bold text-white">{cust.name}</td>
                        <td className="p-2 font-mono font-semibold text-blue-400">{cust.username}</td>
                        <td className="p-2">{cust.packageName}</td>
                        <td className="p-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              cust.status === 'Active'
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                            }`}
                          >
                            {cust.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Delete Confirmation Modal */}
      {routerToDeleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-rose-500/30 overflow-hidden text-white p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-rose-500/20 text-rose-400 rounded-full flex items-center justify-center mx-auto border border-rose-500/30">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">রাউটার বাদ দেওয়ার নিশ্চিতকরণ</h3>
              <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                আপনি কি নিশ্চিত যে <span className="font-bold text-rose-400">"{routerToDeleteConfirm.name}"</span> ({routerToDeleteConfirm.ipAddress}) রাউটারটি সিস্টেম থেকে বাদ দিতে চান?
              </p>
            </div>

            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={() => setRouterToDeleteConfirm(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 font-semibold text-xs transition-colors"
              >
                বাতিল করুন
              </button>
              <button
                onClick={() => {
                  onDeleteRouter(routerToDeleteConfirm.id);
                  setRouterToDeleteConfirm(null);
                }}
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
