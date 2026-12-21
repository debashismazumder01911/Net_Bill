import React, { useState, useEffect } from 'react';
import { MapPin, Plus, Search, X, Trash2, Server, ArrowLeft, Layers } from 'lucide-react';
import { Customer } from '../types';
import { loadFromStorage, saveToStorage } from '../utils/storage';

interface AreaEntry {
  id: string;
  area: string;
  subArea: string;
  remarks: string;
}

interface MicroSubArea {
  id: string;
  parentId: string; // references AreaEntry id
  name: string;
  remarks: string;
}

interface Props {
  customers: Customer[];
}

const defaultAreaEntries: AreaEntry[] = [
  {
    id: 'area-1',
    area: 'Mikrotik_1',
    subArea: 'উত্তরা সেকশন ৭',
    remarks: 'আবাসিক ও বাণিজ্যিক কভারেজ জোন',
  },
  {
    id: 'area-2',
    area: 'Mikrotik_1',
    subArea: 'ধানমন্ডি রোড ২৭',
    remarks: 'শপিং মল ও রেসিডেন্সিয়াল এরিয়া',
  },
  {
    id: 'area-3',
    area: 'Mikrotik_1',
    subArea: 'মিরপুর ১০ গোলচত্বর',
    remarks: 'হোম নেটওয়ার্ক ও কর্পোরেট লাইন',
  },
  {
    id: 'area-4',
    area: 'Mikrotik_1',
    subArea: 'গুলশান ২ সাউথ এভিনিউ',
    remarks: 'হাই-স্পিড ফাইবার লাইন জোন',
  },
];

const defaultMicroSubAreas: MicroSubArea[] = [
  {
    id: 'micro-1',
    parentId: 'area-1',
    name: 'উত্তরা সেকশন ৭ (ব্লক এ)',
    remarks: 'কপলার পয়েন্ট ও ক্লায়েন্ট বক্স ১',
  },
  {
    id: 'micro-2',
    parentId: 'area-1',
    name: 'উত্তরা সেকশন ৭ (প্রধান সড়ক)',
    remarks: 'হাইওয়ে ফাইবার ডিস্ট্রিবিউশন পোল',
  },
  {
    id: 'micro-3',
    parentId: 'area-2',
    name: 'ধানমন্ডি রোড ২৭ (উত্তর পাশ)',
    remarks: 'মার্কেট ও শপিং সেন্টারের কভারেজ',
  },
];

