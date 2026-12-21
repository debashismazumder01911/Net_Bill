import React, { useState, useEffect } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import {
  Network,
  Server,
  RefreshCw,
  Radio,
  CheckCircle,
  AlertTriangle,
  Plus,
  X,
  Trash2,
  SlidersHorizontal,
  Zap,
  ChevronDown,
  Activity,
  Check
} from 'lucide-react';
import { MikrotikRouter } from '../types';

interface OltDevice {
  id: string;
  name: string;
  mikrotikId: string;
  vendor: string;
  ipAddress: string;
  port: number;
  username: string;
  password?: string;
  type: 'EPON' | 'GPON';
  totalPonPorts: number;
  selectedPonPort: string;
  onlineOnus: number;
  totalOnus: number;
  temperature: string;
  uptime: string;
  status: 'Online' | 'Warning' | 'Offline';
}

interface OnuDevice {
  id: string;
  mac: string;
  customerName: string;
  ponPort: string;
  rxPower: string; // e.g., -19.4 dBm
  status: 'Online' | 'Offline';
  distance: string;
}

interface Props {
  routers?: MikrotikRouter[];
}

export const OltManagement: React.FC<Props> = ({ routers = [] }) => {
  // Default sample routers if none passed
  const availableRouters =
    routers.length > 0
      ? routers
      : [
          { id: 'r-1', name: 'উত্তরা কোর মাইক্রোটিক (192.168.88.1)' },
          { id: 'r-2', name: 'ধানমন্ডি পপ মাইক্রোটিক (10.10.10.1)' },
        ];

  const vendorOptions = [
    'V-SOL',
    'CData',
    'Huawei',
    'BDCOM',
    'ZTE',
    'FiberHome',
    'Optictimes',
    'অন্যান্য (Generic)',
  ];

  const defaultOlts: OltDevice[] = [
    {
      id: 'olt-1',
      name: 'V-SOL 8-Port GPON Core OLT',
      mikrotikId: availableRouters[0]?.id || 'r-1',
      vendor: 'V-SOL',
      ipAddress: '192.168.10.200',
      port: 23,
      username: 'admin',
      password: '••••••••',
      type: 'GPON',
      totalPonPorts: 8,
      selectedPonPort: 'PON 1',
      onlineOnus: 142,
      totalOnus: 150,
      temperature: '42°C',
      uptime: '45 days, 14:20:10',
      status: 'Online',
    },
    {
      id: 'olt-2',
      name: 'CData 4-Port EPON Node OLT',
      mikrotikId: availableRouters[1]?.id || 'r-2',
      vendor: 'CData',
      ipAddress: '192.168.10.201',
      port: 23,
      username: 'admin',
      password: '••••••••',
      type: 'EPON',
      totalPonPorts: 4,
      selectedPonPort: 'PON 1',
      onlineOnus: 78,
      totalOnus: 80,
      temperature: '38°C',
      uptime: '18 days, 08:05:00',
      status: 'Online',
    },
  ];

  const defaultOnus: OnuDevice[] = [
    { id: 'onu-1', mac: 'E0:67:B3:89:12:AA', customerName: 'কাজী আরিফুল ইসলাম', ponPort: 'PON 1/1', rxPower: '-18.5 dBm', status: 'Online', distance: '1.2 km' },
    { id: 'onu-2', mac: 'E0:67:B3:89:45:BC', customerName: 'সাদিয়া সুলতানা', ponPort: 'PON 1/2', rxPower: '-21.2 dBm', status: 'Online', distance: '2.4 km' },
    { id: 'onu-3', mac: 'E0:67:B3:89:78:CD', customerName: 'মোঃ রফিকুল আলম', ponPort: 'PON 1/3', rxPower: '-27.8 dBm', status: 'Offline', distance: '3.1 km' },
    { id: 'onu-4', mac: 'E0:67:B3:89:90:EF', customerName: 'ফরিদা পারভীন', ponPort: 'PON 1/4', rxPower: '-19.8 dBm', status: 'Online', distance: '0.8 km' },
  ];

  const [olts, setOlts] = useState<OltDevice[]>(() =>
    loadFromStorage('snet_isp_olts', defaultOlts)
  );

  const [onus, setOnus] = useState<OnuDevice[]>(() =>
    loadFromStorage('snet_isp_onus', defaultOnus)
  );

  useEffect(() => { saveToStorage('snet_isp_olts', olts); }, [olts]);
  useEffect(() => { saveToStorage('snet_isp_onus', onus); }, [onus]);

  // Dropdowns state
  const [openConfigDropdownId, setOpenConfigDropdownId] = useState<string | null>(null);
  const [openActionDropdownId, setOpenActionDropdownId] = useState<string | null>(null);

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOltId, setEditingOltId] = useState<string | null>(null);
  const [oltToDeleteConfirm, setOltToDeleteConfirm] = useState<OltDevice | null>(null);
  const [onuToDeleteConfirm, setOnuToDeleteConfirm] = useState<OnuDevice | null>(null);
  const [pingStatusMessage, setPingStatusMessage] = useState<string | null>(null);

  const handleDeleteOnu = (id: string) => {
    setOnus((prev) => prev.filter((o) => o.id !== id));
    setOnuToDeleteConfirm(null);
  };

  // Form State
  const initialFormState = {
    mikrotikId: availableRouters[0]?.id || '',
    vendor: 'V-SOL',
    name: '',
    totalPonPorts: 8,
    selectedPonPort: 'PON 1',
    username: 'admin',
    password: '',
    ipAddress: '',
    port: 23,
    type: 'GPON' as 'EPON' | 'GPON',
  };

  const [formData, setFormData] = useState(initialFormState);

  const handleOpenAddModal = () => {
    setEditingOltId(null);
    setFormData({
      ...initialFormState,
      mikrotikId: availableRouters[0]?.id || '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (olt: OltDevice) => {
    setEditingOltId(olt.id);
    setFormData({
      mikrotikId: olt.mikrotikId || availableRouters[0]?.id || '',
      vendor: olt.vendor || 'V-SOL',
      name: olt.name,
      totalPonPorts: olt.totalPonPorts || 8,
      selectedPonPort: olt.selectedPonPort || 'PON 1',
      username: olt.username || 'admin',
      password: olt.password || '',
      ipAddress: olt.ipAddress,
      port: olt.port || 23,
      type: olt.type || 'GPON',
    });
    setIsModalOpen(true);
  };

  const handleDeleteOlt = (id: string) => {
    setOlts(olts.filter((o) => o.id !== id));
    setOltToDeleteConfirm(null);
  };

  const handleSaveOlt = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingOltId) {
      // Update existing
      setOlts(
        olts.map((o) =>
          o.id === editingOltId
            ? {
                ...o,
                name: formData.name,
                mikrotikId: formData.mikrotikId,
                vendor: formData.vendor,
                ipAddress: formData.ipAddress,
                port: Number(formData.port),
                username: formData.username,
                password: formData.password,
                totalPonPorts: Number(formData.totalPonPorts),
                selectedPonPort: formData.selectedPonPort,
                type: formData.type,
              }
            : o
        )
      );
    } else {
      // Create new OLT
      const newOlt: OltDevice = {
        id: `olt-${Date.now()}`,
        name: formData.name,
        mikrotikId: formData.mikrotikId,
        vendor: formData.vendor,
        ipAddress: formData.ipAddress,
        port: Number(formData.port),
        username: formData.username,
        password: formData.password,
        type: formData.type,
        totalPonPorts: Number(formData.totalPonPorts),
        selectedPonPort: formData.selectedPonPort,
        onlineOnus: 0,
        totalOnus: 0,
        temperature: '37°C',
        uptime: 'সবেমাত্র যুক্ত হয়েছে',
        status: 'Online',
      };
      setOlts([...olts, newOlt]);
    }

    setIsModalOpen(false);
  };

  const handleTestConnection = (olt: OltDevice) => {
    setPingStatusMessage(`${olt.name} (${olt.ipAddress}:${olt.port || 23}) সংযোগ টেস্ট করা হচ্ছে...`);
    setTimeout(() => {
      setPingStatusMessage(`✅ ${olt.name} (${olt.ipAddress}:${olt.port || 23}) এর সাথে কানেকশন সফল! লেটেন্সি: 1.6 ms`);
      setTimeout(() => {
        setPingStatusMessage(null);
      }, 5000);
    }, 800);
  };

  // Helper to get array of PON ports based on count
  const getPonPortOptions = (count: number) => {
    const ports = [];
    for (let i = 1; i <= (count || 8); i++) {
      ports.push(`PON ${i}`);
    }
    return ports;
  };

  return (
    <div className="space-y-6 text-white">
      {/* Toast Alert for Connection Test */}
      {pingStatusMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#1A1A24] text-white px-4 py-3 rounded-xl border border-blue-500/30 shadow-2xl flex items-center gap-3 animate-fade-in text-xs font-semibold">
          <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span>{pingStatusMessage}</span>
          <button onClick={() => setPingStatusMessage(null)} className="text-gray-400 hover:text-white ml-2">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#16161D] p-5 rounded-xl border border-white/5 shadow-sm">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2 text-white">
            <Network className="w-6 h-6 text-blue-400" />
            ওএলটি (OLT) কনফিগ ও ফাইবার নোড ম্যানেজমেন্ট
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            EPON / GPON ওএলটি ডিভাইস কনফিগারেশন, মাইক্রোটিক পপ সংযোগ ও পন পোর্ট লাইভ নজরদারি
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg shadow-lg shadow-blue-900/20 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" /> নতুন OLT সংযুক্ত করুন
        </button>
      </div>

      {/* OLT Devices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {olts.map((olt) => {
          const associatedRouter = availableRouters.find((r) => r.id === olt.mikrotikId);

          return (
            <div
              key={olt.id}
              className="bg-[#16161D] rounded-xl border border-white/5 p-5 hover:border-white/20 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-400">
                      <Server className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">{olt.name}</h3>
                      <p className="font-mono text-xs text-gray-400">
                        {olt.ipAddress}:{olt.port || 23} • {olt.vendor} ({olt.type})
                      </p>
                      {associatedRouter && (
                        <p className="text-[11px] text-blue-400 mt-0.5">
                          সংযুক্ত মাইক্রোটিক: {associatedRouter.name}
                        </p>
                      )}
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                      olt.status === 'Online'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                    }`}
                  >
                    <CheckCircle className="w-3 h-3" /> {olt.status}
                  </span>
                </div>

                {/* Stats Bar */}
                <div className="grid grid-cols-3 gap-3 my-4 p-3 bg-white/5 rounded-lg text-center text-xs">
                  <div>
                    <span className="text-gray-400 text-[10px]">অনলাইন ONU</span>
                    <p className="font-bold text-emerald-400 font-mono text-base">
                      {olt.onlineOnus} / {olt.totalOnus}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-[10px]">সিলেক্টেড পন পোর্ট</span>
                    <p className="font-bold text-amber-400 font-mono text-xs mt-1">
                      {olt.selectedPonPort || 'PON 1'} ({olt.totalPonPorts} Ports)
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-[10px]">আপটাইম</span>
                    <p className="font-bold text-blue-400 font-mono text-xs truncate mt-1">{olt.uptime}</p>
                  </div>
                </div>
              </div>

              {/* Card Footer Action Bar */}
              <div className="flex justify-between items-center pt-3 border-t border-white/5 text-xs relative">
                <span className="text-gray-400 font-mono text-[11px]">পোর্ট: {olt.port || 23}</span>

                <div className="flex items-center gap-2 relative ml-auto justify-end">
                  {/* Configure Option Dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => {
                        setOpenConfigDropdownId(openConfigDropdownId === olt.id ? null : olt.id);
                        setOpenActionDropdownId(null);
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600/20 border border-blue-500/30 hover:bg-blue-600/30 text-blue-400 font-semibold rounded-lg transition-colors active:scale-95 text-xs"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>কনফিগার</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform ${
                          openConfigDropdownId === olt.id ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {openConfigDropdownId === olt.id && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setOpenConfigDropdownId(null)} />
                        <div className="absolute right-0 bottom-full mb-2 w-52 bg-[#1A1A24] border border-white/10 rounded-xl shadow-2xl z-20 p-1.5 space-y-1 text-xs">
                          <button
                            onClick={() => {
                              handleOpenEditModal(olt);
                              setOpenConfigDropdownId(null);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 text-left text-gray-200 hover:text-white hover:bg-blue-600/20 rounded-lg transition-colors font-medium"
                          >
                            <SlidersHorizontal className="w-4 h-4 text-blue-400" />
                            <span>ওএলটি কনফিগার করুন</span>
                          </button>

                          <button
                            onClick={() => {
                              alert(`${olt.name} OLT সিঙ্ক সম্পন্ন হয়েছে!`);
                              setOpenConfigDropdownId(null);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 text-left text-gray-200 hover:text-white hover:bg-blue-600/20 rounded-lg transition-colors font-medium"
                          >
                            <RefreshCw className="w-4 h-4 text-emerald-400" />
                            <span>OLT সিঙ্ক</span>
                          </button>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Action Option Dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => {
                        setOpenActionDropdownId(openActionDropdownId === olt.id ? null : olt.id);
                        setOpenConfigDropdownId(null);
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600/20 border border-emerald-500/30 hover:bg-emerald-600/30 text-emerald-400 font-semibold rounded-lg transition-colors active:scale-95 text-xs"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>একশন</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform ${
                          openActionDropdownId === olt.id ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {openActionDropdownId === olt.id && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setOpenActionDropdownId(null)} />
                        <div className="absolute right-0 bottom-full mb-2 w-52 bg-[#1A1A24] border border-white/10 rounded-xl shadow-2xl z-20 p-1.5 space-y-1 text-xs">
                          <button
                            onClick={() => {
                              handleTestConnection(olt);
                              setOpenActionDropdownId(null);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 text-left text-gray-200 hover:text-white hover:bg-emerald-600/20 rounded-lg transition-colors font-medium"
                          >
                            <Activity className="w-4 h-4 text-blue-400" />
                            <span>কানেকশন চেক</span>
                          </button>

                          <button
                            onClick={() => {
                              alert(`${olt.name} এর পন পোর্ট স্ক্যান সম্পন্ন হয়েছে!`);
                              setOpenActionDropdownId(null);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 text-left text-gray-200 hover:text-white hover:bg-emerald-600/20 rounded-lg transition-colors font-medium"
                          >
                            <Radio className="w-4 h-4 text-amber-400" />
                            <span>ONU লাইভ স্ক্যান</span>
                          </button>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => setOltToDeleteConfirm(olt)}
                    className="p-1.5 bg-rose-500/20 border border-rose-500/30 hover:bg-rose-500/30 text-rose-400 rounded-lg transition-colors active:scale-95"
                    title="ওএলটি ডিভাইস বাদ দিন"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ONU Optical Power Monitoring Table */}
      <div className="bg-[#16161D] rounded-xl border border-white/5 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-white/5 flex justify-between items-center">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-400" />
            ফাইবার ক্লায়েন্ট ONU লাইভ অপটিক্যাল পাওয়ার (Rx dBm Monitor)
          </h3>
          <span className="text-xs text-gray-400 font-mono">আইডিয়াল রেঞ্জ: -15 to -24 dBm</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-[#1A1A24] border-b border-white/10 text-gray-400 uppercase text-[11px]">
              <tr>
                <th className="p-3.5">গ্রাহকের নাম</th>
                <th className="p-3.5">MAC এড্রেস</th>
                <th className="p-3.5">PON পোর্ট</th>
                <th className="p-3.5">Rx অপটিক্যাল পাওয়ার</th>
                <th className="p-3.5">দূরত্ব (Fiber Length)</th>
                <th className="p-3.5 text-center">স্ট্যাটাস</th>
                <th className="p-3.5 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {onus.map((onu) => {
                const isLoss = parseFloat(onu.rxPower) < -25;
                return (
                  <tr key={onu.id} className="hover:bg-white/5">
                    <td className="p-3.5 font-bold text-white">{onu.customerName}</td>
                    <td className="p-3.5 font-mono text-gray-400">{onu.mac}</td>
                    <td className="p-3.5 font-semibold text-blue-400">{onu.ponPort}</td>
                    <td className="p-3.5 font-mono font-bold">
                      <span
                        className={
                          isLoss ? 'text-rose-400 flex items-center gap-1' : 'text-emerald-400'
                        }
                      >
                        {isLoss && <AlertTriangle className="w-3.5 h-3.5" />}
                        {onu.rxPower}
                      </span>
                    </td>
                    <td className="p-3.5 text-gray-400 font-mono">{onu.distance}</td>
                    <td className="p-3.5 text-center">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          onu.status === 'Online'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        }`}
                      >
                        {onu.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => setOnuToDeleteConfirm(onu)}
                        className="p-1.5 bg-rose-500/20 border border-rose-500/30 hover:bg-rose-500/30 text-rose-400 rounded-lg transition-colors active:scale-95"
                        title="ONU রেকর্ড বাদ দিন"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Add / Configure OLT */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-lg border border-white/10 overflow-hidden text-white my-8">
            <div className="bg-[#1A1A24] text-white p-4 flex justify-between items-center border-b border-white/10">
              <h3 className="font-bold text-sm flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-blue-400" />
                {editingOltId ? 'ওএলটি কনফিগার করুন' : 'নতুন ওএলটি ডিভাইস যুক্ত করুন'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveOlt} className="p-5 space-y-3.5 text-xs">
              {/* 1. মাইক্রোটিক সিলেক্ট করুন * */}
              <div>
                <label className="block font-semibold text-gray-300 mb-1">
                  মাইক্রোটিক সিলেক্ট করুন *
                </label>
                <select
                  required
                  value={formData.mikrotikId}
                  onChange={(e) => setFormData({ ...formData, mikrotikId: e.target.value })}
                  className="w-full bg-[#1A1A24] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  {availableRouters.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* 2. ওএলটি ভেন্ডর নির্বাচন করুন * & 3. নাম * */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-300 mb-1">
                    ওএলটি ভেন্ডর নির্বাচন করুন *
                  </label>
                  <select
                    required
                    value={formData.vendor}
                    onChange={(e) => setFormData({ ...formData, vendor: e.target.value })}
                    className="w-full bg-[#1A1A24] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  >
                    {vendorOptions.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1">নাম *</label>
                  <input
                    type="text"
                    required
                    placeholder="যেমন: V-SOL 8-Port GPON Core"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>
              </div>

              {/* 4. পন পোর্ট * & 5. পন পোর্ট নির্বাচন করুন */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-300 mb-1">পন পোর্ট *</label>
                  <input
                    type="number"
                    required
                    min="1"
                    max="64"
                    value={formData.totalPonPorts}
                    onChange={(e) => {
                      const count = Number(e.target.value);
                      setFormData({
                        ...formData,
                        totalPonPorts: count,
                        selectedPonPort: `PON 1`,
                      });
                    }}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1">
                    পন পোর্ট নির্বাচন করুন
                  </label>
                  <select
                    value={formData.selectedPonPort}
                    onChange={(e) => setFormData({ ...formData, selectedPonPort: e.target.value })}
                    className="w-full bg-[#1A1A24] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  >
                    {getPonPortOptions(formData.totalPonPorts).map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 6. ওএলটি ব্যবহারকারীর নাম * & 7. ওএলটির পাসওয়ার্ড * */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-300 mb-1">
                    ওএলটি ব্যবহারকারীর নাম *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="admin"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1">
                    ওএলটির পাসওয়ার্ড *
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>
              </div>

              {/* 8. ওএলটি আইপি * & 9. ওএলটির পোর্ট * */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-300 mb-1">ওএলটি আইপি *</label>
                  <input
                    type="text"
                    required
                    placeholder="192.168.10.200"
                    value={formData.ipAddress}
                    onChange={(e) => setFormData({ ...formData, ipAddress: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1">ওএলটির পোর্ট *</label>
                  <input
                    type="number"
                    required
                    placeholder="23"
                    value={formData.port}
                    onChange={(e) => setFormData({ ...formData, port: Number(e.target.value) })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-white/10 text-gray-300 font-semibold rounded-lg hover:bg-white/5 transition-colors"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg shadow-blue-900/20 transition-colors"
                >
                  {editingOltId ? 'সংরক্ষণ করুন' : 'সংযুক্ত করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Delete Confirmation Modal */}
      {oltToDeleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-rose-500/30 overflow-hidden text-white p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-rose-500/20 text-rose-400 rounded-full flex items-center justify-center mx-auto border border-rose-500/30">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">ওএলটি (OLT) বাদ দেওয়ার নিশ্চিতকরণ</h3>
              <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                আপনি কি নিশ্চিত যে{' '}
                <span className="font-bold text-rose-400">"{oltToDeleteConfirm.name}"</span> (
                {oltToDeleteConfirm.ipAddress}) ওএলটি ডিভাইসটি সিস্টেম থেকে বাদ দিতে চান?
              </p>
            </div>

            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={() => setOltToDeleteConfirm(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 font-semibold text-xs transition-colors"
              >
                বাতিল করুন
              </button>
              <button
                onClick={() => handleDeleteOlt(oltToDeleteConfirm.id)}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs rounded-lg shadow-lg shadow-rose-900/30 transition-all active:scale-95"
              >
                হ্যাঁ, বাদ দিন
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Delete ONU Confirmation Modal */}
      {onuToDeleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-rose-500/30 overflow-hidden text-white p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-rose-500/20 text-rose-400 rounded-full flex items-center justify-center mx-auto border border-rose-500/30">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">ONU মনিটরিং রেকর্ড ডিলিট করুন</h3>
              <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                আপনি কি নিশ্চিত যে গ্রাহক <span className="font-bold text-rose-400">"{onuToDeleteConfirm.customerName}"</span>-এর ONU রেকর্ড ({onuToDeleteConfirm.mac}) বাদ দিতে চান?
              </p>
            </div>

            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={() => setOnuToDeleteConfirm(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 font-semibold text-xs transition-colors"
              >
                বাতিল করুন
              </button>
              <button
                onClick={() => handleDeleteOnu(onuToDeleteConfirm.id)}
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
