import { useState, useCallback, useMemo } from 'react';
import { WizardStep, KatalogWizardData, initialKatalogWizardData } from '@/types/tambah-katalog-wizard';

export const useKatalogWizard = () => {
  const [currentStep, setCurrentStep] = useState(0); // Start from step 0 (Grup Atribut)
  const [wizardData, setWizardData] = useState<KatalogWizardData>(initialKatalogWizardData);
  const [activeTabValue, setActiveTabValue] = useState('grup-atribut');

  // Compute completion status dynamically
  const steps: WizardStep[] = useMemo(() => [
    {
      id: 0,
      title: 'Grup Atribut',
      description: 'Pilih kategori produk/jasa',
      completed: wizardData.grupAtribut !== '',
      tabValue: 'grup-atribut'
    },
    {
      id: 1,
      title: 'Informasi Umum',
      description: 'Data dasar katalog',
      completed: wizardData.informasiKatalog.kode !== '' && 
                 wizardData.informasiKatalog.nama !== '' &&
                 wizardData.informasiKatalog.kategori !== '' &&
                 wizardData.informasiKatalog.harga !== '' &&
                 wizardData.informasiKatalog.satuan !== '',
      tabValue: 'umum'
    },
    {
      id: 2,
      title: 'Shipping Cost',
      description: 'Info pengiriman (opsional)',
      completed: true, // Always completed since it's optional
      tabValue: 'shipping-cost'
    },
    {
      id: 3,
      title: 'Inventaris',
      description: 'Stok dan lokasi',
      completed: wizardData.inventaris.lokasi !== '' && 
                 wizardData.inventaris.stok !== '',
      tabValue: 'inventaris'
    },
    {
      id: 4,
      title: 'Gambar',
      description: 'Upload gambar produk',
      completed: wizardData.gambar.gambar.length > 0,
      tabValue: 'gambar'
    },
    {
      id: 5,
      title: 'Spesifikasi',
      description: 'Detail spesifikasi',
      completed: wizardData.spesifikasi !== null && isSpesifikasiComplete(),
      tabValue: 'spesifikasi'
    }
  ], [wizardData]);

  // Check if spesifikasi is complete based on group type
  function isSpesifikasiComplete(): boolean {
    if (!wizardData.spesifikasi) return false;

    switch (wizardData.grupAtribut) {
      case 'laptop':
        const laptopSpec = wizardData.spesifikasi as any;
        return laptopSpec.tahunRilis !== '' && 
               laptopSpec.ssd !== '' && 
               laptopSpec.warna !== '';
      
      case 'kamera':
        const kameraSpec = wizardData.spesifikasi as any;
        return kameraSpec.warna !== '';
      
      case 'motorcycle':
        const motorSpec = wizardData.spesifikasi as any;
        return motorSpec.tipeRem !== '' && 
               motorSpec.kapasitasMesin !== '' && 
               motorSpec.transmisi !== '' && 
               motorSpec.warna !== '';
      
      case 'jasa':
        const jasaSpec = wizardData.spesifikasi as any;
        return jasaSpec.jasa !== '';
      
      default:
        return false;
    }
  }

  const goToNext = useCallback(() => {
    if (currentStep < steps.length - 1) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      setActiveTabValue(steps[nextStep].tabValue);
    }
  }, [currentStep, steps]);

  const goToPrevious = useCallback(() => {
    if (currentStep > 0) {
      const prevStep = currentStep - 1;
      setCurrentStep(prevStep);
      setActiveTabValue(steps[prevStep].tabValue);
    }
  }, [currentStep, steps]);

  const goToStep = useCallback((stepId: number) => {
    if (stepId >= 0 && stepId < steps.length) {
      setCurrentStep(stepId);
      setActiveTabValue(steps[stepId].tabValue);
    }
  }, [steps]);

  const saveDraft = useCallback(async () => {
    try {
      const draftData = {
        ...wizardData,
        savedAt: new Date().toISOString(),
        currentStep: currentStep
      };
      localStorage.setItem('katalog_draft', JSON.stringify(draftData));
      console.log('Draft saved successfully at:', draftData.savedAt);
    } catch (error) {
      console.error('Error saving draft:', error);
      throw error;
    }
  }, [wizardData, currentStep]);

  const loadDraft = useCallback(() => {
    try {
      const savedDraft = localStorage.getItem('katalog_draft');
      if (savedDraft) {
        const parsedDraft = JSON.parse(savedDraft);
        // Remove savedAt and currentStep from draft data before setting
        const { savedAt, currentStep: savedStep, ...draftData } = parsedDraft;
        setWizardData(draftData);
        
        // Restore step if valid
        if (savedStep >= 0 && savedStep < steps.length) {
          setCurrentStep(savedStep);
          setActiveTabValue(steps[savedStep].tabValue);
        }
        
        console.log('Draft loaded from:', savedAt);
      }
    } catch (error) {
      console.error('Error loading draft:', error);
    }
  }, [steps]);

  const submitKatalog = useCallback(async () => {
    try {
      // Validate all required fields before submission
      const allStepsComplete = steps.every(step => step.completed);
      
      if (!allStepsComplete) {
        throw new Error('Please complete all required steps');
      }

      console.log('Submitting katalog:', wizardData);
      
      // Simulate API call
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // 90% success rate for demo
          if (Math.random() > 0.1) {
            resolve(true);
          } else {
            reject(new Error('Server error'));
          }
        }, 2000);
      });
      
      // Clear draft after successful submission
      localStorage.removeItem('katalog_draft');
      
      return { success: true };
    } catch (error) {
      console.error('Error submitting katalog:', error);
      return { success: false, error };
    }
  }, [wizardData, steps]);

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;

  // Get current step completion status for validation
  const canProceed = useMemo(() => {
    return steps[currentStep]?.completed || false;
  }, [steps, currentStep]);

  return {
    currentStep,
    steps,
    wizardData,
    setWizardData,
    goToNext,
    goToPrevious,
    goToStep,
    saveDraft,
    submitKatalog,
    loadDraft,
    isFirstStep,
    isLastStep,
    activeTabValue,
    setActiveTabValue,
    canProceed
  };
};