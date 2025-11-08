import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue 
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Upload, Calendar } from 'lucide-react';

interface BaseFormProps {
  data: any;
  onChange: (field: string, value: any) => void;
  onFileChange: (field: string, files: FileList | null) => void;
}

const BaseForm: React.FC<BaseFormProps> = ({ data, onChange, onFileChange }) => {
  return (
    <div className="space-y-6">
      {/* Informasi Dasar */}
      <Card>
        <CardHeader>
          <CardTitle>Informasi Dasar Pengadaan</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="namaPaket">Nama Paket Pengadaan *</Label>
              <Input
                id="namaPaket"
                value={data.namaPaket || ''}
                onChange={(e) => onChange('namaPaket', e.target.value)}
                placeholder="Masukkan nama paket pengadaan"
              />
            </div>
            <div>
              <Label htmlFor="nomorPengadaan">Nomor Pengadaan *</Label>
              <Input
                id="nomorPengadaan"
                value={data.nomorPengadaan || ''}
                onChange={(e) => onChange('nomorPengadaan', e.target.value)}
                placeholder="Nomor otomatis atau manual"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="deskripsiPekerjaan">Deskripsi Pekerjaan *</Label>
            <Textarea
              id="deskripsiPekerjaan"
              value={data.deskripsiPekerjaan || ''}
              onChange={(e) => onChange('deskripsiPekerjaan', e.target.value)}
              placeholder="Uraian singkat pekerjaan"
              rows={4}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="nilaiHps">Nilai HPS *</Label>
              <Input
                id="nilaiHps"
                type="text"
                value={data.nilaiHps || ''}
                onChange={(e) => onChange('nilaiHps', e.target.value)}
                placeholder="Rp 0"
              />
            </div>
            <div>
              <Label htmlFor="klasifikasiVendor">Klasifikasi Vendor *</Label>
              <Select value={data.klasifikasiVendor || ''} onValueChange={(value) => onChange('klasifikasiVendor', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih klasifikasi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mikro">Mikro</SelectItem>
                  <SelectItem value="kecil">Kecil</SelectItem>
                  <SelectItem value="menengah">Menengah</SelectItem>
                  <SelectItem value="besar">Besar</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="satuanKerja">Satuan Kerja / Instansi *</Label>
            <Select value={data.satuanKerja || ''} onValueChange={(value) => onChange('satuanKerja', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Pilih satuan kerja" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="it">Divisi IT</SelectItem>
                <SelectItem value="procurement">Divisi Pengadaan</SelectItem>
                <SelectItem value="operations">Divisi Operasional</SelectItem>
                <SelectItem value="finance">Divisi Keuangan</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Jadwal Pendaftaran *</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div>
                <Label htmlFor="jadwalMulai" className="text-sm">Mulai</Label>
                <Input
                  id="jadwalMulai"
                  type="datetime-local"
                  value={data.jadwalPendaftaranMulai || ''}
                  onChange={(e) => onChange('jadwalPendaftaranMulai', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="jadwalSelesai" className="text-sm">Selesai</Label>
                <Input
                  id="jadwalSelesai"
                  type="datetime-local"
                  value={data.jadwalPendaftaranSelesai || ''}
                  onChange={(e) => onChange('jadwalPendaftaranSelesai', e.target.value)}
                />
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="lokasiPekerjaan">Lokasi Pekerjaan *</Label>
            <Input
              id="lokasiPekerjaan"
              value={data.lokasiPekerjaan || ''}
              onChange={(e) => onChange('lokasiPekerjaan', e.target.value)}
              placeholder="Lokasi pelaksanaan pekerjaan"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="metodePengadaan">Metode Pengadaan *</Label>
              <Select value={data.metodePengadaan || ''} onValueChange={(value) => onChange('metodePengadaan', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih metode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="katalog">e-Katalog</SelectItem>
                  <SelectItem value="tender">Tender</SelectItem>
                  <SelectItem value="penunjukan">Penunjukan Langsung</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="jenisKontrak">Jenis Kontrak *</Label>
              <Select value={data.jenisKontrak || ''} onValueChange={(value) => onChange('jenisKontrak', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih jenis kontrak" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lumsum">Lumsum</SelectItem>
                  <SelectItem value="harga-satuan">Harga Satuan</SelectItem>
                  <SelectItem value="gabungan">Gabungan</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upload Dokumen */}
      <Card>
        <CardHeader>
          <CardTitle>Dokumen Pengadaan</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="dokumenPengadaan">Upload Dokumen Pengadaan *</Label>
            <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
              <Upload className="mx-auto h-12 w-12 text-gray-400" />
              <div className="mt-4">
                <Label htmlFor="dokumenPengadaan" className="cursor-pointer">
                  <span className="mt-2 block text-sm font-medium text-gray-900">
                    Klik untuk upload atau drag & drop
                  </span>
                  <span className="mt-1 block text-sm text-gray-500">
                    TOR, RAB, Dokumen Teknis, Draf Kontrak (PDF, DOC, DOCX)
                  </span>
                </Label>
                <Input
                  id="dokumenPengadaan"
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={(e) => onFileChange('dokumenPengadaan', e.target.files)}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pengaturan Publikasi */}
      <Card>
        <CardHeader>
          <CardTitle>Pengaturan Publikasi</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="publishSekarang">Publish Sekarang</Label>
              <p className="text-sm text-gray-500">Publikasikan pengadaan ini sekarang juga</p>
            </div>
            <Switch
              id="publishSekarang"
              checked={data.publishSekarang || false}
              onCheckedChange={(checked) => onChange('publishSekarang', checked)}
            />
          </div>

          {!data.publishSekarang && (
            <div>
              <Label htmlFor="jadwalPublish">Jadwal Publikasi</Label>
              <Input
                id="jadwalPublish"
                type="datetime-local"
                value={data.jadwalPublish || ''}
                onChange={(e) => onChange('jadwalPublish', e.target.value)}
              />
            </div>
          )}

          <div>
            <Label htmlFor="catatanInternal">Catatan Internal (Opsional)</Label>
            <Textarea
              id="catatanInternal"
              value={data.catatanInternal || ''}
              onChange={(e) => onChange('catatanInternal', e.target.value)}
              placeholder="Catatan untuk admin internal"
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="lampiranTambahan">Upload Lampiran Tambahan (Opsional)</Label>
            <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
              <Label htmlFor="lampiranTambahan" className="cursor-pointer">
                <Upload className="mx-auto h-8 w-8 text-gray-400" />
                <span className="mt-2 block text-sm text-gray-500">
                  Surat Persetujuan, Nota Dinas, dll
                </span>
              </Label>
              <Input
                id="lampiranTambahan"
                type="file"
                multiple
                className="hidden"
                onChange={(e) => onFileChange('lampiranTambahan', e.target.files)}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BaseForm;