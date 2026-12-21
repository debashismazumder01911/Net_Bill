import React, { useState, useEffect } from 'react';
import { UserCheck, Plus, Phone, Mail, Shield, CheckCircle, Search, X, Trash2 } from 'lucide-react';
import { loadFromStorage, saveToStorage } from '../utils/storage';

interface StaffMember {
  id: string;
  name: string;
  role: 'Admin' | 'Network Engineer' | 'Line Technician' | 'Collector';
  phone: string;
  email: string;
  zone: string;
  status: 'Active' | 'On Leave';
  joiningDate: string;
}

const defaultStaffList: StaffMember[] = [
  {
    id: 'staff-1',
    name: 'ইঞ্জিনিয়ার সজীব খান',
    role: 'Network Engineer',
    phone: '01711223344',
    email: 'sajeeb@isp.com',
    zone: 'উত্তরা সেকশন ৭',
    status: 'Active',
    joiningDate: '2023-01-15',
  },
  {
    id: 'staff-2',
    name: 'আরিফ হোসেন',
    role: 'Line Technician',
    phone: '01822334455',
    email: 'arif@isp.com',
    zone: 'ধানমন্ডি রোড ২৭',
    status: 'Active',
    joiningDate: '2023-06-10',
  },
  {
    id: 'staff-3',
    name: 'কামরুল হাসান',
    role: 'Collector',
    phone: '01933445566',
    email: 'kamrul@isp.com',
    zone: 'মিরপুর ১০',
    status: 'Active',
    joiningDate: '2024-02-01',
  },
  {
    id: 'staff-4',
    name: 'তানভীর আহমেদ',
    role: 'Line Technician',
    phone: '01644556677',
    email: 'tanvir@isp.com',
    zone: 'গুলশান ২',
    status: 'On Leave',
    joiningDate: '2023-11-20',
  },
];

