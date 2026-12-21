import React, { useState } from 'react';
import { InternetPackage } from '../types';
import { Package, Plus, Zap, Cpu, Edit2, Trash2, CheckCircle, X } from 'lucide-react';

interface Props {
  packages: InternetPackage[];
  onAddPackage: (pkg: Omit<InternetPackage, 'id' | 'activeUsersCount'>) => void;
  onDeletePackage?: (id: string) => void;
}

export const PackagesManagement: React.FC<Props> = ({ packages, onAddPackage, onDeletePackage }) => {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [packageToDeleteConfirm, setPackageToDeleteConfirm] = useState<InternetPackage | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    bandwidth: '20 Mbps',
    price: 800,
    mikrotikProfile: '20M_Profile',
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddPackage(formData);
    setIsAddOpen(false);
    setFormData({
      name: '',
      bandwidth: '20 Mbps',
      price: 800,
      mikrotikProfile: '20M_Profile',
      description: '',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-[#16161D] p-5 rounded-xl border border-white/5 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Package className="w-6 h-6 text-blue-400" />
            ইন্টারনেট প্যাকেজ ও রেট কার্ড
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            ব্যান্ডউইথ স্পিড লিমিট, মাইক্রোটিক প্রোফাইল ও মূল্য তালিকা
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg shadow-lg shadow-blue-900/20 transition-all"
        >
          <Plus className="w-4 h-4" /> নতুন প্যাকেজ যোগ করুন
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {packages.map((p) => (
          <div
            key={p.id}
            className="bg-[#16161D] rounded-xl border border-white/5 p-6 shadow-sm hover:border-white/20 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="px-3 py-1 bg-blue-600/20 text-blue-400 font-mono font-bold text-xs rounded-full border border-blue-500/30">
                  {p.bandwidth}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 font-medium">
                    {p.activeUsersCount} জন ইউজার
                  </span>
                  <button
                    onClick={() => setPackageToDeleteConfirm(p)}
                    className="p-1.5 bg-rose-500/20 border border-rose-500/30 hover:bg-rose-500/30 text-rose-400 rounded-lg transition-colors active:scale-95 ml-1"
                    title="প্যাকেজ ডিলিট করুন"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <h3 className="font-bold text-white text-lg">{p.name}</h3>
              <p className="text-xs text-gray-400 mt-1">{p.description}</p>

              <div className="mt-4 pt-4 border-t border-white/5 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400">মাসিক চার্জ:</span>
                  <span className="font-bold font-mono text-blue-400 text-base">{p.price} ৳</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span className="text-gray-400">মাইক্রোটিক প্রোফাইল:</span>
                  <span className="font-semibold text-gray-200">{p.mikrotikProfile}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-white/10 overflow-hidden text-white">
            <div className="bg-[#1A1A24] text-white p-4 flex justify-between items-center border-b border-white/10">
              <h3 className="font-bold text-sm">নতুন প্যাকেজ যোগ করুন</h3>
              <button onClick={() => setIsAddOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-gray-300 mb-1">প্যাকেজের নাম *</label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: স্মার্ট স্পিড ২০ এমবিপিএস"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-300 mb-1">স্পিড / ব্যান্ডউইথ</label>
                  <input
                    type="text"
                    required
                    placeholder="20 Mbps"
                    value={formData.bandwidth}
                    onChange={(e) => setFormData({ ...formData, bandwidth: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs font-mono text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-300 mb-1">মাসিক প্রাইস (৳)</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">মাইক্রোটিক প্রোফাইল নাম</label>
                <input
                  type="text"
                  required
                  value={formData.mikrotikProfile}
                  onChange={(e) => setFormData({ ...formData, mikrotikProfile: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">বিবরণ (Description)</label>
                <textarea
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 border border-white/10 text-gray-300 font-semibold rounded-lg hover:bg-white/5"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg shadow-blue-900/20"
                >
                  সেভ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Delete Package Confirmation */}
      {packageToDeleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-rose-500/30 overflow-hidden text-white p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-rose-500/20 text-rose-400 rounded-full flex items-center justify-center mx-auto border border-rose-500/30">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">ইন্টারনেট প্যাকেজ মুছে ফেলুন</h3>
              <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                আপনি কি নিশ্চিত যে <span className="font-bold text-rose-400">"{packageToDeleteConfirm.name}"</span> ({packageToDeleteConfirm.bandwidth}) প্যাকেজটি রেট কার্ড থেকে বাদ দিতে চান?
              </p>
            </div>

            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={() => setPackageToDeleteConfirm(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 font-semibold text-xs transition-colors"
              >
                বাতিল করুন
              </button>
              <button
                onClick={() => {
                  if (onDeletePackage) {
                    onDeletePackage(packageToDeleteConfirm.id);
                  }
                  setPackageToDeleteConfirm(null);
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
