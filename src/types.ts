export type ConnectionType = 'PPPoE' | 'Static IP' | 'DHCP';
export type PaymentStatus = 'Paid' | 'Unpaid' | 'Overdue';
export type AccountStatus = 'Active' | 'Disconnected' | 'Suspended';
export type PaymentMethod = 'bKash' | 'Nagad' | 'Rocket' | 'Cash' | 'Bank';
export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type TicketStatus = 'Open' | 'In Progress' | 'Resolved';

export interface Customer {
  id: string;
  customerCode: string; // e.g. ISP-1001
  name: string;
  phone: string;
  address: string;
  zone: string;
  routerId: string; // linked to Mikrotik
  connectionType: ConnectionType;
  username: string; // PPPoE or Static IP
  ipAddress?: string;
  macAddress?: string;
  packageId: string;
  packageName: string;
  monthlyFee: number;
  billingDay: number; // e.g. 1st or 10th of month
  status: AccountStatus;
  dueAmount: number;
  lastPaymentDate?: string;
  joinedDate: string;
}

export interface MikrotikRouter {
  id: string;
  name: string;
  ipAddress: string;
  apiPort: number;
  username: string;
  password?: string;
  location: string;
  status: 'Online' | 'Offline';
  cpuLoad: number; // percentage
  memoryUsage: number; // percentage
  activeSessions: number;
  uptime: string;
  version: string;
  model: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  customerName: string;
  customerCode: string;
  customerPhone: string;
  packageName: string;
  amount: number;
  discount: number;
  totalAmount: number;
  billingMonth: string; // e.g. August 2026
  dueDate: string;
  paidDate?: string;
  status: PaymentStatus;
  paymentMethod?: PaymentMethod;
  transactionId?: string;
}

export interface SmsLog {
  id: string;
  recipientPhone: string;
  recipientName: string;
  message: string;
  type: 'Bill Due' | 'Payment Confirmation' | 'Disconnect Warning' | 'Broadcast' | 'Custom';
  status: 'Sent' | 'Failed' | 'Pending';
  sentAt: string;
}

export interface SmsTemplate {
  id: string;
  title: string;
  type: 'due' | 'payment' | 'disconnect' | 'welcome';
  content: string;
}

export interface InternetPackage {
  id: string;
  name: string; // e.g. 10 Mbps Basic
  bandwidth: string; // 10 Mbps
  price: number; // in BDT ৳
  mikrotikProfile: string;
  description: string;
  activeUsersCount: number;
}

export interface Ticket {
  id: string;
  ticketNumber: string;
  customerName: string;
  customerPhone: string;
  customerZone: string;
  issue: string;
  priority: TicketPriority;
  status: TicketStatus;
  assignedTechnician?: string;
  createdAt: string;
}

export interface CompanySettings {
  companyName: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  bkashMerchant: string;
  nagadMerchant: string;
  currencySymbol: string;
  smsGatewayName: string;
  smsApiKey: string;
  smsSenderId: string;
  smsBalance: number;
}
