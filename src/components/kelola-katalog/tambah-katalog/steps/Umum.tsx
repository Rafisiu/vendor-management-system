import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import InformasiKatalogForm from '../forms/InformasiKatalogForm';
import DimensiForm from '../forms/DimensiForm';
import { KatalogWizardData } from '@/types/tambah-katalog-wizard';

interface UmumStepProps {
  data: KatalogWizardData;
  setData: React.Dispatch<React.SetStateAction<KatalogWizardData>>;
}

const UmumStep: React.FC<UmumStepProps> = ({ data, setData }) => {
  return (
    <div className="space-y-6">
      <InformasiKatalogForm data={data} setData={setData} />
      <DimensiForm data={data} setData={setData} />
    </div>
  );
};

export default UmumStep;