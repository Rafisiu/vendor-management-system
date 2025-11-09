
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Index from '@/pages/Index';
import Categories from '@/pages/Categories';
import CategoryPage from '@/pages/CategoryPage';
import Tenders from '@/pages/Tenders';
import TenderDetails from '@/pages/TenderDetails';
import Suppliers from '@/pages/Suppliers';
import SupplierDetails from '@/pages/SupplierDetails';
import ProductDetails from '@/pages/ProductDetails';
import BuyerPortal from '@/pages/BuyerPortal';
import SellerPortal from '@/pages/SellerPortal';
import About from '@/pages/About';
import NotFound from '@/pages/NotFound';
import Login from '@/pages/Login';
import Auth from '@/pages/Auth';
import Profile from '@/pages/Profile';
import { AuthProvider } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import ProfilePerusahaan from '@/pages/ProfilePerusahaan';
import Dashboard from '@/pages/Dashboard';
import VendorPortal from '@/pages/VendorPortal';
import ProcurementPortal from '@/pages/ProcurementPortal';
import RfiRfqTracking from "@/pages/RfiTracking";
import DaftarTenders from './pages/DaftarTenders';

// Import modul pengadaan
import PengadaanDashboard from '@/pages/pengadaan/PengadaanDashboard';
import TenderList from '@/pages/pengadaan/TenderList';
import TenderAktif from '@/pages/pengadaan/TenderAktif';
import BuatTender from '@/pages/BuatTender';
import PengambilanDokumen from './pages/PengambilanDokumen';
import ResponsDokumen from './pages/ResponsDokumen';
import Aanwijzing from './pages/Aanwijzing';
import ResponsAanwijzing from './pages/ResponsAanwijzing';
import QuotationAdmin from './pages/QuotationAdmin';
import QuotationVendor from './pages/QuotationVendor';
import EvaluasiHarga from './pages/EvaluasiHarga';
import EvaluasiHargaVendor from './pages/EvaluasiHargaVendor';
import Sanggahan from './pages/Sanggahan';
import SanggahanVendor from './pages/SanggahanVendor';
import NegosiasiKontrak from './pages/NegosiasiKontrak';
import NegosiasiKontrakVendor from './pages/NegosiasiKontrakVendor';
import PermintaanPembayaran from './pages/PermintaanPembayaran';
import PermintaanPembayaranVendor from './pages/PermintaanPembayaranVendor';
import RiwayatPengadaan from './pages/RiwayatPengadaan';
import KelolaKatalog from './pages/KelolaKatalog';
import TambahKatalog from './pages/TambahKatalog';
import ProsesPemesanan from './pages/ProsesPemesanan';
import ListVendor from './pages/ListVendor';
import SubmitQuotation from '@/pages/pengadaan/SubmitQuotation';
import AanwijzingPage from '@/pages/pengadaan/AanwijzingPage';
import EvaluasiPengumuman from '@/pages/pengadaan/EvaluasiPengumuman';
import SanggahanPage from '@/pages/pengadaan/SanggahanPage';
import PengadaanMain from "@/pages/pengadaan/PengadaanMain";

// Import modul list vendor
// import ListVendor from '@/pages/listvendor/ListVendor';

function App() {
  return (
    <Router>
      <TooltipProvider>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/categories/:slug" element={<CategoryPage />} />
            <Route path="/tenders" element={<Tenders />} />
            <Route path="/tenders/:id" element={<TenderDetails />} />
            <Route path="/suppliers" element={<Suppliers />} />
            <Route path="/suppliers/:id" element={<SupplierDetails />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile-perusahaan" element={<ProfilePerusahaan />} />

            {/* Protected general routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/profile" element={<Profile />} />
            </Route>

            {/* Protected routes for buyers */}
            <Route element={<ProtectedRoute requiredRole="buyer" />}>
              <Route path="/buyer-portal" element={<BuyerPortal />} />
              <Route path="/buyer-portal/*" element={<BuyerPortal />} />
            </Route>

            {/* Protected routes for sellers */}
            <Route element={<ProtectedRoute requiredRole="seller" />}>
              <Route path="/seller-portal" element={<SellerPortal />} />
              <Route path="/seller-portal/*" element={<SellerPortal />} />
            </Route>

            <Route path="/vendor-portal" element={<VendorPortal />} />
            <Route path="/procurement-portal" element={<ProcurementPortal />} />
            <Route path="*" element={<NotFound />} />

            {/* Modul Pengadaan - hanya bisa diakses setelah login */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/rfi-tracking" element={<RfiRfqTracking />} />
              <Route path="/daftar-tender" element={<DaftarTenders />} />
              <Route path="/buat-tender" element={<BuatTender />} />
              <Route path="/pengambilan-dokumen" element={<PengambilanDokumen />} />
              <Route path="/respons-dokumen" element={<ResponsDokumen />} />
              <Route path="/aanwijzing" element={<Aanwijzing />} />
              <Route path="/respons-aanwijzing" element={<ResponsAanwijzing />} />
              <Route path="/quotation" element={<QuotationAdmin />} />
              <Route path="/quotation-vendor" element={<QuotationVendor />} />
              <Route path="/evaluasi-harga" element={<EvaluasiHarga />} />
              <Route path="/evaluasi-harga-vendor" element={<EvaluasiHargaVendor />} />
              <Route path="/sanggahan" element={<Sanggahan />} />
              <Route path="/sanggahan-vendor" element={<SanggahanVendor />} />
              <Route path="/negosiasi-kontrak" element={<NegosiasiKontrak />} />
              <Route path="/negosiasi-kontrak-vendor" element={<NegosiasiKontrakVendor />} />
              <Route path="/permintaan-pembayaran" element={<PermintaanPembayaran />} />
              <Route path="/permintaan-pembayaran-vendor" element={<PermintaanPembayaranVendor />} />
              <Route path="/riwayat-pengadaan" element={<RiwayatPengadaan />} />
              <Route path="/kelola-katalog" element={<KelolaKatalog />} />
              <Route path="/tambah-katalog" element={<TambahKatalog />} />
              <Route path="/proses-pemesanan" element={<ProsesPemesanan />} />
              <Route path="/list-vendor" element={<ListVendor />} />
              <Route path="/pengadaan" element={<PengadaanMain />}>
                <Route index element={<TenderAktif />} />
                <Route path="tender" element={<TenderAktif />} />
                <Route path="tender-list" element={<TenderList />} />
              </Route>
            </Route>

            {/* Modul List Vendor - hanya bisa diakses setelah login */}
            <Route element={<ProtectedRoute />}>
              <Route path="/listvendor" element={<ListVendor />} />
            </Route>
          </Routes>
          <Toaster />
        </AuthProvider>
      </TooltipProvider>
    </Router>
  );
}

export default App;
