import React from 'react';
import ServiceLayout from './ServiceLayout.tsx';
import { SERVICES } from '../../constants.tsx';

const EquipmentRentalPage: React.FC = () => {
  const service = SERVICES.find(s => s.id === 'mining-infrastructure')!;
  return <ServiceLayout service={service} />;
};

export default EquipmentRentalPage;

