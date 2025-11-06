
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

// Import modul pengadaan
import PengadaanDashboard from '@/pages/pengadaan/PengadaanDashboard';
import TenderList from '@/pages/pengadaan/TenderList';
import RfiRfqTracking from '@/pages/pengadaan/RfiRfqTracking';
import SubmitQuotation from '@/pages/pengadaan/SubmitQuotation';
import AanwijzingPage from '@/pages/pengadaan/AanwijzingPage';
import EvaluasiPengumuman from '@/pages/pengadaan/EvaluasiPengumuman';
import SanggahanPage from '@/pages/pengadaan/SanggahanPage';

// Import modul list vendor
import ListVendorDashboard from '@/pages/listvendor/ListVendorDashboard';
import VendorList from '@/pages/listvendor/VendorList';
import VerificationApproval from '@/pages/listvendor/VerificationApproval';
import ApprovalHistory from '@/pages/listvendor/ApprovalHistory';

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
              <Route path="/pengadaan" element={<PengadaanDashboard />}>
                <Route index element={<TenderList />} />
                <Route path="tender" element={<TenderList />} />
                <Route path="rfi-rfq" element={<RfiRfqTracking />} />
                <Route path="submit" element={<SubmitQuotation />} />
                <Route path="aanwijzing" element={<AanwijzingPage />} />
                <Route path="evaluasi" element={<EvaluasiPengumuman />} />
                <Route path="sanggahan" element={<SanggahanPage />} />
              </Route>
            </Route>


          </Routes>
          <Toaster />
        </AuthProvider>
      </TooltipProvider>
    </Router>
  );
}

export default App;
