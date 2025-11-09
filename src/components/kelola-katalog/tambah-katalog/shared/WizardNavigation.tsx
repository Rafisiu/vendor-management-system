import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Save, Send, Loader2 } from 'lucide-react';

interface WizardNavigationProps {
  currentStep: number;
  isFirstStep: boolean;
  isLastStep: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onSaveDraft: () => Promise<void>;
  onSubmit: () => Promise<{ success: boolean; error?: any }>;
  canProceed?: boolean;
}

const WizardNavigation: React.FC<WizardNavigationProps> = ({
  currentStep,
  isFirstStep,
  isLastStep,
  onPrevious,
  onNext,
  onSaveDraft,
  onSubmit,
  canProceed = true
}) => {
  const [isSaving, setIsSaving] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [lastSaved, setLastSaved] = React.useState<string | null>(null);

  const handleSaveDraft = async () => {
    setIsSaving(true);
    try {
      await onSaveDraft();
      setLastSaved(new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit'
      }));
      
      // Show success message
      const toast = document.createElement('div');
      toast.className = 'fixed top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-md shadow-lg z-50 transition-opacity duration-300';
      toast.textContent = '✅ Draft berhasil disimpan';
      document.body.appendChild(toast);
      
      setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => document.body.removeChild(toast), 300);
      }, 2000);
    } catch (error) {
      // Show error message
      const toast = document.createElement('div');
      toast.className = 'fixed top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-md shadow-lg z-50';
      toast.textContent = '❌ Gagal menyimpan draft';
      document.body.appendChild(toast);
      
      setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => document.body.removeChild(toast), 300);
      }, 3000);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSubmit = async () => {
    if (!canProceed) {
      const toast = document.createElement('div');
      toast.className = 'fixed top-4 right-4 bg-yellow-600 text-white px-4 py-2 rounded-md shadow-lg z-50';
      toast.textContent = '⚠️ Lengkapi semua field yang wajib diisi';
      document.body.appendChild(toast);
      
      setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => document.body.removeChild(toast), 300);
      }, 3000);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await onSubmit();
      if (result.success) {
        const toast = document.createElement('div');
        toast.className = 'fixed top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-md shadow-lg z-50';
        toast.textContent = '🎉 Katalog berhasil disimpan!';
        document.body.appendChild(toast);
        
        setTimeout(() => {
          toast.style.opacity = '0';
          setTimeout(() => document.body.removeChild(toast), 300);
        }, 3000);
        
        // Redirect to katalog list after successful submission
        setTimeout(() => {
          window.location.href = '/kelola-katalog';
        }, 2000);
      } else {
        throw new Error(result.error || 'Submission failed');
      }
    } catch (error) {
      const toast = document.createElement('div');
      toast.className = 'fixed top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-md shadow-lg z-50';
      toast.textContent = '❌ Gagal menyimpan katalog. Silakan coba lagi.';
      document.body.appendChild(toast);
      
      setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => document.body.removeChild(toast), 300);
      }, 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (!canProceed) {
      const toast = document.createElement('div');
      toast.className = 'fixed top-4 right-4 bg-yellow-600 text-white px-4 py-2 rounded-md shadow-lg z-50';
      toast.textContent = '⚠️ Lengkapi field yang wajib diisi untuk melanjutkan';
      document.body.appendChild(toast);
      
      setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => document.body.removeChild(toast), 300);
      }, 3000);
      return;
    }
    
    onNext();
  };

  return (
    <div className="bg-gray-50 border-t border-gray-200 mt-8 -m-6 p-6">
      <div className="flex items-center justify-between">
        {/* Left Side - Previous Button */}
        <div className="flex items-center gap-4">
          {!isFirstStep && (
            <Button
              variant="outline"
              onClick={onPrevious}
              disabled={isSaving || isSubmitting}
              className="flex items-center gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Sebelumnya
            </Button>
          )}
          
          {/* Last Saved Info */}
          {lastSaved && (
            <span className="text-xs text-gray-500">
              Terakhir disimpan: {lastSaved}
            </span>
          )}
        </div>

        {/* Right Side - Actions */}
        <div className="flex items-center gap-3">
          {/* Save Draft Button */}
          <Button
            variant="ghost"
            onClick={handleSaveDraft}
            disabled={isSaving || isSubmitting}
            className="flex items-center gap-2"
          >
            {isSaving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {isSaving ? 'Menyimpan...' : 'Simpan Draft'}
          </Button>

          {/* Next or Submit Button */}
          {isLastStep ? (
            <Button
              onClick={handleSubmit}
              disabled={isSaving || isSubmitting}
              className={`flex items-center gap-2 ${
                canProceed 
                  ? 'bg-green-600 hover:bg-green-700' 
                  : 'bg-gray-400 cursor-not-allowed'
              }`}
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              {isSubmitting ? 'Mengirim...' : 'Submit Katalog'}
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              disabled={isSaving || isSubmitting}
              className={`flex items-center gap-2 ${
                canProceed 
                  ? 'bg-blue-600 hover:bg-blue-700' 
                  : 'bg-gray-400 cursor-not-allowed'
              }`}
            >
              Selanjutnya
              <ChevronRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Step Info */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center text-sm text-gray-600">
          <div className="flex items-center gap-4">
            <span>Step {currentStep + 1} dari 6</span>
            {!canProceed && (
              <span className="text-red-600 text-xs">
                ⚠️ Ada field wajib yang belum diisi
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-2 text-xs">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            <span>Aktif</span>
            <span className="w-2 h-2 bg-green-500 rounded-full ml-3"></span>
            <span>Selesai</span>
            <span className="w-2 h-2 bg-gray-300 rounded-full ml-3"></span>
            <span>Belum</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WizardNavigation;