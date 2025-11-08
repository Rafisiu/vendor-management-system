import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue 
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { 
  Plus,
  Save,
  FileText,
  ArrowLeft
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import AdminLayout from '@/components/layout/AdminLayout';
import { Link } from 'react-router-dom';
import { 
  PengadaanTerbukaForm,
  PengadaanTertutupForm,
  PengadaanRfiForm,
  PengadaanBidangUsahaForm,
  PengadaanKatalogForm
} from '@/components/buat-tender/forms';
import { TipePengadaan } from '@/types/buat-tender';

const BuatTender: React.FC = () => {
  const { user } = useAuth();
  const [tipePengadaan, setTipePengadaan] = useState<TipePengadaan>('terbuka');
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFieldChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileChange = (field: string, files: FileList | null) => {
    if (files) {
      setFormData(prev => ({
        ...prev,
        [field]: Array.from(files)
      }));
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Implementasi submit form
      console.log('Form data:', formData);
      // API call here
      
      // Redirect or show success message
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderForm = () => {
    const commonProps = {
      data: formData,
      onChange: handleFieldChange,
      onFileChange: handleFileChange
    };

    switch (tipePengadaan) {
      case 'terbuka':
        return <PengadaanTerbukaForm {...commonProps} />;
      case 'tertutup':
        return <PengadaanTertutupForm {...commonProps} />;
      case 'rfi':
        return <PengadaanRfiForm {...commonProps} />;
      case 'bidang-usaha':
        return <PengadaanBidangUsahaForm {...commonProps} />;
      case 'katalog':
        return <PengadaanKatalogForm {...commonProps} />;
      default:
        return <PengadaanTerbukaForm {...commonProps} />;
    }
  };

  const tipeOptions = [
    { value: 'terbuka', label: 'Pengadaan Terbuka', description: 'Semua vendor dapat melihat dan mendaftar' },
    { value: 'tertutup', label: 'Pengadaan Tertutup', description: 'Hanya vendor yang diundang' },
    { value: 'rfi', label: 'Vendor Lolos RFI', description: 'Vendor yang sudah lolos RFI' },
    { value: 'bidang-usaha', label: 'Bidang Usaha Tertentu', description: 'Vendor dengan bidang usaha spesifik' },
    { value: 'katalog', label: 'e-Katalog', description: 'Pengadaan melalui katalog elektronik' }
  ];

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            {/* <Link to="/pengadaan/tender">
              <Button variant="outline" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link> */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Plus className="h-8 w-8" />
                Buat Tender Baru
              </h2>
              <p className="text-gray-600 mt-2">
                Buat pengadaan baru dengan mengisi form di bawah ini
              </p>
            </div>
          </div>

          {/* Pilih Tipe Pengadaan */}
          <Card>
            <CardHeader>
              <CardTitle>Pilih Tipe Pengadaan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="tipePengadaan">Tipe Pengadaan *</Label>
                  <Select value={tipePengadaan} onValueChange={(value: TipePengadaan) => setTipePengadaan(value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih tipe pengadaan" />
                    </SelectTrigger>
                    <SelectContent>
                      {tipeOptions.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                          <div>
                            <div className="font-medium">{option.label}</div>
                            <div className="text-sm text-gray-500">{option.description}</div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center">
                  <Badge variant="outline" className="text-sm">
                    {tipeOptions.find(opt => opt.value === tipePengadaan)?.label}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Form Content */}
        {renderForm()}

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 mt-8 pt-6 border-t">
          {/* <Link to="/pengadaan/tender">
            <Button variant="outline">
              Batal
            </Button>
          </Link> */}
          <Button variant="outline">
            <FileText className="h-4 w-4 mr-2" />
            Simpan Draft
          </Button>
          <Button 
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            <Save className="h-4 w-4 mr-2" />
            {isSubmitting ? 'Menyimpan...' : 'Publikasikan Tender'}
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
};

export default BuatTender;