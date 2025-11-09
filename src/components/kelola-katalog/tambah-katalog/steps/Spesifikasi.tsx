import React from 'react';
import SpesifikasiForm from '../forms/SpesifikasiForm';
import { KatalogWizardData } from '@/types/tambah-katalog-wizard';

interface SpesifikasiStepProps {
  data: KatalogWizardData;
  setData: React.Dispatch<React.SetStateAction<KatalogWizardData>>;
}

const SpesifikasiStep: React.FC<SpesifikasiStepProps> = ({ data, setData }) => {
  return (
    <div className="space-y-6">
      <SpesifikasiForm data={data} setData={setData} />
    </div>
  );
};

export default SpesifikasiStep;