import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Upload,
  FileText,
  File,
  FileArchive,
  Clock,
  Calendar,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  Trash2,
  Download
} from 'lucide-react';

// Tipe data untuk tender
interface Tender {
  id: string;
  kodeTender: string;
  namaPaket: string;
  hps: number;
  tanggalSelesai: string;
  statusTender: 'Dibuka' | 'Evaluasi' | 'Selesai';
  statusVendor: 'Terdaftar' | 'Sudah Submit' | 'Menang' | 'Kalah';
}

// Tipe data untuk dokumen penawaran
interface QuotationDocument {
  id: string;
  namaFile: string;
  jenisDokumen: 'Administrasi' | 'Teknis' | 'Harga' | 'Lainnya';
  ukuran: string;
  tanggalUpload: string;
  status: 'Belum Upload' | 'Sudah Upload' | 'Sudah Submit';
}

const SubmitQuotation: React.FC = () => {
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [selectedTender, setSelectedTender] = useState<Tender | null>(null);
  const [documents, setDocuments] = useState<QuotationDocument[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedDocumentType, setSelectedDocumentType] = useState<'Administrasi' | 'Teknis' | 'Harga' | 'Lainnya'>('Administrasi');
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);

  // Data dummy tender dan dokumen
  useEffect(() => {
    const dummyTenders: Tender[] = [
      {
        id: '1',
        kodeTender: 'TDR-BNKSLTR-001',
        namaPaket: 'PENGADAAN SISTEM PERBANKAN INTI BAGI PT. BANK SULTRA',
        hps: 15000000000,
        tanggalSelesai: '2025-02-15T17:00:00',
        statusTender: 'Dibuka',
        statusVendor: 'Terdaftar'
      },
      {
        id: '2',
        kodeTender: 'TDR-BNKSLTR-002',
        namaPaket: 'PENGADAAN PERALATAN KEAMANAN FISIK GEDUNG KANTOR PUSAT',
        hps: 8000000000,
        tanggalSelesai: '2025-02-10T17:00:00',
        statusTender: 'Dibuka',
        statusVendor: 'Terdaftar'
      },
      {
        id: '3',
        kodeTender: 'TDR-BNKSLTR-003',
        namaPaket: 'JASA KONSULTASI IMPLEMENTASI SISTEM KEAMANAN SIBI (SISTEM INFORMASI BINA INTERNAL)',
        hps: 5000000000,
        tanggalSelesai: '2025-01-25T17:00:00',
        statusTender: 'Evaluasi',
        statusVendor: 'Sudah Submit'
      }
    ];

    const dummyDocuments: QuotationDocument[] = [
      {
        id: '1',
        namaFile: 'Dokumen-Administrasi-Vendor-ABC.pdf',
        jenisDokumen: 'Administrasi',
        ukuran: '2.3 MB',
        tanggalUpload: '2025-01-20T10:30:00',
        status: 'Sudah Upload'
      },
      {
        id: '2',
        namaFile: 'Dokumen-Teknis-Penawaran.pdf',
        jenisDokumen: 'Teknis',
        ukuran: '5.7 MB',
        tanggalUpload: '2025-01-21T14:45:00',
        status: 'Sudah Upload'
      },
      {
        id: '3',
        namaFile: 'Dokumen-Harga-Penawaran.xlsx',
        jenisDokumen: 'Harga',
        ukuran: '1.2 MB',
        tanggalUpload: '2025-01-22T09:15:00',
        status: 'Belum Upload'
      },
      {
        id: '4',
        namaFile: 'Dokumen-Pendukung-Lainnya.zip',
        jenisDokumen: 'Lainnya',
        ukuran: '-',
        tanggalUpload: '-',
        status: 'Belum Upload'
      }
    ];

    setTenders(dummyTenders);
    setDocuments(dummyDocuments);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (!selectedFile || !selectedTender) return;

    setUploading(true);
    setUploadProgress(0);

    // Simulasikan upload
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev === null) return 0;
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          
          // Update status dokumen setelah upload selesai
          const newDoc: QuotationDocument = {
            id: `doc-${Date.now()}`,
            namaFile: selectedFile.name,
            jenisDokumen: selectedDocumentType,
            ukuran: `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB`,
            tanggalUpload: new Date().toISOString(),
            status: 'Sudah Upload'
          };
          
          setDocuments(prev => [...prev, newDoc]);
          setSelectedFile(null);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleDeleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== id));
  };

  const handleSubmitQuotation = () => {
    if (!selectedTender) return;
    
    // Simulasikan submit quotation
    setTenders(prev => 
      prev.map(t => 
        t.id === selectedTender.id 
          ? { ...t, statusVendor: 'Sudah Submit' } 
          : t
      )
    );
    
    alert('Penawaran Anda telah berhasil disubmit!');
  };

  // Filter hanya tender yang statusnya 'Terdaftar' dan masih dalam masa pendaftaran
  const availableTenders = tenders.filter(tender => 
    tender.statusVendor === 'Terdaftar' && 
    tender.statusTender === 'Dibuka' && 
    new Date() <= new Date(tender.tanggalSelesai)
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Submit Quotation (Surat Penawaran)</CardTitle>
          <CardDescription>
            Upload dokumen penawaran untuk tender yang Anda ikuti
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <Label htmlFor="tender-select">Pilih Tender</Label>
            <select
              id="tender-select"
              className="w-full p-2 border border-gray-300 rounded-md mt-1"
              value={selectedTender?.id || ''}
              onChange={(e) => {
                const tender = tenders.find(t => t.id === e.target.value) || null;
                setSelectedTender(tender);
              }}
            >
              <option value="">Pilih tender yang akan disubmit penawarannya</option>
              {availableTenders.map(tender => (
                <option key={tender.id} value={tender.id}>
                  {tender.kodeTender} - {tender.namaPaket}
                </option>
              ))}
            </select>
          </div>

          {selectedTender && (
            <>
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="h-5 w-5 mr-2" />
                    {selectedTender.namaPaket}
                  </CardTitle>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">
                      Kode: {selectedTender.kodeTender}
                    </Badge>
                    <Badge variant="outline">
                      HPS: {new Intl.NumberFormat('id-ID', {
                        style: 'currency',
                        currency: 'IDR',
                        maximumFractionDigits: 0
                      }).format(selectedTender.hps)}
                    </Badge>
                    <Badge variant="outline">
                      Batas Akhir: {new Date(selectedTender.tanggalSelesai).toLocaleDateString('id-ID')}
                    </Badge>
                  </div>
                </CardHeader>
              </Card>

              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Upload Dokumen Penawaran</CardTitle>
                  <CardDescription>
                    Upload dokumen administrasi, teknis, harga, dan dokumen pendukung lainnya
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <Label htmlFor="document-type">Jenis Dokumen</Label>
                      <select
                        id="document-type"
                        className="w-full p-2 border border-gray-300 rounded-md mt-1"
                        value={selectedDocumentType}
                        onChange={(e) => setSelectedDocumentType(e.target.value as any)}
                      >
                        <option value="Administrasi">Dokumen Administrasi</option>
                        <option value="Teknis">Dokumen Teknis</option>
                        <option value="Harga">Dokumen Harga</option>
                        <option value="Lainnya">Dokumen Lainnya</option>
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="file-upload">Pilih File</Label>
                      <Input
                        id="file-upload"
                        type="file"
                        accept=".pdf,.doc,.docx,.xls,.xlsx,.zip,.rar"
                        onChange={handleFileChange}
                        className="mt-1"
                      />
                    </div>
                  </div>

                  {selectedFile && (
                    <div className="mb-4 p-4 border rounded-md bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <File className="h-5 w-5 text-blue-500 mr-2" />
                          <span>{selectedFile.name}</span>
                          <span className="text-gray-500 ml-2">
                            ({(selectedFile.size / (1024 * 1024)).toFixed(2)} MB)
                          </span>
                        </div>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => setSelectedFile(null)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      {uploading && uploadProgress !== null && (
                        <div className="mt-2">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                              style={{ width: `${uploadProgress}%` }}
                            ></div>
                          </div>
                          <div className="text-sm text-gray-500 mt-1">
                            Mengupload... {uploadProgress}%
                          </div>
                        </div>
                      )}
                      
                      <Button 
                        className="mt-2" 
                        onClick={handleUpload}
                        disabled={uploading}
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Dokumen
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Daftar Dokumen Tersedia</CardTitle>
                  <CardDescription>
                    Dokumen-dokumen yang telah Anda upload
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Nama File</TableHead>
                          <TableHead>Jenis Dokumen</TableHead>
                          <TableHead>Ukuran</TableHead>
                          <TableHead>Tanggal Upload</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Aksi</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {documents.map((doc) => (
                          <TableRow key={doc.id}>
                            <TableCell>
                              <div className="flex items-center">
                                {doc.jenisDokumen === 'Administrasi' && <FileText className="h-4 w-4 mr-2 text-blue-500" />}
                                {doc.jenisDokumen === 'Teknis' && <File className="h-4 w-4 mr-2 text-green-500" />}
                                {doc.jenisDokumen === 'Harga' && <FileArchive className="h-4 w-4 mr-2 text-purple-500" />}
                                {doc.jenisDokumen === 'Lainnya' && <File className="h-4 w-4 mr-2 text-gray-500" />}
                                {doc.namaFile}
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="capitalize">
                                {doc.jenisDokumen}
                              </Badge>
                            </TableCell>
                            <TableCell>{doc.ukuran}</TableCell>
                            <TableCell>
                              {doc.tanggalUpload !== '-' 
                                ? new Date(doc.tanggalUpload).toLocaleDateString('id-ID') 
                                : '-'}
                            </TableCell>
                            <TableCell>
                              {doc.status === 'Belum Upload' && (
                                <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                                  <AlertCircle className="h-3 w-3 mr-1" />
                                  Belum Upload
                                </Badge>
                              )}
                              {doc.status === 'Sudah Upload' && (
                                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Sudah Upload
                                </Badge>
                              )}
                              {doc.status === 'Sudah Submit' && (
                                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Sudah Submit
                                </Badge>
                              )}
                            </TableCell>
                            <TableCell>
                              {doc.status === 'Sudah Upload' ? (
                                <div className="flex gap-2">
                                  <Button size="sm" variant="outline">
                                    <Download className="h-4 w-4 mr-1" />
                                    Unduh
                                  </Button>
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    onClick={() => handleDeleteDocument(doc.id)}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              ) : (
                                <Button size="sm" variant="outline" disabled>
                                  <Download className="h-4 w-4 mr-1" />
                                  Unduh
                                </Button>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end">
                <Button 
                  onClick={handleSubmitQuotation}
                  disabled={selectedTender.statusVendor === 'Sudah Submit'}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Submit Seluruh Penawaran
                </Button>
              </div>
            </>
          )}

          {!selectedTender && (
            <div className="text-center py-8 text-gray-500">
              <FileText className="h-12 w-12 mx-auto text-gray-300 mb-2" />
              <p>Silakan pilih tender yang akan Anda submit penawarannya</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SubmitQuotation;