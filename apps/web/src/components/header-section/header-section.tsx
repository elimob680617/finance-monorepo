import React from 'react';
import { HeaderSectionProps } from './header-section.types';

const HeaderSection: React.FC<HeaderSectionProps> = ({ title }) => {
  return <div className="text-sm font-[700]">{title}</div>;
};

export default HeaderSection;
