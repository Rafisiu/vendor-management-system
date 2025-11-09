import React from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { useKatalogWizard } from '@/hooks/useKatalogWizard';
import StepIndicator from '@/components/kelola-katalog/tambah-katalog/shared/StepIndicator';
import WizardNavigation from '@/components/kelola-katalog/tambah-katalog/shared/WizardNavigation';

// Import step components
import GrupAtributStep from '@/components/kelola-katalog/tambah-katalog/steps/GrupAtribut';
import UmumStep from '@/components/kelola-katalog/tambah-katalog/steps/Umum';
import ShippingCostStep from '@/components/kelola-katalog/tambah-katalog/steps/ShippingCost';
import InventarisStep from '@/components/kelola-katalog/tambah-katalog/steps/Inventaris';
import GambarStep from '@/components/kelola-katalog/tambah-katalog/steps/Gambar';
import SpesifikasiStep from '@/components/kelola-katalog/tambah-katalog/steps/Spesifikasi';

const TambahKatalog = () => {
  const {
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
    setActiveTabValue
  } = useKatalogWizard();

  // Load draft on component mount
  React.useEffect(() => {
    loadDraft();
  }, [loadDraft]);

  const renderStepContent = (tabValue: string) => {
    const stepProps = {
      data: wizardData,
      setData: setWizardData
    };

    switch (tabValue) {
      case 'grup-atribut':
        return <GrupAtributStep {...stepProps} />;
      case 'umum':
        return <UmumStep {...stepProps} />;
      case 'shipping-cost':
        return <ShippingCostStep {...stepProps} />;
      case 'inventaris':
        return <InventarisStep {...stepProps} />;
      case 'gambar':
        return <GambarStep {...stepProps} />;
      case 'spesifikasi':
        return <SpesifikasiStep {...stepProps} />;
      default:
        return <GrupAtributStep {...stepProps} />;
    }
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Tambah Katalog</h1>
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <p className="text-blue-800">
              Lengkapi informasi katalog produk/jasa Anda dalam 6 langkah untuk menambahkan ke sistem.
            </p>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="mb-8">
          <StepIndicator 
            steps={steps} 
            currentStep={currentStep}
            onStepClick={(stepId) => {
              goToStep(stepId);
            }}
          />
        </div>

        <div className="mb-8">
          <Tabs value={activeTabValue} onValueChange={(value) => {
            setActiveTabValue(value);
            // Update current step based on tab
            const stepIndex = steps.findIndex(step => step.tabValue === value);
            if (stepIndex !== -1 && stepIndex !== currentStep) {
              goToStep(stepIndex);
            }
          }}>
            {/* Grup Atribut */}
            <TabsContent value="grup-atribut">
              <div className="bg-white rounded-lg border p-6">
                {renderStepContent('grup-atribut')}
                <WizardNavigation
                  currentStep={currentStep}
                  isFirstStep={isFirstStep}
                  isLastStep={isLastStep}
                  onPrevious={goToPrevious}
                  onNext={goToNext}
                  onSaveDraft={saveDraft}
                  onSubmit={submitKatalog}
                  canProceed={wizardData.grupAtribut !== ''}
                />
              </div>
            </TabsContent>

            {/* Umum */}
            <TabsContent value="umum">
              <div className="bg-white rounded-lg border p-6">
                {renderStepContent('umum')}
                <WizardNavigation
                  currentStep={currentStep}
                  isFirstStep={isFirstStep}
                  isLastStep={isLastStep}
                  onPrevious={goToPrevious}
                  onNext={goToNext}
                  onSaveDraft={saveDraft}
                  onSubmit={submitKatalog}
                  canProceed={wizardData.informasiKatalog.kode !== '' && wizardData.informasiKatalog.nama !== ''}
                />
              </div>
            </TabsContent>

            {/* Shipping Cost */}
            <TabsContent value="shipping-cost">
              <div className="bg-white rounded-lg border p-6">
                {renderStepContent('shipping-cost')}
                <WizardNavigation
                  currentStep={currentStep}
                  isFirstStep={isFirstStep}
                  isLastStep={isLastStep}
                  onPrevious={goToPrevious}
                  onNext={goToNext}
                  onSaveDraft={saveDraft}
                  onSubmit={submitKatalog}
                  canProceed={true} // Optional step
                />
              </div>
            </TabsContent>

            {/* Inventaris */}
            <TabsContent value="inventaris">
              <div className="bg-white rounded-lg border p-6">
                {renderStepContent('inventaris')}
                <WizardNavigation
                  currentStep={currentStep}
                  isFirstStep={isFirstStep}
                  isLastStep={isLastStep}
                  onPrevious={goToPrevious}
                  onNext={goToNext}
                  onSaveDraft={saveDraft}
                  onSubmit={submitKatalog}
                  canProceed={wizardData.inventaris.lokasi !== '' && wizardData.inventaris.stok !== ''}
                />
              </div>
            </TabsContent>

            {/* Gambar */}
            <TabsContent value="gambar">
              <div className="bg-white rounded-lg border p-6">
                {renderStepContent('gambar')}
                <WizardNavigation
                  currentStep={currentStep}
                  isFirstStep={isFirstStep}
                  isLastStep={isLastStep}
                  onPrevious={goToPrevious}
                  onNext={goToNext}
                  onSaveDraft={saveDraft}
                  onSubmit={submitKatalog}
                  canProceed={wizardData.gambar.gambar.length > 0}
                />
              </div>
            </TabsContent>

            {/* Spesifikasi */}
            <TabsContent value="spesifikasi">
              <div className="bg-white rounded-lg border p-6">
                {renderStepContent('spesifikasi')}
                <WizardNavigation
                  currentStep={currentStep}
                  isFirstStep={isFirstStep}
                  isLastStep={isLastStep}
                  onPrevious={goToPrevious}
                  onNext={goToNext}
                  onSaveDraft={saveDraft}
                  onSubmit={submitKatalog}
                  canProceed={wizardData.spesifikasi !== null}
                />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AdminLayout>
  );
};

export default TambahKatalog;