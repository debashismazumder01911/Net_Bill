import React from 'react';
import {
  LayoutDashboard,
  MapPin,
  Cpu,
  Network,
  Activity,
  Users,
  BarChart3,
  UserCheck,
  CreditCard,
  Package,
  MessageSquare,
  History,
  Send,
  Settings,
} from 'lucide-react';

export type TabType =
  | 'dashboard'
  | 'area'
  | 'mikrotik'
  | 'olt'
  | 'monitoring'
  | 'customers'
  | 'reports'
  | 'staff'
  | 'billing'
  | 'packages'
  | 'messages'
  | 'activity_log'
  | 'sms'
  | 'settings';

interface Props {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  unpaidCount: number;
  openTicketsCount: number;
  mikrotikOfflineCount: number;
  onOpenPromptModal: () => void;
}

export const Sidebar: React.FC<Props> = ({
  activeTab,
  setActiveTab,
  unpaidCount,
  openTicketsCount,
  mikrotikOfflineCount,
  onOpenPromptModal,
}) => {
  const menuItems: {
    id: TabType;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
    badgeColor?: string;
  }[] = [
    {
      id: 'dashboard',
      label: 'ড্যাশবোর্ড',
      icon: LayoutDashboard,
    },
    {
      id: 'area',
      label: 'এরিয়া',
      icon: MapPin,
    },
    {
      id: 'mikrotik',
      label: 'মাইক্রোটিক',
      icon: Cpu,
      badge: mikrotikOfflineCount > 0 ? `১ অফলাইন` : undefined,
      badgeColor: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
    },
    {
      id: 'olt',
      label: 'ওএলটি কনফিগ',
      icon: Network,
    },
    {
      id: 'monitoring',
      label: 'পর্যবেক্ষণ',
      icon: Activity,
    },
    {
      id: 'customers',
      label: 'গ্রাহক তালিকা',
      icon: Users,
    },
    {
      id: 'reports',
      label: 'রিপোর্ট',
      icon: BarChart3,
    },
    {
      id: 'staff',
      label: 'স্টাফ',
      icon: UserCheck,
    },
    {
      id: 'billing',
      label: 'বিলিং মডিউল',
      icon: CreditCard,
      badge: unpaidCount > 0 ? `${unpaidCount} বকেয়া` : undefined,
      badgeColor: 'bg-rose-500/20 text-rose-400 border border-rose-500/30',
    },
    {
      id: 'packages',
      label: 'ইন্টারনেট প্যাকেজ',
      icon: Package,
    },
    {
      id: 'messages',
      label: 'মেসেজ',
      icon: MessageSquare,
      badge: openTicketsCount > 0 ? `${openTicketsCount}` : undefined,
      badgeColor: 'bg-blue-600 text-white',
    },
    {
      id: 'activity_log',
      label: 'একটিভিটি লগ',
      icon: History,
    },
    {
      id: 'sms',
      label: 'এসএমএস হিস্টোরি',
      icon: Send,
    },
    {
      id: 'settings',
      label: 'সিস্টেম সেটিংস',
      icon: Settings,
    },
  ];

  return (
    <aside className="w-72 bg-[#16161D] border-r border-white/10 text-gray-300 flex flex-col justify-between shrink-0 h-[calc(100vh-61px)]">
      {/* Navigation Links with hidden scrollbar */}
      <div className="p-3.5 space-y-1 overflow-y-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden flex-1">
        <p className="px-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">
          প্রধান নেভিগেশন মডিউল
        </p>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg font-medium text-xs transition-all duration-200 group ${
                isActive
                  ? 'bg-blue-600/15 text-blue-400 font-semibold border border-blue-500/30'
                  : 'hover:bg-white/5 text-gray-300 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-blue-400' : 'text-gray-400 group-hover:text-blue-400'
                  }`}
                />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${item.badgeColor}`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </aside>
  );
};
