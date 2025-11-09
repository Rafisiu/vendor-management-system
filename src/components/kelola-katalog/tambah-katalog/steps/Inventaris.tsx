import React from 'react';
import InventarisForm from '../forms/InventarisForm';
import { KatalogWizardData } from '@/types/tambah-katalog-wizard';

interface InventarisStepProps {
  data: KatalogWizardData;
  setData: React.Dispatch<React.SetStateAction<KatalogWizardData>>;
}

const InventarisStep: React.FC<InventarisStepProps> = ({ data, setData }) => {
  return (
    <div className="space-y-6">
      <InventarisForm data={data} setData={setData} />
    </div>
  );
};

export default InventarisStep;