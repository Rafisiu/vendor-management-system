import React from 'react';
import GambarForm from '../forms/GambarForm';
import { KatalogWizardData } from '@/types/tambah-katalog-wizard';

interface GambarStepProps {
  data: KatalogWizardData;
  setData: React.Dispatch<React.SetStateAction<KatalogWizardData>>;
}

const GambarStep: React.FC<GambarStepProps> = ({ data, setData }) => {
  return (
    <div className="space-y-6">
      <GambarForm data={data} setData={setData} />
    </div>
  );
};

export default GambarStep;