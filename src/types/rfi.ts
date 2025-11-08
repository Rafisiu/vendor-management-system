export interface RFIItem {
  id: string;
  referenceNumber: string;
  title: string;
  type: string;
  responseDate?: string;
  deadline: string;
  status: 'sent' | 'not_responded' | 'passed' | 'failed' | 'waiting_evaluation' | 'completed' | 'in_evaluation' | 'closed';
  statusLabel: string;
  totalResponses?: number;
  maxResponses?: number;
}

export type UserRole = 'vendor' | 'procurement' | 'admin_procurement';