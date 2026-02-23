import React from 'react';
import ServiceLayout from './ServiceLayout.tsx';
import { SERVICES } from '../../constants.tsx';

const ConsumablesPage: React.FC = () => {
  // Note: 'consumables' service doesn't exist in constants.tsx, using 'explosives-supply' as closest match
  const service = SERVICES.find(s => s.id === 'explosives-supply')!;
  return <ServiceLayout service={service} />;
};

export default ConsumablesPage;

