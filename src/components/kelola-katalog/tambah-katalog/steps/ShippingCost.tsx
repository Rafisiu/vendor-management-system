import React from 'react';
import ShippingCostForm from '../forms/ShippingCostForm';
import { KatalogWizardData } from '@/types/tambah-katalog-wizard';

interface ShippingCostStepProps {
  data: KatalogWizardData;
  setData: React.Dispatch<React.SetStateAction<KatalogWizardData>>;
}

const ShippingCostStep: React.FC<ShippingCostStepProps> = ({ data, setData }) => {
  return (
    <div className="space-y-6">
      <ShippingCostForm data={data} setData={setData} />
    </div>
  );
};

export default ShippingCostStep;