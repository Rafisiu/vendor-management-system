import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Package,
  FileText,
  Upload,
  Calendar,
  Award,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const VendorPortal: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Vendor Portal</h1>
            <p className="text-xl text-muted-foreground">
              Akses berbagai fitur pengadaan sebagai vendor
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link to="/pengadaan/tender" className="block">
              <Card className="hover:shadow-lg transition-shadow h-full">
                <CardHeader>
                  <div className="flex items-center">
                    <div className="p-3 rounded-lg bg-blue-100 text-blue-700 mr-4">
                      <Package className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Daftar Tender</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Lihat dan daftar tender yang tersedia
                  </CardDescription>
                  <Button variant="outline" className="w-full mt-4">
                    Lihat Daftar <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link to="/pengadaan/rfi-rfq" className="block">
              <Card className="hover:shadow-lg transition-shadow h-full">
                <CardHeader>
                  <div className="flex items-center">
                    <div className="p-3 rounded-lg bg-green-100 text-green-700 mr-4">
                      <FileText className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">RFI/RFQ Tracking</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Pelacakan permintaan informasi dan penawaran
                  </CardDescription>
                  <Button variant="outline" className="w-full mt-4">
                    Lihat Daftar <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link to="/pengadaan/submit" className="block">
              <Card className="hover:shadow-lg transition-shadow h-full">
                <CardHeader>
                  <div className="flex items-center">
                    <div className="p-3 rounded-lg bg-purple-100 text-purple-700 mr-4">
                      <Upload className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Submit Quotation</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Upload dokumen penawaran Anda
                  </CardDescription>
                  <Button variant="outline" className="w-full mt-4">
                    Upload <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link to="/pengadaan/aanwijzing" className="block">
              <Card className="hover:shadow-lg transition-shadow h-full">
                <CardHeader>
                  <div className="flex items-center">
                    <div className="p-3 rounded-lg bg-yellow-100 text-yellow-700 mr-4">
                      <Calendar className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Aanwijzing</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Informasi dan klarifikasi tender
                  </CardDescription>
                  <Button variant="outline" className="w-full mt-4">
                    Lihat Jadwal <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link to="/pengadaan/evaluasi" className="block">
              <Card className="hover:shadow-lg transition-shadow h-full">
                <CardHeader>
                  <div className="flex items-center">
                    <div className="p-3 rounded-lg bg-red-100 text-red-700 mr-4">
                      <Award className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Evaluasi & Pengumuman</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Hasil evaluasi dan pengumuman pemenang
                  </CardDescription>
                  <Button variant="outline" className="w-full mt-4">
                    Lihat Hasil <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link to="/pengadaan/sanggahan" className="block">
              <Card className="hover:shadow-lg transition-shadow h-full">
                <CardHeader>
                  <div className="flex items-center">
                    <div className="p-3 rounded-lg bg-orange-100 text-orange-700 mr-4">
                      <AlertTriangle className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Sanggahan</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Protes dan sanggahan hasil tender
                  </CardDescription>
                  <Button variant="outline" className="w-full mt-4">
                    Ajukan <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default VendorPortal;