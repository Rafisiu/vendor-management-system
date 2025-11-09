import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, X, Image as ImageIcon, Eye } from 'lucide-react';
import { KatalogWizardData, FileData } from '@/types/tambah-katalog-wizard';

interface GambarFormProps {
  data: KatalogWizardData;
  setData: React.Dispatch<React.SetStateAction<KatalogWizardData>>;
}

const GambarForm: React.FC<GambarFormProps> = ({ data, setData }) => {
  const [dragOver, setDragOver] = useState(false);

  const handleFileUpload = (files: FileList | null) => {
    if (!files) return;

    const newFiles: FileData[] = [];
    
    Array.from(files).forEach(file => {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert(`File ${file.name} bukan format gambar yang valid`);
        return;
      }

      // Validate file size (5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert(`File ${file.name} terlalu besar. Maksimal 5MB`);
        return;
      }

      // Create preview URL
      const preview = URL.createObjectURL(file);

      newFiles.push({
        file,
        preview,
        name: file.name,
        size: file.size,
        type: file.type
      });
    });

    if (newFiles.length > 0) {
      setData(prev => ({
        ...prev,
        gambar: {
          ...prev.gambar,
          gambar: [...prev.gambar.gambar, ...newFiles]
        }
      }));
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFileUpload(e.dataTransfer.files);
  };

  const removeImage = (index: number) => {
    setData(prev => {
      const newGambar = [...prev.gambar.gambar];
      // Revoke object URL to prevent memory leaks
      if (newGambar[index].preview) {
        URL.revokeObjectURL(newGambar[index].preview!);
      }
      newGambar.splice(index, 1);
      
      return {
        ...prev,
        gambar: {
          ...prev.gambar,
          gambar: newGambar
        }
      };
    });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ImageIcon className="h-5 w-5" />
          Gambar Produk
        </CardTitle>
        <CardDescription>
          Upload gambar produk untuk menampilkan visual kepada pembeli
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragOver 
              ? 'border-blue-400 bg-blue-50' 
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            id="gambar-upload"
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => handleFileUpload(e.target.files)}
            className="hidden"
          />
          
          <div className="space-y-4">
            <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
              <Upload className="h-6 w-6 text-gray-400" />
            </div>
            
            <div>
              <Button
                type="button"
                variant="outline"
                onClick={() => document.getElementById('gambar-upload')?.click()}
              >
                <Upload className="h-4 w-4 mr-2" />
                Pilih Gambar
              </Button>
              <p className="text-sm text-gray-500 mt-2">
                atau drag & drop gambar disini
              </p>
            </div>
            
            <div className="text-xs text-gray-400">
              Format yang didukung: JPG, PNG, GIF, WebP<br />
              Maksimal ukuran file: 5MB per gambar
            </div>
          </div>
        </div>

        {/* Preview Images */}
        {data.gambar.gambar.length > 0 && (
          <div className="mt-6">
            <h4 className="font-medium mb-4">
              Gambar yang dipilih ({data.gambar.gambar.length} gambar)
            </h4>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {data.gambar.gambar.map((imageData, index) => (
                <div key={index} className="relative group">
                  <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={imageData.preview}
                      alt={imageData.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-200 rounded-lg flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 flex gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => window.open(imageData.preview, '_blank')}
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => removeImage(index)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  
                  {/* File Info */}
                  <div className="mt-2 text-xs text-gray-500">
                    <p className="truncate" title={imageData.name}>
                      {imageData.name}
                    </p>
                    <p>{formatFileSize(imageData.size)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tips */}
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            📸 <strong>Tips Foto Produk:</strong>
          </p>
          <ul className="text-xs text-yellow-700 mt-2 space-y-1 ml-4">
            <li>• Gunakan pencahayaan yang baik dan natural</li>
            <li>• Ambil foto dari berbagai sudut (depan, samping, detail)</li>
            <li>• Pastikan background bersih dan tidak mengganggu</li>
            <li>• Resolusi minimal 800x800 pixel untuk hasil terbaik</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default GambarForm;