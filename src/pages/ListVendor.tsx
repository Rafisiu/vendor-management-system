import React, { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import VendorTable from '@/components/list-vendor/VendorTable';
import VendorStatsCard from '@/components/list-vendor/DashboardStatistik';
import VendorDetailModal from '@/components/list-vendor/DetailVendorModal';
import { Toaster } from '@/components/ui/toaster';
import { dummyVendors, getVendorStats, Vendor } from '@/types/list-vendor';
import { useToast } from '@/hooks/use-toast';

const ListVendor = () => {
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [vendors, setVendors] = useState(dummyVendors);
  const { toast } = useToast();

  const stats = getVendorStats(vendors);

  const handleDetail = (vendor: Vendor) => {
    setSelectedVendor(vendor);
    setIsDetailModalOpen(true);
  };

  const handleApprove = (vendor: Vendor) => {
    // Update vendor status
    setVendors(prevVendors =>
      prevVendors.map(v =>
        v.id === vendor.id
          ? { ...v, statusApproval: 'disetujui' as const }
          : v
      )
    );

    toast({
      title: "✅ Vendor Disetujui",
      description: `${vendor.namaPerusahaan} telah disetujui dan dapat mengikuti pengadaan.`,
      duration: 5000,
    });
  };

  const handleReject = (vendor: Vendor) => {
    // Update vendor status
    setVendors(prevVendors =>
      prevVendors.map(v =>
        v.id === vendor.id
          ? { ...v, statusApproval: 'ditolak' as const }
          : v
      )
    );

    toast({
      title: "❌ Vendor Ditolak",
      description: `${vendor.namaPerusahaan} telah ditolak. Vendor tidak dapat mengikuti pengadaan.`,
      variant: "destructive",
      duration: 5000,
    });
  };

  const handleRequestRevision = (vendor: Vendor) => {
    toast({
      title: "📝 Permintaan Revisi Dikirim",
      description: `Email permintaan revisi dokumen telah dikirim ke ${vendor.namaPerusahaan}.`,
      duration: 5000,
    });
  };

  const handleSendReminder = (vendor: Vendor) => {
    toast({
      title: "📨 Pengingat Dikirim",
      description: `Email pengingat upload dokumen telah dikirim ke ${vendor.namaPerusahaan}.`,
      duration: 5000,
    });
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Daftar Vendor
          </h1>
          <p className="text-gray-600">
            Kelola vendor yang terdaftar dalam sistem vendor management
          </p>
        </div>

        {/* Statistics Cards */}
        <VendorStatsCard stats={stats} />

        {/* Vendor Table */}
        <VendorTable 
          data={vendors}
          onDetail={handleDetail}
          onApprove={handleApprove}
          onReject={handleReject}
          onRequestRevision={handleRequestRevision}
          onSendReminder={handleSendReminder}
        />

        {/* Detail Modal */}
        {selectedVendor && (
          <VendorDetailModal
            isOpen={isDetailModalOpen}
            onClose={() => {
              setIsDetailModalOpen(false);
              setSelectedVendor(null);
            }}
            vendor={selectedVendor}
            onApprove={() => {
              handleApprove(selectedVendor);
              setIsDetailModalOpen(false);
              setSelectedVendor(null);
            }}
            onReject={() => {
              handleReject(selectedVendor);
              setIsDetailModalOpen(false);
              setSelectedVendor(null);
            }}
            onRequestRevision={() => {
              handleRequestRevision(selectedVendor);
              setIsDetailModalOpen(false);
              setSelectedVendor(null);
            }}
          />
        )}
      </div>
      <Toaster />
    </AdminLayout>
  );
};

export default ListVendor;