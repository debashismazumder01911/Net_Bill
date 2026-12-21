import React, { useState } from 'react';
import { Customer, MikrotikRouter, InternetPackage } from '../types';
import {
  Users,
  Search,
  Plus,
  Filter,
  CheckCircle,
  XCircle,
  PauseCircle,
  Send,
  CreditCard,
  Edit2,
  Trash2,
  Wifi,
  Power,
  Zap,
  Globe,
  MapPin,
  X
} from 'lucide-react';

interface Props {
  customers: Customer[];
  routers: MikrotikRouter[];
  packages: InternetPackage[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onAddCustomer: (c: Omit<Customer, 'id' | 'customerCode'>) => void;
  onEditCustomer: (c: Customer) => void;
  onDeleteCustomer: (id: string) => void;
  onToggleCustomerStatus: (id: string) => void;
  onQuickCollect: (customer: Customer) => void;
  onSendSms: (phone: string, name: string, msg: string) => void;
}

export const CustomerManagement: React.FC<Props> = ({
  customers,
  routers,
  packages,
  searchQuery,
  setSearchQuery,
  onAddCustomer,
  onEditCustomer,
  onDeleteCustomer,
  onToggleCustomerStatus,
  onQuickCollect,
  onSendSms,
}) => {
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedZone, setSelectedZone] = useState<string>('All');
  const [selectedRouter, setSelectedRouter] = useState<string>('All');

  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  // Quick SMS Modal State
  const [smsCustomer, setSmsCustomer] = useState<Customer | null>(null);
  const [smsText, setSmsText] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    zone: 'উত্তরা জোন',
    routerId: routers[0]?.id || '',
    connectionType: 'PPPoE' as 'PPPoE' | 'Static IP' | 'DHCP',
    username: '',
    ipAddress: '',
    macAddress: '',
    packageId: packages[0]?.id || '',
    billingDay: 1,
    status: 'Active' as 'Active' | 'Disconnected' | 'Suspended',
  });

  // Extract unique zones
  const zones = Array.from(new Set(customers.map((c) => c.zone)));

  // Filtered customers
  const filteredCustomers = customers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.customerCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery) ||
      c.username.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = selectedStatus === 'All' || c.status === selectedStatus;
    const matchesZone = selectedZone === 'All' || c.zone === selectedZone;
    const matchesRouter = selectedRouter === 'All' || c.routerId === selectedRouter;

    return matchesSearch && matchesStatus && matchesZone && matchesRouter;
  });

  const handleOpenAdd = () => {
    setEditingCustomer(null);
    setFormData({
      name: '',
      phone: '017',
      address: '',
      zone: 'উত্তরা জোন',
      routerId: routers[0]?.id || '',
      connectionType: 'PPPoE',
      username: '',
      ipAddress: '',
      macAddress: '',
      packageId: packages[0]?.id || '',
      billingDay: 1,
      status: 'Active',
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (c: Customer) => {
    setEditingCustomer(c);
    setFormData({
      name: c.name,
      phone: c.phone,
      address: c.address,
      zone: c.zone,
      routerId: c.routerId,
      connectionType: c.connectionType,
      username: c.username,
      ipAddress: c.ipAddress || '',
      macAddress: c.macAddress || '',
      packageId: c.packageId,
      billingDay: c.billingDay,
      status: c.status,
    });
    setIsAddModalOpen(true);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const pkg = packages.find((p) => p.id === formData.packageId) || packages[0];

    if (editingCustomer) {
      onEditCustomer({
        ...editingCustomer,
        ...formData,
        packageName: pkg.name,
        monthlyFee: pkg.price,
      });
    } else {
      onAddCustomer({
        ...formData,
        packageName: pkg.name,
        monthlyFee: pkg.price,
        dueAmount: 0,
        joinedDate: new Date().toISOString().split('T')[0],
      });
    }
    setIsAddModalOpen(false);
  };

  const handleSendQuickSms = () => {
    if (!smsCustomer || !smsText) return;
    onSendSms(smsCustomer.phone, smsCustomer.name, smsText);
    setSmsCustomer(null);
    setSmsText('');
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Filters Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#16161D] p-5 rounded-xl border border-white/5 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-blue-400" />
            গ্রাহক তালিকা ও কন্ট্রোল
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            মোট {customers.length} জন গ্রাহকের ডাটাবেজ ও মাইক্রোটিক কানেক্টিভিটি
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg shadow-lg shadow-blue-900/20 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" /> নতুন গ্রাহক রেজিস্ট্রেশন
        </button>
      </div>

      {/* Filter Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="নাম, ফোন, ইউজার দিয়ে খুঁজুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>

        {/* Status Filter */}
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="bg-[#16161D] border border-white/10 rounded-lg px-3 py-2 text-xs text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 font-medium"
        >
          <option value="All">সকল স্ট্যাটাস (All Status)</option>
          <option value="Active">সচল (Active)</option>
          <option value="Disconnected">বিচ্ছিন্ন (Disconnected)</option>
          <option value="Suspended">স্থগিত (Suspended)</option>
        </select>

        {/* Zone Filter */}
        <select
          value={selectedZone}
          onChange={(e) => setSelectedZone(e.target.value)}
          className="bg-[#16161D] border border-white/10 rounded-lg px-3 py-2 text-xs text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 font-medium"
        >
          <option value="All">সকল জোন (All Zones)</option>
          {zones.map((z) => (
            <option key={z} value={z}>{z}</option>
          ))}
        </select>

        {/* Router Filter */}
        <select
          value={selectedRouter}
          onChange={(e) => setSelectedRouter(e.target.value)}
          className="bg-[#16161D] border border-white/10 rounded-lg px-3 py-2 text-xs text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 font-medium"
        >
          <option value="All">সকল মাইক্রোটিক রাউটার</option>
          {routers.map((r) => (
            <option key={r.id} value={r.id}>{r.name}</option>
          ))}
        </select>
      </div>

      {/* Customers Table */}
      <div className="bg-[#16161D] rounded-xl border border-white/5 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-[#1A1A24] border-b border-white/10 text-gray-400 font-semibold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">গ্রাহক তথ্য</th>
                <th className="py-3.5 px-4">কানেকশন ও ইউজার</th>
                <th className="py-3.5 px-4">প্যাকেজ ও বিল</th>
                <th className="py-3.5 px-4">জোন ও রাউটার</th>
                <th className="py-3.5 px-4">স্ট্যাটাস</th>
                <th className="py-3.5 px-4 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-medium">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-gray-500">
                    কোনো গ্রাহক পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((cust) => {
                  const router = routers.find((r) => r.id === cust.routerId);
                  return (
                    <tr key={cust.id} className="hover:bg-white/5 transition-colors">
                      {/* Customer Info */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-400 font-bold flex items-center justify-center text-sm">
                            {cust.name.charAt(0)}
                          </div>
                          <div>
                            <span className="font-bold text-white block text-sm">{cust.name}</span>
                            <span className="font-mono text-gray-400 text-[11px] block">
                              {cust.customerCode} • {cust.phone}
                            </span>
                            <span className="text-[10px] text-gray-500 truncate max-w-xs block">
                              {cust.address}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Connection info */}
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-gray-300 font-bold text-[10px] rounded mr-2">
                          {cust.connectionType}
                        </span>
                        <span className="font-mono font-bold text-blue-400">{cust.username}</span>
                        {cust.ipAddress && (
                          <span className="block font-mono text-[11px] text-gray-400 mt-0.5">
                            IP: {cust.ipAddress}
                          </span>
                        )}
                      </td>

                      {/* Package & Fee */}
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-white">{cust.packageName}</p>
                        <p className="font-mono text-blue-400 font-bold text-xs mt-0.5">
                          {cust.monthlyFee} ৳ / মাস
                        </p>
                        {cust.dueAmount > 0 ? (
                          <span className="inline-block mt-1 px-2 py-0.5 bg-rose-500/20 text-rose-400 border border-rose-500/30 text-[10px] font-bold rounded-full">
                            বকেয়া: {cust.dueAmount} ৳
                          </span>
                        ) : (
                          <span className="inline-block mt-1 px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold rounded-full">
                            পরিশোধিত
                          </span>
                        )}
                      </td>

                      {/* Zone & Router */}
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-gray-300 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-gray-400" /> {cust.zone}
                        </p>
                        <p className="text-[11px] text-gray-400 mt-0.5 flex items-center gap-1">
                          <Wifi className="w-3 h-3 text-blue-400" /> {router?.name.split(' ')[0] || 'Unknown Router'}
                        </p>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            cust.status === 'Active'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : cust.status === 'Disconnected'
                              ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                              : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          }`}
                        >
                          {cust.status === 'Active' ? (
                            <>
                              <CheckCircle className="w-3 h-3" /> সচল
                            </>
                          ) : cust.status === 'Disconnected' ? (
                            <>
                              <XCircle className="w-3 h-3" /> বিচ্ছিন্ন
                            </>
                          ) : (
                            <>
                              <PauseCircle className="w-3 h-3" /> স্থগিত
                            </>
                          )}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Disconnect/Reconnect MikroTik Button */}
                          <button
                            onClick={() => onToggleCustomerStatus(cust.id)}
                            className={`p-1.5 rounded-lg border transition-all ${
                              cust.status === 'Active'
                                ? 'bg-rose-500/20 border-rose-500/30 text-rose-400 hover:bg-rose-500/30'
                                : 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/30'
                            }`}
                            title={cust.status === 'Active' ? 'মাইক্রোটিকে সংযোগ ডিসকানেক্ট করুন' : 'মাইক্রোটিকে সংযোগ রিকানেক্ট করুন'}
                          >
                            <Power className="w-4 h-4" />
                          </button>

                          {/* Quick Bill Collect */}
                          <button
                            onClick={() => onQuickCollect(cust)}
                            className="p-1.5 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/30 rounded-lg transition-colors"
                            title="বিল গ্রহণ করুন"
                          >
                            <CreditCard className="w-4 h-4" />
                          </button>

                          {/* Send Quick SMS */}
                          <button
                            onClick={() => {
                              setSmsCustomer(cust);
                              setSmsText(`প্রিয় ${cust.name}, আপনার ইন্টারনেট সংযোগ সচল রয়েছে। বিল বা সহায়তার জন্য কল করুন: 01700-123456।`);
                            }}
                            className="p-1.5 bg-blue-600/20 border border-blue-500/30 text-blue-400 hover:bg-blue-600/30 rounded-lg transition-colors"
                            title="এসএমএস পাঠান"
                          >
                            <Send className="w-4 h-4" />
                          </button>

                          {/* Edit */}
                          <button
                            onClick={() => handleOpenEdit(cust)}
                            className="p-1.5 bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 rounded-lg transition-colors"
                            title="সম্পাদনা করুন"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => onDeleteCustomer(cust.id)}
                            className="p-1.5 bg-white/5 border border-white/10 text-rose-400 hover:bg-rose-500/20 hover:border-rose-500/30 rounded-lg transition-colors"
                            title="মুছে ফেলুন"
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

      {/* Modal: Add/Edit Customer */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-2xl border border-white/10 overflow-hidden my-8 text-white">
            <div className="bg-[#1A1A24] text-white p-5 flex justify-between items-center border-b border-white/10">
              <h3 className="font-bold text-lg">
                {editingCustomer ? 'গ্রাহকের তথ্য আপডেট করুন' : 'নতুন গ্রাহক যোগ করুন'}
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-gray-300 mb-1">পূর্ণ নাম *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="যেমন: মোঃ রফিকুল ইসলাম"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1">মোবাইল নম্বর *</label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="01711000000"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500/50 font-mono"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-gray-300 mb-1">ঠিকানা *</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="বাসা/ফ্ল্যাট নং, রোড নং, এলাকা"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1">জোন / সাব-এরিয়া</label>
                  <input
                    type="text"
                    value={formData.zone}
                    onChange={(e) => setFormData({ ...formData, zone: e.target.value })}
                    placeholder="উত্তরা জোন"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1">মাইক্রোটিক রাউটার নির্বাচন</label>
                  <select
                    value={formData.routerId}
                    onChange={(e) => setFormData({ ...formData, routerId: e.target.value })}
                    className="w-full bg-[#1A1A24] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500/50"
                  >
                    {routers.map((r) => (
                      <option key={r.id} value={r.id}>{r.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1">কানেকশন টাইপ</label>
                  <select
                    value={formData.connectionType}
                    onChange={(e) => setFormData({ ...formData, connectionType: e.target.value as any })}
                    className="w-full bg-[#1A1A24] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500/50"
                  >
                    <option value="PPPoE">PPPoE (পিপিওই)</option>
                    <option value="Static IP">Static IP (স্ট্যাটিক আইপি)</option>
                    <option value="DHCP">DHCP Server</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1">ইউজারনেম / আইপি</label>
                  <input
                    type="text"
                    required
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    placeholder="যেমন: rafiq_ut7"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500/50 font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1">ইন্টারনেট প্যাকেজ</label>
                  <select
                    value={formData.packageId}
                    onChange={(e) => setFormData({ ...formData, packageId: e.target.value })}
                    className="w-full bg-[#1A1A24] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500/50"
                  >
                    {packages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} - {p.price} ৳
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1">বিলিং তারিখ (মাসিক)</label>
                  <select
                    value={formData.billingDay}
                    onChange={(e) => setFormData({ ...formData, billingDay: Number(e.target.value) })}
                    className="w-full bg-[#1A1A24] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:ring-2 focus:ring-blue-500/50"
                  >
                    <option value={1}>১ তারিখ (1st of month)</option>
                    <option value={5}>৫ তারিখ (5th of month)</option>
                    <option value={10}>১০ তারিখ (10th of month)</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-white/10 text-gray-300 font-semibold rounded-lg hover:bg-white/5"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg shadow-blue-900/20"
                >
                  {editingCustomer ? 'আপডেট সংরক্ষণ করুন' : 'সেভ করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Quick SMS */}
      {smsCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-white/10 overflow-hidden text-white">
            <div className="bg-[#1A1A24] text-white p-4 flex justify-between items-center border-b border-white/10">
              <h3 className="font-bold text-sm">তাৎক্ষণিক এসএমএস পাঠান</h3>
              <button
                onClick={() => setSmsCustomer(null)}
                className="p-1 text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <div className="p-3 bg-white/5 border border-white/5 rounded-lg">
                <p className="font-bold text-white">{smsCustomer.name}</p>
                <p className="font-mono text-gray-400">{smsCustomer.phone}</p>
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">মেসেজ কনটেন্ট (এসএমএস)</label>
                <textarea
                  rows={4}
                  value={smsText}
                  onChange={(e) => setSmsText(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs text-white focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSmsCustomer(null)}
                  className="px-3 py-1.5 border border-white/10 text-gray-300 rounded-lg font-semibold hover:bg-white/5"
                >
                  বাতিল
                </button>
                <button
                  type="button"
                  onClick={handleSendQuickSms}
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg shadow-sm flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" /> এসএমএস সেন্ড করুন
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