export const AreaManagement: React.FC<Props> = () => {
  const [areaEntries, setAreaEntries] = useState<AreaEntry[]>(() => {
    const loaded = loadFromStorage<any[]>('snet_isp_areas', defaultAreaEntries);
    return loaded.map((item, idx) => ({
      id: item.id || `area-${idx}`,
      area: item.area || 'Mikrotik_1',
      subArea: item.subArea || item.name || 'সাব এরিয়া',
      remarks: item.remarks || '',
    }));
  });

  const [microSubAreas, setMicroSubAreas] = useState<MicroSubArea[]>(() =>
    loadFromStorage<MicroSubArea[]>('snet_isp_micro_sub_areas', defaultMicroSubAreas)
  );

  // Selected parent subarea for opening nested palette
  const [selectedParentEntry, setSelectedParentEntry] = useState<AreaEntry | null>(null);

  useEffect(() => {
    saveToStorage('snet_isp_areas', areaEntries);
  }, [areaEntries]);

  useEffect(() => {
    saveToStorage('snet_isp_micro_sub_areas', microSubAreas);
  }, [microSubAreas]);

  // Main modals state
  const [isAddMainOpen, setIsAddMainOpen] = useState(false);
  const [entryToDeleteConfirm, setEntryToDeleteConfirm] = useState<AreaEntry | null>(null);

  // Nested sub-area modal state
  const [isAddMicroOpen, setIsAddMicroOpen] = useState(false);
  const [microToDeleteConfirm, setMicroToDeleteConfirm] = useState<MicroSubArea | null>(null);

  const [search, setSearch] = useState('');

  // Form states
  const [mainFormData, setMainFormData] = useState({
    area: 'Mikrotik_1',
    subArea: '',
    remarks: '',
  });

  const [microFormData, setMicroFormData] = useState({
    name: '',
    remarks: '',
  });

  // Handlers for main Area Entries
  const handleDeleteEntry = (id: string) => {
    setAreaEntries((prev) => prev.filter((a) => a.id !== id));
    setEntryToDeleteConfirm(null);
    if (selectedParentEntry?.id === id) {
      setSelectedParentEntry(null);
    }
  };

  const handleAddMainArea = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: AreaEntry = {
      id: `area-${Date.now()}`,
      area: mainFormData.area || 'Mikrotik_1',
      subArea: mainFormData.subArea,
      remarks: mainFormData.remarks,
    };
    setAreaEntries([...areaEntries, newEntry]);
    setIsAddMainOpen(false);
    setMainFormData({ area: 'Mikrotik_1', subArea: '', remarks: '' });
  };

  // Handlers for nested Micro Sub-Areas
  const handleAddMicroArea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedParentEntry) return;

    const newMicro: MicroSubArea = {
      id: `micro-${Date.now()}`,
      parentId: selectedParentEntry.id,
      name: microFormData.name,
      remarks: microFormData.remarks,
    };

    setMicroSubAreas([...microSubAreas, newMicro]);
    setIsAddMicroOpen(false);
    setMicroFormData({ name: '', remarks: '' });
  };

  const handleDeleteMicroArea = (id: string) => {
    setMicroSubAreas((prev) => prev.filter((m) => m.id !== id));
    setMicroToDeleteConfirm(null);
  };

  const filteredEntries = areaEntries.filter(
    (a) =>
      a.area.toLowerCase().includes(search.toLowerCase()) ||
      a.subArea.toLowerCase().includes(search.toLowerCase()) ||
      a.remarks.toLowerCase().includes(search.toLowerCase())
  );

  const activeMicroList = selectedParentEntry
    ? microSubAreas.filter((m) => m.parentId === selectedParentEntry.id)
    : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#16161D] p-5 rounded-xl border border-white/5 shadow-sm text-white">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <MapPin className="w-6 h-6 text-blue-400" />
            এরিয়া ও কভারেজ জোন ম্যানেজমেন্ট
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            আইএসপি নেটওয়ার্কের সকল পপ জোন, মাইক্রোটিক কভারেজ এরিয়া ও ফিল্ড সাব-এরিয়া তালিকা
          </p>
        </div>

        {selectedParentEntry ? (
          <button
            onClick={() => setSelectedParentEntry(null)}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs rounded-lg border border-white/10 transition-all active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" /> মূল প্যালেটে ফিরে যান
          </button>
        ) : (
          <button
            onClick={() => setIsAddMainOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg shadow-lg shadow-blue-900/20 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" /> নতুন এরিয়া যোগ করুন
          </button>
        )}
      </div>

      {/* VIEW 1: NESTED SUB-AREA PALETTE VIEW (When a subarea is clicked) */}
      {selectedParentEntry ? (
        <div className="space-y-6 animate-fadeIn">
          {/* Active Subarea Header Banner */}
          <div className="bg-[#16161D] rounded-xl border border-blue-500/30 p-5 shadow-xl text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-xl">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded text-[10px] font-mono font-bold">
                    {selectedParentEntry.area}
                  </span>
                  <h3 className="text-lg font-bold text-white">
                    {selectedParentEntry.subArea} এর সাব-এরিয়া প্যালেট
                  </h3>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {selectedParentEntry.subArea} জোনের অধীনস্থ বিস্তারিত সাব-এরিয়ার তালিকা ও নতুন এন্ট্রি
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsAddMicroOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg shadow-lg shadow-emerald-900/20 transition-all active:scale-95"
            >
              <Plus className="w-4 h-4" /> অ্যাড
            </button>
          </div>

          {/* Table for Selected Sub-area Palette */}
          <div className="bg-[#16161D] rounded-xl border border-white/10 shadow-xl overflow-hidden text-white">
            <div className="bg-[#1F1F2C] px-6 py-4 border-b border-white/10 flex justify-between items-center">
              <span className="font-bold text-sm text-white flex items-center gap-2">
                <Server className="w-4 h-4 text-emerald-400" />
                {selectedParentEntry.subArea} - নিবন্ধিত সাব-এরিয়া সমূহ
              </span>
              <span className="text-xs text-gray-400 font-mono">
                মোট: {activeMicroList.length} টি
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[600px]">
                <thead className="bg-[#181824] text-gray-300 font-bold uppercase tracking-wider border-b border-white/10">
                  <tr>
                    <th className="p-4 w-1/3 text-emerald-400">সাব-এরিয়া নাম</th>
                    <th className="p-4 text-gray-300">মন্তব্য</th>
                    <th className="p-4 text-center w-24 text-rose-400">একশন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {activeMicroList.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="p-8 text-center text-gray-400">
                        {selectedParentEntry.subArea}-এর জন্য কোনো সাব-এরিয়া যুক্ত করা হয়নি। "অ্যাড" বাটনে ক্লিক করে নতুন সাব-এরিয়া যোগ করুন।
                      </td>
                    </tr>
                  ) : (
                    activeMicroList.map((micro) => (
                      <tr key={micro.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4 font-bold text-white text-sm">
                          {micro.name}
                        </td>
                        <td className="p-4 text-gray-300 text-xs leading-relaxed">
                          {micro.remarks || '—'}
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => setMicroToDeleteConfirm(micro)}
                            className="p-2 bg-rose-500/20 border border-rose-500/30 hover:bg-rose-500/30 text-rose-400 rounded-lg transition-all active:scale-95"
                            title="বাদ দিন"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* VIEW 2: MAIN MIKROTIK_1 PALETTE TABLE */
        <>
          {/* Search Filter Bar */}
          <div className="bg-[#16161D] p-4 rounded-xl border border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full max-w-md">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="এরিয়া, সাব-এরিয়া বা মন্তব্য দিয়ে খুঁজুন..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
            <div className="text-xs text-gray-400 font-medium">
              মোট নিবন্ধিত সাব-এরিয়া: <span className="text-white font-bold font-mono">{areaEntries.length}</span> টি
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
                    সাব-এরিয়ার নামের উপর ক্লিক করে নতুন Mikrotik_1 সাব-এরিয়া প্যালেট ওপেন করুন
                  </p>
                </div>
              </div>
              <span className="px-4 py-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full text-xs font-bold font-mono shadow-sm">
                Mikrotik_1 Active Zone
              </span>
            </div>

            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left text-xs min-w-[650px]">
                <thead className="bg-[#181824] text-gray-300 font-bold uppercase tracking-wider border-b border-white/10">
                  <tr>
                    <th className="p-5 w-1/5 text-blue-400">এরিয়া</th>
                    <th className="p-5 w-1/4 text-emerald-400">সাবএরিয়া</th>
                    <th className="p-5 w-2/5 text-gray-300">মন্তব্য</th>
                    <th className="p-5 text-center w-24 text-rose-400">একশন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredEntries.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-12 text-center text-gray-400 text-sm">
                        কোনো এরিয়া বা সাব-এরিয়া রেকর্ড পাওয়া যায়নি।
                      </td>
                    </tr>
                  ) : (
                    filteredEntries.map((entry) => (
                      <tr key={entry.id} className="hover:bg-white/5 transition-colors group">
                        <td className="p-6 font-bold">
                          <span className="px-3.5 py-1.5 bg-blue-500/15 border border-blue-500/30 text-blue-400 rounded-xl font-mono text-xs font-bold inline-block">
                            {entry.area}
                          </span>
                        </td>
                        <td className="p-6 font-bold">
                          <button
                            onClick={() => setSelectedParentEntry(entry)}
                            className="text-white hover:text-blue-400 hover:underline font-bold text-sm transition-colors text-left flex items-center gap-1.5"
                            title="সাব-এরিয়া প্যালেট ওপেন করতে ক্লিক করুন"
                          >
                            <span>{entry.subArea}</span>
                            <span className="text-[10px] text-blue-400/80 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 group-hover:bg-blue-500/20">
                              প্যালেট &rarr;
                            </span>
                          </button>
                        </td>
                        <td className="p-6 text-gray-300 text-xs leading-relaxed">
                          {entry.remarks || '—'}
                        </td>
                        <td className="p-6 text-center">
                          <button
                            onClick={() => setEntryToDeleteConfirm(entry)}
                            className="p-2 bg-rose-500/20 border border-rose-500/30 hover:bg-rose-500/30 text-rose-400 rounded-lg transition-all active:scale-95"
                            title="ডিলিট করুন"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Modal 1: Add Main Area / Subarea */}
      {isAddMainOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-white/10 overflow-hidden text-white">
            <div className="bg-[#1A1A24] text-white p-4 flex justify-between items-center border-b border-white/10">
              <h3 className="font-bold text-sm">নতুন কভারেজ এরিয়া যোগ করুন</h3>
              <button onClick={() => setIsAddMainOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddMainArea} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-300 mb-1">এরিয়া *</label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: Mikrotik_1"
                  value={mainFormData.area}
                  onChange={(e) => setMainFormData({ ...mainFormData, area: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">সাবএরিয়া *</label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: উত্তরা সেকশন ৮"
                  value={mainFormData.subArea}
                  onChange={(e) => setMainFormData({ ...mainFormData, subArea: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">মন্তব্য</label>
                <textarea
                  rows={3}
                  placeholder="যেমন: আবাসিক কভারেজ জোন..."
                  value={mainFormData.remarks}
                  onChange={(e) => setMainFormData({ ...mainFormData, remarks: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddMainOpen(false)}
                  className="px-4 py-2 border border-white/10 text-gray-300 font-semibold rounded-lg hover:bg-white/5"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg shadow-blue-900/20 active:scale-95 transition-all"
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: Add Nested Micro Sub-Area (Two Fields: সাব-এরিয়া নাম *, মন্তব্য, Buttons: বাতিল, সেভ করুন) */}
      {isAddMicroOpen && selectedParentEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-emerald-500/30 overflow-hidden text-white">
            <div className="bg-[#1A1A24] text-white p-4 flex justify-between items-center border-b border-white/10">
              <h3 className="font-bold text-sm flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                {selectedParentEntry.subArea} - সাব-এরিয়া যোগ করুন
              </h3>
              <button onClick={() => setIsAddMicroOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddMicroArea} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-300 mb-1">
                  সাব-এরিয়া নাম <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="সাব-এরিয়ার নাম লিখুন..."
                  value={microFormData.name}
                  onChange={(e) => setMicroFormData({ ...microFormData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">মন্তব্য</label>
                <textarea
                  rows={3}
                  placeholder="মন্তব্য লিখুন..."
                  value={microFormData.remarks}
                  onChange={(e) => setMicroFormData({ ...microFormData, remarks: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 resize-none"
                />
              </div>

              <div className="pt-3 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddMicroOpen(false)}
                  className="px-4 py-2 border border-white/10 text-gray-300 font-semibold rounded-lg hover:bg-white/5 transition-colors"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg shadow-lg shadow-emerald-900/30 active:scale-95 transition-all"
                >
                  সেভ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation for Main Area */}
      {entryToDeleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-rose-500/30 overflow-hidden text-white p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-rose-500/20 text-rose-400 rounded-full flex items-center justify-center mx-auto border border-rose-500/30">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">কভারেজ সাব-এরিয়া ডিলিট করুন</h3>
              <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                আপনি কি নিশ্চিত যে <span className="font-bold text-blue-400">{entryToDeleteConfirm.area}</span> এর আওতায় <span className="font-bold text-rose-400">"{entryToDeleteConfirm.subArea}"</span> সাব-এরিয়াটি বাদ দিতে চান?
              </p>
            </div>

            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={() => setEntryToDeleteConfirm(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 font-semibold text-xs transition-colors"
              >
                বাতিল করুন
              </button>
              <button
                onClick={() => handleDeleteEntry(entryToDeleteConfirm.id)}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs rounded-lg shadow-lg shadow-rose-900/30 transition-all active:scale-95"
              >
                হ্যাঁ, বাদ দিন
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation for Nested Micro Subarea */}
      {microToDeleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-rose-500/30 overflow-hidden text-white p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-rose-500/20 text-rose-400 rounded-full flex items-center justify-center mx-auto border border-rose-500/30">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">সাব-এরিয়া ডিলিট করুন</h3>
              <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                আপনি কি নিশ্চিত যে <span className="font-bold text-rose-400">"{microToDeleteConfirm.name}"</span> সাব-এরিয়াটি মুছে ফেলতে চান?
              </p>
            </div>

            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={() => setMicroToDeleteConfirm(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 font-semibold text-xs transition-colors"
              >
                বাতিল করুন
              </button>
              <button
                onClick={() => handleDeleteMicroArea(microToDeleteConfirm.id)}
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

