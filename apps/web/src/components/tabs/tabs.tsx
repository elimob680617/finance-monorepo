'use client';

import { TabsProps } from './tabs.types';
import Link from 'next/link';

const Tabs: React.FC<TabsProps> = ({ pathname, navItems }) => {
  return (
    <>
      {navItems.map((navItem) => {
        const isActive = pathname === navItem.link;

        return (
          <Link
            href={`${navItem.link}`}
            key={`nav-${navItem.id}`}
            className={`${isActive ? 'nav-active border-purple-600 bg-purple-500 text-white' : 'hover:bg-white/[.035]'} flex items-center gap-1.5 rounded-full border border-gray-700 px-3 py-1.5 text-gray-400 transition`}
          >
            {navItem.label}
          </Link>
        );
      })}
    </>
  );
};
export default Tabs;
