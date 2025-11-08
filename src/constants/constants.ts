import { RFIItem } from '@/types/rfi';

export const procurementRfiData: RFIItem[] = [
  {
    id: '1',
    referenceNumber: 'RFI-001/2025',
    title: 'RFI Layanan Cloud Storage',
    type: 'Teknologi Informasi',
    responseDate: '05-Nov-2025',
    deadline: '07-Nov-2025',
    status: 'sent',
    statusLabel: 'Sudah Dikirim'
  },
  {
    id: '2',
    referenceNumber: 'RFI-002/2025',
    title: 'RFI Pengadaan Jaringan Kantor',
    type: 'Infrastruktur',
    deadline: '10-Nov-2025',
    status: 'not_responded',
    statusLabel: 'Belum Direspon'
  },
  {
    id: '3',
    referenceNumber: 'RFI-003/2025',
    title: 'RFI Maintenance Server',
    type: 'IT Support',
    responseDate: '04-Nov-2025',
    deadline: '08-Nov-2025',
    status: 'passed',
    statusLabel: 'Lolos Evaluasi'
  },
  {
    id: '4',
    referenceNumber: 'RFI-004/2025',
    title: 'RFI Pengadaan CCTV Area Gedung',
    type: 'Keamanan',
    responseDate: '05-Nov-2025',
    deadline: '09-Nov-2025',
    status: 'failed',
    statusLabel: 'Tidak Lolos'
  }
];

export const vendorRfiData: RFIItem[] = [
  {
    id: '1',
    referenceNumber: 'RFI-001/2025',
    title: 'RFI Layanan Cloud Storage',
    type: 'Teknologi Informasi',
    responseDate: '05-Nov-2025',
    deadline: '07-Nov-2025',
    status: 'waiting_evaluation',
    statusLabel: 'Menunggu Evaluasi',
    totalResponses: 3,
    maxResponses: 5
  },
  {
    id: '2',
    referenceNumber: 'RFI-002/2025',
    title: 'RFI Pengadaan Jaringan Kantor',
    type: 'Infrastruktur',
    responseDate: '04-Nov-2025',
    deadline: '10-Nov-2025',
    status: 'completed',
    statusLabel: 'Selesai',
    totalResponses: 8,
    maxResponses: 8
  },
  {
    id: '3',
    referenceNumber: 'RFI-003/2025',
    title: 'RFI Maintenance Server',
    type: 'IT Support',
    responseDate: '03-Nov-2025',
    deadline: '08-Nov-2025',
    status: 'in_evaluation',
    statusLabel: 'Dalam Proses Evaluasi',
    totalResponses: 2,
    maxResponses: 10
  },
  {
    id: '4',
    referenceNumber: 'RFI-004/2025',
    title: 'RFI Pengadaan CCTV Area Gedung',
    type: 'Keamanan',
    responseDate: '02-Nov-2025',
    deadline: '09-Nov-2025',
    status: 'closed',
    statusLabel: 'Closed'
  }
];