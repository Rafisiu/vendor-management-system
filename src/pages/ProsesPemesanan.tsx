import React from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import ProsesPemesananTable from '@/components/proses-pemesanan/ProsesPemesananTable';
import { Toaster } from '@/components/ui/toaster';
import { dummyProsesPemesanan } from '@/types/proses-pemesanan';

const ProsesPemesanan = () => {
  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Proses Pemesanan
          </h1>
          <p className="text-gray-600">
            Kelola dan respon permintaan pemesanan dari vendor partner
          </p>
        </div>

        <ProsesPemesananTable data={dummyProsesPemesanan} />
      </div>
      <Toaster />
    </AdminLayout>
  );
};

export default ProsesPemesanan;