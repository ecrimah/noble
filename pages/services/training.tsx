import React from 'react';
import ServiceLayout from './ServiceLayout.tsx';
import { SERVICES } from '../../constants.tsx';

const TrainingPage: React.FC = () => {
  const service = SERVICES.find(s => s.id === 'explosives-training')!;
  return <ServiceLayout service={service} />;
};

export default TrainingPage;

