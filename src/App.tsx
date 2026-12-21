/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { loadFromStorage, saveToStorage, clearAppStorage } from './utils/storage';
import { db, doc, setDoc, onSnapshot } from './lib/firebase';
import {
  Customer,
  MikrotikRouter,
  Invoice,
  SmsLog,
  SmsTemplate,
  InternetPackage,
  Ticket,
  CompanySettings,
  PaymentMethod
} from './types';
import {
  initialCompanySettings,
  initialMikrotikRouters,
  initialPackages,
  initialCustomers,
  initialInvoices,
  initialSmsTemplates,
  initialSmsLogs,
  initialTickets
} from './data/initialData';

import { Navbar } from './components/Navbar';
import { Sidebar, TabType } from './components/Sidebar';
import { DashboardOverview } from './components/DashboardOverview';
import { CustomerManagement } from './components/CustomerManagement';
import { BillingManagement } from './components/BillingManagement';
import { MikrotikManagement } from './components/MikrotikManagement';
import { SmsModule } from './components/SmsModule';
import { PackagesManagement } from './components/PackagesManagement';
import { TicketsManagement } from './components/TicketsManagement';
import { SettingsManagement } from './components/SettingsManagement';
import { AreaManagement } from './components/AreaManagement';
import { OltManagement } from './components/OltManagement';
import { MonitoringManagement } from './components/MonitoringManagement';
import { ReportsManagement } from './components/ReportsManagement';
import { StaffManagement } from './components/StaffManagement';
import { SystemUpdatesModal } from './components/SystemUpdatesModal';
import { MessagesManagement } from './components/MessagesManagement';
import { ActivityLogManagement } from './components/ActivityLogManagement';
import { PromptGeneratorModal } from './components/PromptGeneratorModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { PrintInvoiceModal } from './components/PrintInvoiceModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [isAdmin, setIsAdmin] = useState(true);
  const [adminEmail, setAdminEmail] = useState('debashis.ict@gmail.com');
  const [language, setLanguage] = useState<'bn' | 'en'>('bn');
  const [searchQuery, setSearchQuery] = useState('');

  // Main Datasets in State (Persisted in localStorage)
  const [company, setCompany] = useState<CompanySettings>(() =>
    loadFromStorage('snet_isp_company', initialCompanySettings)
  );
  const [routers, setRouters] = useState<MikrotikRouter[]>(() =>
    loadFromStorage('snet_isp_routers', initialMikrotikRouters)
  );
  const [packages, setPackages] = useState<InternetPackage[]>(() =>
    loadFromStorage('snet_isp_packages', initialPackages)
  );
  const [customers, setCustomers] = useState<Customer[]>(() =>
    loadFromStorage('snet_isp_customers', initialCustomers)
  );
  const [invoices, setInvoices] = useState<Invoice[]>(() =>
    loadFromStorage('snet_isp_invoices', initialInvoices)
  );
  const [smsTemplates, setSmsTemplates] = useState<SmsTemplate[]>(() =>
    loadFromStorage('snet_isp_sms_templates', initialSmsTemplates)
  );
  const [smsLogs, setSmsLogs] = useState<SmsLog[]>(() =>
    loadFromStorage('snet_isp_sms_logs', initialSmsLogs)
  );
  const [tickets, setTickets] = useState<Ticket[]>(() =>
    loadFromStorage('snet_isp_tickets', initialTickets)
  );

  const isRemoteUpdateRef = useRef(false);

  // 1. Initial Load & Real-Time Sync from Firebase Firestore Database
  useEffect(() => {
    let isSubscribed = true;
    const unsub = onSnapshot(
      doc(db, 'app_data', 'main_store'),
      (docSnap) => {
        if (!isSubscribed) return;
        if (docSnap.exists()) {
          const data = docSnap.data();
          isRemoteUpdateRef.current = true;
          if (data.company) { setCompany(data.company); saveToStorage('snet_isp_company', data.company); }
          if (data.routers) { setRouters(data.routers); saveToStorage('snet_isp_routers', data.routers); }
          if (data.packages) { setPackages(data.packages); saveToStorage('snet_isp_packages', data.packages); }
          if (data.customers) { setCustomers(data.customers); saveToStorage('snet_isp_customers', data.customers); }
          if (data.invoices) { setInvoices(data.invoices); saveToStorage('snet_isp_invoices', data.invoices); }
          if (data.smsTemplates) { setSmsTemplates(data.smsTemplates); saveToStorage('snet_isp_sms_templates', data.smsTemplates); }
          if (data.smsLogs) { setSmsLogs(data.smsLogs); saveToStorage('snet_isp_sms_logs', data.smsLogs); }
          if (data.tickets) { setTickets(data.tickets); saveToStorage('snet_isp_tickets', data.tickets); }
          setTimeout(() => { isRemoteUpdateRef.current = false; }, 300);
        } else {
          setDoc(doc(db, 'app_data', 'main_store'), {
            company,
            routers,
            packages,
            customers,
            invoices,
            smsTemplates,
            smsLogs,
            tickets,
            lastSynced: new Date().toISOString()
          }, { merge: true }).catch((err) => console.warn('Cloud seed note:', err));
        }
      },
      (err) => {
        console.warn('Firestore subscription note:', err);
      }
    );

    return () => {
      isSubscribed = false;
      unsub();
    };
  }, []);

  // 2. Save State Changes locally
  useEffect(() => { saveToStorage('snet_isp_company', company); }, [company]);
  useEffect(() => { saveToStorage('snet_isp_routers', routers); }, [routers]);
  useEffect(() => { saveToStorage('snet_isp_packages', packages); }, [packages]);
  useEffect(() => { saveToStorage('snet_isp_customers', customers); }, [customers]);
  useEffect(() => { saveToStorage('snet_isp_invoices', invoices); }, [invoices]);
  useEffect(() => { saveToStorage('snet_isp_sms_templates', smsTemplates); }, [smsTemplates]);
  useEffect(() => { saveToStorage('snet_isp_sms_logs', smsLogs); }, [smsLogs]);
  useEffect(() => { saveToStorage('snet_isp_tickets', tickets); }, [tickets]);

  // 3. Sync state changes to Firebase Cloud Store permanently
  useEffect(() => {
    if (isRemoteUpdateRef.current) return;
    const timer = setTimeout(() => {
      setDoc(doc(db, 'app_data', 'main_store'), {
        company,
        routers,
        packages,
        customers,
        invoices,
        smsTemplates,
        smsLogs,
        tickets,
        lastSynced: new Date().toISOString()
      }, { merge: true }).catch((err) => console.warn('Cloud sync note:', err));
    }, 500);

    return () => clearTimeout(timer);
  }, [company, routers, packages, customers, invoices, smsTemplates, smsLogs, tickets]);

  // Modals state
  const [isPromptModalOpen, setIsPromptModalOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isSystemUpdatesOpen, setIsSystemUpdatesOpen] = useState(true);
  const [printingInvoice, setPrintingInvoice] = useState<Invoice | null>(null);

  // Toast notification system
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // ---------------- Handlers for Customers ----------------
  const handleAddCustomer = (cData: Omit<Customer, 'id' | 'customerCode'>) => {
    const nextCodeNum = customers.length + 1001;
    const newCust: Customer = {
      ...cData,
      id: `cust-${Date.now()}`,
      customerCode: `SNET-${nextCodeNum}`,
    };
    setCustomers((prev) => [newCust, ...prev]);
    showToast(`নতুন গ্রাহক ${newCust.name} রেকর্ড তৈরি করা হয়েছে!`);
  };

  const handleEditCustomer = (updated: Customer) => {
    setCustomers((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    showToast(`গ্রাহক ${updated.name} তথ্য আপডেট করা হয়েছে!`);
  };

  const handleDeleteCustomer = (id: string) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    showToast('গ্রাহক রেকর্ড ডিলিট করা হয়েছে।');
  };

  // Disconnect/Reconnect MikroTik Action
  const handleToggleCustomerStatus = (id: string) => {
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const newStatus = c.status === 'Active' ? 'Disconnected' : 'Active';

          // Trigger automated SMS log
          const smsText =
            newStatus === 'Active'
              ? `প্রিয় ${c.name}, আপনার ইন্টারনেট সংযোগ সফলভাবে সচল করা হয়েছে। সার্ভিস উপভোগ করুন!`
              : `জরুরি নোটিশ: ${c.name}, আপনার ইন্টারনেট সংযোগ সাময়িকভাবে স্থগিত করা হয়েছে। হেল্পলাইন: ${company.phone}`;

          addSmsLog(c.phone, c.name, smsText, newStatus === 'Active' ? 'Custom' : 'Disconnect Warning');

          showToast(
            newStatus === 'Active'
              ? `${c.name} সংযোগ মাইক্রোটিকে সচল করা হয়েছে!`
              : `${c.name} সংযোগ মাইক্রোটিকে ডিসকানেক্ট করা হয়েছে!`
          );

          return { ...c, status: newStatus };
        }
        return c;
      })
    );
  };

  // ---------------- Handlers for Billing & Invoices ----------------
  const handleCollectPayment = (
    invoiceId: string,
    method: PaymentMethod,
    txnId: string,
    discount: number
  ) => {
    let targetInv: Invoice | null = null;

    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id === invoiceId) {
          const totalAfterDiscount = Math.max(0, inv.amount - discount);
          targetInv = {
            ...inv,
            status: 'Paid',
            paymentMethod: method,
            transactionId: txnId,
            discount: discount,
            totalAmount: totalAfterDiscount,
            paidDate: new Date().toISOString().split('T')[0],
          };
          return targetInv;
        }
        return inv;
      })
    );

    if (targetInv) {
      const inv: Invoice = targetInv;
      // Update Customer Due
      setCustomers((prev) =>
        prev.map((c) => {
          if (c.id === inv.customerId) {
            return {
              ...c,
              dueAmount: Math.max(0, c.dueAmount - inv.totalAmount),
              lastPaymentDate: new Date().toISOString().split('T')[0],
              status: 'Active',
            };
          }
          return c;
        })
      );

      // Trigger Instant Payment Confirmation SMS
      const smsMsg = `ধন্যবাদ ${inv.customerName}! আপনার ${inv.billingMonth} মাসের বিল ${inv.totalAmount}৳ সফলভাবে গৃহিত হয়েছে। TrxID: ${txnId} (${method})।`;
      addSmsLog(inv.customerPhone, inv.customerName, smsMsg, 'Payment Confirmation');

      showToast(`ইনভয়েস #${inv.invoiceNumber} সফলভাবে পেমেন্ট করা হয়েছে এবং এসএমএস পাঠানো হয়েছে!`);
    }
  };

  const handleGenerateMonthlyInvoices = (monthName: string) => {
    const activeCusts = customers.filter((c) => c.status === 'Active');
    const newInvoices: Invoice[] = activeCusts.map((c, idx) => ({
      id: `inv-${Date.now()}-${idx}`,
      invoiceNumber: `INV-${Date.now().toString().slice(-6)}-${idx + 1}`,
      customerId: c.id,
      customerName: c.name,
      customerCode: c.customerCode,
      customerPhone: c.phone,
      packageName: c.packageName,
      amount: c.monthlyFee,
      discount: 0,
      totalAmount: c.monthlyFee,
      billingMonth: monthName,
      dueDate: '2026-08-10',
      status: 'Unpaid',
    }));

    setInvoices((prev) => [...newInvoices, ...prev]);

    // Update due amounts on customers
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.status === 'Active') {
          return { ...c, dueAmount: c.dueAmount + c.monthlyFee };
        }
        return c;
      })
    );

    showToast(`${monthName} এর জন্য ${newInvoices.length} টি নতুন ইনভয়েস জেনারেট করা হয়েছে!`);
  };

  const handleSendMassDueSms = () => {
    const unpaidCusts = customers.filter((c) => c.dueAmount > 0);
    unpaidCusts.forEach((c) => {
      const msg = `প্রিয় ${c.name}, আপনার ${c.dueAmount}৳ ইন্টারনেট বিল বকেয়া রয়েছে। সংযোগ সচল রাখতে অনুগ্রহ করে পরিশোধ করুন। বিকাশ: ${company.bkashMerchant}`;
      addSmsLog(c.phone, c.name, msg, 'Bill Due');
    });

    showToast(`${unpaidCusts.length} জন বকেয়া গ্রাহককে সফলভাবে এসএমএস অ্যালার্ট পাঠানো হয়েছে!`);
  };

  const handleDeleteInvoice = (id: string) => {
    setInvoices((prev) => prev.filter((i) => i.id !== id));
    showToast('ইনভয়েস রেকর্ড বাদ দেওয়া হয়েছে!');
  };

  // ---------------- Handlers for SMS Logs & Credits ----------------
  const addSmsLog = (phone: string, name: string, msg: string, type: any) => {
    const newLog: SmsLog = {
      id: `sms-${Date.now()}-${Math.random()}`,
      recipientPhone: phone,
      recipientName: name,
      message: msg,
      type: type,
      status: 'Sent',
      sentAt: new Date().toLocaleString('bn-BD'),
    };

    setSmsLogs((prev) => [newLog, ...prev]);
    setCompany((prev) => ({
      ...prev,
      smsBalance: Math.max(0, prev.smsBalance - 1),
    }));
  };

  const handleSendBulkSms = (phoneNumbers: string[], message: string) => {
    phoneNumbers.forEach((phone) => {
      const cust = customers.find((c) => c.phone === phone);
      const name = cust ? cust.name : 'গ্রাহক';
      addSmsLog(phone, name, message, 'Broadcast');
    });

    showToast(`${phoneNumbers.length} টি মেসেজ সফলভাবে কিউতে সেন্ড করা হয়েছে!`);
  };

  // ---------------- Handlers for MikroTik ----------------
  const handleAddRouter = (rData: Omit<MikrotikRouter, 'id' | 'activeSessions' | 'uptime' | 'cpuLoad' | 'memoryUsage'>) => {
    const newRouter: MikrotikRouter = {
      ...rData,
      id: `router-${Date.now()}`,
      activeSessions: 0,
      uptime: '1 day, 02:15:00',
      cpuLoad: 12,
      memoryUsage: 35,
    };
    setRouters((prev) => [...prev, newRouter]);
    showToast(`নতুন রাউটার ${newRouter.name} যুক্ত করা হয়েছে!`);
  };

  const handleTestPingRouter = (id: string) => {
    const r = routers.find((router) => router.id === id);
    if (r) {
      showToast(`${r.name} (${r.ipAddress}) - Ping Success! Latency: 2ms`);
    }
  };

  const handleSyncMikrotikUsers = (routerId: string) => {
    const r = routers.find((router) => router.id === routerId);
    if (r) {
      showToast(`${r.name} থেকে গ্রাহক (PPPoE Secret) ডেটা সিঙ্ক সম্পন্ন হয়েছে!`);
    }
  };

  const handleSyncMikrotikPackages = (routerId: string) => {
    const r = routers.find((router) => router.id === routerId);
    if (r) {
      showToast(`${r.name} থেকে প্যাকেজ ও সিম্পল কিউ (Simple Queue) প্রোফাইল সিঙ্ক সম্পন্ন হয়েছে!`);
    }
  };

  const handleDeleteRouter = (routerId: string) => {
    const routerToDelete = routers.find((r) => r.id === routerId);
    if (routerToDelete) {
      setRouters((prev) => prev.filter((r) => r.id !== routerId));
      showToast(`${routerToDelete.name} মাইক্রোটিক রাউটার বাদ দেওয়া হয়েছে!`);
    }
  };

  // ---------------- Handlers for Packages ----------------
  const handleAddPackage = (pkgData: Omit<InternetPackage, 'id' | 'activeUsersCount'>) => {
    const newPkg: InternetPackage = {
      ...pkgData,
      id: `pkg-${Date.now()}`,
      activeUsersCount: 0,
    };
    setPackages((prev) => [...prev, newPkg]);
    showToast(`নতুন প্যাকেজ ${newPkg.name} যুক্ত হয়েছে!`);
  };

  const handleDeletePackage = (id: string) => {
    setPackages((prev) => prev.filter((p) => p.id !== id));
    showToast('প্যাকেজ ডিলিট করা হয়েছে!');
  };

  // ---------------- Handlers for Tickets ----------------
  const handleAddTicket = (tData: Omit<Ticket, 'id' | 'ticketNumber' | 'createdAt'>) => {
    const newTicket: Ticket = {
      ...tData,
      id: `t-${Date.now()}`,
      ticketNumber: `TCK-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toLocaleString('bn-BD'),
    };
    setTickets((prev) => [newTicket, ...prev]);
    showToast(`নতুন সাপোর্ট টিকেট #${newTicket.ticketNumber} তৈরি হয়েছে!`);
  };

  const handleUpdateTicketStatus = (id: string, status: any, tech?: string) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status, assignedTechnician: tech || t.assignedTechnician } : t))
    );
    showToast('টিকেট আপডেট সম্পন্ন হয়েছে!');
  };

  const handleDeleteTicket = (id: string) => {
    setTickets((prev) => prev.filter((t) => t.id !== id));
    showToast('মেসেজ থ্রেড ডিলিট করা হয়েছে!');
  };

  // Helper for quick collection from customer card
  const handleQuickCollectForCustomer = (cust: Customer) => {
    const unpaidInv = invoices.find(
      (inv) => inv.customerId === cust.id && inv.status !== 'Paid'
    );

    if (unpaidInv) {
      handleCollectPayment(unpaidInv.id, 'bKash', `BK${Math.floor(100000 + Math.random() * 900000)}`, 0);
    } else {
      // Create temporary invoice and mark paid
      const tempInvId = `inv-quick-${Date.now()}`;
      const newInv: Invoice = {
        id: tempInvId,
        invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
        customerId: cust.id,
        customerName: cust.name,
        customerCode: cust.customerCode,
        customerPhone: cust.phone,
        packageName: cust.packageName,
        amount: cust.monthlyFee,
        discount: 0,
        totalAmount: cust.monthlyFee,
        billingMonth: 'আগস্ট ২০২৬',
        dueDate: '2026-08-10',
        status: 'Unpaid',
      };
      setInvoices((prev) => [newInv, ...prev]);
      setTimeout(() => {
        handleCollectPayment(tempInvId, 'bKash', `BK${Math.floor(100000 + Math.random() * 900000)}`, 0);
      }, 100);
    }
  };

  const unpaidCount = invoices.filter((i) => i.status !== 'Paid').length;
  const openTicketsCount = tickets.filter((t) => t.status !== 'Resolved').length;
  const mikrotikOfflineCount = routers.filter((r) => r.status === 'Offline').length;

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Toast Notification Popup */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl border border-slate-700 text-xs font-semibold flex items-center gap-2 animate-bounce">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
          {toastMessage}
        </div>
      )}

      {/* Header */}
      <Navbar
        company={company}
        isAdmin={isAdmin}
        userEmail={adminEmail}
        onOpenPromptModal={() => setIsPromptModalOpen(true)}
        onOpenLoginModal={() => setIsAdminLoginOpen(true)}
        onOpenUpdatesModal={() => setIsSystemUpdatesOpen(true)}
        onToggleAdmin={() => setIsAdmin(false)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        language={language}
        setLanguage={setLanguage}
      />

      {/* Main Body Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          unpaidCount={unpaidCount}
          openTicketsCount={openTicketsCount}
          mikrotikOfflineCount={mikrotikOfflineCount}
          onOpenPromptModal={() => setIsPromptModalOpen(true)}
        />

        {/* Content Body Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <DashboardOverview
              customers={customers}
              routers={routers}
              invoices={invoices}
              company={company}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onOpenAddCustomerModal={() => setActiveTab('customers')}
              onOpenMassInvoiceModal={() => setActiveTab('billing')}
              onOpenMassSmsModal={handleSendMassDueSms}
              onQuickCollectBill={(inv) =>
                handleCollectPayment(
                  inv.id,
                  'bKash',
                  `BK${Math.floor(100000 + Math.random() * 900000)}`,
                  0
                )
              }
            />
          )}

          {activeTab === 'area' && <AreaManagement customers={customers} />}

          {activeTab === 'mikrotik' && (
            <MikrotikManagement
              routers={routers}
              customers={customers}
              onAddRouter={handleAddRouter}
              onDeleteRouter={handleDeleteRouter}
              onTestPingRouter={handleTestPingRouter}
              onSyncMikrotikUsers={handleSyncMikrotikUsers}
              onSyncMikrotikPackages={handleSyncMikrotikPackages}
            />
          )}

          {activeTab === 'olt' && <OltManagement routers={routers} />}

          {activeTab === 'monitoring' && <MonitoringManagement />}

          {activeTab === 'customers' && (
            <CustomerManagement
              customers={customers}
              routers={routers}
              packages={packages}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onAddCustomer={handleAddCustomer}
              onEditCustomer={handleEditCustomer}
              onDeleteCustomer={handleDeleteCustomer}
              onToggleCustomerStatus={handleToggleCustomerStatus}
              onQuickCollect={handleQuickCollectForCustomer}
              onSendSms={(phone, name, msg) => addSmsLog(phone, name, msg, 'Custom')}
            />
          )}

          {activeTab === 'reports' && (
            <ReportsManagement invoices={invoices} customers={customers} />
          )}

          {activeTab === 'staff' && <StaffManagement />}

          {activeTab === 'billing' && (
            <BillingManagement
              invoices={invoices}
              customers={customers}
              company={company}
              onCollectPayment={handleCollectPayment}
              onGenerateMonthlyInvoices={handleGenerateMonthlyInvoices}
              onSendMassDueSms={handleSendMassDueSms}
              onPrintInvoice={(inv) => setPrintingInvoice(inv)}
              onDeleteInvoice={handleDeleteInvoice}
            />
          )}

          {activeTab === 'packages' && (
            <PackagesManagement
              packages={packages}
              onAddPackage={handleAddPackage}
              onDeletePackage={handleDeletePackage}
            />
          )}

          {activeTab === 'messages' && (
            <MessagesManagement
              tickets={tickets}
              customers={customers}
              onAddTicket={handleAddTicket}
              onUpdateTicketStatus={handleUpdateTicketStatus}
              onDeleteTicket={handleDeleteTicket}
            />
          )}

          {activeTab === 'activity_log' && <ActivityLogManagement />}

          {activeTab === 'sms' && (
            <SmsModule
              company={company}
              smsLogs={smsLogs}
              smsTemplates={smsTemplates}
              customers={customers}
              onUpdateCompanySettings={(updated) => setCompany({ ...company, ...updated })}
              onSendBulkSms={handleSendBulkSms}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsManagement
              company={company}
              onUpdateCompany={(updated) => setCompany(updated)}
            />
          )}
        </main>
      </div>

      {/* Global Modals */}
      <PromptGeneratorModal
        isOpen={isPromptModalOpen}
        onClose={() => setIsPromptModalOpen(false)}
      />

      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onLoginSuccess={(email) => {
          if (email) setAdminEmail(email);
          setIsAdmin(true);
          showToast(`ফায়ারবেস এডমিন কানেক্টেড: ${email || 'debashis.ict@gmail.com'}`);
        }}
      />

      <PrintInvoiceModal
        invoice={printingInvoice}
        company={company}
        isOpen={!!printingInvoice}
        onClose={() => setPrintingInvoice(null)}
      />

      <SystemUpdatesModal
        isOpen={isSystemUpdatesOpen}
        onClose={() => setIsSystemUpdatesOpen(false)}
        userEmail={adminEmail}
      />
    </div>
  );
}