export const StaffManagement: React.FC = () => {
  const [staffList, setStaffList] = useState<StaffMember[]>(() =>
    loadFromStorage('snet_isp_staff', defaultStaffList)
  );

  useEffect(() => {
    saveToStorage('snet_isp_staff', staffList);
  }, [staffList]);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [staffToDeleteConfirm, setStaffToDeleteConfirm] = useState<StaffMember | null>(null);
  const [search, setSearch] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    role: 'Line Technician' as StaffMember['role'],
    phone: '',
    email: '',
    zone: '',
  });

  const handleDeleteStaff = (id: string) => {
    setStaffList((prev) => prev.filter((s) => s.id !== id));
    setStaffToDeleteConfirm(null);
  };

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    const newStaff: StaffMember = {
      id: `staff-${Date.now()}`,
      name: formData.name,
      role: formData.role,
      phone: formData.phone,
      email: formData.email || `${formData.name.toLowerCase().replace(/\s+/g, '')}@isp.com`,
      zone: formData.zone || 'সকল এরিয়া',
      status: 'Active',
      joiningDate: new Date().toISOString().split('T')[0],
    };
    setStaffList([...staffList, newStaff]);
    setIsAddOpen(false);
    setFormData({ name: '', role: 'Line Technician', phone: '', email: '', zone: '' });
  };

  const filteredStaff = staffList.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.role.toLowerCase().includes(search.toLowerCase()) ||
      s.phone.includes(search)
  );

  return (
    <div className="space-y-6 text-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#16161D] p-5 rounded-xl border border-white/5 shadow-sm">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2 text-white">
            <UserCheck className="w-6 h-6 text-blue-400" />
            স্টাফ ও টেকনিশিয়ান ডিরেক্টরি
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            আইএসপি নেটওয়ার্ক ইঞ্জিনিয়ার, ফিল্ড লাইন টেকনিশিয়ান ও বিল কালেক্টিং টিম
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg shadow-lg shadow-blue-900/20 transition-all"
        >
          <Plus className="w-4 h-4" /> নতুন স্টাফ যুক্ত করুন
        </button>
      </div>

      {/* Filter bar */}
      <div className="bg-[#16161D] p-4 rounded-xl border border-white/5 flex items-center justify-between">
        <div className="relative w-full max-w-xs">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="স্টাফের নাম বা রোল দিয়ে খুঁজুন..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>
        <div className="text-xs text-gray-400 font-medium">
          মোট স্টাফ: <span className="text-white font-bold">{staffList.length}</span> জন
        </div>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredStaff.map((staff) => (
          <div
            key={staff.id}
            className="bg-[#16161D] rounded-xl border border-white/5 p-5 hover:border-white/20 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="px-2.5 py-1 bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-md font-semibold text-[11px]">
                  {staff.role}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    staff.status === 'Active'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  }`}
                >
                  {staff.status === 'Active' ? 'কর্মরত' : 'ছুটিতে আছেন'}
                </span>
              </div>

              <h3 className="font-bold text-white text-base mb-1">{staff.name}</h3>

              <div className="mt-4 space-y-2 text-xs text-gray-300">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-blue-400" />
                  <span className="font-mono">{staff.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-blue-400" />
                  <span className="font-mono text-gray-400">{staff.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-blue-400" />
                  <span>জোন: {staff.zone}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[11px] text-gray-400">
              <span>যোগদান: {staff.joiningDate}</span>
              <button
                onClick={() => setStaffToDeleteConfirm(staff)}
                className="p-1.5 bg-rose-500/20 border border-rose-500/30 hover:bg-rose-500/30 text-rose-400 rounded-lg transition-colors active:scale-95"
                title="স্টাফ ডিলিট করুন"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Add Staff */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-white/10 overflow-hidden text-white">
            <div className="bg-[#1A1A24] text-white p-4 flex justify-between items-center border-b border-white/10">
              <h3 className="font-bold text-sm">নতুন স্টাফ এন্ট্রি করুন</h3>
              <button onClick={() => setIsAddOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddStaff} className="p-5 space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-gray-300 mb-1">স্টাফের নাম *</label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: ইঞ্জিনিয়ার রাজিব"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">পদবী / পদসংখ্যা (Role)</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                  className="w-full bg-[#1A1A24] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  <option value="Line Technician">Line Technician (লাইন টেকনিশিয়ান)</option>
                  <option value="Network Engineer">Network Engineer (নেটওয়ার্ক ইঞ্জিনিয়ার)</option>
                  <option value="Collector">Collector (বিল কালেকটর)</option>
                  <option value="Admin">Admin System Operator</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">ফোন নম্বর *</label>
                <input
                  type="text"
                  required
                  placeholder="01711000000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs font-mono text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">দায়িত্বপ্রাপ্ত এরিয়া/জোন</label>
                <input
                  type="text"
                  placeholder="যেমন: উত্তরা সেকশন ৭"
                  value={formData.zone}
                  onChange={(e) => setFormData({ ...formData, zone: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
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
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Delete Staff Confirmation */}
      {staffToDeleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#16161D] rounded-xl shadow-2xl w-full max-w-md border border-rose-500/30 overflow-hidden text-white p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-rose-500/20 text-rose-400 rounded-full flex items-center justify-center mx-auto border border-rose-500/30">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">স্টাফ ডিরেক্টরি থেকে বাদ দিন</h3>
              <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                আপনি কি নিশ্চিত যে <span className="font-bold text-rose-400">"{staffToDeleteConfirm.name}"</span> ({staffToDeleteConfirm.role})-কে ডিরেক্টরি থেকে বাদ দিতে চান?
              </p>
            </div>

            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={() => setStaffToDeleteConfirm(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 font-semibold text-xs transition-colors"
              >
                বাতিল করুন
              </button>
              <button
                onClick={() => handleDeleteStaff(staffToDeleteConfirm.id)}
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
